import { initializeTimes, updateTimes } from "../utils/bookingTimes";

describe("bookingTimes", () => {
  test("initializeTimes returns a non-empty array of time strings", () => {
    const times = initializeTimes();
    expect(Array.isArray(times)).toBe(true);
    expect(times.length).toBeGreaterThan(0);
    expect(times).toContain("17:00");
  });

  test("updateTimes returns the available times on UPDATE_TIMES action", () => {
    const state = initializeTimes();
    const result = updateTimes(state, { type: "UPDATE_TIMES", date: "2099-01-01" });
    expect(result.length).toBeGreaterThan(0);
  });

  test("updateTimes returns unchanged state for an unknown action", () => {
    const state = initializeTimes();
    const result = updateTimes(state, { type: "UNKNOWN" });
    expect(result).toEqual(state);
  });
});
