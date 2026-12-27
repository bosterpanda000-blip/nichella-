import { useCallback, useEffect, useRef, useState } from 'react';
import { api } from './api.js';
import { useAuth } from './auth.jsx';
import SignIn from './Components/SignIn.jsx';
import SignUp from './Components/SignUp.jsx';
import Dashboard from './Components/Dashboard.jsx';
import Rooms from './Components/Rooms.jsx';
import Reservations from './Components/Reservations.jsx';
import Booking from './Components/Booking.jsx';
import BillModal from './Components/BillModal.jsx';
// requirement pages
import HotelProfile from './Components/HotelProfile.jsx';
import GuestHistory from './Components/guestHistory.jsx';
import PmsStatus from './Components/PmsStatus.jsx';
import GuestFolio from './Components/GuestFolio.jsx';
import RoomTariff from './Components/RoomTariff.jsx';

import './App.css';
import './Pages.css';
import './theme.css';

// [id, label, component] — grouped for the sidebar
const GROUPS = [
  ['Front desk', [
    ['dashboard', 'Today', Dashboard],
    ['rooms', 'Rooms', Rooms],
    ['reservations', 'Reservations', Reservations],
    ['book', 'New booking', Booking]
  ]],
  ['Hotel', [
    ['home', 'Home / Profile', HotelProfile],
    ['history', 'Guest History', GuestHistory]
  ]],
  ['Operations', [
    ['pms', 'PMS & Room Status', PmsStatus],
    ['folio', 'Guest Folio', GuestFolio],
    ['tariff', 'Tariff & Rates', RoomTariff]
  ]]
];
const VIEWS = Object.fromEntries(GROUPS.flatMap(([, items]) => items).map(([id, , C]) => [id, C]));

export default function App() {
  const [view, setView] = useState('dashboard');
  const [rooms, setRooms] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [stats, setStats] = useState(null);
  const [offline, setOffline] = useState(false);
  const [toast, setToast] = useState(null);
  const [billId, setBillId] = useState(null);
  const { user, loading, signout } = useAuth();
  const [authView, setAuthView] = useState('signin');
  const timer = useRef();
const [folioId, setFolioId] = useState('');   // guest chosen from Guest History
const openFolio = id => { setFolioId(id); setView('folio'); };


  const reload = useCallback(async () => {
    try {
      const [r, res, s] = await Promise.all([api.rooms(), api.reservations(), api.stats()]);
      setRooms(Array.isArray(r) ? r : (r.rooms ?? r.data ?? []));
      setReservations(Array.isArray(res) ? res : (res.reservations ?? res.data ?? []));
      setStats(s);
      setOffline(false);
    } catch (e) {
      setOffline(true);
      console.error('API error:', e);
    }
  }, []);

  // load data once the user is signed in (and again after a new sign-in)
  useEffect(() => { if (user) reload(); }, [user, reload]);

  if (loading) return <p className="splash">Loading…</p>;
  if (!user) {
    return authView === 'signin'
      ? <SignIn goSignUp={() => setAuthView('signup')} />
      : <SignUp goSignIn={() => setAuthView('signin')} />;
  }

  const notify = (msg, isError = false) => {
    setToast({ msg, isError });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 3500);
  };
  const shared = {
  rooms, reservations, stats, reload, notify,
  go: setView, openBill: setBillId,
  openFolio, initialId: folioId
};
  const View = VIEWS[view];

  


  return (
    <div className="shell">
      <aside className="side">
        <div className="brand">
          <div className="brand-name">
            <b>Nichella Beach Resort & Spa</b>
            <small>Front desk</small>
          </div>
        </div>
        <nav>
          {GROUPS.map(([label, items]) => (
            <div key={label} style={{ display: 'contents' }}>
              <span className="nav-label">{label}</span>
              {items.map(([id, name]) => (
                <button key={id} className={view === id ? 'on' : ''} onClick={() =>  { if (id !== 'folio') setFolioId('');setView(id)}}>{name}</button>
              ))}
            </div>
          ))}
        </nav>
        <div className="side-user">
          <b>{user.name}</b>
          <small>{user.role}</small>
          <button className="link" onClick={signout}>Sign out</button>
        </div>
      </aside>

      <main className="main" data-view={view}>
        {offline && (
          <div className="banner">
            Can’t reach the server. Start the backend (<code>node index.js</code>) and make sure MongoDB is running, then <button className="link" onClick={reload}>try again</button>.
          </div>
        )}
        <View {...shared} />
      </main>

      {billId && <BillModal id={billId} close={() => setBillId(null)}  reload={reload}/>}
      {toast && <div className={'toast' + (toast.isError ? ' bad' : '')} role="status">{toast.msg}</div>}
    </div>
  );
}