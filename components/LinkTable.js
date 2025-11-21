import Link from 'next/link';
import { useState } from 'react';

export default function LinkTable({ links, mutate }) {
  const [copied, setCopied] = useState(null);

  async function del(code) {
    if (!confirm('Delete this link?')) return;
    const res = await fetch('/api/links/' + code, { method: 'DELETE' });
    if (res.status === 204) mutate();
  }

  function shortUrl(code) {
    return `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/${code}`;
  }

  async function copy(code) {
    try {
      await navigator.clipboard.writeText(shortUrl(code));
      setCopied(code);
      setTimeout(() => setCopied(null), 1600);
    } catch (e) {
      alert('Copy failed');
    }
  }

  return (
    <table className="links">
      <thead>
        <tr>
          <th>Short</th>
          <th>URL</th>
          <th>Clicks</th>
          <th>Last</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {links.map(l => (
          <tr key={l.code}>
            <td>
              <a className="short" href={`/${l.code}`} target="_blank" rel="noreferrer">/{l.code}</a>
              <button className="icon-btn" onClick={() => copy(l.code)} title="Copy short URL">{copied === l.code ? 'Copied' : 'Copy'}</button>
            </td>
            <td style={{ maxWidth: 420, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{l.targetUrl}</td>
            <td>{l.clicks}</td>
            <td>{l.lastClicked ? new Date(l.lastClicked).toLocaleString() : '—'}</td>
            <td>
              <div className="actions">
                <Link href={`/code/${l.code}`}>Stats</Link>
                <button className="danger" onClick={() => del(l.code)}>Delete</button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
