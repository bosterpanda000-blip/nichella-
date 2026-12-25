import { HERO_IMG, Photo } from './ui.jsx';
import { HOTEL } from '../hotelData.js';

export default function AuthLayout({ title, subtitle, children, footer }) {
  const info = [
    ['Hotel name', HOTEL.name],
    ['Location', HOTEL.location],
    ['Type of hotel', HOTEL.type],
    ['Concept / theme', HOTEL.theme],
    ['Target market', 'Families, couples, international tourists'],
    ['Star rating', `${HOTEL.stars}-star hotel`],
    ['Total rooms', '70 guest rooms']
  ];

  return (
    <>
    <div className="auth">
      <aside className="auth-art">
        <Photo src={HERO_IMG} label="Nichella Beach Resort & Spa" className="auth-img" />
        <div className="auth-shade" />
        <div className="auth-brand">
           <h1 className='auth-left'>Nichella Beach Resort & Spa</h1>
          
        </div>
        <p className="auth-quote">Every key on its hook, every room ready before the guest arrives.</p>
      </aside>
      <main className="auth-panel">
        <div className="auth-card">
          <h1>{title}</h1>
          <p className="auth-sub">{subtitle}</p>
          {children}
          <p className="auth-foot">{footer}</p>
        </div>
      </main>
    </div>
    <footer className="hotel-info">
      <h2>Hotel information</h2>
      <dl>
        {info.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
      </dl>
    </footer>
    </>
  );
}