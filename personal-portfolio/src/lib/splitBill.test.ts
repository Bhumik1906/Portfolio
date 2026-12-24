import assert from "node:assert/strict";
import test from "node:test";
import { splitBillInPaise } from "./splitBill.ts";

test("splits ₹100.00 across 3 people with exact paise sum", () => {
  const result = splitBillInPaise(100, 3);
  assert.equal(result.totalPaise, 10000);
  assert.equal(result.baseSharePaise, 3333);
  assert.equal(result.remainderPaise, 1);
  assert.deepEqual(
    result.allocations.map((a) => a.paise),
    [3334, 3333, 3333]
  );
  assert.equal(result.allocations[0].hasRemainder, true);
  assert.equal(result.allocations[1].hasRemainder, false);
  const sum = result.allocations.reduce((acc, a) => acc + a.paise, 0);
  assert.equal(sum, result.totalPaise);
});

test("handles floating-point sensitive amount ₹19.99 across 4 people", () => {
  const result = splitBillInPaise(19.99, 4);
  assert.equal(result.totalPaise, 1999);
  const sum = result.allocations.reduce((acc, a) => acc + a.paise, 0);
  assert.equal(sum, 1999);
  assert.deepEqual(
    result.allocations.map((a) => a.paise),
    [500, 500, 500, 499]
  );
});

test("handles ₹0.00 cleanly", () => {
  const result = splitBillInPaise(0, 3);
  assert.equal(result.totalPaise, 0);
  assert.deepEqual(
    result.allocations.map((a) => a.paise),
    [0, 0, 0]
  );
});

test("rejects negative amounts and invalid participant counts", () => {
  assert.throws(() => splitBillInPaise(-10, 3));
  assert.throws(() => splitBillInPaise(100, 1));
  assert.throws(() => splitBillInPaise(100, 13));
  assert.throws(() => splitBillInPaise(100, 2.5));
});
