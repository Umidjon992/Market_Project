import { beforeEach, describe, expect, it, vi } from "vitest";

// A tiny localStorage for the test
const memory = new Map();
vi.stubGlobal("window", {
  localStorage: {
    getItem: (key) => (memory.has(key) ? memory.get(key) : null),
    setItem: (key, value) => memory.set(key, String(value)),
    removeItem: (key) => memory.delete(key),
  },
});

const { checkLocalUser, hasLocalUser, saveLocalUser } =
  await import("./localUsers");

const user = { id: "local-1", username: "Tester", firstName: "Test" };

describe("localUsers", () => {
  beforeEach(() => memory.clear());

  it("lets a registered user log in again", async () => {
    await saveLocalUser(user, "sample-value");
    expect(await checkLocalUser("tester", "sample-value")).toEqual(user);
  });

  it("refuses a wrong password", async () => {
    await saveLocalUser(user, "sample-value");
    expect(await checkLocalUser("Tester", "other-value")).toBe(false);
  });

  it("does not know users who never registered here", async () => {
    expect(await checkLocalUser("nobody", "sample-value")).toBeNull();
    expect(hasLocalUser("nobody")).toBe(false);
  });

  it("never stores the password itself", async () => {
    await saveLocalUser(user, "sample-value");
    expect(hasLocalUser("TESTER")).toBe(true);
    expect([...memory.values()].join("")).not.toContain("sample-value");
  });
});
