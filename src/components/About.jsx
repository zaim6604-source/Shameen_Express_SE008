import { useEffect, useRef } from 'react';

const values = [
  { emoji:'🛡️', title:'Honest & Transparent',  desc:'No hidden fees, no false promises — we keep every candidate fully informed at each step.' },
  { emoji:'🌍', title:'Worldwide Network',       desc:'Active employer connections across 30+ countries in the Gulf, Middle East, and Europe.' },
  { emoji:'📋', title:'End-to-End Handling',     desc:'From documentation to pre-departure briefing — we manage the entire process for you.' },
  { emoji:'👥', title:'Experienced Consultants', desc:'Our team brings decades of hands-on expertise in overseas recruitment and visa processing.' },
];

const highlights = [
  'Verified employer contracts — no hidden clauses',
  'Gulf, Middle East, Europe & Asia-Pacific placements',
  'Full visa & documentation support included',
  'Pre-departure briefing for every candidate',
  'Dedicated support even after deployment',
];

export default function About() {
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('show'); }),
      { threshold: 0.12 }
    );
    ref.current?.querySelectorAll('.reveal,.reveal-l,.reveal-r').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=DM+Sans:wght@400;500;600&display=swap');

        /* ── Reveal animations ── */
        .reveal   { opacity:0;transform:translateY(32px);transition:opacity .7s ease,transform .7s ease; }
        .reveal-l { opacity:0;transform:translateX(-36px);transition:opacity .7s ease,transform .7s ease; }
        .reveal-r { opacity:0;transform:translateX(36px);transition:opacity .7s ease,transform .7s ease; }
        .reveal.show,.reveal-l.show,.reveal-r.show { opacity:1;transform:none; }

        /* ── Float badge ── */
        @keyframes floatBadge { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        .float { animation:floatBadge 3.5s ease-in-out infinite; }

        /* ── Layout ── */
        .ab-section { background:#f4f8fc; padding:96px 24px; }
        .ab-inner   { max-width:1200px; margin:0 auto; }
        .ab-header  { text-align:center; margin-bottom:72px; }

        /* ── Chip ── */
        .ab-chip {
          display:inline-flex;align-items:center;gap:8px;
          background:rgba(27,79,114,.09);border:1px solid rgba(27,79,114,.2);
          color:#1B4F72;font-size:12px;font-weight:700;letter-spacing:.08em;
          text-transform:uppercase;padding:6px 16px;border-radius:999px;
          margin-bottom:18px;font-family:'DM Sans',sans-serif;
        }

        /* ── Two-column ── */
        .ab-grid { display:grid;grid-template-columns:1fr 1fr;gap:64px;align-items:center;margin-bottom:80px; }
        @media(max-width:900px){ .ab-grid{grid-template-columns:1fr;gap:48px} }

        /* ── Image ── */
        .ab-img-wrap { position:relative; }
        .ab-img { width:100%;height:480px;object-fit:cover;border-radius:24px;display:block;
          box-shadow:0 20px 60px rgba(14,50,81,.18); }

        /* ── Floating badges ── */
        .ab-img-badge {
          position:absolute;background:#fff;border-radius:16px;padding:16px 20px;
          box-shadow:0 8px 32px rgba(14,50,81,.16);border:1px solid #dce8f0;
        }
        .ab-badge-n {
          font-family:'Playfair Display',serif;font-weight:700;font-size:26px;
          background:linear-gradient(135deg,#1B4F72,#2E86C1);
          -webkit-background-clip:text;-webkit-text-fill-color:transparent;
          background-clip:text;line-height:1;
        }
        .ab-badge-l { font-size:12px;color:#5d7a8a;font-weight:600;margin-top:3px;font-family:'DM Sans',sans-serif; }

        /* ── Text side ── */
        .ab-title {
          font-family:'Playfair Display',serif;font-weight:700;
          font-size:clamp(26px,3vw,38px);color:#0E3251;margin-bottom:16px;line-height:1.25;
        }
        .ab-body { font-size:15px;line-height:1.85;color:#4a5f6e;margin-bottom:14px;font-family:'DM Sans',sans-serif; }

        /* ── Checklist highlights ── */
        .ab-checklist { list-style:none;margin:28px 0 0;padding:0;display:flex;flex-direction:column;gap:10px; }
        .ab-check-item {
          display:flex;align-items:flex-start;gap:10px;
          font-family:'DM Sans',sans-serif;font-size:14px;color:#3d5166;line-height:1.55;
        }
        .ab-check-icon {
          flex-shrink:0;width:20px;height:20px;border-radius:50%;
          background:linear-gradient(135deg,#1B4F72,#2E86C1);
          display:flex;align-items:center;justify-content:center;margin-top:1px;
        }

        /* ── Values grid ── */
        .ab-values { display:grid;grid-template-columns:repeat(4,1fr);gap:20px; }
        @media(max-width:900px){ .ab-values{grid-template-columns:repeat(2,1fr)} }
        @media(max-width:480px){ .ab-values{grid-template-columns:1fr} }

        .ab-val-card {
          background:#fff;border-radius:18px;padding:28px 24px;
          border:1px solid #dce8f0;
          transition:transform .3s,box-shadow .3s,border-color .3s;
          position:relative;overflow:hidden;
        }
        .ab-val-card::after {
          content:'';position:absolute;bottom:0;left:0;right:0;height:3px;
          background:linear-gradient(90deg,#1B4F72,#2E86C1);
          transform:scaleX(0);transform-origin:left;transition:transform .3s;
        }
        .ab-val-card:hover { transform:translateY(-5px);box-shadow:0 16px 48px rgba(14,50,81,.12);border-color:#b8d4e8; }
        .ab-val-card:hover::after { transform:scaleX(1); }
        .ab-val-icon  { font-size:28px;margin-bottom:14px;display:block; }
        .ab-val-title { font-family:'Playfair Display',serif;font-weight:700;font-size:16px;color:#0E3251;margin-bottom:8px; }
        .ab-val-desc  { font-size:14px;color:#5d7a8a;line-height:1.65;font-family:'DM Sans',sans-serif; }

        /* ── Section title gradient ── */
        .ab-grad {
          background:linear-gradient(135deg,#1B4F72,#2E86C1);
          -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
        }

        /* ── Divider line decoration ── */
        .ab-divider { width:48px;height:3px;background:linear-gradient(90deg,#1B4F72,#2E86C1);border-radius:99px;margin:16px auto 0; }
      `}</style>

      <section id="about" className="ab-section" ref={ref}>
        <div className="ab-inner">

          {/* ── Header ── */}
          <div className="ab-header reveal">
            <div className="ab-chip">
              <span style={{ width:6,height:6,borderRadius:'50%',background:'#2E86C1',display:'inline-block' }}/>
              Who We Are
            </div>
            <h2 style={{ fontFamily:"'Playfair Display',serif", fontWeight:700, fontSize:'clamp(30px,4vw,46px)', color:'#0E3251', marginBottom:12 }}>
              Decades of <span className="ab-grad">Trusted Service</span>
            </h2>
            <p style={{ color:'#5d7a8a', fontSize:16, maxWidth:540, margin:'0 auto', lineHeight:1.75, fontFamily:"'DM Sans',sans-serif" }}>
              Shameem Express has been placing Pakistani professionals in meaningful overseas roles since the early 2000s — built on integrity, compliance, and lasting relationships.
            </p>
            <div className="ab-divider"/>
          </div>

          {/* ── Two-column: Image + Text ── */}
          <div className="ab-grid">

            {/* Image */}
            <div className="ab-img-wrap reveal-l">
              <img
                src="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=900&q=90&auto=format&fit=crop"
                alt="Overseas employment handshake"
                className="ab-img"
              />
              {/* Floating stat badges */}
              <div className="ab-img-badge float" style={{ top:-18, right:-18 }}>
                <div className="ab-badge-n">20+</div>
                <div className="ab-badge-l">Countries</div>
              </div>
              <div className="ab-img-badge float" style={{ bottom:-18, left:-18, animationDelay:'2s' }}>
                <div className="ab-badge-n">1K+</div>
                <div className="ab-badge-l">Placed Abroad</div>
              </div>
            </div>

            {/* Text */}
            <div className="reveal-r">
             
              <h3 className="ab-title">
                Your Gateway<br/>
                <span className="ab-grad">to Global Careers</span>
              </h3>
              <p className="ab-body">
                Shameem Express is a government-registered overseas recruiting agency operating from Office No. 7, Pindi Club Building, The Mall, Rawalpindi. We connect skilled and semi-skilled Pakistani workers with verified international employers across the Gulf, Middle East, and beyond.
              </p>
              <p className="ab-body">
                Our service covers the full journey — employer verification, contract review, visa documentation, pre-departure guidance, and continued support — so every candidate leaves informed, prepared, and protected.
              </p>

              {/* Checklist highlights */}
              <ul className="ab-checklist">
                {highlights.map((item, i) => (
                  <li key={i} className="ab-check-item">
                    <span className="ab-check-icon">
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 6L9 17l-5-5"/>
                      </svg>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ── Values ── */}
          <div className="ab-values">
            {values.map((v, i) => (
              <div key={i} className="ab-val-card reveal" style={{ transitionDelay:`${i * 0.1}s` }}>
                <span className="ab-val-icon">{v.emoji}</span>
                <div className="ab-val-title">{v.title}</div>
                <div className="ab-val-desc">{v.desc}</div>
              </div>
            ))}
          </div>

        </div>
      </section>
    </>
  );
}