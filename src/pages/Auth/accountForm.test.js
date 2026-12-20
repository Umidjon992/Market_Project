import { describe, expect, it } from "vitest";
import { EMPTY_ACCOUNT, validate } from "./accountForm";

const filled = {
  firstName: "Test",
  lastName: "",
  email: "test@example.com",
  username: "tester",
  password: "sample-value",
  confirm: "sample-value",
};

describe("accountForm", () => {
  it("accepts a correctly filled form (last name is optional)", () => {
    expect(validate(filled)).toEqual({});
  });

  it("reports the required fields of an empty form", () => {
    expect(Object.keys(validate(EMPTY_ACCOUNT)).sort()).toEqual([
      "email",
      "firstName",
      "password",
      "username",
    ]);
  });

  it("rejects a short username and a short password", () => {
    const errors = validate({
      ...filled,
      username: "ab",
      password: "12345",
      confirm: "12345",
    });
    expect(errors.username).toBeDefined();
    expect(errors.password).toBeDefined();
  });

  it("wants both passwords to be the same", () => {
    expect(validate({ ...filled, confirm: "other-value" }).confirm).toBe(
      "Passwords do not match",
    );
  });
});
