function randomEmail() {
  const domains = ['test.com', 'example.com'];
  const randomDomain = domains[Math.floor(Math.random() * domains.length)];
  return `user_${Date.now()}@${randomDomain}`;
}

module.exports = { randomEmail };
