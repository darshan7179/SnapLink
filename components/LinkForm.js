import { useState } from 'react';

export default function LinkForm({ mutate }) {
  const [targetUrl, setTargetUrl] = useState('');
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState(null);

  async function submit(e) {
    e.preventDefault();
    setMsg(null);
    setLoading(true);

    try {
      const res = await fetch('/api/links', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ targetUrl, code: code || undefined })
      });

      if (res.status === 201) {
        setTargetUrl('');
        setCode('');
        mutate();
        setMsg({ type: 'success', text: 'Created' });
      } else if (res.status === 409) {
        setMsg({ type: 'error', text: 'Code exists' });
      } else {
        const body = await res.json().catch(() => ({}));
        setMsg({ type: 'error', text: body.error || 'Failed to create' });
      }
    } catch (err) {
      setMsg({ type: 'error', text: err.message || 'Network error' });
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={submit} className="link-form">
      <input
        type="text"
        value={targetUrl}
        required
        placeholder="https://example.com/very/long/url"
        onChange={e => setTargetUrl(e.target.value)}
      />

      <input
        type="text"
        value={code}
        placeholder="custom (optional)"
        onChange={e => setCode(e.target.value)}
        className="small"
      />

      <div>
        <button disabled={loading}>{loading ? 'Creating...' : 'Create'}</button>
      </div>

      <div style={{ gridColumn: '1 / -1', marginTop: 8 }}>
        {msg && <div className={msg.type === 'error' ? 'error' : 'success'}>{msg.text}</div>}
      </div>
    </form>
  );
}
