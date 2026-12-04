// Test volání databázových funkcí se starší verzí v databázi (src/lib/rpc-compat.ts). Spuštění: npm test
import assert from "node:assert/strict";
import { test } from "node:test";

import { createCompatRpc, FUNCTION_NOT_FOUND, RETRY_NEW_AFTER_MS, RpcError } from "../src/lib/rpc-compat.ts";

// Databáze se starší funkcí: nezná parametr p_ip_hash, bez něj odpoví.
function oldDatabase() {
  const calls = [];
  const call = async (fn, args) => {
    calls.push({ fn, args });
    if ("p_ip_hash" in args) {
      return { data: null, error: { code: FUNCTION_NOT_FOUND, message: "Could not find the function" } };
    }
    return { data: "ok", error: null };
  };
  return { calls, call };
}

test("databáze nezná nový parametr: zavolá se znovu bez něj a volání projde", async () => {
  const { calls, call } = oldDatabase();
  const rpc = createCompatRpc(call, () => 0);
  const out = await rpc("waitlist_log_view", { p_variant: "ios", p_ip_hash: "abc" }, ["p_ip_hash"]);
  assert.equal(out, "ok");
  assert.equal(calls.length, 2);
  assert.deepEqual(calls[1].args, { p_variant: "ios" });
});

test("starší verzi si pamatuje, další volání už chybu 404 nevyvolá", async () => {
  const { calls, call } = oldDatabase();
  let time = 0;
  const rpc = createCompatRpc(call, () => time);
  await rpc("waitlist_log_view", { p_ip_hash: "abc" }, ["p_ip_hash"]);
  await rpc("waitlist_log_view", { p_ip_hash: "abc" }, ["p_ip_hash"]);
  assert.equal(calls.length, 3);
  assert.deepEqual(calls[2].args, {});
  // Po čase zkusí novou podobu znovu, ať se web po doběhnutí migrace přepne sám.
  time = RETRY_NEW_AFTER_MS + 1;
  await rpc("waitlist_log_view", { p_ip_hash: "abc" }, ["p_ip_hash"]);
  assert.equal(calls.length, 5);
  assert.deepEqual(calls[3].args, { p_ip_hash: "abc" });
});

test("databáze s novou funkcí: jedno volání se všemi parametry", async () => {
  const calls = [];
  const rpc = createCompatRpc(async (fn, args) => {
    calls.push(args);
    return { data: { status: "created" }, error: null };
  });
  const out = await rpc("waitlist_join", { p_email: "a@b.cz", p_resend: true }, ["p_resend"]);
  assert.deepEqual(out, { status: "created" });
  assert.deepEqual(calls, [{ p_email: "a@b.cz", p_resend: true }]);
});

test("paměť je pro každou funkci zvlášť", async () => {
  const { calls, call } = oldDatabase();
  const rpc = createCompatRpc(call, () => 0);
  await rpc("waitlist_log_view", { p_ip_hash: "abc" }, ["p_ip_hash"]);
  await rpc("waitlist_join", { p_email: "a@b.cz", p_resend: false }, ["p_resend"]);
  assert.deepEqual(calls[2], { fn: "waitlist_join", args: { p_email: "a@b.cz", p_resend: false } });
});

test("jiná chyba se nezakrývá a nic se neopakuje", async () => {
  let n = 0;
  const rpc = createCompatRpc(async () => {
    n += 1;
    return { data: null, error: { code: "42501", message: "permission denied" } };
  });
  await assert.rejects(rpc("waitlist_join", { p_resend: true }, ["p_resend"]), (e) => e instanceof RpcError && e.code === "42501");
  assert.equal(n, 1);
});

test("chybějící funkce bez volitelných parametrů je pořád chyba", async () => {
  const rpc = createCompatRpc(async () => ({ data: null, error: { code: FUNCTION_NOT_FOUND, message: "není" } }));
  await assert.rejects(rpc("waitlist_count", {}), /waitlist_count: není/);
  await assert.rejects(rpc("waitlist_join", { p_email: "a@b.cz" }, ["p_resend"]), RpcError);
});
