try {
  require('./server.js');
  console.log('TEST PASSED');
  process.exit(0);
} catch (e) {
  console.error('TEST FAILED', e);
  process.exit(1);
}
