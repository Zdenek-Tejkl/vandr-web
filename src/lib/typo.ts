// Česká sazba: jednopísmenná předložka nebo spojka nesmí zůstat na konci řádku.
export const cz = (s: string) => s.replace(/(?<=^|[\s„(])([ksvzouai]) /gi, "$1\u00a0");
