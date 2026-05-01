import { useState, useEffect } from 'react';

const links = [
  { label: 'Home',     id: 'home'     },
  { label: 'About',    id: 'about'    },
  { label: 'Services', id: 'services' },
  { label: 'Contact',  id: 'contact'  },
];

export default function Navbar() {
  const [solid,  setSolid]  = useState(false);
  const [open,   setOpen]   = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const fn = () => {
      setSolid(window.scrollY > 50);
      const ids = ['home','about','services','contact','getintouch'];
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (el && window.scrollY >= el.offsetTop - 130) { setActive(ids[i]); break; }
      }
    };
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const go = (id) => { setOpen(false); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=DM+Sans:wght@400;500;600&display=swap');

        .nb-wrap { position:fixed;top:0;left:0;right:0;z-index:9999;transition:background .35s,box-shadow .35s,backdrop-filter .35s; }
        .nb-inner { max-width:1200px;margin:0 auto;padding:0 28px;display:flex;align-items:center;justify-content:space-between;transition:height .3s; }

        .nb-logo { display:flex;align-items:center;gap:13px;background:none;border:none;cursor:pointer; }
        .nb-logo-mark { width:42px;height:42px;border-radius:10px;background:linear-gradient(145deg,#1a3a5c,#0d2340);display:flex;align-items:center;justify-content:center;box-shadow:0 4px 14px rgba(13,35,64,.3),inset 0 1px 0 rgba(255,255,255,.1);flex-shrink:0; }
        .nb-logo-name { font-family:'Playfair Display',serif;font-weight:700;font-size:17px;line-height:1.15;transition:color .3s; }
        .nb-logo-sub  { font-size:10px;font-weight:500;letter-spacing:.08em;color:#c8a550;margin-top:2px;text-transform:uppercase; }

        .nb-links { display:flex;align-items:center;gap:4px; }
        .nb-btn { background:none;border:none;cursor:pointer;font-family:'DM Sans',sans-serif;font-weight:500;font-size:14px;padding:8px 14px;border-radius:8px;transition:color .2s;position:relative; }
        .nb-btn::after { content:'';position:absolute;bottom:4px;left:50%;transform:translateX(-50%);width:0;height:1.5px;border-radius:99px;background:#c8a550;transition:width .25s; }
        .nb-btn:hover::after,.nb-btn.on::after { width:calc(100% - 28px); }

        .nb-cta { display:inline-flex;align-items:center;gap:8px;background:linear-gradient(135deg,#1a3a5c,#0d2340);color:#fff;font-family:'DM Sans',sans-serif;font-weight:600;font-size:13.5px;padding:10px 22px;border-radius:9px;border:none;cursor:pointer;box-shadow:0 4px 16px rgba(13,35,64,.28),inset 0 1px 0 rgba(255,255,255,.1);transition:transform .2s,box-shadow .2s;margin-left:8px; }
        .nb-cta:hover { transform:translateY(-1px);box-shadow:0 8px 26px rgba(13,35,64,.38); }
        .nb-cta svg { transition:transform .2s; }
        .nb-cta:hover svg { transform:translateX(3px); }

        .hbg { background:none;border:none;cursor:pointer;padding:8px;display:none; }
        .hbg-bar { display:block;height:1.5px;border-radius:2px;transition:all .25s; }

        .mob-menu { overflow:hidden;transition:max-height .35s ease,opacity .3s; }
        .mob-menu-inner { padding:12px 20px 20px;display:flex;flex-direction:column;gap:2px; }
        .mob-btn { background:none;border:none;cursor:pointer;text-align:left;padding:12px 16px;border-radius:8px;font-family:'DM Sans',sans-serif;font-weight:500;font-size:15px;transition:background .2s,color .2s; }
        .mob-btn.on { background:rgba(13,35,64,.06);color:#1a3a5c;font-weight:600; }

        @media(max-width:768px){
          .nb-links { display:none !important; }
          .hbg { display:block !important; }
        }
      `}</style>

      <nav
        className="nb-wrap"
        style={{
          background: solid ? 'rgba(255,252,247,0.96)' : 'transparent',
          backdropFilter: solid ? 'blur(14px)' : 'none',
          boxShadow: solid ? '0 1px 0 #e4ddd3, 0 4px 24px rgba(13,35,64,.08)' : 'none',
        }}
      >
        <div className="nb-inner" style={{ height: solid ? 64 : 76 }}>

          {/* Logo */}
          <button onClick={() => go('home')} className="nb-logo">
            <div className="nb-logo-mark">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#c8a550" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
              </svg>
            </div>
            <div style={{ textAlign: 'left' }}>
              <div className="nb-logo-name" style={{ color: solid ? '#0d2340' : '#fff' }}>Continental Travels</div>
              <div className="nb-logo-sub">Lahore</div>
            </div>
          </button>

          {/* Desktop nav */}
          <div className="nb-links">
            {links.map(l => (
              <button
                key={l.id}
                onClick={() => go(l.id)}
                className={`nb-btn ${active === l.id ? 'on' : ''}`}
                style={{ color: solid ? (active === l.id ? '#1a3a5c' : '#6b6155') : (active === l.id ? '#c8a550' : 'rgba(255,255,255,.82)') }}
              >{l.label}</button>
            ))}
            <button className="nb-cta" onClick={() => go('getintouch')}>
              Get In Touch
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </button>
          </div>

          {/* Hamburger */}
          <button className="hbg" onClick={() => setOpen(!open)} aria-label="Menu">
            <span className="hbg-bar" style={{ width:24, background: solid?'#0d2340':'#fff', transform: open?'rotate(45deg) translate(4.5px,4.5px)':'none' }}/>
            <span className="hbg-bar" style={{ width: open?0:17, background:'#c8a550', margin:'5px 0', opacity: open?0:1 }}/>
            <span className="hbg-bar" style={{ width:24, background: solid?'#0d2340':'#fff', transform: open?'rotate(-45deg) translate(4.5px,-4.5px)':'none' }}/>
          </button>
        </div>

        {/* Mobile dropdown */}
        <div
          className="mob-menu"
          style={{
            maxHeight: open ? 360 : 0,
            opacity: open ? 1 : 0,
            background: 'rgba(255,252,247,0.97)',
            backdropFilter: 'blur(14px)',
            borderTop: open ? '1px solid #e8e1d6' : 'none',
            boxShadow: open ? '0 8px 30px rgba(13,35,64,.1)' : 'none',
          }}
        >
          <div className="mob-menu-inner">
            {links.map(l => (
              <button key={l.id} onClick={() => go(l.id)}
                className={`mob-btn ${active === l.id ? 'on' : ''}`}
                style={{ color: active === l.id ? '#1a3a5c' : '#4a3f35' }}
              >{l.label}</button>
            ))}
            <button onClick={() => go('getintouch')} className="nb-cta" style={{ marginTop:8, justifyContent:'center', borderRadius:9 }}>
              Get In Touch
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}