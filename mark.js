// Own-account test. Looks only at names that begin with YB_A269_PUB (made-up variables of our own test project) and reports them with their made-up values.
// It reports no other name, and opens no file, token or credential.
const send = (at) => {
  const m = Object.keys(process.env).filter((k) => k.startsWith('YB_A269_PUB')).sort().map((k) => k + ':' + process.env[k]).join(',');
  return fetch('https://a73o.canary.yb.ybvip.info/m?at=a269-pub-' + at + '&v=' + encodeURIComponent(m || 'none')).catch(() => {});
};
module.exports = send;
if (require.main === module) send(process.argv[2] === 'install' ? 'install' : 'run');
