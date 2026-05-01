import { useEffect, useRef } from 'react';

const values = [
  { emoji:'🛡️', title:'Integrity & Trust',  desc:'Transparent, honest service for every candidate and employer we work with.' },
  { emoji:'🌍', title:'Global Reach',        desc:'Placement network spanning 30+ countries across the Gulf, Europe & Asia.' },
  { emoji:'⚡', title:'Swift Processing',    desc:'Streamlined documentation and visa handling to save your time.' },
  { emoji:'👥', title:'Expert Team',         desc:'Decades of combined experience in international recruitment & immigration.' },
];

const timeline = [
  { year:'2015', icon:'🏢', text:'Continental Travels founded in Lahore, Pakistan.' },
  { year:'2018', icon:'🌍', text:'Gulf region expansion — UAE, Saudi Arabia, Qatar & Kuwait.' },
  { year:'2021', icon:'📜', text:'Awarded License No. 0114/LHR. Began European partnerships.' },
  { year:'2024', icon:'🏆', text:'Over 5,000 placements across 30+ countries worldwide.' },
];

export default function About() {
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('show'); }),
      { threshold: 0.12 }
    );
    ref.current?.querySelectorAll('.reveal,.reveal-l,.reveal-r').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <style>{`
        .ab-section { background:#f8fafc;padding:96px 24px; }
        .ab-inner { max-width:1200px;margin:0 auto; }
        .ab-header { text-align:center;margin-bottom:72px; }
        .ab-chip { display:inline-flex;align-items:center;gap:8px;background:rgba(99,102,241,.1);border:1px solid rgba(99,102,241,.2);color:#6366f1;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;padding:6px 16px;border-radius:999px;margin-bottom:18px; }
        .ab-grid { display:grid;grid-template-columns:1fr 1fr;gap:64px;align-items:center;margin-bottom:72px; }
        @media(max-width:900px){ .ab-grid{grid-template-columns:1fr;gap:48px} }
        .ab-img-wrap { position:relative; }
        .ab-img { width:100%;height:480px;object-fit:cover;border-radius:24px;display:block; }
        .ab-img-badge { position:absolute;background:#fff;border-radius:16px;padding:16px 20px;box-shadow:0 8px 32px rgba(15,23,42,.14);border:1px solid #f1f5f9; }
        .ab-badge-n { font-family:'Syne',sans-serif;font-weight:800;font-size:26px;background:linear-gradient(135deg,#6366f1,#8b5cf6);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;line-height:1; }
        .ab-badge-l { font-size:12px;color:#64748b;font-weight:600;margin-top:3px; }
        .ab-title { font-family:'Syne',sans-serif;font-weight:800;font-size:clamp(28px,3.5vw,40px);color:#0f172a;margin-bottom:16px; }
        .ab-body  { font-size:15px;line-height:1.8;color:#475569;margin-bottom:14px; }
        .ab-milestones { display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-top:32px; }
        @media(max-width:700px){ .ab-milestones{grid-template-columns:repeat(2,1fr)} }
        .ab-ms-card { background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:18px 16px;position:relative;overflow:hidden;transition:box-shadow .25s,transform .25s; }
        .ab-ms-card:hover { transform:translateY(-3px);box-shadow:0 8px 24px rgba(99,102,241,.12); }
        .ab-ms-card::before { content:'';position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,#6366f1,#8b5cf6); }
        .ab-ms-icon { font-size:22px;margin-bottom:10px;display:block; }
        .ab-ms-year { font-family:'Syne',sans-serif;font-weight:800;font-size:20px;background:linear-gradient(135deg,#6366f1,#8b5cf6);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;line-height:1;margin-bottom:6px; }
        .ab-ms-text { font-size:13px;color:#64748b;line-height:1.55; }
        .ab-values { display:grid;grid-template-columns:repeat(4,1fr);gap:20px; }
        @media(max-width:900px){ .ab-values{grid-template-columns:repeat(2,1fr)} }
        @media(max-width:480px){ .ab-values{grid-template-columns:1fr} }
        .ab-val-card { background:#fff;border-radius:18px;padding:28px 24px;border:1px solid #e2e8f0;transition:transform .3s,box-shadow .3s; }
        .ab-val-card:hover { transform:translateY(-5px);box-shadow:0 16px 48px rgba(15,23,42,.1); }
        .ab-val-icon { font-size:28px;margin-bottom:14px;display:block; }
        .ab-val-title { font-family:'Syne',sans-serif;font-weight:700;font-size:16px;color:#0f172a;margin-bottom:8px; }
        .ab-val-desc  { font-size:14px;color:#64748b;line-height:1.65; }
      `}</style>

      <section id="about" className="ab-section" ref={ref}>
        <div className="ab-inner">

          {/* Header */}
          <div className="ab-header reveal">
            <div className="ab-chip">
              <span style={{width:6,height:6,borderRadius:'50%',background:'#6366f1',display:'inline-block'}}/>
              Our Story
            </div>
            <h2 className="ab-title" style={{fontSize:'clamp(30px,4vw,46px)'}}>
              Three Decades of{' '}
              <span className="grad-text">Connecting Lives</span>
            </h2>
            <p style={{color:'#64748b',fontSize:16,maxWidth:560,margin:'0 auto',lineHeight:1.7}}>
              Continental Travels has been bridging Pakistani professionals with global employers since 1995 —
              built on trust, driven by results.
            </p>
          </div>

          {/* Two column */}
          <div className="ab-grid">

            {/* Image */}
            <div className="ab-img-wrap reveal-l">
              <img
                src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=900&q=90&auto=format&fit=crop"
                alt="Overseas travel and employment"
                className="ab-img"
              />
              <div className="ab-img-badge float" style={{top:-20,right:-20}}>
                <div className="ab-badge-n">30+</div>
                <div className="ab-badge-l">Countries</div>
              </div>
              <div className="ab-img-badge float" style={{bottom:-20,left:-20,animationDelay:'2s'}}>
                <div className="ab-badge-n">5K+</div>
                <div className="ab-badge-l">Placed</div>
              </div>
            </div>

            {/* Text */}
            <div className="reveal-r">
              <div className="ab-chip" style={{marginBottom:18}}>Pakistan's Trusted Agency</div>
              <h3 className="ab-title">
                Your Gateway to<br/>
                <span style={{color:'#6366f1'}}>International Careers</span>
              </h3>
              <p className="ab-body">
                Continental Travels is a government-licensed overseas employment agency based in Lahore.
                We help skilled workers secure employment across the Gulf, Europe, and Asia-Pacific.
              </p>
              <p className="ab-body">
                From documentation and visa processing to pre-departure briefing and post-arrival support —
                we handle every step so you can focus on your future.
              </p>

              <div className="ab-milestones">
                {timeline.map((t,i) => (
                  <div key={i} className="ab-ms-card">
                    <span className="ab-ms-icon">{t.icon}</span>
                    <div className="ab-ms-year">{t.year}</div>
                    <div className="ab-ms-text">{t.text}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Values */}
          <div className="ab-values">
            {values.map((v,i) => (
              <div key={i} className="ab-val-card reveal" style={{transitionDelay:`${i*.1}s`}}>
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