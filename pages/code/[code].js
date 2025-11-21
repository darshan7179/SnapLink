import useSWR from 'swr';
import fetcher from '../../utils/fetcher';
import Layout from '../../components/Layout';

export default function CodeStats({ initialData, code }) {
  const { data, error } = useSWR(() => `/api/links/${code}`, fetcher, { fallbackData: initialData });

  if (error) return <Layout>Error loading</Layout>;
  if (!data) return <Layout>Loading...</Layout>;

  return (
    <Layout>
      <h1>Stats for {data.code}</h1>
      <p>Target: <a href={data.targetUrl} target="_blank">{data.targetUrl}</a></p>
      <p>Total clicks: {data.clicks}</p>
      <p>Last clicked: {data.lastClicked ? new Date(data.lastClicked).toLocaleString() : 'Never'}</p>
    </Layout>
  );
}

export async function getServerSideProps({ params }) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/links/${params.code}`);
  if (res.status === 404) return { notFound: true };
  const initialData = await res.json();

  return { props: { initialData, code: params.code } };
}
