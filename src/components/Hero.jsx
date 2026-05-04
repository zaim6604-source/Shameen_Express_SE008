import { useEffect, useRef } from 'react';

const stats = [
  { n: '10+',    l: 'Years in Business'   },
  { n: '1000+', l: 'Overseas Placements' },
  { n: '20+',    l: 'Countries Served'    },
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

        /* Badge */
        .h-badge {
          display:inline-flex;align-items:center;gap:8px;
          background:rgba(46,134,193,.15);border:1px solid rgba(46,134,193,.35);
          color:#7EC8E3;font-size:12px;font-weight:700;letter-spacing:.08em;
          text-transform:uppercase;padding:7px 16px;border-radius:999px;
          font-family:'DM Sans',sans-serif;
        }
        .h-badge-dot {
          width:7px;height:7px;border-radius:50%;background:#2E86C1;
          animation:hPing 1.5s ease infinite;
        }
        @keyframes hPing { 0%,100%{transform:scale(1);opacity:1} 50%{transform:scale(1.5);opacity:.5} }

        /* Stats bar */
        .h-stat-bar {
          display:grid;grid-template-columns:repeat(4,1fr);
          background:rgba(255,255,255,.07);backdrop-filter:blur(16px);
          -webkit-backdrop-filter:blur(16px);
          border:1px solid rgba(255,255,255,.12);border-radius:20px;
        }
        @media(max-width:640px) { .h-stat-bar { grid-template-columns:repeat(2,1fr); } }
        .h-stat { padding:22px 16px;text-align:center;border-right:1px solid rgba(255,255,255,.1); }
        .h-stat:last-child { border-right:none; }
        @media(max-width:640px){
          .h-stat:nth-child(2){border-right:none}
          .h-stat:nth-child(3){border-right:1px solid rgba(255,255,255,.1)}
        }
        .h-stat-n {
          font-family:'Playfair Display',serif;font-weight:700;font-size:28px;
          background:linear-gradient(135deg,#7EC8E3,#2E86C1);
          -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
        }
        .h-stat-l { font-size:12px;font-weight:500;color:rgba(255,255,255,.55);margin-top:3px;font-family:'DM Sans',sans-serif; }

        /* Decorative rings */
        .h-ring1 {
          position:absolute;border-radius:50%;
          border:1px solid rgba(46,134,193,.15);
          animation:spinRing 25s linear infinite;pointer-events:none;
        }
        .h-ring2 {
          position:absolute;border-radius:50%;
          border:1px solid rgba(126,200,227,.08);
          animation:spinRing 35s linear infinite reverse;pointer-events:none;
        }
        @keyframes spinRing {
          0%  { transform:translate(-50%,-50%) rotate(0deg); }
          to  { transform:translate(-50%,-50%) rotate(360deg); }
        }

        /* Floating cards */
        .h-float-card {
          position:absolute;display:flex;align-items:center;gap:10px;
          background:rgba(255,255,255,.09);backdrop-filter:blur(12px);
          -webkit-backdrop-filter:blur(12px);
          border:1px solid rgba(255,255,255,.14);
          padding:12px 18px;border-radius:14px;
          color:#fff;font-size:13px;font-weight:600;white-space:nowrap;
          animation:floatY 4s ease-in-out infinite;
          font-family:'DM Sans',sans-serif;
        }
        @keyframes floatY { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        @media(max-width:900px){ .h-float-card { display:none !important; } }

        /* License pill */
        .h-license {
          display:inline-flex;align-items:center;gap:6px;
          background:rgba(27,79,114,.4);border:1px solid rgba(46,134,193,.3);
          color:rgba(255,255,255,.7);font-size:11px;font-weight:600;
          letter-spacing:.06em;text-transform:uppercase;
          padding:5px 14px;border-radius:999px;
          font-family:'DM Sans',sans-serif;margin-bottom:16px;
        }
      `}</style>

      <section id="home" ref={ref} style={{
        position:'relative', minHeight:'100vh',
        display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
        overflow:'hidden', padding:'100px 24px 40px',
      }}>

        {/* ── Background ── */}
        <div style={{ position:'absolute', inset:0, zIndex:0 }}>
          <img
            src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1920&q=90&auto=format&fit=crop"
            alt=""
            style={{ width:'100%', height:'100%', objectFit:'cover', objectPosition:'center' }}
          />
          {/* Navy-blue tinted overlay — no purple */}
          <div style={{ position:'absolute', inset:0, background:'linear-gradient(135deg, rgba(8,20,40,.95) 0%, rgba(11,30,60,.90) 50%, rgba(14,50,81,.75) 100%)' }}/>
          {/* Subtle bottom fade */}
          <div style={{ position:'absolute', bottom:0, left:0, right:0, height:'30%', background:'linear-gradient(to top, rgba(8,20,40,.6), transparent)' }}/>
        </div>

        {/* ── Decorative rings ── */}
        <div className="h-ring1" style={{ width:620, height:620, top:'50%', left:'50%' }}/>
        <div className="h-ring2" style={{ width:940, height:940, top:'50%', left:'50%' }}/>

        {/* ── Floating info cards ── */}
        <div className="h-float-card" style={{ top:'22%', left:'5%', animationDelay:'0s' }}>
          <div style={{ width:36, height:36, borderRadius:10, background:'linear-gradient(135deg,#1B4F72,#2E86C1)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:18 }}>🌍</div>
          <div>
            <div style={{ fontSize:13, fontWeight:700 }}>Global Reach</div>
            <div style={{ fontSize:11, opacity:.65 }}>30+ Countries</div>
          </div>
        </div>
        <div className="h-float-card" style={{ top:'20%', right:'5%', animationDelay:'1.2s' }}>
          <div style={{ width:36, height:36, borderRadius:10, background:'linear-gradient(135deg,#0E3251,#1B4F72)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:18 }}>✈️</div>
          <div>
            <div style={{ fontSize:13, fontWeight:700 }}>Visa Assistance</div>
            <div style={{ fontSize:11, opacity:.65 }}>End-to-End Support</div>
          </div>
        </div>
        {/* ── Main content ── */}
        <div style={{ position:'relative', zIndex:10, maxWidth:780, width:'100%', textAlign:'center' }}>

          {/* License pill */}
          <div className="h-reveal" style={{ marginBottom:8 }}>
            <span className="h-license">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#2E86C1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
              Govt. Licensed · Code SE008 · 0176 / RWP
            </span>
          </div>


          {/* Headline */}
          <h1 className="h-reveal" style={{
            fontFamily:"'Playfair Display', serif", fontWeight:700,
            fontSize:'clamp(36px,6vw,70px)',
            color:'#fff', lineHeight:1.1, marginBottom:24,
            transitionDelay:'.1s',
          }}>
            Your Future,{' '}
            <span style={{
              background:'linear-gradient(135deg,#7EC8E3 0%,#2E86C1 60%,#1B4F72 100%)',
              WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text',
            }}>
              Globally Placed
            </span>
          </h1>

          {/* Sub-text */}
          <p className="h-reveal" style={{
            fontSize:'clamp(15px,1.8vw,18px)', color:'rgba(255,255,255,.68)',
            lineHeight:1.75, maxWidth:580, margin:'0 auto 36px',
            fontFamily:"'DM Sans', sans-serif",
            transitionDelay:'.2s',
          }}>
            Shameem Express connects skilled Pakistani professionals with reputable employers across the Gulf, Middle East, and beyond — with complete documentation and visa support.
          </p>

          {/* CTA buttons */}
          <div className="h-reveal" style={{
            display:'flex', flexWrap:'wrap', gap:14, justifyContent:'center',
            marginBottom:60, transitionDelay:'.3s',
          }}>
            <button
              onClick={() => document.getElementById('getintouch')?.scrollIntoView({ behavior:'smooth' })}
              style={{
                display:'inline-flex', alignItems:'center', gap:8,
                background:'linear-gradient(135deg,#1B4F72,#0E3251)',
                color:'#fff', fontFamily:"'DM Sans',sans-serif", fontWeight:600,
                fontSize:16, padding:'15px 32px', borderRadius:12, border:'none', cursor:'pointer',
                boxShadow:'0 6px 24px rgba(14,50,81,.45), inset 0 1px 0 rgba(255,255,255,.12)',
                transition:'transform .2s, box-shadow .2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='0 10px 32px rgba(14,50,81,.55)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='0 6px 24px rgba(14,50,81,.45)'; }}
            >
              Apply Now
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </button>

            <button
              onClick={() => document.getElementById('services')?.scrollIntoView({ behavior:'smooth' })}
              style={{
                display:'inline-flex', alignItems:'center', gap:8,
                background:'rgba(255,255,255,.08)', backdropFilter:'blur(10px)',
                color:'#fff', fontFamily:"'DM Sans',sans-serif", fontWeight:600,
                fontSize:16, padding:'14px 32px', borderRadius:12,
                border:'1px solid rgba(255,255,255,.2)', cursor:'pointer',
                transition:'background .2s, border-color .2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.background='rgba(255,255,255,.14)'; e.currentTarget.style.borderColor='rgba(126,200,227,.4)'; }}
              onMouseLeave={e => { e.currentTarget.style.background='rgba(255,255,255,.08)'; e.currentTarget.style.borderColor='rgba(255,255,255,.2)'; }}
            >
              Our Services
            </button>
          </div>

          {/* Stats bar */}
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