const RULES = [
  ['SQL injection', /union(\s|\+|%20)+select|('|%27)(\s|\+|%20)*or(\s|\+|%20)+('|%27)?1/i],
  ['Cross-site scripting', /<script|%3Cscript|onerror=/i],
  ['Path traversal', /\.\.\/|%2e%2e(%2f|\/)/i],
  ['Sensitive path probe', /\/(\.env|\.git|wp-login\.php|phpmyadmin)/i]
];

function analyze(text, limit = 5) {
  const lines = text.split(/\r?\n/).filter(l => l.trim());
  const fails = {}, alerts = [], flagged = new Set();
  let failed = 0;
  lines.forEach((line, i) => {
    const ip = (line.match(/\b\d{1,3}(\.\d{1,3}){3}\b/) || ['unknown'])[0];
    const add = (type, severity) => alerts.push({ type, severity, ip, line: i + 1, text: line });
    if (/Failed password/.test(line)) {
      failed++;
      fails[ip] = (fails[ip] || 0) + 1;
      if (fails[ip] >= limit && !flagged.has(ip)) { flagged.add(ip); add('Brute force', 'High'); }
    }
    if (/Accepted (password|publickey)/.test(line) && flagged.has(ip)) add('Login after brute force', 'Critical');
    RULES.forEach(([name, re]) => { if (re.test(line)) add(name, name === 'Sensitive path probe' ? 'Medium' : 'High'); });
  });
  return { total: lines.length, failed, alerts };
}
if (typeof module !== 'undefined') module.exports = { analyze };
