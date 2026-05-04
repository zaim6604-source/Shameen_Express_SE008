import { useState, useRef, useEffect } from 'react';

const WA = '923008500291';

const jobs = [
  'Construction & Civil Work', 'Electrical & Mechanical', 'Hospitality & Hotel Staff',
  'Security & Guard Services', 'Drivers & Transportation', 'IT & Software Professionals',
  'Healthcare & Medical', 'Domestic & Housekeeping', 'Oil & Gas Industry',
  'Teaching & Education', 'Accounting & Finance', 'Other / General Enquiry',
];

const buildMsg = (d) =>
  encodeURIComponent(
    `🌟 *New Enquiry — Shameem Express*\n` +
    `━━━━━━━━━━━━━━━━━━━━━━━━\n\n` +
    `👤 *Name:*         ${d.name}\n` +
    `📞 *Phone:*        ${d.phone}\n` +
    `📧 *Email:*        ${d.email || 'Not provided'}\n` +
    `💼 *Job Interest:* ${d.job}\n\n` +
    `📝 *Message:*\n${d.msg}\n\n` +
    `━━━━━━━━━━━━━━━━━━━━━━━━\n` +
    `_Sent from Shameem Express website_`
  );

const whyItems = [
  { icon: '⚡', title: 'Quick Response',      desc: 'We get back to every enquiry within 2 hours on working days.' },
  { icon: '🔒', title: 'Fully Confidential',  desc: 'All personal information you share stays strictly private.' },
  { icon: '💬', title: 'Free First Consult',  desc: 'Initial guidance and job matching advice costs you nothing.' },
  { icon: '📋', title: 'Full Doc Support',    desc: 'We assist with all paperwork — visa, contracts, attestation.' },
];

export default function GetInTouch() {
  const ref = useRef(null);
  const [f, setF]     = useState({ name:'', phone:'', email:'', job:'', msg:'' });
  const [err, setErr] = useState({});
  const [done, setDone] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (e) => e.forEach(en => { if (en.isIntersecting) en.target.classList.add('show'); }),
      { threshold: 0.1 }
    );
    ref.current?.querySelectorAll('.reveal,.reveal-l,.reveal-r').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const ch = (k) => (e) => {
    setF(p => ({ ...p, [k]: e.target.value }));
    if (err[k]) setErr(p => ({ ...p, [k]: '' }));
  };

  const validate = () => {
    const e = {};
    if (!f.name.trim() || f.name.trim().length < 3)    e.name  = 'Please enter your full name.';
    if (!f.phone.trim() || !/^[0-9+\-\s]{7,15}$/.test(f.phone.trim())) e.phone = 'Enter a valid phone number.';
    if (f.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email))        e.email = 'Enter a valid email address.';
    if (!f.job)                                        e.job   = 'Please select your area of interest.';
    if (!f.msg.trim() || f.msg.trim().length < 20)    e.msg   = 'Message must be at least 20 characters.';
    return e;
  };

  const submit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErr(errs); return; }
    window.open(`https://wa.me/${WA}?text=${buildMsg({ name:f.name, phone:f.phone, email:f.email, job:f.job, msg:f.msg })}`, '_blank');
    setDone(true);
    setTimeout(() => { setDone(false); setF({ name:'', phone:'', email:'', job:'', msg:'' }); }, 4500);
  };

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
        .gf-section { background:#0B1C2E; padding:96px 24px; position:relative; overflow:hidden; }
        .gf-section::before {
          content:'';position:absolute;inset:0;
          background-image:radial-gradient(circle, rgba(46,134,193,.06) 1px, transparent 1px);
          background-size:36px 36px;pointer-events:none;
        }
        .gf-inner { max-width:1160px; margin:0 auto; position:relative;z-index:1; }

        /* ── Chip ── */
        .gf-chip {
          display:inline-flex;align-items:center;gap:8px;
          background:rgba(46,134,193,.12);border:1px solid rgba(46,134,193,.3);
          color:#7EC8E3;font-size:12px;font-weight:700;letter-spacing:.08em;
          text-transform:uppercase;padding:6px 16px;border-radius:999px;
          margin-bottom:18px;font-family:'DM Sans',sans-serif;
        }

        /* ── Divider ── */
        .gf-divider { width:48px;height:3px;background:linear-gradient(90deg,#1B4F72,#2E86C1);border-radius:99px;margin:14px auto 0; }

        /* ── Layout ── */
        .gf-layout { display:grid;grid-template-columns:2fr 3fr;gap:40px;align-items:start; }
        @media(max-width:900px){ .gf-layout{grid-template-columns:1fr} }

        /* ── Left column ── */
        .gf-left { display:flex;flex-direction:column;gap:16px; }

        /* Why card */
        .gf-why-card {
          border-radius:20px;padding:30px;
          background:rgba(255,255,255,.04);
          border:1px solid rgba(255,255,255,.1);
          backdrop-filter:blur(8px);
        }
        .gf-why-title {
          font-family:'Playfair Display',serif;font-weight:700;font-size:19px;
          color:#fff;margin-bottom:22px;
          padding-bottom:14px;border-bottom:1px solid rgba(255,255,255,.08);
        }
        .gf-why-item { display:flex;gap:14px;margin-bottom:16px; }
        .gf-why-item:last-child { margin-bottom:0; }
        .gf-why-icon {
          width:40px;height:40px;border-radius:10px;flex-shrink:0;
          background:rgba(27,79,114,.5);border:1px solid rgba(46,134,193,.25);
          display:flex;align-items:center;justify-content:center;font-size:17px;
        }
        .gf-why-name { font-size:14px;font-weight:600;color:#fff;margin-bottom:3px;font-family:'DM Sans',sans-serif; }
        .gf-why-desc { font-size:13px;color:rgba(255,255,255,.5);line-height:1.55;font-family:'DM Sans',sans-serif; }

        /* WhatsApp direct link */
        .gf-wa-direct {
          display:flex;align-items:center;gap:14px;
          background:linear-gradient(135deg,#1a7a3a,#16a34a);
          border-radius:16px;padding:18px 20px;color:#fff;
          text-decoration:none;transition:transform .25s,box-shadow .25s;
          border:1px solid rgba(255,255,255,.1);
        }
        .gf-wa-direct:hover { transform:translateY(-3px);box-shadow:0 12px 32px rgba(22,163,74,.35); }
        .gf-wa-icon {
          width:44px;height:44px;border-radius:12px;flex-shrink:0;
          background:rgba(255,255,255,.15);
          display:flex;align-items:center;justify-content:center;
        }
        .gf-wa-label { font-weight:700;font-size:15px;color:#fff;font-family:'DM Sans',sans-serif; }
        .gf-wa-sub   { font-size:12px;color:rgba(255,255,255,.65);margin-top:2px;font-family:'DM Sans',sans-serif; }

        /* ── Form card ── */
        .gf-form-card {
          background:#fff;border-radius:24px;padding:40px;
          box-shadow:0 8px 48px rgba(0,0,0,.25);
          border:1px solid rgba(255,255,255,.06);
        }
        @media(max-width:600px){ .gf-form-card{padding:24px} }

        .gf-form-head-title {
          font-family:'Playfair Display',serif;font-weight:700;
          font-size:22px;color:#0E3251;margin-bottom:4px;
        }
        .gf-form-head-sub { font-size:14px;color:#5d7a8a;margin-bottom:28px;font-family:'DM Sans',sans-serif; }

        /* ── Fields ── */
        .gf-row { display:grid;grid-template-columns:1fr 1fr;gap:16px; }
        @media(max-width:600px){ .gf-row{grid-template-columns:1fr} }

        .gf-field-wrap { display:flex;flex-direction:column;gap:0; }
        .gf-label {
          display:block;font-size:12px;font-weight:700;
          color:#1B4F72;margin-bottom:7px;letter-spacing:.04em;
          text-transform:uppercase;font-family:'DM Sans',sans-serif;
        }
        .gf-req { color:#ef4444; }
        .gf-opt { color:#94a3b8;font-weight:400;text-transform:none;letter-spacing:0; }

        /* field & err already defined globally — add extras here */
        .gf-error {
          font-size:12px;color:#ef4444;margin-top:5px;
          display:flex;align-items:center;gap:4px;font-family:'DM Sans',sans-serif;
        }
        .gf-char {
          font-size:11px;color:#94a3b8;text-align:right;
          margin-top:4px;font-family:'DM Sans',sans-serif;
        }
        .gf-note {
          font-size:12px;color:#94a3b8;text-align:center;
          margin-top:10px;font-family:'DM Sans',sans-serif;
        }

        /* ── Submit button ── */
        .gf-submit {
          width:100%;display:flex;align-items:center;justify-content:center;gap:10px;
          background:linear-gradient(135deg,#25D366,#1aad53);
          color:#fff;font-family:'DM Sans',sans-serif;font-weight:700;
          font-size:15px;padding:15px 32px;border-radius:12px;border:none;cursor:pointer;
          box-shadow:0 6px 24px rgba(37,211,102,.35),inset 0 1px 0 rgba(255,255,255,.15);
          transition:transform .2s,box-shadow .2s;
        }
        .gf-submit:hover { transform:translateY(-2px);box-shadow:0 10px 32px rgba(37,211,102,.45); }
        .gf-submit svg:last-child { transition:transform .2s; }
        .gf-submit:hover svg:last-child { transform:translateX(3px); }

        /* ── Success state ── */
        .gf-success {
          display:flex;flex-direction:column;align-items:center;
          justify-content:center;padding:56px 24px;text-align:center;
        }
        .gf-suc-ring {
          width:88px;height:88px;border-radius:50%;
          background:linear-gradient(135deg,#1B4F72,#2E86C1);
          display:flex;align-items:center;justify-content:center;
          margin-bottom:22px;
          box-shadow:0 8px 32px rgba(27,79,114,.35);
        }
      `}</style>

      <section id="getintouch" className="gf-section" ref={ref}>
        <div className="gf-inner">

          {/* ── Header ── */}
          <div style={{ textAlign:'center', marginBottom:56 }} className="reveal">
            <div className="gf-chip">
              <span style={{ width:6,height:6,borderRadius:'50%',background:'#2E86C1',display:'inline-block' }}/>
              Apply Now
            </div>
            <h2 style={{ fontFamily:"'Playfair Display',serif", fontWeight:700, fontSize:'clamp(30px,4vw,46px)', color:'#fff', marginBottom:14 }}>
              Ready to Work{' '}
              <span style={{ background:'linear-gradient(135deg,#7EC8E3,#2E86C1)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>
                Abroad?
              </span>
            </h2>
            <p style={{ color:'rgba(255,255,255,.55)', fontSize:16, maxWidth:500, margin:'0 auto', lineHeight:1.75, fontFamily:"'DM Sans',sans-serif" }}>
              Complete the form below and we'll respond on WhatsApp with guidance tailored to your profile — no fees, no obligations.
            </p>
            <div className="gf-divider"/>
          </div>

          <div className="gf-layout">

            {/* ── Left panel ── */}
            <div className="gf-left reveal-l">

              {/* Why us */}
              <div className="gf-why-card">
                <div className="gf-why-title">Why Reach Out to Us?</div>
                {whyItems.map((b, i) => (
                  <div key={i} className="gf-why-item">
                    <div className="gf-why-icon">{b.icon}</div>
                    <div>
                      <div className="gf-why-name">{b.title}</div>
                      <div className="gf-why-desc">{b.desc}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* WhatsApp direct */}
              <a href={`https://wa.me/${WA}`} target="_blank" rel="noopener noreferrer" className="gf-wa-direct">
                <div className="gf-wa-icon">
                  <svg width="22" height="22" fill="#fff" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                </div>
                <div>
                  <div className="gf-wa-label">Message Us Directly on WhatsApp</div>
                  <div className="gf-wa-sub">0300-8500291 · Usually replies within 2 hrs</div>
                </div>
                <svg style={{ marginLeft:'auto', opacity:.7 }} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </a>
            </div>

            {/* ── Right: Form ── */}
            <div className="reveal-r" style={{ transitionDelay:'.15s' }}>
              <div className="gf-form-card">

                {done ? (
                  <div className="gf-success">
                    <div className="gf-suc-ring">
                      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 13l4 4L19 7"/>
                      </svg>
                    </div>
                    <h3 style={{ fontFamily:"'Playfair Display',serif", fontWeight:700, fontSize:24, color:'#0E3251', marginBottom:10 }}>
                      Enquiry Sent!
                    </h3>
                    <p style={{ color:'#5d7a8a', fontSize:15, maxWidth:280, lineHeight:1.6, fontFamily:"'DM Sans',sans-serif" }}>
                      WhatsApp has been opened with your details. Our team will get back to you shortly.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={submit} noValidate>
                    <div className="gf-form-head-title">Send Us Your Enquiry</div>
                    <div className="gf-form-head-sub">
                      Fields marked <span style={{ color:'#ef4444' }}>*</span> are required. We'll reply on WhatsApp.
                    </div>

                    <div style={{ display:'flex', flexDirection:'column', gap:18 }}>

                      {/* Row 1 */}
                      <div className="gf-row">
                        <div className="gf-field-wrap">
                          <label className="gf-label">Full Name <span className="gf-req">*</span></label>
                          <input className={`field${err.name?' err':''}`} type="text" placeholder="Muhammad Ali" value={f.name} onChange={ch('name')}/>
                          {err.name && <div className="gf-error">⚠ {err.name}</div>}
                        </div>
                        <div className="gf-field-wrap">
                          <label className="gf-label">Phone Number <span className="gf-req">*</span></label>
                          <input className={`field${err.phone?' err':''}`} type="tel" placeholder="0300-1234567" value={f.phone} onChange={ch('phone')}/>
                          {err.phone && <div className="gf-error">⚠ {err.phone}</div>}
                        </div>
                      </div>

                      {/* Row 2 */}
                      <div className="gf-row">
                        <div className="gf-field-wrap">
                          <label className="gf-label">Email <span className="gf-opt">(optional)</span></label>
                          <input className={`field${err.email?' err':''}`} type="email" placeholder="you@example.com" value={f.email} onChange={ch('email')}/>
                          {err.email && <div className="gf-error">⚠ {err.email}</div>}
                        </div>
                        <div className="gf-field-wrap">
                          <label className="gf-label">Job Category <span className="gf-req">*</span></label>
                          <select className={`field${err.job?' err':''}`} value={f.job} onChange={ch('job')} style={{ cursor:'pointer' }}>
                            <option value="">Select category…</option>
                            {jobs.map(j => <option key={j} value={j}>{j}</option>)}
                          </select>
                          {err.job && <div className="gf-error">⚠ {err.job}</div>}
                        </div>
                      </div>

                      {/* Message */}
                      <div className="gf-field-wrap">
                        <label className="gf-label">Your Message <span className="gf-req">*</span></label>
                        <textarea
                          className={`field${err.msg?' err':''}`}
                          rows={5} style={{ resize:'none' }}
                          placeholder="Tell us about your skills, experience, which country you're targeting, or any questions you have…"
                          value={f.msg} onChange={ch('msg')}
                        />
                        {err.msg && <div className="gf-error">⚠ {err.msg}</div>}
                        <div className="gf-char">{f.msg.length} / 500 characters</div>
                      </div>

                      {/* Submit */}
                      <button type="submit" className="gf-submit">
                        <svg width="20" height="20" fill="#fff" viewBox="0 0 24 24">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                        </svg>
                        Send Enquiry via WhatsApp
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12h14M12 5l7 7-7 7"/>
                        </svg>
                      </button>

                      <p className="gf-note">
                        WhatsApp will open with your information pre-filled. Free, private & no spam.
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}