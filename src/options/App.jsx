import { useEffect, useState } from 'react';
import defaultMethods from '@utils/defaultMethods';
import Checkbox from './components/Checkbox';
import pkgJson from '../../package.json';

export default function App() {
  const [methods, setMethods] = useState(defaultMethods);
  const [enabled, setEnabled] = useState(false);
  const [busy, setBusy] = useState(true);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([chrome.storage.local.get('allowedMethods'), chrome.runtime.sendMessage({ action: 'ACCESSO_GET_STATE' })])
      .then(([stored, state]) => {
        if (state?.error) throw new Error(state.error);
        if (Array.isArray(stored.allowedMethods)) setMethods(stored.allowedMethods);
        setEnabled(Boolean(state?.enabled));
      })
      .catch(() => setError('Could not load Accesso. Please try again.'))
      .finally(() => setBusy(false));
  }, []);

  async function toggle() {
    setBusy(true); setError('');
    try {
      const state = await chrome.runtime.sendMessage({ action: 'ACCESSO_SET_STATE', enabled: !enabled });
      if (!state || state.error) throw new Error(state?.error);
      setEnabled(state.enabled);
    } catch { setError('Could not update Accesso. Please try again.'); }
    finally { setBusy(false); }
  }

  async function save(nextMethods, label) {
    setError('');
    try {
      await chrome.storage.local.set({ allowedMethods: nextMethods });
      setMethods(nextMethods); setMessage(label);
    } catch { setError('Could not save your settings.'); }
  }

  return <main className="options__wrapper">
    <header className="app-header"><strong>accesso</strong><span lang="ja" aria-label="アクセッソ">{Array.from("アクセッソ", (character, index) => <span className="kana-character" aria-hidden="true" style={{ "--kana-index": index }} key={index}>{character}</span>)}</span></header>
    <p className="eyebrow">Cross-origin requests</p><h1>Open the way.</h1>
    <p className="intro">Adjust CORS response headers while testing in your browser.</p>
    <div className="status"><div><strong>Accesso</strong><small>{enabled ? 'Enabled in this browser' : 'Disabled'}</small></div><span className={`dot ${enabled ? 'active' : ''}`} aria-hidden="true" /></div>
    <button className="primary" type="button" onClick={toggle} disabled={busy}>{enabled ? 'Disable Accesso' : 'Enable Accesso'}</button>
    <section className="methods"><h2>Allowed methods</h2><p>Select the methods to include in responses.</p>
      <div className="methods__list">{defaultMethods.map(method => <Checkbox key={method} value={method} label={method} checked={methods.includes(method)} onChange={() => { setMessage(''); setMethods(previous => previous.includes(method) ? previous.filter(item => item !== method) : [...previous, method]); }} />)}</div>
    </section>
    <div className="actions"><button className="primary" type="button" onClick={() => save(methods, 'Settings saved.')}>Save changes</button><button className="secondary" type="button" onClick={() => save(defaultMethods, 'Defaults restored.')}>Restore defaults</button></div>
    <p className="feedback" role="status" aria-live="polite">{error || message}</p>
    <footer>v{pkgJson.version}</footer>
  </main>;
}
