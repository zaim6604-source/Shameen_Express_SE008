import { useEffect, useRef } from 'react';

const services = [
  {
    icon: '🌐',
    color: '#6366f1',
    bg: 'rgba(99,102,241,.08)',
    title: 'Overseas Employment',
    sub: 'Global Job Placements',
    desc: 'Connect with top employers in the Gulf, Europe & Asia. We match your skills with the right international opportunity.',
    features: ['Gulf Region (UAE, KSA, Qatar, Kuwait)', 'Europe & Malaysia Placements', 'Pre-departure Orientation', 'Post-arrival Support'],
    img: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&q=85&auto=format&fit=crop',
  },
  {
    icon: '📄',
    color: '#7c3aed',
    bg: 'rgba(124,58,237,.08)',
    title: 'Visa Processing',
    sub: 'Hassle-free Documentation',
    desc: 'Our expert team handles all visa documentation, embassy submissions, and status tracking with speed and accuracy.',
    features: ['Work Visa Applications', 'Document Authentication', 'Embassy Coordination', 'Real-time Status Updates'],
    img: 'https://images.unsplash.com/photo-1532635241-17e820acc59f?w=600&q=85&auto=format&fit=crop',
  },
  {
    icon: '🎯',
    color: '#0891b2',
    bg: 'rgba(8,145,178,.08)',
    title: 'Recruitment Solutions',
    sub: 'End-to-end Talent Sourcing',
    desc: 'Full-cycle recruitment from sourcing and screening to skills testing and final deployment — only the best reach employers.',
    features: ['Candidate Screening & Testing', 'Trade Skills Verification', 'Background Checks', 'Interview Coordination'],
    img: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&q=85&auto=format&fit=crop',
  },
  {
    icon: '🏢',
    color: '#059669',
    bg: 'rgba(5,150,105,.08)',
    title: 'Employer Services',
    sub: 'Corporate Manpower Solutions',
    desc: 'We partner directly with international companies to fulfill manpower requirements efficiently, from 10 to 1,000 workers.',
    features: ['Demand Letter Processing', 'Bulk Recruitment Campaigns', 'Medical & Fitness Testing', 'Contract & EOBI Support'],
    img: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&q=85&auto=format&fit=crop',
  },
];

const destinations = [
  { flag:'🇸🇦', name:'Saudi Arabia', n:'100+' },
  { flag:'🇦🇪', name:'UAE',          n:'500+' },
  { flag:'🇶🇦', name:'Qatar',        n:'500+'   },
  { flag:'🇰🇼', name:'Kuwait',       n:'400+'   },
  { flag:'🇲🇾', name:'Malaysia',     n:'300+'   },
  { flag:'🇧🇭', name:'Bahrain',      n:'200+'   },
];

export default function Services() {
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
        .sv-section { background:#fff; padding:96px 24px; }
        .sv-inner { max-width:1200px; margin:0 auto; }
        .sv-chip { display:inline-flex;align-items:center;gap:8px;background:rgba(167,139,250,.12);border:1px solid rgba(167,139,250,.3);color:#a78bfa;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;padding:6px 16px;border-radius:999px;margin-bottom:18px; }
        .sv-title { font-family:'Syne',sans-serif;font-weight:800;font-size:clamp(30px,4vw,46px);color:#0f172a;margin-bottom:16px; }
        .sv-grid { display:grid;grid-template-columns:repeat(2,1fr);gap:24px;margin-bottom:64px; }
        @media(max-width:900px){ .sv-grid{grid-template-columns:1fr} }
        .sv-card { border:1px solid #e2e8f0;border-radius:24px;overflow:hidden;background:#fff;transition:transform .3s,box-shadow .3s; }
        .sv-card:hover { transform:translateY(-6px);box-shadow:0 24px 64px rgba(15,23,42,.1); }
        .sv-card-img { width:100%;height:200px;object-fit:cover;display:block; }
        .sv-card-body { padding:28px; }
        .sv-card-sub { font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;margin-bottom:6px; }
        .sv-card-title { font-family:'Syne',sans-serif;font-weight:800;font-size:20px;color:#0f172a;margin-bottom:10px; }
        .sv-card-desc { font-size:14px;color:#64748b;line-height:1.7;margin-bottom:18px; }
        .sv-feat { display:flex;align-items:flex-start;gap:8px;font-size:13px;color:#475569;margin-bottom:8px; }
        .sv-feat-dot { width:18px;height:18px;border-radius:5px;display:flex;align-items:center;justify-content:center;flex-shrink:0;margin-top:1px; }
        .sv-enquire { display:inline-flex;align-items:center;gap:6px;padding:10px 20px;border-radius:10px;font-size:13px;font-weight:700;border:1.5px solid;cursor:pointer;background:transparent;transition:background .25s;margin-top:6px; }
        .sv-dest { background:linear-gradient(135deg,#0f172a 0%,#1e1b4b 100%);border-radius:24px;padding:56px 40px; }
        @media(max-width:640px){ .sv-dest{padding:40px 24px} }
        .sv-dest-title { font-family:'Syne',sans-serif;font-weight:800;font-size:clamp(22px,3vw,32px);color:#fff;text-align:center;margin-bottom:8px; }
        .sv-dest-sub { text-align:center;color:rgba(255,255,255,.5);font-size:14px;margin-bottom:40px; }
        .sv-dest-grid { display:grid;grid-template-columns:repeat(6,1fr);gap:16px; }
        @media(max-width:900px){ .sv-dest-grid{grid-template-columns:repeat(3,1fr)} }
        @media(max-width:480px){ .sv-dest-grid{grid-template-columns:repeat(2,1fr)} }
        .sv-dest-item { text-align:center;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);border-radius:16px;padding:20px 12px;transition:background .25s,transform .25s; }
        .sv-dest-item:hover { background:rgba(167,139,250,.2);transform:translateY(-4px); }
        .sv-dest-flag { font-size:32px;margin-bottom:8px; }
        .sv-dest-name { font-size:13px;font-weight:600;color:#fff;margin-bottom:4px; }
        .sv-dest-n { font-size:12px;font-weight:700;background:linear-gradient(135deg,#a78bfa,#c084fc);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text; }
      `}</style>

      <section id="services" className="sv-section" ref={ref}>
        <div className="sv-inner">

          {/* Header */}
          <div style={{textAlign:'center',marginBottom:60}} className="reveal">
            <div className="sv-chip">
              <span style={{width:6,height:6,borderRadius:'50%',background:'#a78bfa',display:'inline-block'}}/>
              What We Offer
            </div>
            <h2 className="sv-title">
              Comprehensive{' '}
              <span className="grad-text">Recruitment Services</span>
            </h2>
            <p style={{color:'#64748b',fontSize:16,maxWidth:520,margin:'0 auto',lineHeight:1.7}}>
              From sourcing to deployment — we cover every aspect of international employment with precision.
            </p>
          </div>

          {/* Cards */}
          <div className="sv-grid">
            {services.map((s,i) => (
              <div key={i} className="sv-card reveal" style={{transitionDelay:`${i*.1}s`}}>
                <div style={{position:'relative'}}>
                  <img src={s.img} alt={s.title} className="sv-card-img"/>
                  <div style={{position:'absolute',inset:0,background:'linear-gradient(to top,rgba(15,23,42,.6),transparent)'}}/>
                  <div style={{position:'absolute',top:16,left:16,width:44,height:44,borderRadius:12,background:s.color,display:'flex',alignItems:'center',justifyContent:'center',fontSize:22}}>
                    {s.icon}
                  </div>
                </div>
                <div className="sv-card-body">
                  <div className="sv-card-sub" style={{color:s.color}}>{s.sub}</div>
                  <div className="sv-card-title">{s.title}</div>
                  <div className="sv-card-desc">{s.desc}</div>
                  <div style={{marginBottom:16}}>
                    {s.features.map((f,j) => (
                      <div key={j} className="sv-feat">
                        <div className="sv-feat-dot" style={{background:s.bg}}>
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke={s.color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 13l4 4L19 7"/></svg>
                        </div>
                        {f}
                      </div>
                    ))}
                  </div>
                  <button
                    className="sv-enquire"
                    style={{color:s.color,borderColor:`${s.color}40`}}
                    onMouseEnter={e => e.currentTarget.style.background=s.bg}
                    onMouseLeave={e => e.currentTarget.style.background='transparent'}
                    onClick={() => document.getElementById('getintouch')?.scrollIntoView({behavior:'smooth'})}
                  >
                    Enquire Now
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Destinations */}
          <div className="sv-dest reveal">
            <div className="sv-dest-title">Our Key Destination Countries</div>
            <div className="sv-dest-sub">Verified placements across these and many more countries</div>
            <div className="sv-dest-grid">
              {destinations.map((d,i) => (
                <div key={i} className="sv-dest-item">
                  <div className="sv-dest-flag">{d.flag}</div>
                  <div className="sv-dest-name">{d.name}</div>
                  <div className="sv-dest-n">{d.n}</div>
                </div>
              ))}
            </div>
            <div style={{textAlign:'center',marginTop:40}}>
              <button className="btn-primary" style={{fontSize:15,padding:'14px 32px',borderRadius:12}}
                onClick={() => document.getElementById('getintouch')?.scrollIntoView({behavior:'smooth'})}>
                Apply for Overseas Employment
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}