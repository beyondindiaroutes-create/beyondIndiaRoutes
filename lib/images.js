'use client';
import { useEffect, useState } from 'react';
import { CLOUDINARY } from './data';

export const GALLERY_TAG = 'bihar-gallery';
export const GALLERY_CATEGORIES = ['Bodh Gaya', 'Rajgir', 'Nalanda', 'Stay', 'Travel'];
export const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);

// Cloudinary delivery optimisation: automatic format + quality + max width.
export const optimize = (url, w = 800) =>
  url && url.includes('/upload/') ? url.replace('/upload/', `/upload/f_auto,q_auto,w_${w}/`) : url;

const base = () => (CLOUDINARY.cloudName ? `https://res.cloudinary.com/${CLOUDINARY.cloudName}/image/upload/` : '');

const human = (t) => {
  const x = t.replace(/-/g, ' ').trim();
  return x.charAt(0).toUpperCase() + x.slice(1);
};

// Gallery uploads are named  bihar-tour/gallery/<category>__<caption>_<rand>  so the caption/category
// can be read back from the public ID (no database needed).
function fromResource(r) {
  const name = r.public_id.split('/').pop();
  const [cat, rest = ''] = name.split('__');
  const cap = rest.replace(/_[a-z0-9]{4}$/, '');
  return {
    url: `${base()}v${r.version}/${r.public_id}.${r.format}`,
    caption: human(cap) || 'Photo',
    category: GALLERY_CATEGORIES.find((c) => slug(c) === cat) || 'Bodh Gaya',
  };
}

// One shared request for the whole page. Needs "Resource list" enabled in Cloudinary (see README);
// if it isn't, the site simply shows the manual list + built-in photos.
let remote = null;
export const loadGallery = (force = false) => {
  if (!CLOUDINARY.cloudName) return Promise.resolve([]);
  if (!remote || force)
    remote = fetch(`https://res.cloudinary.com/${CLOUDINARY.cloudName}/image/list/${GALLERY_TAG}.json`)
      .then((r) => (r.ok ? r.json() : { resources: [] }))
      .then((d) => (d.resources || []).map(fromResource))
      .catch(() => []);
  return remote;
};

export function useImages() {
  const b = base();
  const [fromCloud, setFromCloud] = useState([]);
  useEffect(() => {
    let live = true;
    loadGallery().then((d) => live && setFromCloud(d));
    return () => { live = false; };
  }, []);

  const siteImg = (id) => (b ? optimize(`${b}${CLOUDINARY.siteFolder}/${id}`, 600) : null);
  const manual = b ? CLOUDINARY.gallery.map((g) => ({ url: `${b}${g.id}`, caption: g.caption, category: g.category })) : [];
  return { siteImg, gallery: [...fromCloud, ...manual] };
}
