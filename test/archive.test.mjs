import assert from "node:assert/strict";
import test from "node:test";
import {
  DEFAULT_ARCHIVE,
  MEMO_PROGRAM_ID,
  buildCanonicalSnapshot,
  buildSolanaMemoPayload,
  filterArchiveItems,
  isPlausibleSolanaAddress,
  sanitizeHandle,
  sha256Hex
} from "../app.js";

test("sanitizeHandle strips unsafe characters while keeping GitHub and DEV handles", () => {
  assert.equal(sanitizeHandle("  Smartkamel  "), "Smartkamel");
  assert.equal(sanitizeHandle("user/../../etc"), "useretc");
  assert.equal(sanitizeHandle("dev_user-2026"), "dev_user-2026");
});

test("isPlausibleSolanaAddress validates Base58 length and alphabet", () => {
  assert.equal(isPlausibleSolanaAddress(MEMO_PROGRAM_ID), true);
  assert.equal(isPlausibleSolanaAddress("not-a-valid-key"), false);
  assert.equal(isPlausibleSolanaAddress("0OIl" + "1".repeat(36)), false);
});

test("canonical snapshot and SHA-256 digest are deterministic", async () => {
  const anchor = { network: "mainnet-beta", slot: 310000000, blockhash: "11111111111111111111111111111111" };
  const snapA = buildCanonicalSnapshot(DEFAULT_ARCHIVE, anchor);
  const snapB = buildCanonicalSnapshot(DEFAULT_ARCHIVE, anchor);

  const hashA = await sha256Hex(JSON.stringify(snapA));
  const hashB = await sha256Hex(JSON.stringify(snapB));
  assert.equal(hashA.length, 64);
  assert.equal(hashA, hashB);

  const memo = buildSolanaMemoPayload(snapA, hashA);
  const parsed = JSON.parse(memo);
  assert.equal(parsed.app, "dev-archive-2026");
  assert.equal(parsed.gh, "Smartkamel");
  assert.equal(parsed.slot, 310000000);
  assert.equal(parsed.sha256, hashA.slice(0, 32));
  assert.ok(Buffer.byteLength(memo, "utf8") < 300);
});

test("filterArchiveItems returns matching category rows", () => {
  const all = filterArchiveItems(DEFAULT_ARCHIVE.items, "all");
  const prs = filterArchiveItems(DEFAULT_ARCHIVE.items, "pr");
  assert.equal(all.length, DEFAULT_ARCHIVE.items.length);
  assert.ok(prs.length >= 2);
  assert.ok(prs.every((item) => item.kind === "pr"));
});
