// Unit tests for the "Instant Mock Login" mechanism flagged in
// docs/MVP_REVIEW_2026-08-14.md — no test coverage existed for auth at all
// before this file. This covers the localStorage flag itself, which is what
// Platform.tsx and BuilderPage.tsx's route guards actually check; it does
// not cover those guards' own redirect logic (out of scope here — see
// docs/MVP_REVIEW_2026-08-14.md's roadmap for RTL-level auth-redirect tests).
import { afterEach, describe, expect, it } from "vitest";
import { endMockSession, isMockSession, mockUser, startMockSession } from "./mockAuth";

describe("mockAuth", () => {
  afterEach(() => {
    endMockSession();
  });

  it("reports no mock session by default", () => {
    expect(isMockSession()).toBe(false);
  });

  it("reports a mock session active after startMockSession()", () => {
    startMockSession();
    expect(isMockSession()).toBe(true);
  });

  it("clears the mock session after endMockSession()", () => {
    startMockSession();
    endMockSession();
    expect(isMockSession()).toBe(false);
  });

  it("persists the flag in localStorage under the documented key", () => {
    startMockSession();
    expect(localStorage.getItem("empirial_mock_login")).toBe("true");
  });

  it("exposes a mockUser shaped like the fields the app actually reads", () => {
    expect(mockUser.uid).toBe("mock-demo-user");
    expect(mockUser.email).toBe("demo@empirial.com");
    expect(typeof mockUser.getIdToken).toBe("function");
  });
});
