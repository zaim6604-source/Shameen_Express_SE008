import { useEffect, useRef } from 'react';

const LAT = 33.59278151286246;
const LNG = 73.0515290558214;

const info = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
      </svg>
    ),
    label: 'Office Address',
    lines: ['Office No. 7, Pindi Club Building', 'The Mall, Rawalpindi', 'Punjab, Pakistan'],
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.63A2 2 0 012 .92h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.77a16 16 0 006.29 6.29l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
      </svg>
    ),
    label: 'Phone Numbers',
    lines: ['051-5517074', '051-5564480', '0300-8500291'],
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    label: 'License',
    lines: ['License No. 0176 / RWP', 'BEOE — Govt. of Pakistan'],
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
      </svg>
    ),
    label: 'Office Hours',
    lines: ['Mon – Sat: 9:00 AM – 6:00 PM', 'Sunday: Closed'],
  },
];

export default function Contact() {
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (e) => e.forEach(en => { if (en.isIntersecting) en.target.classList.add('show'); }),
      { threshold: 0.1 }
    );
    ref.current?.querySelectorAll('.reveal,.reveal-l,.reveal-r').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=DM+Sans:wght@400;500;600&display=swap');

        /* ── Reveal ── */
        .reveal   { opacity:0;transform:translateY(32px);transition:opacity .7s ease,transform .7s ease; }
        .reveal-l { opacity:0;transform:translateX(-36px);transition:opacity .7s ease,transform .7s ease; }
        .reveal-r { opacity:0;transform:translateX(36px);transition:opacity .7s ease,transform .7s ease; }
        .reveal.show,.reveal-l.show,.reveal-r.show { opacity:1;transform:none; }

        /* ── Section ── */
        .ct-section { background:#f4f8fc; padding:96px 24px; }
        .ct-inner   { max-width:1200px; margin:0 auto; }

        /* ── Chip ── */
        .ct-chip {
          display:inline-flex;align-items:center;gap:8px;
          background:rgba(27,79,114,.09);border:1px solid rgba(27,79,114,.2);
          color:#1B4F72;font-size:12px;font-weight:700;letter-spacing:.08em;
          text-transform:uppercase;padding:6px 16px;border-radius:999px;
          margin-bottom:18px;font-family:'DM Sans',sans-serif;
        }

        /* ── Divider ── */
        .ct-divider { width:48px;height:3px;background:linear-gradient(90deg,#1B4F72,#2E86C1);border-radius:99px;margin:14px auto 0; }

        /* ── Layout ── */
        .ct-layout { display:grid;grid-template-columns:1fr 1.1fr;gap:40px;align-items:start; }
        @media(max-width:900px){ .ct-layout{grid-template-columns:1fr} }

        /* ── Brand card ── */
        .ct-brand-card {
          background:linear-gradient(135deg,#0B1C2E 0%,#0E3251 60%,#1B4F72 100%);
          border-radius:20px;padding:26px 28px;margin-bottom:20px;
          display:flex;align-items:center;gap:16px;
          border:1px solid rgba(46,134,193,.2);
        }
        .ct-brand-logo {
          width:54px;height:54px;border-radius:13px;flex-shrink:0;
          background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.15);
          display:flex;align-items:center;justify-content:center;
        }
        .ct-brand-name {
          font-family:'Playfair Display',serif;font-weight:700;
          font-size:19px;color:#fff;line-height:1.2;
        }
        .ct-brand-sub { font-size:12px;color:rgba(255,255,255,.6);margin-top:4px;font-family:'DM Sans',sans-serif;letter-spacing:.02em; }

        /* ── Info grid ── */
        .ct-info-grid { display:grid;grid-template-columns:1fr 1fr;gap:14px; }
        @media(max-width:480px){ .ct-info-grid{grid-template-columns:1fr} }

        .ct-info-card {
          background:#fff;border:1px solid #dce8f0;border-radius:16px;
          padding:20px;transition:border-color .25s,box-shadow .25s,transform .25s;
          position:relative;overflow:hidden;
        }
        .ct-info-card::before {
          content:'';position:absolute;top:0;left:0;width:3px;height:100%;
          background:linear-gradient(to bottom,#1B4F72,#2E86C1);
          transform:scaleY(0);transform-origin:top;transition:transform .3s;
        }
        .ct-info-card:hover { border-color:#b8d4e8;box-shadow:0 8px 24px rgba(14,50,81,.09);transform:translateY(-2px); }
        .ct-info-card:hover::before { transform:scaleY(1); }

        .ct-info-icon-wrap {
          width:36px;height:36px;border-radius:9px;margin-bottom:12px;
          background:rgba(27,79,114,.08);border:1px solid rgba(27,79,114,.12);
          display:flex;align-items:center;justify-content:center;
          color:#1B4F72;
        }
        .ct-info-label {
          font-size:10px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;
          color:#2E86C1;margin-bottom:8px;font-family:'DM Sans',sans-serif;
        }
        .ct-info-line { font-size:13px;color:#3d5166;line-height:1.65;font-family:'DM Sans',sans-serif; }

        /* ── Social / action row ── */
        .ct-action-row { display:flex;gap:10px;margin-top:20px;flex-wrap:wrap; }
        .ct-action-btn {
          display:flex;align-items:center;gap:8px;padding:11px 18px;
          border-radius:12px;border:1px solid;cursor:pointer;
          font-size:13px;font-weight:600;font-family:'DM Sans',sans-serif;
          text-decoration:none;transition:transform .2s,box-shadow .2s,background .2s;
          white-space:nowrap;
        }
        .ct-action-btn:hover { transform:translateY(-2px);box-shadow:0 6px 16px rgba(14,50,81,.12); }

        /* ── Map side ── */
        .ct-map-wrap { border-radius:22px;overflow:hidden;box-shadow:0 8px 40px rgba(14,50,81,.14);border:4px solid #fff; }

        /* ── Map top badge ── */
        .ct-map-header {
          background:linear-gradient(135deg,#0E3251,#1B4F72);
          padding:16px 22px;display:flex;align-items:center;justify-content:space-between;
        }
        .ct-map-header-title {
          font-family:'Playfair Display',serif;font-weight:700;font-size:15px;color:#fff;
        }
        .ct-map-header-sub { font-size:12px;color:rgba(255,255,255,.6);margin-top:2px;font-family:'DM Sans',sans-serif; }
        .ct-map-open-btn {
          display:inline-flex;align-items:center;gap:6px;
          background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.2);
          color:#fff;font-size:12px;font-weight:600;
          padding:7px 14px;border-radius:8px;text-decoration:none;
          font-family:'DM Sans',sans-serif;transition:background .2s;
          white-space:nowrap;
        }
        .ct-map-open-btn:hover { background:rgba(255,255,255,.2); }
      `}</style>

      <section id="contact" className="ct-section" ref={ref}>
        <div className="ct-inner">

          {/* ── Header ── */}
          <div style={{ textAlign:'center', marginBottom:60 }} className="reveal">
            <div className="ct-chip">
              <span style={{ width:6, height:6, borderRadius:'50%', background:'#2E86C1', display:'inline-block' }}/>
              Find Us
            </div>
            <h2 style={{ fontFamily:"'Playfair Display',serif", fontWeight:700, fontSize:'clamp(30px,4vw,46px)', color:'#0E3251', marginBottom:14 }}>
              Visit Our{' '}
              <span style={{ background:'linear-gradient(135deg,#1B4F72,#2E86C1)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>
                Rawalpindi Office
              </span>
            </h2>
            <p style={{ color:'#5d7a8a', fontSize:16, maxWidth:520, margin:'0 auto', lineHeight:1.75, fontFamily:"'DM Sans',sans-serif" }}>
              Walk-ins are welcome. Our consultants are ready to guide you through the full overseas employment process.
            </p>
            <div className="ct-divider"/>
          </div>

          <div className="ct-layout">

            {/* ── Left: Info ── */}
            <div className="reveal-l">

              {/* Brand card */}
              <div className="ct-brand-card">
                <div className="ct-brand-logo">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#7EC8E3" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 2L11 13"/><path d="M22 2L15 22l-4-9-9-4 20-7z"/>
                  </svg>
                </div>
                <div>
                  <div className="ct-brand-name">Shameem Express</div>
                  <div className="ct-brand-sub">Overseas Employment Agency.</div>
                </div>
              </div>

              {/* Info cards */}
              <div className="ct-info-grid">
                {info.map((item, i) => (
                  <div key={i} className="ct-info-card">
                    <div className="ct-info-icon-wrap">{item.icon}</div>
                    <div className="ct-info-label">{item.label}</div>
                    {item.lines.map((l, j) => (
                      <div key={j} className="ct-info-line">{l}</div>
                    ))}
                  </div>
                ))}
              </div>

              {/* Action buttons */}
              <div className="ct-action-row">
                <a
                  href="https://www.facebook.com/p/Shameem-Express-100064064951936/"
                  target="_blank" rel="noopener noreferrer"
                  className="ct-action-btn"
                  style={{ background:'rgba(24,119,242,.07)', borderColor:'rgba(24,119,242,.25)', color:'#1877F2' }}
                >
                  <svg width="15" height="15" fill="#1877F2" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                  Facebook Page
                </a>
                <a
                  href="https://wa.me/923008500291"
                  target="_blank" rel="noopener noreferrer"
                  className="ct-action-btn"
                  style={{ background:'rgba(37,211,102,.07)', borderColor:'rgba(37,211,102,.25)', color:'#16a34a' }}
                >
                  <svg width="15" height="15" fill="#16a34a" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                  WhatsApp Us
                </a>
                <a
                  href="mailto:uec237@hotmail.com"
                  className="ct-action-btn"
                  style={{ background:'rgba(27,79,114,.07)', borderColor:'rgba(27,79,114,.25)', color:'#1B4F72' }}
                >
                  <svg width="15" height="15" fill="none" stroke="#1B4F72" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                  </svg>
                  Send Email
                </a>
              </div>
            </div>

            {/* ── Right: Map ── */}
            <div className="reveal-r" style={{ transitionDelay:'.15s' }}>
              <div className="ct-map-wrap">
                {/* Styled map header */}
                <div className="ct-map-header">
                  <div>
                    <div className="ct-map-header-title">📍 Pindi Club Building, The Mall</div>
                    <div className="ct-map-header-sub">Rawalpindi, Punjab, Pakistan</div>
                  </div>
                  <a
                    href={`https://www.google.com/maps?q=${LAT},${LNG}`}
                    target="_blank" rel="noreferrer"
                    className="ct-map-open-btn"
                  >
                    Open in Maps
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/>
                    </svg>
                  </a>
                </div>

                <iframe
                  title="Shameem Express Location"
                  src={`https://maps.google.com/maps?q=${LAT},${LNG}&z=16&output=embed`}
                  width="100%"
                  height="460"
                  style={{ display:'block', border:0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}