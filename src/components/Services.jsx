import { useEffect, useRef } from 'react';

const services = [
  {
    icon: '🌐',
    color: '#1B4F72',
    accent: '#2E86C1',
    bg: 'rgba(27,79,114,.08)',
    title: 'Overseas Placements',
    sub: 'International Job Opportunities',
    desc: 'We connect qualified Pakistani workers with reputable employers across the Gulf, Middle East, and Asia — matching your skills to the right role abroad.',
    features: [
      'Saudi Arabia, UAE, Qatar & Kuwait',
      'Malaysia, Bahrain & beyond',
      'Pre-departure orientation included',
      'Continued post-arrival support',
    ],
    img: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&q=85&auto=format&fit=crop',
  },
  {
    icon: '📄',
    color: '#0E6655',
    accent: '#17A589',
    bg: 'rgba(14,102,85,.08)',
    title: 'Visa & Documentation',
    sub: 'Hassle-Free Processing',
    desc: 'Our team handles every document — from authentication and attestation to embassy submission — with speed, accuracy, and full transparency.',
    features: [
      'Work visa applications',
      'Document attestation & authentication',
      'Embassy liaison & coordination',
      'Real-time processing updates',
    ],
    img: 'https://images.unsplash.com/photo-1532635241-17e820acc59f?w=600&q=85&auto=format&fit=crop',
  },
  {
    icon: '🎯',
    color: '#1A5276',
    accent: '#2980B9',
    bg: 'rgba(26,82,118,.08)',
    title: 'Manpower Recruitment',
    sub: 'Skilled & Semi-Skilled Workforce',
    desc: 'Full-cycle recruitment covering sourcing, screening, trade testing, and final deployment — delivering only verified, job-ready candidates to employers.',
    features: [
      'Candidate screening & trade testing',
      'Skills & background verification',
      'Medical & fitness coordination',
      'Interview scheduling & support',
    ],
    img: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&q=85&auto=format&fit=crop',
  },
  {
    icon: '🏢',
    color: '#145A32',
    accent: '#1E8449',
    bg: 'rgba(20,90,50,.08)',
    title: 'Employer Solutions',
    sub: 'Corporate Manpower Partnerships',
    desc: 'We partner directly with international companies to fulfil bulk manpower needs — efficiently, compliantly, and on schedule.',
    features: [
      'Demand letter & power of attorney handling',
      'Bulk & campaign-based recruitment',
      'Contract review & compliance checks',
      'Ongoing employer-agency coordination',
    ],
    img: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&q=85&auto=format&fit=crop',
  },
];

const destinations = [
  { flag:'🇸🇦', name:'Saudi Arabia', n:'1,000+' },
  { flag:'🇦🇪', name:'UAE',          n:'500+'   },
  { flag:'🇶🇦', name:'Qatar',        n:'500+'   },
  { flag:'🇰🇼', name:'Kuwait',       n:'400+'   },
  { flag:'🇲🇾', name:'Malaysia',     n:'300+'   },
  { flag:'🇧🇭', name:'Bahrain',      n:'200+'   },
];

export default function Services() {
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
        .reveal.show { opacity:1;transform:none; }

        /* ── Section ── */
        .sv-section { background:#fff; padding:96px 24px; }
        .sv-inner   { max-width:1200px; margin:0 auto; }

        /* ── Chip ── */
        .sv-chip {
          display:inline-flex;align-items:center;gap:8px;
          background:rgba(27,79,114,.09);border:1px solid rgba(27,79,114,.2);
          color:#1B4F72;font-size:12px;font-weight:700;letter-spacing:.08em;
          text-transform:uppercase;padding:6px 16px;border-radius:999px;
          margin-bottom:18px;font-family:'DM Sans',sans-serif;
        }

        /* ── Cards grid — horizontal layout ── */
        .sv-grid { display:flex;flex-direction:column;gap:28px;margin-bottom:64px; }

        .sv-card {
          display:grid;grid-template-columns:280px 1fr;
          border:1px solid #dce8f0;border-radius:22px;overflow:hidden;
          background:#fff;transition:transform .3s,box-shadow .3s;
        }
        .sv-card:hover { transform:translateY(-4px);box-shadow:0 20px 56px rgba(14,50,81,.1); }
        /* Alternate image side */
        .sv-card.flip { grid-template-columns:1fr 280px; }
        .sv-card.flip .sv-card-img-wrap { order:2; }
        .sv-card.flip .sv-card-body     { order:1; }

        @media(max-width:760px){
          .sv-card,.sv-card.flip { grid-template-columns:1fr; }
          .sv-card.flip .sv-card-img-wrap,.sv-card.flip .sv-card-body { order:unset; }
          .sv-card-img-wrap { height:200px; }
        }

        /* ── Image side ── */
        .sv-card-img-wrap { position:relative;overflow:hidden; }
        .sv-card-img { width:100%;height:100%;object-fit:cover;display:block;transition:transform .4s; }
        .sv-card:hover .sv-card-img { transform:scale(1.04); }
        .sv-card-img-overlay { position:absolute;inset:0;background:linear-gradient(to bottom,rgba(8,20,40,.25),rgba(8,20,40,.55)); }
        .sv-card-icon-wrap {
          position:absolute;bottom:16px;left:16px;
          width:46px;height:46px;border-radius:12px;
          display:flex;align-items:center;justify-content:center;font-size:22px;
          backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.25);
          background:rgba(255,255,255,.15);
        }

        /* ── Body side ── */
        .sv-card-body { padding:32px 30px;display:flex;flex-direction:column;justify-content:center; }
        .sv-card-sub {
          font-size:11px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;
          margin-bottom:6px;font-family:'DM Sans',sans-serif;
        }
        .sv-card-title {
          font-family:'Playfair Display',serif;font-weight:700;font-size:22px;
          color:#0E3251;margin-bottom:10px;line-height:1.25;
        }
        .sv-card-desc { font-size:14px;color:#4a5f6e;line-height:1.75;margin-bottom:18px;font-family:'DM Sans',sans-serif; }

        /* ── Features ── */
        .sv-feat-list { display:grid;grid-template-columns:1fr 1fr;gap:7px 16px;margin-bottom:22px; }
        @media(max-width:500px){ .sv-feat-list{grid-template-columns:1fr} }
        .sv-feat { display:flex;align-items:flex-start;gap:8px;font-size:13px;color:#3d5166;font-family:'DM Sans',sans-serif; }
        .sv-feat-dot {
          width:18px;height:18px;border-radius:5px;flex-shrink:0;margin-top:1px;
          display:flex;align-items:center;justify-content:center;
        }

        /* ── Enquire button ── */
        .sv-enquire {
          display:inline-flex;align-items:center;gap:6px;
          padding:10px 20px;border-radius:10px;font-size:13px;font-weight:700;
          border:1.5px solid;cursor:pointer;background:transparent;
          transition:background .25s,transform .2s;font-family:'DM Sans',sans-serif;
          align-self:flex-start;
        }
        .sv-enquire:hover { transform:translateY(-1px); }

        /* ── Destinations banner ── */
        .sv-dest {
          background:linear-gradient(135deg,#0B1C2E 0%,#0E3251 60%,#1B4F72 100%);
          border-radius:24px;padding:56px 40px;
          border:1px solid rgba(46,134,193,.15);
        }
        @media(max-width:640px){ .sv-dest{padding:40px 24px} }
        .sv-dest-title {
          font-family:'Playfair Display',serif;font-weight:700;
          font-size:clamp(22px,3vw,32px);color:#fff;text-align:center;margin-bottom:8px;
        }
        .sv-dest-sub { text-align:center;color:rgba(255,255,255,.5);font-size:14px;margin-bottom:40px;font-family:'DM Sans',sans-serif; }

        .sv-dest-grid { display:grid;grid-template-columns:repeat(6,1fr);gap:14px; }
        @media(max-width:900px){ .sv-dest-grid{grid-template-columns:repeat(3,1fr)} }
        @media(max-width:480px){ .sv-dest-grid{grid-template-columns:repeat(2,1fr)} }

        .sv-dest-item {
          text-align:center;background:rgba(255,255,255,.06);
          border:1px solid rgba(255,255,255,.1);border-radius:16px;padding:20px 12px;
          transition:background .25s,transform .25s,border-color .25s;
        }
        .sv-dest-item:hover {
          background:rgba(46,134,193,.18);transform:translateY(-4px);
          border-color:rgba(46,134,193,.4);
        }
        .sv-dest-flag { font-size:30px;margin-bottom:8px; }
        .sv-dest-name { font-size:13px;font-weight:600;color:#fff;margin-bottom:4px;font-family:'DM Sans',sans-serif; }
        .sv-dest-n {
          font-size:12px;font-weight:700;
          background:linear-gradient(135deg,#7EC8E3,#2E86C1);
          -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
          font-family:'DM Sans',sans-serif;
        }

        /* ── CTA ── */
        .sv-cta-btn {
          display:inline-flex;align-items:center;gap:8px;
          background:linear-gradient(135deg,#2E86C1,#1B4F72);
          color:#fff;font-family:'DM Sans',sans-serif;font-weight:700;
          font-size:15px;padding:14px 32px;border-radius:12px;border:none;
          cursor:pointer;
          box-shadow:0 6px 24px rgba(46,134,193,.35),inset 0 1px 0 rgba(255,255,255,.15);
          transition:transform .2s,box-shadow .2s;
        }
        .sv-cta-btn:hover { transform:translateY(-2px);box-shadow:0 10px 32px rgba(46,134,193,.45); }
        .sv-cta-btn svg { transition:transform .2s; }
        .sv-cta-btn:hover svg { transform:translateX(3px); }

        /* ── Divider ── */
        .sv-divider { width:48px;height:3px;background:linear-gradient(90deg,#1B4F72,#2E86C1);border-radius:99px;margin:14px auto 0; }
      `}</style>

      <section id="services" className="sv-section" ref={ref}>
        <div className="sv-inner">

          {/* ── Header ── */}
          <div style={{ textAlign:'center', marginBottom:60 }} className="reveal">
            <div className="sv-chip">
              <span style={{ width:6, height:6, borderRadius:'50%', background:'#2E86C1', display:'inline-block' }}/>
              What We Offer
            </div>
            <h2 style={{ fontFamily:"'Playfair Display',serif", fontWeight:700, fontSize:'clamp(30px,4vw,46px)', color:'#0E3251', marginBottom:14 }}>
              Services Built Around{' '}
              <span style={{ background:'linear-gradient(135deg,#1B4F72,#2E86C1)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>
                Your Journey
              </span>
            </h2>
            <p style={{ color:'#5d7a8a', fontSize:16, maxWidth:520, margin:'0 auto', lineHeight:1.75, fontFamily:"'DM Sans',sans-serif" }}>
              From your first enquiry to successful overseas deployment — every step is handled with care and full compliance.
            </p>
            <div className="sv-divider"/>
          </div>

          {/* ── Service Cards (horizontal, alternating) ── */}
          <div className="sv-grid">
            {services.map((s, i) => (
              <div key={i} className={`sv-card reveal ${i % 2 !== 0 ? 'flip' : ''}`} style={{ transitionDelay:`${i * 0.1}s` }}>

                {/* Image */}
                <div className="sv-card-img-wrap">
                  <img src={s.img} alt={s.title} className="sv-card-img"/>
                  <div className="sv-card-img-overlay"/>
                  <div className="sv-card-icon-wrap">{s.icon}</div>
                </div>

                {/* Body */}
                <div className="sv-card-body">
                  <div className="sv-card-sub" style={{ color: s.accent }}>{s.sub}</div>
                  <div className="sv-card-title">{s.title}</div>
                  <div className="sv-card-desc">{s.desc}</div>

                  <div className="sv-feat-list">
                    {s.features.map((f, j) => (
                      <div key={j} className="sv-feat">
                        <div className="sv-feat-dot" style={{ background: s.bg }}>
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke={s.accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 13l4 4L19 7"/>
                          </svg>
                        </div>
                        {f}
                      </div>
                    ))}
                  </div>

                  <button
                    className="sv-enquire"
                    style={{ color: s.accent, borderColor:`${s.accent}45` }}
                    onMouseEnter={e => { e.currentTarget.style.background = s.bg; }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
                    onClick={() => document.getElementById('getintouch')?.scrollIntoView({ behavior:'smooth' })}
                  >
                    Enquire Now
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>


        </div>
      </section>
    </>
  );
}