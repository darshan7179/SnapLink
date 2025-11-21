import { useState } from 'react';
import useSWR from 'swr';
import fetcher from '../utils/fetcher';
import Layout from '../components/Layout';
import LinkForm from '../components/LinkForm';
import LinkTable from '../components/LinkTable';

export default function Dashboard() {
  const { data, error, mutate } = useSWR('/api/links', fetcher);
  const [query, setQuery] = useState('');

  const filtered = (data || []).filter(l => l.code.includes(query) || l.targetUrl.includes(query));

  return (
    <Layout>
      <h1>TinyLink — Dashboard</h1>
      <LinkForm mutate={mutate} />
      <input placeholder="Search..." value={query} onChange={e => setQuery(e.target.value)} />

      {error && <div>Error loading</div>}
      {!data && <div>Loading...</div>}
      {data && <LinkTable links={filtered} mutate={mutate} />}
    </Layout>
  );
}
