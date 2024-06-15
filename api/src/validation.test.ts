import { test } from "node:test";
import assert from "node:assert/strict";
import { NewMessage } from "./validation";

test("accepts a valid message", () => {
  const result = NewMessage.safeParse({ author: "Ada", text: "Hello!" });
  assert.equal(result.success, true);
});

test("rejects an empty message", () => {
  const result = NewMessage.safeParse({ author: "Ada", text: "" });
  assert.equal(result.success, false);
});

test("rejects a message that is too long", () => {
  const result = NewMessage.safeParse({ author: "Ada", text: "x".repeat(281) });
  assert.equal(result.success, false);
});

test("rejects a missing author", () => {
  const result = NewMessage.safeParse({ text: "hi" });
  assert.equal(result.success, false);
});
