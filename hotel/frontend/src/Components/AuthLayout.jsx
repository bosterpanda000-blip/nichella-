import { HERO_IMG, Photo } from './ui.jsx';

export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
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
  );
}