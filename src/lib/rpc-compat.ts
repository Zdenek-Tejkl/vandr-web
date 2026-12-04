// Volání databázové funkce, které počítá i se starší verzí téže funkce v databázi.
// Čistá logika bez závislostí. Test: npm test
//
// Proč to tu je: web a databáze se nasazují zvlášť. Když web pošle parametr, který funkce
// v databázi ještě nemá (migrace neproběhla), PostgREST funkci s takovými parametry nenajde
// a odpoví 404 s kódem PGRST202. Web pak nezapíše nic: návštěva se nepočítá a zápis na waiting
// list skončí chybou. Parametry přidané pozdější migrací se proto posílají jako volitelné:
// když je databáze nezná, zavolá se funkce znovu bez nich. Starší funkce udělá to hlavní
// (uloží zápis, započítá návštěvu), jen bez novinky, kterou ten parametr přinesl.

/** Kód PostgREST: funkce s těmito parametry v databázi není. */
export const FUNCTION_NOT_FOUND = "PGRST202";

export type RpcFailure = { code?: string; message: string };
export type RpcResult = { data: unknown; error: RpcFailure | null };
export type RpcCall = (fn: string, args: Record<string, unknown>) => PromiseLike<RpcResult>;

// Jak dlouho si pamatovat, že databáze má starší funkci. Bez paměti by každé volání nejdřív
// skončilo chybou 404 (zbytečný dotaz a šum v logu databáze). Po uplynutí se nová podoba zkusí
// znovu, takže po doběhnutí migrace se web přepne sám, bez nového nasazení.
export const RETRY_NEW_AFTER_MS = 10 * 60 * 1000;

export class RpcError extends Error {
  code: string | undefined;
  constructor(fn: string, failure: RpcFailure) {
    super(`${fn}: ${failure.message}`);
    this.name = "RpcError";
    this.code = failure.code;
  }
}

const without = (args: Record<string, unknown>, keys: readonly string[]) =>
  Object.fromEntries(Object.entries(args).filter(([k]) => !keys.includes(k)));

/**
 * Vrátí funkci `rpc(fn, args, optional)`.
 *   optional: jména parametrů, které přidala pozdější migrace. Když databáze odpoví PGRST202,
 *   zavolá se funkce znovu bez nich. Jiná chyba (i PGRST202 bez volitelných parametrů) se vyhodí.
 */
export function createCompatRpc(call: RpcCall, now: () => number = Date.now) {
  const legacyUntil = new Map<string, number>();

  async function run(fn: string, args: Record<string, unknown>): Promise<unknown> {
    const { data, error } = await call(fn, args);
    if (error) throw new RpcError(fn, error);
    return data;
  }

  return async function rpc(fn: string, args: Record<string, unknown>, optional: readonly string[] = []): Promise<unknown> {
    const canFallBack = optional.some((k) => k in args);
    if (!canFallBack) return run(fn, args);

    if ((legacyUntil.get(fn) ?? 0) <= now()) {
      try {
        const data = await run(fn, args);
        legacyUntil.delete(fn);
        return data;
      } catch (e) {
        if (!(e instanceof RpcError) || e.code !== FUNCTION_NOT_FOUND) throw e;
        legacyUntil.set(fn, now() + RETRY_NEW_AFTER_MS);
        console.warn(`${fn}: databáze má starší verzi funkce, volám bez ${optional.join(", ")}`);
      }
    }
    return run(fn, without(args, optional));
  };
}
