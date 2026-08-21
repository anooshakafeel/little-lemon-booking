import { validateBooking } from "../utils/validateBooking";

describe("validateBooking", () => {
  const validData = {
    date: "2099-12-31",
    time: "18:00",
    guests: 2,
    occasion: "Birthday",
  };

  test("returns no errors for fully valid data", () => {
    expect(validateBooking(validData)).toEqual({});
  });

  test("flags a missing date", () => {
    const errors = validateBooking({ ...validData, date: "" });
    expect(errors.date).toBeDefined();
  });

  test("flags a past date", () => {
    const errors = validateBooking({ ...validData, date: "2000-01-01" });
    expect(errors.date).toBeDefined();
  });

  test("flags a missing time", () => {
    const errors = validateBooking({ ...validData, time: "" });
    expect(errors.time).toBeDefined();
  });

  test("flags zero or negative guests", () => {
    expect(validateBooking({ ...validData, guests: 0 }).guests).toBeDefined();
    expect(validateBooking({ ...validData, guests: -3 }).guests).toBeDefined();
  });

  test("flags guest counts above 10", () => {
    const errors = validateBooking({ ...validData, guests: 15 });
    expect(errors.guests).toBeDefined();
  });

  test("flags a missing occasion", () => {
    const errors = validateBooking({ ...validData, occasion: "" });
    expect(errors.occasion).toBeDefined();
  });
});
