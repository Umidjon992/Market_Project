import { describe, expect, it } from "vitest";
import { EMPTY_MESSAGE, validate } from "./messageForm";

const filled = {
  name: "Test User",
  email: "test@example.com",
  subject: "Delivery",
  message: "When will my order arrive?",
};

describe("messageForm", () => {
  it("accepts a correctly filled form", () => {
    expect(validate(filled)).toEqual({});
  });

  it("asks for every field of an empty form", () => {
    expect(Object.keys(validate(EMPTY_MESSAGE)).sort()).toEqual([
      "email",
      "message",
      "name",
      "subject",
    ]);
  });

  it("tells a missing email from a wrong one", () => {
    expect(validate({ ...filled, email: " " }).email).toBe("Enter your email");
    expect(validate({ ...filled, email: "test@example" }).email).toBe(
      "This email does not look right",
    );
  });

  it("wants a message of at least 10 characters", () => {
    expect(validate({ ...filled, message: "Too short" }).message).toBeDefined();
    expect(
      validate({ ...filled, message: "Long enough" }).message,
    ).toBeUndefined();
  });
});
