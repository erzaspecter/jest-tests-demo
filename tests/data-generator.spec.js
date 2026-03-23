const { randomEmail } = require('../src/data-generator');

test('randomEmail returns a valid email', () => {
  const email = randomEmail();
  expect(email).toMatch(/@/);
});
