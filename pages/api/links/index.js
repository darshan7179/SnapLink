import prisma from '../../../lib/prisma';
import { isValidUrl, isValidCode, makeCode } from '../../../lib/utils';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    const links = await prisma.link.findMany({ orderBy: { createdAt: 'desc' } });
    res.json(links);
    return;
  }

  if (req.method === 'POST') {
    const { targetUrl, code: providedCode } = req.body || {};
    if (!targetUrl || !isValidUrl(targetUrl))
      return res.status(400).json({ error: 'Invalid targetUrl' });

    let code = providedCode ? providedCode.trim() : '';

    if (code) {
      if (!isValidCode(code)) return res.status(400).json({ error: 'Invalid code format' });
      const exists = await prisma.link.findUnique({ where: { code } });
      if (exists) return res.status(409).json({ error: 'Code already exists' });
    } else {
      let attempts = 0;
      do {
        code = makeCode();
        attempts++;
      } while (attempts < 5 && await prisma.link.findUnique({ where: { code } }));
      if (await prisma.link.findUnique({ where: { code } }))
        return res.status(500).json({ error: 'Failed to generate unique code' });
    }

    const created = await prisma.link.create({ data: { code, targetUrl } });
    res.status(201).json(created);
    return;
  }

  res.setHeader('Allow', 'GET,POST');
  res.status(405).end('Method Not Allowed');
}
