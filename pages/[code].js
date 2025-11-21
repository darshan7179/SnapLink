import prisma from '../lib/prisma';
import { isValidCode } from '../lib/utils';

export async function getServerSideProps({ params }) {
  const { code } = params;

  if (!isValidCode(code)) return { notFound: true };

  const link = await prisma.link.findUnique({ where: { code } });
  if (!link) return { notFound: true };

  await prisma.link.update({
    where: { code },
    data: { clicks: { increment: 1 }, lastClicked: new Date() }
  });

  return {
    redirect: {
      destination: link.targetUrl,
      permanent: false
    }
  };
}

export default function RedirectPage() {
  return null;
}
