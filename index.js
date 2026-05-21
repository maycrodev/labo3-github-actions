function suma(a, b) {
  return a + b;
}

module.exports = { suma };

if (require.main === module) {
  console.log('suma(2, 3) =', suma(2, 3));
}
