import { useEffect, useRef } from 'react';

const LAT = 31.562539029748574;
const LNG = 74.3399585;

const info = [
  {
    icon: '📍',
    label: 'Office Address',
    lines: ['11-A, Nouman Centre', 'Durand Road, Lahore', 'Punjab, Pakistan'],
  },
  {
    icon: '📞',
    label: 'Phone Numbers',
    lines: ['042-36364070', '042-36293053', '0300-2488192'],
  },
  {
    icon: '🏛️',
    label: 'License',
    lines: ['License No. 0114 / LHR', 'Govt. of Pakistan Certified'],
  },
  {
    icon: '🕐',
    label: 'Office Hours',
    lines: ['Mon – Sat: 9:00 AM – 6:00 PM', 'Sunday: By Appointment'],
  },
];

export default function Contact() {
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (e) => e.forEach(en => { if(en.isIntersecting) en.target.classList.add('show'); }),
      { threshold: 0.1 }
    );
    ref.current?.querySelectorAll('.reveal,.reveal-l,.reveal-r').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <style>{`
        .ct-section { background:#f8fafc; padding:96px 24px; }
        .ct-inner { max-width:1200px; margin:0 auto; }
        .ct-chip { display:inline-flex;align-items:center;gap:8px;background:rgba(167,139,250,.12);border:1px solid rgba(167,139,250,.3);color:#a78bfa;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;padding:6px 16px;border-radius:999px;margin-bottom:18px; }
        .ct-title { font-family:'Syne',sans-serif;font-weight:800;font-size:clamp(30px,4vw,46px);color:#0f172a;margin-bottom:16px; }
        .ct-layout { display:grid;grid-template-columns:1fr 1fr;gap:40px;align-items:start; }
        @media(max-width:900px){ .ct-layout{grid-template-columns:1fr} }
        .ct-company-card { background:linear-gradient(135deg,#6366f1,#8b5cf6);border-radius:20px;padding:28px;margin-bottom:20px;display:flex;align-items:center;gap:16px; }
        .ct-company-logo { width:56px;height:56px;border-radius:14px;background:rgba(255,255,255,.15);display:flex;align-items:center;justify-content:center;flex-shrink:0; }
        .ct-company-name { font-family:'Syne',sans-serif;font-weight:800;font-size:20px;color:#fff; }
        .ct-company-lic  { font-size:13px;color:rgba(255,255,255,.7);margin-top:3px; }
        .ct-info-grid { display:grid;grid-template-columns:1fr 1fr;gap:14px; }
        @media(max-width:480px){ .ct-info-grid{grid-template-columns:1fr} }
        .ct-info-card { background:#fff;border:1px solid #e2e8f0;border-radius:16px;padding:20px;transition:border-color .25s,box-shadow .25s; }
        .ct-info-card:hover { border-color:rgba(99,102,241,.3);box-shadow:0 8px 24px rgba(15,23,42,.08); }
        .ct-info-icon { font-size:22px;margin-bottom:8px;display:block; }
        .ct-info-label { font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#6366f1;margin-bottom:8px; }
        .ct-info-line  { font-size:13px;color:#475569;line-height:1.6; }
        .ct-social-row { display:flex;gap:10px;margin-top:20px;flex-wrap:wrap; }
        .ct-soc-btn { display:flex;align-items:center;gap:8px;padding:11px 18px;border-radius:12px;border:1px solid;cursor:pointer;font-size:13px;font-weight:600;font-family:'Inter',sans-serif;text-decoration:none;transition:transform .2s,box-shadow .2s; }
        .ct-soc-btn:hover { transform:translateY(-2px); }
        .ct-map { border-radius:20px;overflow:hidden;border:1px solid #e2e8f0;box-shadow:0 4px 24px rgba(15,23,42,.08);position:relative; }
        .ct-map-badge { position:absolute;top:14px;left:14px;z-index:10;background:rgba(255,255,255,.95);backdrop-filter:blur(8px);padding:8px 14px;border-radius:10px;font-size:13px;font-weight:600;color:#0f172a;display:flex;align-items:center;gap:6px;box-shadow:0 2px 12px rgba(15,23,42,.12); }
      `}</style>

      <section id="contact" className="ct-section" ref={ref}>
        <div className="ct-inner">

          {/* Header */}
          <div style={{textAlign:'center',marginBottom:60}} className="reveal">
            <div className="ct-chip">
              <span style={{width:6,height:6,borderRadius:'50%',background:'#a78bfa',display:'inline-block'}}/>
              Find Us
            </div>
            <h2 className="ct-title">
              Visit Our{' '}
              <span className="grad-text">Lahore Office</span>
            </h2>
            <p style={{color:'#64748b',fontSize:16,maxWidth:540,margin:'0 auto',lineHeight:1.7}}>
              Walk-ins welcome. Our team is ready to guide you through every step of your overseas employment journey.
            </p>
          </div>

          <div className="ct-layout">

            {/* Left: info */}
            <div className="reveal-l">
              <div className="ct-company-card">
                <div className="ct-company-logo">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"/>
                    <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
                  </svg>
                </div>
                <div>
                  <div className="ct-company-name">Continental Travels</div>
                  <div className="ct-company-lic">License No. 0114 / LHR · Est. 1995</div>
                </div>
              </div>

              <div className="ct-info-grid">
                {info.map((item,i) => (
                  <div key={i} className="ct-info-card">
                    <span className="ct-info-icon">{item.icon}</span>
                    <div className="ct-info-label">{item.label}</div>
                    {item.lines.map((l,j) => <div key={j} className="ct-info-line">{l}</div>)}
                  </div>
                ))}
              </div>

              <div className="ct-social-row">
                <a
                  href="https://www.facebook.com/p/Continental-Travels-100064037250337/"
                  target="_blank" rel="noopener noreferrer"
                  className="ct-soc-btn"
                  style={{background:'rgba(24,119,242,.07)',borderColor:'rgba(24,119,242,.25)',color:'#1877F2'}}
                >
                  <svg width="16" height="16" fill="#1877F2" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                  Follow on Facebook
                </a>
                <a
                  href="https://wa.me/923002488192"
                  target="_blank" rel="noopener noreferrer"
                  className="ct-soc-btn"
                  style={{background:'rgba(37,211,102,.07)',borderColor:'rgba(37,211,102,.25)',color:'#16a34a'}}
                >
                  <svg width="16" height="16" fill="#16a34a" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
                  WhatsApp Us
                </a>
                <button
                  className="ct-soc-btn"
                  style={{background:'rgba(99,102,241,.07)',borderColor:'rgba(99,102,241,.25)',color:'#6366f1'}}
                  onClick={() => document.getElementById('getintouch')?.scrollIntoView({behavior:'smooth'})}
                >
                  Send Enquiry →
                </button>
              </div>
            </div>

            {/* Right: map */}
            <div className="reveal-r" style={{transitionDelay:'.15s'}}>
              <div className="ct-map">
                <div className="ct-map-badge">
                  <span style={{fontSize:16}}>📍</span>
                  Durand Road, Lahore
                </div>
                <iframe
                  title="Continental Travels Location"
                  src={`https://maps.google.com/maps?q=${LAT},${LNG}&z=16&output=embed`}
                  width="100%" height="500"
                  style={{display:'block',border:0}}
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