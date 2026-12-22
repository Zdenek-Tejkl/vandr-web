// Test odkazu na cestu pro blízké (src/lib/tripShare.ts). Spuštění: npm test
import assert from "node:assert/strict";
import { test } from "node:test";

import { photoCount, photoUrl, shareCodeFromPath } from "../src/lib/tripShare.ts";

const BASE = "https://x.supabase.co/";

test("kód projde i velkými písmeny a s pomlčkou, jiný tvar ne", () => {
  assert.equal(shareCodeFromPath("njaae6hwzr"), "njaae6hwzr");
  assert.equal(shareCodeFromPath("NJAAE-6HWZR"), "njaae6hwzr");
  assert.equal(shareCodeFromPath("njaae6hwz"), null);
  assert.equal(shareCodeFromPath("njaae6hwz0"), null);
});

test("useknuté kódování v adrese nespadne", () => {
  assert.equal(shareCodeFromPath("%E0%A4%A"), null);
});

test("adresa fotky: úložiště, ukázková z webu, cizí https, nebezpečná cesta", () => {
  assert.equal(photoUrl(BASE, "u1/a-b.webp"), "https://x.supabase.co/storage/v1/object/public/vandr-post-media/u1/a-b.webp");
  assert.equal(photoUrl(BASE, "demo/angkor.jpg"), "/demo/angkor.jpg");
  assert.equal(photoUrl(BASE, "https://upload.wikimedia.org/a.jpg"), "https://upload.wikimedia.org/a.jpg");
  assert.equal(photoUrl(BASE, "../vandr-vault/x"), null);
  assert.equal(photoUrl(BASE, "javascript:alert(1)"), null);
});

test("počet fotek česky", () => {
  assert.deepEqual([1, 3, 12].map(photoCount), ["1 fotka", "3 fotky", "12 fotek"]);
});
