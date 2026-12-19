test("intermittent test - Reruno detection", () => {
  const succeeds = Math.random() > 0.5;
  expect(succeeds).toBe(true);
});
