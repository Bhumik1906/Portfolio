import assert from "node:assert/strict";
import test from "node:test";
import { parseBillInput, splitBillInPaise } from "./splitBill.ts";

test("splits ₹100.00 across 3 people with exact paise sum", () => {
  const r = splitBillInPaise(100, 3);
  assert.equal(r.totalPaise, 10000);
  assert.equal(r.baseSharePaise, 3333);
  assert.equal(r.remainderPaise, 1);
  assert.deepEqual(r.allocations.map((a) => a.formatted), [
    "₹33.34",
    "₹33.33",
    "₹33.33",
  ]);
  assert.equal(r.allocations.reduce((s, a) => s + a.paise, 0), 10000);
});

test("splits ₹100.00 across 4 people evenly with no remainder", () => {
  const r = splitBillInPaise(100, 4);
  assert.equal(r.remainderPaise, 0);
  assert.deepEqual(r.allocations.map((a) => a.formatted), [
    "₹25.00",
    "₹25.00",
    "₹25.00",
    "₹25.00",
  ]);
  assert.equal(r.allocations.some((a) => a.hasRemainder), false);
});

test("splits ₹10.01 across 4 people with exact paise sum", () => {
  const r = splitBillInPaise(10.01, 4);
  assert.equal(r.totalPaise, 1001);
  assert.equal(r.remainderPaise, 1);
  assert.deepEqual(r.allocations.map((a) => a.formatted), [
    "₹2.51",
    "₹2.50",
    "₹2.50",
    "₹2.50",
  ]);
  assert.equal(r.allocations.reduce((s, a) => s + a.paise, 0), 1001);
});

test("splits ₹0.01 across 2 people with 1 paisa remainder", () => {
  const r = splitBillInPaise(0.01, 2);
  assert.equal(r.totalPaise, 1);
  assert.equal(r.baseSharePaise, 0);
  assert.equal(r.remainderPaise, 1);
  assert.deepEqual(r.allocations.map((a) => a.formatted), ["₹0.01", "₹0.00"]);
  assert.equal(r.allocations.reduce((s, a) => s + a.paise, 0), 1);
});

test("parseBillInput validates empty, negative, malformed, and valid inputs", () => {
  assert.equal(parseBillInput("").ok, false);
  assert.equal(parseBillInput("-10").ok, false);
  assert.equal(parseBillInput("abc").ok, false);
  assert.equal(parseBillInput("10.123").ok, false);
  assert.equal(parseBillInput("10.01").ok, true);
  assert.equal(parseBillInput("₹1,000.50").ok, true);
});

test("rejects negative amounts and invalid participant counts", () => {
  assert.throws(() => splitBillInPaise(-10, 3));
  assert.throws(() => splitBillInPaise(100, 1));
  assert.throws(() => splitBillInPaise(100, 13));
  assert.throws(() => splitBillInPaise(100, 2.5));
});
