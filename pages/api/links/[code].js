import prisma from '../../../lib/prisma';
import { isValidCode } from '../../../lib/utils';

export default async function handler(req, res) {
  const { code } = req.query;

  if (!code || !isValidCode(code)) return res.status(400).json({ error: 'Invalid code' });

  if (req.method === 'GET') {
    const link = await prisma.link.findUnique({ where: { code } });
    if (!link) return res.status(404).json({ error: 'Not found' });
    res.json(link);
    return;
  }

  if (req.method === 'DELETE') {
    const link = await prisma.link.findUnique({ where: { code } });
    if (!link) return res.status(404).json({ error: 'Not found' });
    await prisma.link.delete({ where: { code } });
    res.status(204).end();
    return;
  }

  res.setHeader('Allow', 'GET,DELETE');
  res.status(405).end('Method NotAllowed');
}
