'use client';
import { useEffect, useState } from 'react';
import { SITES, CLOUDINARY } from '@/lib/data';
import { GALLERY_TAG, GALLERY_CATEGORIES, slug, optimize } from '@/lib/images';

// Browser -> Cloudinary direct upload using an UNSIGNED upload preset (no API secret in the app).
// Set a passcode here to enable the browser based upload page.
const PASS = '';

export default function Upload() {
  const [ok, setOk] = useState(false);
  const [pw, setPw] = useState('');
  const [kind, setKind] = useState('site');
  const [siteId, setSiteId] = useState(SITES[0].id);
  const [category, setCategory] = useState(GALLERY_CATEGORIES[0]);
  const [caption, setCaption] = useState('');
  const [file, setFile] = useState(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const [done, setDone] = useState([]);

  useEffect(() => { if (PASS && sessionStorage.getItem('upl') === '1') setOk(true); }, []);
  const ready = CLOUDINARY.cloudName && CLOUDINARY.uploadPreset;

  async function submit(e) {
    e.preventDefault();
    if (!file) return setMsg('Choose an image first.');
    if (!/^image\/(jpe?g|png|webp|avif)$/.test(file.type)) return setMsg('Use a JPG, PNG, WebP or AVIF image.');
    if (file.size > 8 * 1024 * 1024) return setMsg('Image must be under 8 MB.');
    setBusy(true); setMsg('');
    const publicId = kind === 'site'
      ? `${CLOUDINARY.siteFolder}/${siteId}`
      : `bihar-tour/gallery/${slug(category)}__${slug(caption) || 'photo'}_${Math.random().toString(36).slice(2, 6)}`;
    const fd = new FormData();
    fd.append('file', file);
    fd.append('upload_preset', CLOUDINARY.uploadPreset);
    fd.append('public_id', publicId);
    if (kind === 'gallery') fd.append('tags', GALLERY_TAG);
    try {
      const r = await fetch(`https://api.cloudinary.com/v1_1/${CLOUDINARY.cloudName}/image/upload`, { method: 'POST', body: fd });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error?.message || 'Upload failed');
      setDone((x) => [{ url: d.secure_url, label: kind === 'site' ? SITES.find((s) => s.id === siteId).name : caption || 'Gallery photo' }, ...x]);
      setMsg('Uploaded ✔  (it can take a few minutes to appear on the site)');
      setFile(null); setCaption(''); e.target.reset();
    } catch (er) {
      setMsg(/already exists/i.test(er.message) ? 'This spot already has an image. Delete it in the Cloudinary Media Library first, then upload again.' : er.message);
    }
    setBusy(false);
  }

  if (!PASS || !ready)
    return (
      <section className="section">
        <h1 className="h2">Image upload is off</h1>
        <p className="mt-4 max-w-xl opacity-75">To enable uploads, set the Cloudinary cloud name and unsigned upload preset in <code>lib/data.js</code>, then set a passcode in <code>app/upload/page.js</code>.</p>
      </section>
    );

  if (!ok)
    return (
      <form onSubmit={(e) => { e.preventDefault(); if (pw === PASS) { sessionStorage.setItem('upl', '1'); setOk(true); } else setMsg('Wrong passcode'); }}
        className="glass-strong mx-auto mt-24 max-w-sm space-y-4 rounded-3xl p-8">
        <h1 className="font-display text-2xl">Upload images</h1>
        <input type="password" className="input" placeholder="Passcode" value={pw} onChange={(e) => setPw(e.target.value)} />
        {msg && <p className="text-sm text-red-300">{msg}</p>}
        <button className="btn-gold w-full">Continue</button>
      </form>
    );

  return (
    <section className="section">
      <h1 className="h2">Upload images to Cloudinary</h1>
      <form onSubmit={submit} className="glass-strong mt-8 grid max-w-2xl gap-4 rounded-3xl p-6 sm:grid-cols-2">
        <select className="input" value={kind} onChange={(e) => setKind(e.target.value)}>
          <option value="site">Tourist-spot hover image</option>
          <option value="gallery">Gallery photo</option>
        </select>
        {kind === 'site' ? (
          <select className="input" value={siteId} onChange={(e) => setSiteId(e.target.value)}>
            {SITES.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
        ) : (
          <select className="input" value={category} onChange={(e) => setCategory(e.target.value)}>
            {GALLERY_CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        )}
        {kind === 'gallery' && <input className="input sm:col-span-2" placeholder="Caption" value={caption} onChange={(e) => setCaption(e.target.value)} />}
        <input className="input sm:col-span-2" type="file" accept="image/jpeg,image/png,image/webp,image/avif" onChange={(e) => setFile(e.target.files[0] || null)} />
        <button disabled={busy} className="btn-gold sm:col-span-2 disabled:opacity-60">{busy ? 'Uploading…' : 'Upload'}</button>
        {msg && <p className="text-sm sm:col-span-2">{msg}</p>}
      </form>
      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        {done.map((d, i) => (
          <div key={i} className="glass overflow-hidden rounded-2xl">
            <img src={optimize(d.url, 400)} alt={d.label} className="h-32 w-full object-cover" />
            <p className="truncate p-2 text-xs">{d.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
