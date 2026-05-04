const quickLinks = [
  { l:'Home',         id:'home'       },
  { l:'About Us',     id:'about'      },
  { l:'Our Services', id:'services'   },
  { l:'Contact',      id:'contact'    },
  { l:'Apply Now',    id:'getintouch' },
];

const serviceLinks = [
  'Overseas Placements',
  'Visa & Documentation',
  'Manpower Recruitment',
  'Employer Solutions',
];

const phones = ['051-5517074', '051-5564480', '0300-8500291'];

const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior:'smooth' });

export default function Footer() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=DM+Sans:wght@400;500;600&display=swap');

        /* ── Base ── */
        .ft { background:#060E18; color:#fff; font-family:'DM Sans',sans-serif; }

        /* ── CTA strip ── */
        .ft-top {
          background:linear-gradient(135deg,#0E3251 0%,#1B4F72 60%,#21618C 100%);
          border-bottom:1px solid rgba(46,134,193,.2);
        }
        .ft-top-inner {
          max-width:1200px;margin:0 auto;padding:44px 24px;
          display:grid;grid-template-columns:1fr auto;
          align-items:center;gap:24px;
        }
        @media(max-width:640px){ .ft-top-inner{grid-template-columns:1fr;text-align:center} }

        .ft-top-title {
          font-family:'Playfair Display',serif;font-weight:700;
          font-size:clamp(18px,2.5vw,24px);color:#fff;margin-bottom:6px;
        }
        .ft-top-sub { font-size:14px;color:rgba(255,255,255,.65); }

        .ft-top-btn {
          display:inline-flex;align-items:center;gap:8px;
          background:#fff;color:#0E3251;
          font-family:'DM Sans',sans-serif;font-weight:700;font-size:14px;
          padding:13px 26px;border-radius:12px;border:none;cursor:pointer;
          white-space:nowrap;text-decoration:none;
          transition:transform .2s,box-shadow .2s,background .2s;
        }
        .ft-top-btn:hover { transform:translateY(-2px);box-shadow:0 8px 28px rgba(0,0,0,.25);background:#f0f8ff; }
        .ft-top-btn svg { transition:transform .2s; }
        .ft-top-btn:hover svg { transform:translateX(3px); }

        /* ── Body grid ── */
        .ft-body {
          max-width:1200px;margin:0 auto;padding:60px 24px 48px;
          display:grid;grid-template-columns:1.7fr 1fr 1fr 1.3fr;gap:40px;
        }
        @media(max-width:900px){ .ft-body{grid-template-columns:1fr 1fr;gap:32px} }
        @media(max-width:560px){ .ft-body{grid-template-columns:1fr} }

        /* ── Column title ── */
        .ft-col-title {
          font-size:10px;font-weight:700;letter-spacing:.15em;text-transform:uppercase;
          color:rgba(255,255,255,.35);margin-bottom:20px;
          display:flex;align-items:center;gap:8px;
        }
        .ft-col-title::before {
          content:'';width:18px;height:2px;border-radius:99px;
          background:linear-gradient(90deg,#1B4F72,#2E86C1);flex-shrink:0;
        }

        /* ── Links ── */
        .ft-link {
          display:flex;align-items:center;gap:7px;
          color:rgba(255,255,255,.45);font-size:14px;
          margin-bottom:10px;cursor:pointer;background:none;border:none;
          text-align:left;padding:0;transition:color .2s;
          font-family:'DM Sans',sans-serif;
        }
        .ft-link::before {
          content:'';width:4px;height:4px;border-radius:50%;
          background:#2E86C1;opacity:0;flex-shrink:0;
          transition:opacity .2s;
        }
        .ft-link:hover { color:#7EC8E3; }
        .ft-link:hover::before { opacity:1; }

        .ft-phone-link {
          display:block;color:rgba(255,255,255,.45);font-size:13px;
          margin-bottom:7px;text-decoration:none;transition:color .2s;
        }
        .ft-phone-link:hover { color:#7EC8E3; }

        /* ── Brand area ── */
        .ft-logo { display:flex;align-items:center;gap:13px;margin-bottom:20px; }
        .ft-logo-mark {
          width:46px;height:46px;border-radius:12px;flex-shrink:0;
          background:linear-gradient(145deg,#1B4F72,#0E3251);
          display:flex;align-items:center;justify-content:center;
          box-shadow:0 4px 16px rgba(14,50,81,.4),inset 0 1px 0 rgba(255,255,255,.1);
          border:1px solid rgba(255,255,255,.08);
        }
        .ft-logo-name {
          font-family:'Playfair Display',serif;font-weight:700;
          font-size:16px;color:#fff;line-height:1.2;
        }
        .ft-logo-sub { font-size:11px;font-weight:600;color:#2E86C1;letter-spacing:.08em;margin-top:3px; }

        .ft-tagline { font-size:14px;color:rgba(255,255,255,.45);line-height:1.85;margin-bottom:20px; }

        /* License pill */
        .ft-lic {
          display:inline-flex;align-items:center;gap:8px;
          background:rgba(27,79,114,.3);border:1px solid rgba(46,134,193,.25);
          border-radius:10px;padding:9px 14px;margin-bottom:20px;
        }
        .ft-lic-text { font-size:13px;font-weight:600;color:#7EC8E3; }

        /* Social icons */
        .ft-soc { display:flex;gap:10px; }
        .ft-soc-btn {
          width:38px;height:38px;border-radius:10px;
          border:1px solid rgba(255,255,255,.1);
          display:flex;align-items:center;justify-content:center;
          text-decoration:none;transition:border-color .2s,transform .2s,background .2s;
        }
        .ft-soc-btn:hover { border-color:rgba(46,134,193,.5);transform:translateY(-2px); }

        /* Address */
        .ft-addr { font-size:13px;line-height:1.9;color:rgba(255,255,255,.45); }

        /* ── Bottom bar ── */
        .ft-bottom { border-top:1px solid rgba(255,255,255,.06);padding:20px 24px; }
        .ft-bottom-inner {
          max-width:1200px;margin:0 auto;
          display:flex;align-items:center;justify-content:space-between;
          flex-wrap:wrap;gap:10px;
        }
        .ft-bottom-copy { font-size:13px;color:rgba(255,255,255,.25); }
        .ft-bottom-lic  { font-size:13px;color:rgba(46,134,193,.6); }
      `}</style>

      <footer className="ft">

        {/* ── CTA Strip ── */}
        <div className="ft-top">
          <div className="ft-top-inner">
            <div>
              <div className="ft-top-title">Take the First Step Towards Working Abroad</div>
              <div className="ft-top-sub">Our team is ready to guide you — from application to departure.</div>
            </div>
            <button className="ft-top-btn" onClick={() => go('getintouch')}>
              Apply Now
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>
          </div>
        </div>

        {/* ── Body ── */}
        <div className="ft-body">

          {/* Brand column */}
          <div>
            <div className="ft-logo">
              <div className="ft-logo-mark">
                <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#7EC8E3" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 2L11 13"/><path d="M22 2L15 22l-4-9-9-4 20-7z"/>
                </svg>
              </div>
              <div>
                <div className="ft-logo-name">Shameem Express</div>
                <div className="ft-logo-sub">Overseas Employment</div>
              </div>
            </div>

            <p className="ft-tagline">
              A BEOE-registered overseas recruiting agency in Rawalpindi, placing skilled Pakistani professionals with trusted employers across the Gulf and beyond.
            </p>

            <div className="ft-lic">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#7EC8E3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
              <span className="ft-lic-text">License No. 0176 / RWP · Agency Code SE008</span>
            </div>

            <div className="ft-soc">
              <a href="https://www.facebook.com/p/Shameem-Express-100064064951936/" target="_blank" rel="noopener noreferrer"
                className="ft-soc-btn" style={{ background:'rgba(24,119,242,.12)' }} aria-label="Facebook">
                <svg width="15" height="15" fill="#1877F2" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a href="https://wa.me/923008500291" target="_blank" rel="noopener noreferrer"
                className="ft-soc-btn" style={{ background:'rgba(37,211,102,.1)' }} aria-label="WhatsApp">
                <svg width="15" height="15" fill="#25D366" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
              </a>
              <a href="mailto:uec237@hotmail.com"
                className="ft-soc-btn" style={{ background:'rgba(27,79,114,.2)' }} aria-label="Email">
                <svg width="15" height="15" fill="none" stroke="#2E86C1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <div className="ft-col-title">Quick Links</div>
            {quickLinks.map(({ l, id }) => (
              <button key={id} className="ft-link" onClick={() => go(id)}>{l}</button>
            ))}
          </div>

          {/* Services */}
          <div>
            <div className="ft-col-title">Our Services</div>
            {serviceLinks.map(s => (
              <button key={s} className="ft-link" onClick={() => go('services')}>{s}</button>
            ))}
          </div>

          {/* Contact info */}
          <div>
            <div className="ft-col-title">Contact Info</div>
            <p className="ft-addr" style={{ marginBottom:18 }}>
              Office No. 7, Pindi Club Building<br/>
              The Mall, Rawalpindi<br/>
              Punjab, Pakistan
            </p>

            <div style={{ marginBottom:7, fontSize:11, fontWeight:700, letterSpacing:'.08em', textTransform:'uppercase', color:'rgba(255,255,255,.28)' }}>
              Phone
            </div>
            {phones.map(p => (
              <a key={p} href={`tel:${p.replace(/[-\s]/g,'')}`} className="ft-phone-link">{p}</a>
            ))}

            <div style={{ marginTop:14 }}>
              <a
                href="mailto:uec237@hotmail.com"
                style={{ color:'rgba(255,255,255,.4)', textDecoration:'none', fontSize:13, transition:'color .2s' }}
                onMouseEnter={e => e.currentTarget.style.color='#7EC8E3'}
                onMouseLeave={e => e.currentTarget.style.color='rgba(255,255,255,.4)'}
              >
                uec237@hotmail.com
              </a>
            </div>

            <div style={{ marginTop:12, fontSize:12, color:'rgba(255,255,255,.28)', lineHeight:1.7 }}>
              Mon – Sat: 9:00 AM – 6:00 PM<br/>
              Sunday: Closed
            </div>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div className="ft-bottom">
          <div className="ft-bottom-inner">
            <span className="ft-bottom-copy">
              © {new Date().getFullYear()} Shameem Express. All rights reserved.
            </span>
            <span className="ft-bottom-lic">
              BEOE Licensed · 0176 / RWP · Rawalpindi, Punjab, Pakistan
            </span>
          </div>
        </div>

      </footer>
    </>
  );
}