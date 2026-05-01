import { useEffect, useRef } from 'react';

const stats = [
  { n: '15+',    l: 'Years Experience'    },
  { n: '5,000+', l: 'Placements Made'     },
  { n: '30+',    l: 'Countries'           },
  { n: '98%',    l: 'Client Satisfaction' },
];

export default function Hero() {
  const ref = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      ref.current?.querySelectorAll('.h-reveal').forEach((el, i) => {
        setTimeout(() => { el.style.opacity = '1'; el.style.transform = 'translateY(0)'; }, i * 140);
      });
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <style>{`
        .h-reveal { opacity:0; transform:translateY(28px); transition:opacity .7s ease, transform .7s ease; }
        .h-badge { display:inline-flex;align-items:center;gap:8px;background:rgba(167,139,250,.15);border:1px solid rgba(167,139,250,.35);color:#c4b5fd;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;padding:7px 16px;border-radius:999px; }
        .h-badge-dot { width:7px;height:7px;border-radius:50%;background:#a78bfa;animation:hPing 1.5s ease infinite; }
        @keyframes hPing { 0%,100%{transform:scale(1);opacity:1} 50%{transform:scale(1.5);opacity:.5} }
        .h-stat-bar { display:grid;grid-template-columns:repeat(4,1fr);background:rgba(255,255,255,.07);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,.12);border-radius:20px; }
        @media(max-width:640px) { .h-stat-bar{grid-template-columns:repeat(2,1fr)} }
        .h-stat { padding:22px 16px;text-align:center;border-right:1px solid rgba(255,255,255,.1); }
        .h-stat:last-child { border-right:none; }
        @media(max-width:640px){ .h-stat:nth-child(2){border-right:none} .h-stat:nth-child(3){border-right:1px solid rgba(255,255,255,.1)} }
        .h-stat-n { font-family:'Syne',sans-serif;font-weight:800;font-size:28px;background:linear-gradient(135deg,#a78bfa,#c084fc);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text; }
        .h-stat-l { font-size:12px;font-weight:500;color:rgba(255,255,255,.55);margin-top:3px; }
        .h-scroll { position:absolute;bottom:110px;left:50%;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:6px;color:rgba(255,255,255,.35);font-size:11px;font-weight:600;letter-spacing:.08em;text-transform:uppercase; }
        .h-scroll-line { width:1px;height:40px;background:linear-gradient(to bottom,rgba(255,255,255,.3),transparent); }
        .h-ring1 { position:absolute;border-radius:50%;border:1px solid rgba(139,92,246,.2);animation:spinRing 22s linear infinite;pointer-events:none; }
        .h-ring2 { position:absolute;border-radius:50%;border:1px solid rgba(192,132,252,.12);animation:spinRing 30s linear infinite reverse;pointer-events:none; }
        @keyframes spinRing { 0%{transform:translate(-50%,-50%) rotate(0deg)} to{transform:translate(-50%,-50%) rotate(360deg)} }
        .h-float-card { position:absolute;display:flex;align-items:center;gap:10px;background:rgba(255,255,255,.09);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,.14);padding:12px 18px;border-radius:14px;color:#fff;font-size:13px;font-weight:600;white-space:nowrap;animation:floatY 4s ease-in-out infinite; }
        @keyframes floatY { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        @media(max-width:900px) { .h-float-card{display:none!important} }
      `}</style>

      <section id="home" ref={ref} style={{
        position:'relative', minHeight:'100vh',
        display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
        overflow:'hidden', padding:'100px 24px 40px',
      }}>
        {/* Background */}
        <div style={{ position:'absolute', inset:0, zIndex:0 }}>
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=90&auto=format&fit=crop"
            alt=""
            style={{ width:'100%', height:'100%', objectFit:'cover', objectPosition:'center' }}
          />
          <div style={{ position:'absolute', inset:0, background:'linear-gradient(135deg, rgba(15,23,42,.93) 0%, rgba(30,27,75,.88) 50%, rgba(88,28,135,.5) 100%)' }}/>
        </div>

        {/* Decorative rings */}
        <div className="h-ring1" style={{ width:600, height:600, top:'50%', left:'50%' }}/>
        <div className="h-ring2" style={{ width:900, height:900, top:'50%', left:'50%' }}/>

        {/* Floating cards */}
        <div className="h-float-card" style={{ top:'22%', left:'5%', animationDelay:'0s' }}>
          <div style={{ width:36, height:36, borderRadius:10, background:'linear-gradient(135deg,#6366f1,#8b5cf6)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:18 }}>🌍</div>
          <div><div style={{ fontSize:13, fontWeight:700 }}>Global Network</div><div style={{ fontSize:11, opacity:.65 }}>30+ Countries</div></div>
        </div>
        <div className="h-float-card" style={{ top:'20%', right:'5%', animationDelay:'1.2s' }}>
          <div style={{ width:36, height:36, borderRadius:10, background:'linear-gradient(135deg,#7c3aed,#a855f7)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:18 }}>✈️</div>
          <div><div style={{ fontSize:13, fontWeight:700 }}>Visa Support</div><div style={{ fontSize:11, opacity:.65 }}>Fast Processing</div></div>
        </div>
        <div className="h-float-card" style={{ bottom:'28%', left:'4%', animationDelay:'2s' }}>
          <div style={{ width:36, height:36, borderRadius:10, background:'linear-gradient(135deg,#0891b2,#06b6d4)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:18 }}>💼</div>
          <div><div style={{ fontSize:13, fontWeight:700 }}>5,000+ Jobs</div><div style={{ fontSize:11, opacity:.65 }}>Placed Successfully</div></div>
        </div>
        <div className="h-float-card" style={{ bottom:'30%', right:'4%', animationDelay:'0.7s' }}>
          <div style={{ width:36, height:36, borderRadius:10, background:'linear-gradient(135deg,#16a34a,#15803d)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:18 }}>✅</div>
          <div><div style={{ fontSize:13, fontWeight:700 }}>Govt. Licensed</div><div style={{ fontSize:11, opacity:.65 }}>License 0114/LHR</div></div>
        </div>

        {/* Content */}
        <div style={{ position:'relative', zIndex:10, maxWidth:780, width:'100%', textAlign:'center' }}>

          <div className="h-badge h-reveal" style={{ marginBottom:24 }}>
            <span className="h-badge-dot"/>
            Pakistan's Trusted Overseas Employment Agency
          </div>

          <h1 className="h-reveal" style={{
            fontFamily:'Syne,sans-serif', fontWeight:800,
            fontSize:'clamp(36px,6vw,72px)',
            color:'#fff', lineHeight:1.1, marginBottom:24,
            transitionDelay:'.1s',
          }}>
            Your Career,{' '}
            <span style={{
              background:'linear-gradient(135deg,#a78bfa 0%,#c084fc 50%,#e879f9 100%)',
              WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text',
            }}>
              Beyond Borders
            </span>
          </h1>

          <p className="h-reveal" style={{
            fontSize:'clamp(15px,1.8vw,19px)', color:'rgba(255,255,255,.68)',
            lineHeight:1.7, maxWidth:600, margin:'0 auto 36px',
            transitionDelay:'.2s',
          }}>
            Continental Travels connects skilled professionals with top employers worldwide.
            Visa processing, overseas placements & recruitment — all under one roof in Lahore.
          </p>

          <div className="h-reveal" style={{ display:'flex', flexWrap:'wrap', gap:14, justifyContent:'center', marginBottom:60, transitionDelay:'.3s' }}>
            <button className="btn-primary" onClick={() => document.getElementById('getintouch')?.scrollIntoView({ behavior:'smooth' })}
              style={{ fontSize:16, padding:'15px 32px', borderRadius:12 }}>
              Start Your Journey
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </button>
            <button className="btn-outline" onClick={() => document.getElementById('services')?.scrollIntoView({ behavior:'smooth' })}
              style={{ fontSize:16, padding:'14px 32px', borderRadius:12 }}>
              Explore Services
            </button>
          </div>

          {/* Stats */}
          <div className="h-stat-bar h-reveal" style={{ transitionDelay:'.45s' }}>
            {stats.map((s, i) => (
              <div key={i} className="h-stat">
                <div className="h-stat-n">{s.n}</div>
                <div className="h-stat-l">{s.l}</div>
              </div>
            ))}
          </div>
        </div>

      </section>
    </>
  );
}