import { useState } from 'react';
import homeImage from "../assets/hero.jpg"
export const money = n => 'RM ' + Number(n || 0).toLocaleString('en-MY', { maximumFractionDigits: 2 });
export const todayStr = () => new Date().toLocaleDateString('en-CA');
export const addDays = (s, n) => {
  const d = new Date(s + 'T00:00');
  d.setDate(d.getDate() + n);
  return d.toLocaleDateString('en-CA');
};
export const fmtDate = s =>
  new Date(s + 'T00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
export const nightsBetween = (a, b) => Math.round((new Date(b) - new Date(a)) / 864e5);

export const HERO_IMG = homeImage;
const PHOTOS = {
  'Deluxe Garden View': ['garden', 'twin', 'single'],
  'Deluxe Sea View': ['sea'],
  'Premium Ocean View': ['ocean'],
  'Family Suite': ['family'],
  'Honeymoon Suite': ['honeymoon'],
  'Presidential Suite': ['presidential']
};
export const roomPhoto = (type, no) => {
  const list = PHOTOS[type] || PHOTOS['Deluxe Garden View'];
  return `/rooms/${list[Number(no) % list.length]}.jpg`;
};

export function Photo({ src, label, className = '' }) {
  const [failed, setFailed] = useState(false);
  if (failed || !src) {
    return <div className={'photo photo-fallback ' + className} aria-hidden="true"><span>{label}</span></div>;
  }
  return <img className={'photo ' + className} src={src} alt="" loading="lazy" onError={() => setFailed(true)} />;
}

export function StatusChip({ status }) {
  return <span className={'chip chip-' + status.toLowerCase().replace(/\s+/g, '-')}>{status}</span>;
}

export function Empty({ title, hint }) {
  return (
    <div className="empty">
      <strong>{title}</strong>
      <p>{hint}</p>
    </div>
  );
}
