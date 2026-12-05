import net from 'node:net';

export function trustedRateLimitAddress(req, isVercel = process.env.VERCEL === '1') {
  if (!isVercel) return null;
  const chain = String(req.headers['x-forwarded-for'] || '').split(',').map(value => value.trim());
  if (!chain.length) return null;
  const address = chain.at(-1);
  return net.isIP(address) ? address : null;
}
