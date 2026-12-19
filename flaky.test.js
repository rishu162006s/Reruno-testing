test("intermittent test - Reruno detection", () => {
  const succeeds = Math.random() > 0.3;

  expect(succeeds).toBe(true);
});