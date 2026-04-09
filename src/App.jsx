import { useState, useEffect, useRef } from "react";

/* ══════════════════════════════════════════════════
   ZAMZAM · LUXURY SOUTH INDIAN FINE DINING
   Deep Purple Aurora · Gold · Karnataka
══════════════════════════════════════════════════ */

const GLOBAL_STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,600&family=Cinzel+Decorative:wght@400;700;900&family=Cinzel:wght@400;500;600;700&family=Raleway:wght@100;200;300;400&display=swap');

  *, *::before, *::after { margin:0; padding:0; box-sizing:border-box; }
  html { scroll-behavior: smooth; }

  body {
    background: #07030F;
    color: #F0E6D3;
    font-family: 'Raleway', sans-serif;
    font-weight: 300;
    overflow-x: hidden;
  }

  ::-webkit-scrollbar { width: 3px; }
  ::-webkit-scrollbar-track { background: #07030F; }
  ::-webkit-scrollbar-thumb { background: linear-gradient(#6B2FA0, #C9A84C); border-radius: 2px; }

  /* ── AURORA BG ── */
  #aurora {
    position: fixed; inset: 0; z-index: 0; pointer-events: none;
    background: #07030F; overflow: hidden;
  }
  .aura {
    position: absolute; border-radius: 50%;
    filter: blur(110px); mix-blend-mode: screen;
    will-change: transform;
  }
  .a1 { width:900px;height:700px; background:radial-gradient(ellipse,rgba(107,47,160,0.55) 0%,transparent 70%); top:-200px;left:-200px; animation:d1 22s ease-in-out infinite; }
  .a2 { width:700px;height:800px; background:radial-gradient(ellipse,rgba(150,25,120,0.45) 0%,transparent 70%); bottom:-200px;right:-200px; animation:d2 28s ease-in-out infinite; }
  .a3 { width:550px;height:550px; background:radial-gradient(ellipse,rgba(80,20,145,0.38) 0%,transparent 70%); top:35%;left:35%; animation:d3 19s ease-in-out infinite; }
  .a4 { width:380px;height:380px; background:radial-gradient(ellipse,rgba(120,40,180,0.3) 0%,transparent 70%); top:18%;right:8%; animation:d4 21s ease-in-out infinite; }
  .a5 { width:320px;height:250px; background:radial-gradient(ellipse,rgba(201,168,76,0.07) 0%,transparent 70%); top:65%;right:20%; animation:d5 15s ease-in-out infinite; }

  @keyframes d1{0%,100%{transform:translate(0,0)scale(1)}25%{transform:translate(120px,90px)scale(1.14)}60%{transform:translate(50px,170px)scale(0.9)}80%{transform:translate(-70px,60px)scale(1.08)}}
  @keyframes d2{0%,100%{transform:translate(0,0)scale(1)}30%{transform:translate(-150px,-110px)scale(1.2)}65%{transform:translate(-50px,-190px)scale(0.82)}85%{transform:translate(90px,-80px)scale(1.1)}}
  @keyframes d3{0%,100%{transform:translate(0,0)scale(1)}40%{transform:translate(-170px,130px)scale(1.28)}75%{transform:translate(110px,-90px)scale(0.78)}}
  @keyframes d4{0%,100%{transform:translate(0,0)scale(1)}35%{transform:translate(-90px,110px)scale(1.18)}70%{transform:translate(70px,-70px)scale(0.85)}}
  @keyframes d5{0%,100%{transform:translate(0,0)}50%{transform:translate(110px,-140px)}}

  /* ── STARS ── */
  .sf { position:fixed;inset:0;z-index:0;pointer-events:none; }
  .st {
    position:absolute;border-radius:50%;
    animation:twink var(--d) ease-in-out infinite var(--dl) alternate;
  }
  @keyframes twink{from{opacity:var(--lo);transform:scale(0.75)}to{opacity:var(--hi);transform:scale(1.25)}}

  /* ── PARTICLES ── */
  .pf{position:absolute;inset:0;overflow:hidden;pointer-events:none;}
  .fp{position:absolute;border-radius:50%;animation:risefp var(--d) linear infinite var(--dl);bottom:-10px;}
  @keyframes risefp{0%{transform:translateY(0)scale(0);opacity:0}10%{opacity:1}90%{opacity:.7}100%{transform:translateY(-100vh)scale(1);opacity:0}}

  /* ── GOLD SHIMMER ── */
  .gstext {
    background:linear-gradient(135deg,#7A4E08,#D4A830,#F0D570,#D4A830,#7A4E08);
    background-size:300% auto;
    -webkit-background-clip:text;background-clip:text;
    -webkit-text-fill-color:transparent;
    animation:gsh 5s linear infinite;
  }
  @keyframes gsh{to{background-position:300% center}}

  /* ── GLASS ── */
  .glass {
    background:linear-gradient(135deg,rgba(255,255,255,0.033) 0%,rgba(107,47,160,0.045) 50%,rgba(201,168,76,0.025) 100%);
    border:1px solid rgba(201,168,76,0.12);
    backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);
    transition:border-color .5s,background .5s,transform .4s,box-shadow .4s;
  }
  .glass:hover {
    border-color:rgba(201,168,76,0.38);
    background:linear-gradient(135deg,rgba(255,255,255,0.052) 0%,rgba(107,47,160,0.075) 50%,rgba(201,168,76,0.055) 100%);
    box-shadow:0 0 60px rgba(107,47,160,0.14),0 0 20px rgba(201,168,76,0.07);
    transform:translateY(-5px);
  }

  /* ── REVEAL ── */
  .rv{opacity:0;transform:translateY(38px);transition:opacity .9s cubic-bezier(.16,1,.3,1),transform .9s cubic-bezier(.16,1,.3,1);}
  .rv.in{opacity:1;transform:translateY(0);}
  .rv.d1{transition-delay:.1s}.rv.d2{transition-delay:.2s}.rv.d3{transition-delay:.3s}.rv.d4{transition-delay:.4s}

  /* ── DIVIDER ── */
  .gdiv{display:flex;align-items:center;justify-content:center;gap:14px;margin:18px 0;}
  .gline{height:1px;width:80px;background:linear-gradient(90deg,transparent,#C9A84C,transparent);}
  .gdiamond{width:7px;height:7px;background:#C9A84C;transform:rotate(45deg);box-shadow:0 0 14px rgba(201,168,76,.7);flex-shrink:0;}

  /* ── SECTION LABEL ── */
  .slbl{font-family:'Cinzel',serif;font-size:.58rem;letter-spacing:.42em;text-transform:uppercase;color:#C9A84C;margin-bottom:12px;display:block;}

  /* ── BUTTONS ── */
  .btp{
    font-family:'Cinzel',serif;font-size:.62rem;letter-spacing:.28em;text-transform:uppercase;font-weight:600;
    padding:16px 40px;border:none;cursor:pointer;
    background:linear-gradient(135deg,#7A5010,#C9A84C,#E8C870,#C9A84C,#7A5010);background-size:250% auto;
    color:#07030F;
    transition:background-position .6s,box-shadow .4s,transform .3s;
    box-shadow:0 0 24px rgba(201,168,76,.22);
    position:relative;overflow:hidden;
  }
  .btp::after{content:'';position:absolute;inset:0;background:linear-gradient(135deg,transparent 30%,rgba(255,255,255,.14) 50%,transparent 70%);transform:translateX(-100%);transition:transform .6s;}
  .btp:hover{background-position:right center;box-shadow:0 0 50px rgba(201,168,76,.5),0 0 80px rgba(107,47,160,.18);transform:translateY(-2px);}
  .btp:hover::after{transform:translateX(100%);}

  .bto{
    font-family:'Cinzel',serif;font-size:.62rem;letter-spacing:.28em;text-transform:uppercase;font-weight:500;
    padding:15px 39px;border:1px solid rgba(201,168,76,.45);background:transparent;color:#C9A84C;cursor:pointer;
    transition:border-color .4s,background .4s,box-shadow .4s,transform .3s;
  }
  .bto:hover{border-color:#C9A84C;background:rgba(201,168,76,.07);box-shadow:0 0 32px rgba(201,168,76,.18),inset 0 0 20px rgba(201,168,76,.04);transform:translateY(-2px);}

  /* ── DISH CARD ── */
  .dc{position:relative;overflow:hidden;cursor:pointer;border:1px solid rgba(201,168,76,.1);transition:border-color .5s,transform .5s,box-shadow .5s;}
  .dc:hover{border-color:rgba(201,168,76,.45);transform:translateY(-10px);box-shadow:0 24px 64px rgba(107,47,160,.28),0 0 30px rgba(201,168,76,.1);}
  .dcimg{width:100%;height:280px;object-fit:cover;display:block;transition:transform .8s cubic-bezier(.16,1,.3,1);}
  .dc:hover .dcimg{transform:scale(1.12);}

  /* ── NAV ── */
  .nav{position:fixed;top:0;left:0;right:0;z-index:100;display:flex;align-items:center;justify-content:space-between;padding:22px 64px;transition:padding .5s,background .5s,border-color .5s,box-shadow .5s;}
  .nav.sc{padding:12px 64px;background:rgba(7,3,15,.93);border-bottom:1px solid rgba(201,168,76,.1);backdrop-filter:blur(28px);box-shadow:0 8px 48px rgba(107,47,160,.12);}
  .nl{font-family:'Cinzel',serif;font-size:.59rem;letter-spacing:.28em;text-transform:uppercase;background:none;border:none;cursor:pointer;color:#7A6A9A;padding-bottom:3px;border-bottom:1px solid transparent;transition:color .3s,border-color .3s;}
  .nl:hover,.nl.ac{color:#C9A84C;border-bottom-color:rgba(201,168,76,.5);}

  /* ── PORTFOLIO ── */
  .pi{position:relative;overflow:hidden;cursor:zoom-in;display:block;break-inside:avoid;margin-bottom:10px;}
  .pi img{width:100%;object-fit:cover;display:block;transition:transform .7s;}
  .pi:hover img{transform:scale(1.08);}
  .pov{position:absolute;inset:0;background:linear-gradient(to top,rgba(7,3,15,.93) 0%,rgba(107,47,160,.28) 60%,transparent 100%);opacity:0;transition:opacity .4s;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding:24px;}
  .pi:hover .pov{opacity:1;}

  /* ── TESTIMONIAL ── */
  .tfa{animation:tfi .7s ease forwards;}
  @keyframes tfi{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}

  /* ── INPUT ── */
  .li{width:100%;background:transparent;border:none;border-bottom:1px solid rgba(201,168,76,.18);padding:12px 0;color:#F0E6D3;font-family:'Raleway',sans-serif;font-size:.9rem;font-weight:300;outline:none;transition:border-color .4s;}
  .li::placeholder{color:rgba(200,184,154,.28);}
  .li:focus{border-bottom-color:#C9A84C;}

  /* ── GLOW RINGS ── */
  .gr{position:absolute;border-radius:50%;border:1px solid rgba(201,168,76,.1);animation:grp 4s ease-in-out infinite;pointer-events:none;}
  @keyframes grp{0%,100%{opacity:.25;transform:scale(1)}50%{opacity:.6;transform:scale(1.05)}}

  /* ── HERO ANIMS ── */
  @keyframes hf{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:translateY(0)}}
  .h1{animation:hf 1s .2s ease both}
  .h2{animation:hf 1s .5s ease both}
  .h3{animation:hf 1s .8s ease both}
  .h4{animation:hf 1s 1.1s ease both}
  .h5{animation:hf 1s 1.4s ease both}

  /* ── QUOTE FADE ── */
  @keyframes qf{from{opacity:0}to{opacity:1}}

  /* ── SCROLL CARET ── */
  @keyframes sc{0%,100%{transform:translateX(-50%) translateY(0)}50%{transform:translateX(-50%) translateY(10px)}}

  /* ── MOBILE ── */
  @media(max-width:768px){
    .nav,.nav.sc{padding:16px 24px !important;}
    .hm{display:none !important;}
    .sm{display:flex !important;}
  }
  @media(min-width:769px){.sm{display:none !important;}}
`;

/* ─── DATA ─── */
const NAV_LINKS = ["Home", "About", "Services", "Portfolio", "Contact"];

const DISHES = [
  { name: "Ghee Roast Masala Dosa", desc: "Stone-ground red chilli masala, 48-hour fermented batter, aged ghee, coconut chutney trio", tag: "Chef's Signature", price: "₹ 1,850", img: "https://images.unsplash.com/photo-1630383249896-424e482df921?w=700&q=85" },
  { name: "Kerala Prawn Moilee", desc: "Tiger prawns, first-press coconut milk, turmeric broth, kaffir lime, hand-beaten appam", tag: "Most Loved", price: "₹ 3,200", img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=700&q=85" },
  { name: "Chettinad Pepper Lamb", desc: "48-hour braised lamb shank, black pepper kuzhambu, stone-ground masala, millet puttu", tag: "Heritage Recipe", price: "₹ 4,400", img: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=700&q=85" },
  { name: "Mysore Silk Payasam", desc: "Saffron-rose vermicelli, 24K gold leaf, crushed pistachio, chilled royal milk", tag: "Royal Dessert", price: "₹ 1,250", img: "https://images.unsplash.com/photo-1551529834-525807d6b4f3?w=700&q=85" },
];

const USPS = [
  { icon: "🌾", title: "Farm-to-Leaf Freshness", desc: "Every spice, herb, and grain arrives daily from certified organic farms across Tamil Nadu, Kerala, and Karnataka." },
  { icon: "👑", title: "300-Year Heritage Recipes", desc: "Our culinary archives span three centuries of royal South Indian kitchens — Chettinad, Mysore Palace, Malabar Nawabs." },
  { icon: "✨", title: "Sanctuary Ambience", desc: "Every corner of ZAMZAM is designed to transport you — from hand-woven silk curtains to vetiver-scented air." },
  { icon: "🫙", title: "Stone-Ground Masalas", desc: "All spice blends are ground fresh each morning on traditional granite ammi kal — zero preservatives, always." },
];

const TESTIMONIALS = [
  { name: "Chef Ranveer Brar", role: "Celebrity Chef & Food Author, India", quote: "ZAMZAM doesn't just plate food — it plates memory. Every bite pulled me into a grandmother's kitchen and a king's court simultaneously. India's absolute finest.", stars: 5 },
  { name: "Niveditha Krishnan", role: "Food Vlogger · 4.2M Subscribers", quote: "I've reviewed 300 restaurants across South India and nothing — absolutely nothing — comes close to the Ghee Roast here. Worth every rupee and every mile.", stars: 5 },
  { name: "Ashwin Rajagopalan", role: "Culinary Editor, Food & Travel India", quote: "Three visits. Three standing ovations. ZAMZAM is not a restaurant — it is a living, breathing archive of South India's most glorious culinary traditions.", stars: 5 },
  { name: "Lakshmi Nair", role: "YouTube Chef & Food Influencer", quote: "When I tasted the Mysore Silk Payasam, I genuinely wept. Chef Suresh has done something miraculous here — pure poetry in a bowl.", stars: 5 },
];

const SERVICES = [
  { icon: "🍽️", title: "Nine-Course Tasting Menu", desc: "A journey through nine emotional essences of Indian cuisine — each dish crafted to evoke a different Rasa. Seasonal, instinctive, deeply personal." },
  { icon: "🥂", title: "Private Mahal Events", desc: "Exclusive silk-draped suites for up to 60 guests, lit by antique brass lamps. Weddings, proposals, milestones, corporate celebrations." },
  { icon: "🚐", title: "Royal Catering Service", desc: "Bring the ZAMZAM experience to your estate. Our brigade delivers the same heritage-quality cuisine with full staging and service, anywhere in Karnataka." },
  { icon: "📅", title: "Online Reservations", desc: "Reserve your table instantly. Personalise with dietary notes, occasion requests, and seating preferences — in English or Kannada." },
];

const PORTFOLIO_ITEMS = [
  { category: "Food", img: "https://images.unsplash.com/photo-1630383249896-424e482df921?w=600&q=80", title: "Ghee Roast Dosa" },
  { category: "Interior", img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=80", title: "The Main Mahal" },
  { category: "Food", img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=80", title: "Prawn Moilee" },
  { category: "Events", img: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=600&q=80", title: "Royal Wedding Banquet" },
  { category: "Interior", img: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=600&q=80", title: "The Spice Lounge" },
  { category: "Food", img: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80", title: "Chettinad Lamb" },
  { category: "Events", img: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&q=80", title: "Corporate Sadhya" },
  { category: "Interior", img: "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=600&q=80", title: "Brass Lantern Hall" },
  { category: "Food", img: "https://images.unsplash.com/photo-1551529834-525807d6b4f3?w=600&q=80", title: "Saffron Payasam" },
];

const TIMELINE = [
  { year: "2008", title: "The Heritage Begins", desc: "Chef Suresh Krishnamurthy opens ZAMZAM as a 24-seat intimate dining room in Mysuru — rooted in three generations of Chettinad culinary wisdom." },
  { year: "2012", title: "National Recognition", desc: "Times Food Award for Best South Indian Fine Dining. The Ghee Roast Dosa featured in Condé Nast Traveller India's 'Top 10 Dishes of the Decade.'" },
  { year: "2017", title: "The Grand Expansion", desc: "A full renovation transforms ZAMZAM into a 140-seat heritage temple with private Mahal suites and a live masala-grinding atrium." },
  { year: "2023", title: "Asia's 50 Best List", desc: "ZAMZAM enters Asia's 50 Best Restaurants — the first South Indian vegetarian-forward restaurant ever to earn this honour." },
];

const QUOTES = [
  "Spice is the language of the South — we speak it fluently, lovingly, and always from the heart.",
  "Every grain of rice carries the memory of rain, of soil, and of the hands that first loved it.",
  "Luxury is not decoration. Luxury is when every detail is felt before it is ever seen.",
  "South India's kitchen is the oldest laboratory of flavour the world has ever known.",
];

/* ─── HELPERS ─── */
function GoldDivider() {
  return <div className="gdiv"><div className="gline"/><div className="gdiamond"/><div className="gline"/></div>;
}
function SL({ label }) {
  return <span className="slbl">{label}</span>;
}
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.rv');
    const io = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); }), { threshold: 0.12 });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  });
}

/* ─── AURORA ─── */
function Aurora() {
  return (
    <div id="aurora">
      {['a1','a2','a3','a4','a5'].map(c => <div key={c} className={`aura ${c}`}/>)}
    </div>
  );
}

/* ─── STARS ─── */
function Stars() {
  const stars = Array.from({length:80},(_,i)=>({
    id:i, x:Math.random()*100, y:Math.random()*100,
    sz:Math.random()*1.8+0.4,
    d:`${Math.random()*5+3}s`, dl:`${Math.random()*6}s`,
    lo:Math.random()*0.15+0.08, hi:Math.random()*0.5+0.25,
    c:i%5===0?'rgba(201,168,76,.7)':i%7===0?'rgba(155,90,220,.6)':'rgba(255,255,255,.45)',
  }));
  return (
    <div className="sf">
      {stars.map(s=>(
        <div key={s.id} className="st" style={{left:`${s.x}%`,top:`${s.y}%`,width:s.sz,height:s.sz,background:s.c,'--d':s.d,'--dl':s.dl,'--lo':s.lo,'--hi':s.hi}}/>
      ))}
    </div>
  );
}

/* ─── PARTICLES ─── */
function Particles({n=18}) {
  const ps = Array.from({length:n},(_,i)=>({
    id:i, left:`${Math.random()*100}%`,
    sz:Math.random()*3+1.5,
    d:`${Math.random()*14+8}s`, dl:`${Math.random()*12}s`,
    c:i%3===0?'rgba(201,168,76,.6)':i%3===1?'rgba(125,55,185,.5)':'rgba(255,255,255,.3)',
  }));
  return (
    <div className="pf">
      {ps.map(p=>(
        <div key={p.id} className="fp" style={{left:p.left,width:p.sz,height:p.sz,background:p.c,'--d':p.d,'--dl':p.dl}}/>
      ))}
    </div>
  );
}

/* ─── NAVBAR ─── */
function Navbar({activePage,setActivePage}) {
  const [scrolled,setScrolled]=useState(false);
  const [mob,setMob]=useState(false);
  useEffect(()=>{
    const fn=()=>setScrolled(window.scrollY>40);
    window.addEventListener('scroll',fn);
    return ()=>window.removeEventListener('scroll',fn);
  },[]);
  return (
    <nav className={`nav${scrolled?' sc':''}`}>
      {/* Logo */}
      <button onClick={()=>setActivePage('Home')} style={{background:'none',border:'none',cursor:'pointer',textAlign:'left'}}>
        <div className="gstext" style={{fontFamily:"'Cinzel Decorative',serif",fontSize:'1.35rem',fontWeight:700,letterSpacing:'0.1em',lineHeight:1.1}}>ZAMZAM</div>
        <div style={{fontFamily:"'Cormorant Garamond',serif",fontStyle:'italic',fontSize:'0.68rem',color:'#7A5A28',letterSpacing:'0.22em',marginTop:'2px'}}>Fine South Indian Dining</div>
      </button>

      {/* Desktop links */}
      <ul className="hm" style={{display:'flex',gap:'36px',listStyle:'none',alignItems:'center'}}>
        {NAV_LINKS.map(p=>(
          <li key={p}><button className={`nl${activePage===p?' ac':''}`} onClick={()=>setActivePage(p)}>{p}</button></li>
        ))}
      </ul>

      {/* Desktop CTA */}
      <button onClick={()=>setActivePage('Contact')} className="bto hm" style={{padding:'11px 28px'}}>Book a Table</button>

      {/* Mobile toggle */}
      <button onClick={()=>setMob(!mob)} className="sm" style={{display:'none',background:'none',border:'none',cursor:'pointer',color:'#C9A84C',fontSize:'1.5rem'}}>
        {mob?'✕':'☰'}
      </button>

      {mob&&(
        <div style={{position:'absolute',top:'100%',left:0,right:0,background:'rgba(7,3,15,.97)',backdropFilter:'blur(28px)',borderTop:'1px solid rgba(201,168,76,.1)',display:'flex',flexDirection:'column',alignItems:'center',gap:'24px',padding:'36px 24px'}}>
          {NAV_LINKS.map(p=>(
            <button key={p} className={`nl${activePage===p?' ac':''}`} onClick={()=>{setActivePage(p);setMob(false);}}>{p}</button>
          ))}
          <button onClick={()=>{setActivePage('Contact');setMob(false);}} className="btp" style={{marginTop:'8px'}}>Book a Table</button>
        </div>
      )}
    </nav>
  );
}

/* ─── HOME ─── */
function Home({setActivePage}) {
  const [ti,setTi]=useState(0);
  const [qi,setQi]=useState(0);
  useReveal();
  useEffect(()=>{
    const t1=setInterval(()=>setTi(p=>(p+1)%TESTIMONIALS.length),6000);
    const t2=setInterval(()=>setQi(p=>(p+1)%QUOTES.length),5000);
    return ()=>{clearInterval(t1);clearInterval(t2);};
  },[]);

  const S = {
    section: { padding:'110px 64px', maxWidth:'1440px', margin:'0 auto' },
    h2: { fontFamily:"'Cormorant Garamond',serif", fontSize:'clamp(2.4rem,6vw,4rem)', fontWeight:400, color:'#F0E6D3' },
    body: { fontFamily:"'Raleway',sans-serif", color:'#7A6A8A', fontSize:'0.85rem', lineHeight:1.85, fontWeight:300 },
    italic: { fontFamily:"'Cormorant Garamond',serif", fontStyle:'italic', color:'#8A7A9A', fontSize:'1.1rem', lineHeight:1.9 },
  };

  return (
    <div style={{position:'relative',zIndex:1}}>

      {/* ══ HERO ══ */}
      <section style={{minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center',textAlign:'center',position:'relative',overflow:'hidden',padding:'140px 24px 80px'}}>
        <div style={{position:'absolute',inset:0}}>
          <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80" alt="" style={{width:'100%',height:'100%',objectFit:'cover',opacity:0.07}}/>
          <div style={{position:'absolute',inset:0,background:'linear-gradient(to bottom,rgba(7,3,15,.55) 0%,transparent 40%,rgba(7,3,15,.92) 100%)'}}/>
        </div>
        {/* Rings */}
        <div className="gr" style={{width:'580px',height:'580px',top:'50%',left:'50%',transform:'translate(-50%,-50%)',animationDelay:'0s'}}/>
        <div className="gr" style={{width:'820px',height:'820px',top:'50%',left:'50%',transform:'translate(-50%,-50%)',animationDelay:'2s',borderColor:'rgba(107,47,160,.07)'}}/>
        <Particles n={22}/>

        <div style={{position:'relative',maxWidth:'940px',margin:'0 auto'}}>
          <div className="h1"><SL label="Established 2008 · Mysuru, Karnataka"/></div>
          <div className="h1" style={{display:'flex',alignItems:'center',justifyContent:'center',gap:'12px',marginBottom:'28px'}}>
            <div style={{height:'1px',width:'50px',background:'linear-gradient(to right,transparent,rgba(201,168,76,.45))'}}/>
            <span style={{fontFamily:"'Cinzel',serif",fontSize:'0.56rem',color:'rgba(201,168,76,.5)',letterSpacing:'0.35em'}}>✦ THREE CENTURIES OF SOUTH INDIAN HERITAGE ✦</span>
            <div style={{height:'1px',width:'50px',background:'linear-gradient(to left,transparent,rgba(201,168,76,.45))'}}/>
          </div>

          <h1 className="h2" style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'clamp(3.4rem,9.5vw,8.5rem)',fontWeight:300,lineHeight:1.0,color:'#F0E6D3',marginBottom:'8px',letterSpacing:'-0.01em'}}>
            Savour the Soul<br/>
            <em className="gstext" style={{fontStyle:'italic',fontWeight:300}}>of the South</em>
          </h1>

          <div className="h3"><GoldDivider/></div>

          <p className="h3" style={{fontFamily:"'Cormorant Garamond',serif",fontStyle:'italic',fontSize:'clamp(1rem,2.8vw,1.4rem)',fontWeight:300,color:'#A89878',maxWidth:'580px',margin:'0 auto 18px',lineHeight:1.78}}>
            Where three centuries of royal South Indian kitchens meet an obsession with perfection — in the heart of Karnataka.
          </p>

          <div className="h4" style={{minHeight:'44px',margin:'0 auto 44px',maxWidth:'600px'}}>
            <p key={qi} style={{fontFamily:"'Cormorant Garamond',serif",fontStyle:'italic',color:'rgba(201,168,76,.52)',fontSize:'0.95rem',letterSpacing:'0.04em',animation:'qf .9s ease'}}>
              "{QUOTES[qi]}"
            </p>
          </div>

          <div className="h5" style={{display:'flex',gap:'16px',justifyContent:'center',flexWrap:'wrap'}}>
            <button onClick={()=>setActivePage('Contact')} className="btp">Reserve a Table</button>
            <button onClick={()=>setActivePage('Services')} className="bto">Explore Menu</button>
          </div>
        </div>

        <div style={{position:'absolute',bottom:'36px',left:'50%',display:'flex',flexDirection:'column',alignItems:'center',gap:'10px',animation:'sc 2.8s ease-in-out infinite'}}>
          <div style={{width:'1px',height:'52px',background:'linear-gradient(to bottom,#C9A84C,transparent)'}}/>
          <span style={{fontFamily:"'Cinzel',serif",fontSize:'0.52rem',letterSpacing:'0.4em',color:'#8B6010',textTransform:'uppercase'}}>Scroll</span>
        </div>
      </section>

      {/* ══ DISHES ══ */}
      <section style={S.section}>
        <div style={{textAlign:'center',marginBottom:'64px'}}>
          <div className="rv"><SL label="Our Heritage Creations"/></div>
          <div className="rv d1"><h2 style={S.h2}>Signature Dishes</h2></div>
          <div className="rv d2"><GoldDivider/></div>
          <div className="rv d3"><p style={{...S.italic,maxWidth:'480px',margin:'12px auto 0'}}>Each plate is a living chronicle — rooted in history, refined by mastery.</p></div>
        </div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))',gap:'24px'}}>
          {DISHES.map((d,i)=>(
            <div key={i} className={`dc glass rv d${i+1}`}>
              <div style={{overflow:'hidden'}}><img src={d.img} alt={d.name} className="dcimg"/></div>
              <div style={{position:'absolute',top:'16px',left:'16px'}}>
                <span style={{fontFamily:"'Cinzel',serif",fontSize:'0.55rem',letterSpacing:'0.18em',background:'linear-gradient(135deg,#7A5010,#C9A84C)',color:'#07030F',padding:'5px 14px',textTransform:'uppercase',fontWeight:700}}>{d.tag}</span>
              </div>
              <div style={{position:'absolute',inset:0,background:'linear-gradient(to top,rgba(7,3,15,.97) 0%,rgba(7,3,15,.28) 55%,transparent 100%)',pointerEvents:'none'}}/>
              <div style={{position:'absolute',bottom:0,left:0,right:0,padding:'24px'}}>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-end',gap:'12px'}}>
                  <div>
                    <h3 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'1.22rem',fontWeight:500,color:'#F0E6D3',marginBottom:'6px'}}>{d.name}</h3>
                    <p style={{...S.body,fontSize:'0.78rem'}}>{d.desc}</p>
                  </div>
                  <span style={{fontFamily:"'Cormorant Garamond',serif",fontWeight:600,color:'#C9A84C',fontSize:'1.08rem',whiteSpace:'nowrap',flexShrink:0}}>{d.price}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ══ QUOTE BAND ══ */}
      <section style={{padding:'84px 64px',background:'linear-gradient(135deg,rgba(107,47,160,.16) 0%,rgba(150,25,115,.09) 50%,rgba(107,47,160,.16) 100%)',borderTop:'1px solid rgba(201,168,76,.08)',borderBottom:'1px solid rgba(201,168,76,.08)',textAlign:'center',position:'relative',overflow:'hidden'}}>
        <p className="rv" style={{fontFamily:"'Cormorant Garamond',serif",fontStyle:'italic',fontSize:'clamp(1.3rem,4vw,2.3rem)',fontWeight:300,color:'#F0E6D3',maxWidth:'880px',margin:'0 auto',lineHeight:1.65}}>
          "The nine rasas — <span className="gstext" style={{fontStyle:'normal'}}>love, joy, wonder, peace, courage</span> &amp; more — are the soul of Indian art. We make them the soul of every meal."
        </p>
        <p className="rv d2" style={{fontFamily:"'Cinzel',serif",fontSize:'0.6rem',letterSpacing:'0.3em',color:'#8B6010',marginTop:'28px',textTransform:'uppercase'}}>
          — Chef Suresh Krishnamurthy, Founder &amp; Executive Chef
        </p>
      </section>

      {/* ══ WHY US ══ */}
      <section style={S.section}>
        <div style={{textAlign:'center',marginBottom:'64px'}}>
          <div className="rv"><SL label="The ZAMZAM Promise"/></div>
          <div className="rv d1"><h2 style={S.h2}>Why Choose Us</h2></div>
          <div className="rv d2"><GoldDivider/></div>
        </div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))',gap:'24px'}}>
          {USPS.map((u,i)=>(
            <div key={i} className={`glass rv d${i+1}`} style={{padding:'44px 32px',textAlign:'center',position:'relative'}}>
              <div style={{position:'absolute',top:0,left:0,right:0,height:'1px',background:'linear-gradient(to right,transparent,rgba(201,168,76,.4),transparent)'}}/>
              <div style={{fontSize:'2.8rem',marginBottom:'22px'}}>{u.icon}</div>
              <h3 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'1.22rem',fontWeight:500,color:'#C9A84C',marginBottom:'14px'}}>{u.title}</h3>
              <p style={S.body}>{u.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ══ CHEF ══ */}
      <section style={{padding:'80px 64px 110px',maxWidth:'1300px',margin:'0 auto',display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(320px,1fr))',gap:'72px',alignItems:'center'}}>
        <div className="rv" style={{position:'relative'}}>
          <img src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=800&q=85" alt="Chef Suresh Krishnamurthy" style={{width:'100%',height:'580px',objectFit:'cover',display:'block'}}/>
          <div style={{position:'absolute',bottom:'-18px',right:'-18px',width:'110px',height:'110px',border:'1px solid rgba(201,168,76,.35)'}}/>
          <div style={{position:'absolute',top:'-18px',left:'-18px',width:'110px',height:'110px',border:'1px solid rgba(201,168,76,.14)'}}/>
          <div className="glass" style={{position:'absolute',top:'24px',right:'24px',padding:'16px 22px',textAlign:'center'}}>
            <p style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'2rem',fontWeight:600,color:'#C9A84C',lineHeight:1}}>25+</p>
            <p style={{fontFamily:"'Cinzel',serif",fontSize:'0.52rem',letterSpacing:'0.2em',color:'#7A6A8A',textTransform:'uppercase',marginTop:'4px'}}>Years Mastery</p>
          </div>
        </div>
        <div className="rv d2">
          <SL label="Meet the Maestro"/>
          <h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'clamp(2.2rem,5vw,3.8rem)',fontWeight:300,color:'#F0E6D3',lineHeight:1.05,marginBottom:'8px'}}>
            Chef Suresh<br/><em className="gstext" style={{fontStyle:'italic',fontWeight:300}}>Krishnamurthy</em>
          </h2>
          <GoldDivider/>
          <p style={{...S.italic,marginBottom:'20px'}}>Born in Kumbakonam, trained under the legendary Dakshin masters, refined in the palace kitchens of Mysuru — Chef Krishnamurthy carries an unbroken lineage of South Indian culinary wisdom spanning three generations.</p>
          <p style={{fontFamily:"'Cormorant Garamond',serif",color:'#C0A878',fontSize:'1.05rem',lineHeight:1.9,marginBottom:'36px',fontStyle:'italic'}}>"Every dish is an act of devotion — to the soil, the farmer, and the ancestors who first discovered that this spice, when combined with love, becomes medicine for the soul."</p>
          <div style={{display:'flex',gap:'40px'}}>
            {[['25+','Years Mastery'],['3','National Awards'],['180+','Heritage Recipes']].map(([n,l])=>(
              <div key={l}>
                <p className="gstext" style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'2.2rem',fontWeight:500}}>{n}</p>
                <p style={{fontFamily:"'Cinzel',serif",fontSize:'0.55rem',letterSpacing:'0.2em',color:'#7A6A8A',textTransform:'uppercase',marginTop:'5px'}}>{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ TESTIMONIALS ══ */}
      <section style={{padding:'100px 64px',background:'linear-gradient(135deg,rgba(26,13,46,.7) 0%,rgba(107,47,160,.11) 100%)',borderTop:'1px solid rgba(201,168,76,.07)',borderBottom:'1px solid rgba(201,168,76,.07)'}}>
        <div style={{maxWidth:'820px',margin:'0 auto',textAlign:'center'}}>
          <div className="rv"><SL label="Guest Voices"/></div>
          <div className="rv d1"><h2 style={{...S.h2,marginBottom:'4px'}}>What They Say</h2></div>
          <div className="rv d2"><GoldDivider/></div>
          <div key={ti} className="tfa" style={{marginTop:'52px',minHeight:'220px',position:'relative',padding:'0 20px'}}>
            <div style={{position:'absolute',top:'-20px',left:'0',fontFamily:"'Cormorant Garamond',serif",fontSize:'9rem',lineHeight:1,color:'rgba(201,168,76,.07)',userSelect:'none',pointerEvents:'none'}}>❝</div>
            <div style={{color:'#C9A84C',fontSize:'1.3rem',marginBottom:'20px',letterSpacing:'0.1em'}}>{'★'.repeat(TESTIMONIALS[ti].stars)}</div>
            <p style={{fontFamily:"'Cormorant Garamond',serif",fontStyle:'italic',fontSize:'clamp(1.1rem,3vw,1.6rem)',fontWeight:300,color:'#F0E6D3',lineHeight:1.7,marginBottom:'32px'}}>"{TESTIMONIALS[ti].quote}"</p>
            <p style={{fontFamily:"'Cinzel',serif",color:'#C9A84C',fontSize:'0.82rem',letterSpacing:'0.1em',marginBottom:'6px'}}>{TESTIMONIALS[ti].name}</p>
            <p style={{fontFamily:"'Raleway',sans-serif",color:'#7A6A8A',fontSize:'0.74rem',letterSpacing:'0.18em',textTransform:'uppercase',fontWeight:300}}>{TESTIMONIALS[ti].role}</p>
          </div>
          <div style={{display:'flex',justifyContent:'center',gap:'8px',marginTop:'44px'}}>
            {TESTIMONIALS.map((_,i)=>(
              <button key={i} onClick={()=>setTi(i)} style={{background:i===ti?'#C9A84C':'rgba(201,168,76,.22)',border:'none',cursor:'pointer',height:'2px',width:i===ti?'44px':'18px',transition:'all .45s'}}/>
            ))}
          </div>
        </div>
      </section>

      {/* ══ GALLERY ══ */}
      <section style={S.section}>
        <div style={{textAlign:'center',marginBottom:'64px'}}>
          <div className="rv"><SL label="The ZAMZAM World"/></div>
          <div className="rv d1"><h2 style={S.h2}>Gallery</h2></div>
          <div className="rv d2"><GoldDivider/></div>
        </div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:'10px'}}>
          {PORTFOLIO_ITEMS.slice(0,6).map((item,i)=>(
            <div key={i} className={`pi rv d${(i%3)+1}`} style={{aspectRatio:i===1?'1/1.35':'1/1'}}>
              <img src={item.img} alt={item.title} style={{width:'100%',height:'100%',objectFit:'cover'}}/>
              <div className="pov">
                <span style={{fontFamily:"'Cinzel',serif",fontSize:'0.58rem',letterSpacing:'0.25em',color:'#C9A84C',textTransform:'uppercase',marginBottom:'5px',display:'block'}}>{item.category}</span>
                <p style={{fontFamily:"'Cormorant Garamond',serif",color:'#F0E6D3',fontSize:'1.1rem',fontWeight:400}}>{item.title}</p>
              </div>
            </div>
          ))}
        </div>
        <div style={{textAlign:'center',marginTop:'44px'}} className="rv">
          <button className="bto">View Full Gallery</button>
        </div>
      </section>

      {/* ══ CTA ══ */}
      <section style={{position:'relative',padding:'110px 64px',textAlign:'center',overflow:'hidden',borderTop:'1px solid rgba(201,168,76,.09)'}}>
        <div style={{position:'absolute',inset:0,background:'linear-gradient(135deg,rgba(107,47,160,.24) 0%,rgba(150,25,115,.14) 50%,rgba(107,47,160,.24) 100%)',pointerEvents:'none'}}/>
        <Particles n={12}/>
        <div style={{position:'relative'}}>
          <div className="rv"><SL label="An Invitation of a Lifetime"/></div>
          <div className="rv d1">
            <h2 style={{fontFamily:"'Cormorant Garamond',serif",fontStyle:'italic',fontWeight:300,fontSize:'clamp(2rem,6vw,4rem)',color:'#F0E6D3',marginBottom:'36px',lineHeight:1.2}}>
              Planning something<br/><span className="gstext" style={{fontStyle:'normal'}}>extraordinary?</span>
            </h2>
          </div>
          <div className="rv d2"><button onClick={()=>setActivePage('Contact')} className="btp">Claim Your Table</button></div>
        </div>
      </section>
    </div>
  );
}

/* ─── ABOUT ─── */
function About() {
  useReveal();
  return (
    <div style={{position:'relative',zIndex:1,paddingTop:'130px'}}>
      <section style={{maxWidth:'780px',margin:'0 auto',padding:'60px 64px',textAlign:'center'}}>
        <div className="rv"><SL label="Our Legacy"/></div>
        <div className="rv d1"><h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'clamp(2.8rem,7vw,5.5rem)',fontWeight:300,color:'#F0E6D3',lineHeight:1.05,marginBottom:'12px'}}>The Story of <em className="gstext" style={{fontStyle:'italic'}}>ZAMZAM</em></h2></div>
        <div className="rv d2"><GoldDivider/></div>
        <div className="rv d3"><p style={{fontFamily:"'Cormorant Garamond',serif",fontStyle:'italic',color:'#8A7A9A',fontSize:'1.15rem',lineHeight:1.9,marginTop:'28px'}}>ZAMZAM was born from a singular vision: to make India's oldest and most sophisticated culinary tradition accessible to the world's most discerning guests — without ever losing its soul.</p></div>
      </section>
      <section style={{maxWidth:'900px',margin:'0 auto',padding:'20px 64px 110px'}}>
        {TIMELINE.map((item,i)=>(
          <div key={i} className={`rv d${i+1}`} style={{display:'flex',gap:'36px'}}>
            <div style={{display:'flex',flexDirection:'column',alignItems:'center',flexShrink:0}}>
              <div style={{width:'14px',height:'14px',borderRadius:'50%',background:'linear-gradient(135deg,#C9A84C,#8B6010)',border:'3px solid #07030F',boxShadow:'0 0 18px rgba(201,168,76,.65)',marginTop:'4px',flexShrink:0}}/>
              {i<TIMELINE.length-1&&<div style={{width:'1px',flexGrow:1,minHeight:'80px',background:'linear-gradient(to bottom,rgba(201,168,76,.35),transparent)',margin:'6px 0'}}/>}
            </div>
            <div style={{paddingBottom:i<TIMELINE.length-1?'56px':'0'}}>
              <span style={{fontFamily:"'Cinzel',serif",color:'#C9A84C',fontSize:'0.65rem',letterSpacing:'0.3em',display:'block',marginBottom:'8px'}}>{item.year}</span>
              <h3 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'1.5rem',fontWeight:500,color:'#F0E6D3',marginBottom:'10px'}}>{item.title}</h3>
              <p style={{fontFamily:"'Raleway',sans-serif",color:'#7A6A8A',fontSize:'0.9rem',lineHeight:1.85,fontWeight:300}}>{item.desc}</p>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}

/* ─── SERVICES ─── */
function Services({setActivePage}) {
  useReveal();
  return (
    <div style={{position:'relative',zIndex:1,paddingTop:'130px'}}>
      <section style={{maxWidth:'760px',margin:'0 auto',padding:'60px 64px 40px',textAlign:'center'}}>
        <div className="rv"><SL label="What We Offer"/></div>
        <div className="rv d1"><h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'clamp(2.8rem,7vw,5.5rem)',fontWeight:300,color:'#F0E6D3',marginBottom:'12px'}}>Our <em className="gstext" style={{fontStyle:'italic'}}>Services</em></h2></div>
        <div className="rv d2"><GoldDivider/></div>
        <div className="rv d3"><p style={{fontFamily:"'Cormorant Garamond',serif",fontStyle:'italic',color:'#8A7A9A',fontSize:'1.1rem',lineHeight:1.9,marginTop:'22px'}}>Every service at ZAMZAM is curated with the same exacting devotion — transforming any occasion into an extraordinary memory.</p></div>
      </section>
      <section style={{maxWidth:'1300px',margin:'0 auto',padding:'20px 64px 80px',display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))',gap:'24px'}}>
        {SERVICES.map((s,i)=>(
          <div key={i} className={`glass rv d${i+1}`} style={{padding:'48px 36px',position:'relative',overflow:'hidden'}}>
            <div style={{position:'absolute',top:0,left:0,right:0,height:'1px',background:'linear-gradient(to right,transparent,rgba(201,168,76,.48),transparent)'}}/>
            <div style={{fontSize:'2.6rem',marginBottom:'24px'}}>{s.icon}</div>
            <h3 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'1.4rem',fontWeight:500,color:'#F0E6D3',marginBottom:'14px'}}>{s.title}</h3>
            <p style={{fontFamily:"'Raleway',sans-serif",color:'#7A6A8A',lineHeight:1.88,fontWeight:300,fontSize:'0.88rem'}}>{s.desc}</p>
            <button onClick={()=>setActivePage('Contact')} style={{marginTop:'28px',background:'none',border:'none',cursor:'pointer',fontFamily:"'Cinzel',serif",fontSize:'0.58rem',letterSpacing:'0.22em',color:'#C9A84C',textTransform:'uppercase',borderBottom:'1px solid rgba(201,168,76,.3)',paddingBottom:'3px',transition:'border-color .3s'}} onMouseEnter={e=>e.target.style.borderColor='#C9A84C'} onMouseLeave={e=>e.target.style.borderColor='rgba(201,168,76,.3)'}>Enquire Now →</button>
          </div>
        ))}
      </section>
      <section style={{position:'relative',padding:'90px 64px',textAlign:'center',overflow:'hidden'}}>
        <img src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1800&q=80" alt="" style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover',opacity:.1}}/>
        <div style={{position:'absolute',inset:0,background:'linear-gradient(135deg,rgba(7,3,15,.72),rgba(107,47,160,.4))'}}/>
        <div style={{position:'relative'}}>
          <p className="rv" style={{fontFamily:"'Cormorant Garamond',serif",fontStyle:'italic',fontWeight:300,fontSize:'clamp(1.6rem,4vw,3rem)',color:'#F0E6D3',marginBottom:'32px'}}>Celebrating something precious?</p>
          <div className="rv d2"><button onClick={()=>setActivePage('Contact')} className="btp">Talk to Our Events Team</button></div>
        </div>
      </section>
    </div>
  );
}

/* ─── PORTFOLIO ─── */
function Portfolio() {
  const [filter,setFilter]=useState('All');
  const [lb,setLb]=useState(null);
  const FILTERS=['All','Food','Interior','Events'];
  const filtered=filter==='All'?PORTFOLIO_ITEMS:PORTFOLIO_ITEMS.filter(i=>i.category===filter);
  useReveal();
  return (
    <div style={{position:'relative',zIndex:1,paddingTop:'130px'}}>
      <section style={{maxWidth:'760px',margin:'0 auto',padding:'60px 64px 40px',textAlign:'center'}}>
        <div className="rv"><SL label="Visual Story"/></div>
        <div className="rv d1"><h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'clamp(2.8rem,7vw,5.5rem)',fontWeight:300,color:'#F0E6D3',marginBottom:'12px'}}>Our <em className="gstext" style={{fontStyle:'italic'}}>Portfolio</em></h2></div>
        <div className="rv d2"><GoldDivider/></div>
      </section>
      <div style={{display:'flex',justifyContent:'center',gap:'36px',marginBottom:'48px',flexWrap:'wrap',padding:'0 64px'}}>
        {FILTERS.map(f=>(
          <button key={f} onClick={()=>setFilter(f)} style={{background:'none',border:'none',cursor:'pointer',fontFamily:"'Cinzel',serif",fontSize:'0.62rem',letterSpacing:'0.22em',textTransform:'uppercase',color:filter===f?'#C9A84C':'#7A6A8A',borderBottom:filter===f?'1px solid rgba(201,168,76,.5)':'1px solid transparent',paddingBottom:'4px',transition:'all .3s'}}>{f}</button>
        ))}
      </div>
      <div style={{maxWidth:'1440px',margin:'0 auto',padding:'0 64px 100px'}}>
        <div style={{columns:'3 280px',gap:'10px'}}>
          {filtered.map((item,i)=>(
            <div key={`${filter}-${i}`} className="pi" onClick={()=>setLb(item)} style={{breakInside:'avoid',marginBottom:'10px'}}>
              <img src={item.img} alt={item.title}/>
              <div className="pov">
                <span style={{fontFamily:"'Cinzel',serif",fontSize:'0.58rem',letterSpacing:'0.25em',color:'#C9A84C',textTransform:'uppercase',marginBottom:'4px',display:'block'}}>{item.category}</span>
                <p style={{fontFamily:"'Cormorant Garamond',serif",color:'#F0E6D3',fontSize:'1.1rem'}}>{item.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      {lb&&(
        <div onClick={()=>setLb(null)} style={{position:'fixed',inset:0,zIndex:300,background:'rgba(7,3,15,.97)',backdropFilter:'blur(32px)',display:'flex',alignItems:'center',justifyContent:'center',padding:'24px'}}>
          <button onClick={()=>setLb(null)} style={{position:'absolute',top:'28px',right:'36px',background:'none',border:'none',cursor:'pointer',color:'#C9A84C',fontSize:'1.6rem'}}>✕</button>
          <div onClick={e=>e.stopPropagation()} style={{maxWidth:'820px',width:'100%'}}>
            <img src={lb.img} alt={lb.title} style={{width:'100%',maxHeight:'80vh',objectFit:'contain',display:'block'}}/>
            <div style={{textAlign:'center',marginTop:'22px'}}>
              <span style={{fontFamily:"'Cinzel',serif",fontSize:'0.58rem',letterSpacing:'0.25em',color:'#C9A84C',textTransform:'uppercase',display:'block',marginBottom:'6px'}}>{lb.category}</span>
              <p style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'1.3rem',color:'#F0E6D3'}}>{lb.title}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ─── CONTACT ─── */
function Contact() {
  const [form,setForm]=useState({name:'',email:'',phone:'',date:'',message:''});
  const [sent,setSent]=useState(false);
  useReveal();
  const sub=e=>{e.preventDefault();setSent(true);setTimeout(()=>setSent(false),5000);setForm({name:'',email:'',phone:'',date:'',message:''});};
  return (
    <div style={{position:'relative',zIndex:1,paddingTop:'130px'}}>
      <section style={{maxWidth:'760px',margin:'0 auto',padding:'60px 64px 40px',textAlign:'center'}}>
        <div className="rv"><SL label="Get In Touch"/></div>
        <div className="rv d1"><h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'clamp(2.8rem,7vw,5.5rem)',fontWeight:300,color:'#F0E6D3',marginBottom:'12px'}}>Reserve Your <em className="gstext" style={{fontStyle:'italic'}}>Table</em></h2></div>
        <div className="rv d2"><GoldDivider/></div>
      </section>
      <section style={{maxWidth:'1300px',margin:'0 auto',padding:'20px 64px 100px',display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(340px,1fr))',gap:'52px'}}>
        <div className="glass rv" style={{padding:'52px'}}>
          <h3 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'1.8rem',fontWeight:400,color:'#F0E6D3',marginBottom:'36px'}}>Your Reservation</h3>
          {sent&&<div style={{marginBottom:'24px',padding:'16px 20px',border:'1px solid rgba(201,168,76,.4)',background:'rgba(201,168,76,.07)',color:'#C9A84C',fontFamily:"'Raleway',sans-serif",fontSize:'0.85rem',letterSpacing:'0.05em'}}>✓ Received. Our host will confirm within 2 hours.</div>}
          <form onSubmit={sub} style={{display:'flex',flexDirection:'column',gap:'30px'}}>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'24px'}}>
              {[['Full Name','text','Priya Nair','name'],['Email','email','hello@example.com','email']].map(([label,type,ph,key])=>(
                <div key={key}>
                  <label style={{fontFamily:"'Cinzel',serif",fontSize:'0.55rem',letterSpacing:'0.25em',textTransform:'uppercase',color:'#7A6A8A',display:'block',marginBottom:'8px'}}>{label}</label>
                  <input type={type} required={key!=='phone'} placeholder={ph} className="li" value={form[key]} onChange={e=>setForm({...form,[key]:e.target.value})}/>
                </div>
              ))}
            </div>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'24px'}}>
              {[['Phone','tel','+91 98765 43210','phone'],['Preferred Date','date','','date']].map(([label,type,ph,key])=>(
                <div key={key}>
                  <label style={{fontFamily:"'Cinzel',serif",fontSize:'0.55rem',letterSpacing:'0.25em',textTransform:'uppercase',color:'#7A6A8A',display:'block',marginBottom:'8px'}}>{label}</label>
                  <input type={type} placeholder={ph} className="li" value={form[key]} onChange={e=>setForm({...form,[key]:e.target.value})}/>
                </div>
              ))}
            </div>
            <div>
              <label style={{fontFamily:"'Cinzel',serif",fontSize:'0.55rem',letterSpacing:'0.25em',textTransform:'uppercase',color:'#7A6A8A',display:'block',marginBottom:'8px'}}>Special Requests</label>
              <textarea rows={4} placeholder="Dietary requirements, occasion details, seating preferences..." className="li" style={{resize:'none'}} value={form.message} onChange={e=>setForm({...form,message:e.target.value})}/>
            </div>
            <button type="submit" className="btp" style={{padding:'18px',width:'100%'}}>Confirm Reservation</button>
          </form>
        </div>
        <div className="rv d2" style={{display:'flex',flexDirection:'column',gap:'24px'}}>
          <div className="glass" style={{height:'200px',position:'relative',display:'flex',alignItems:'center',justifyContent:'center',textAlign:'center',overflow:'hidden'}}>
            <div style={{position:'absolute',inset:0,background:'linear-gradient(135deg,rgba(107,47,160,.28),rgba(150,25,115,.14))'}}/>
            <div style={{position:'relative'}}>
              <p style={{fontSize:'2rem',marginBottom:'8px'}}>📍</p>
              <p style={{fontFamily:"'Cormorant Garamond',serif",color:'#F0E6D3',fontSize:'1.1rem',fontWeight:500,marginBottom:'4px'}}>ZAMZAM Fine Dining</p>
              <p style={{fontFamily:"'Raleway',sans-serif",color:'#7A6A8A',fontSize:'0.82rem',fontWeight:300}}>12, Napean Sea Road, Malabar Hill</p>
              <p style={{fontFamily:"'Raleway',sans-serif",color:'#7A6A8A',fontSize:'0.82rem',fontWeight:300,marginBottom:'12px'}}>Karnataka, Maharashtra 400 006</p>
              <a href="https://maps.google.com" target="_blank" rel="noreferrer" style={{fontFamily:"'Cinzel',serif",fontSize:'0.58rem',letterSpacing:'0.2em',color:'#C9A84C',textDecoration:'none',borderBottom:'1px solid rgba(201,168,76,.35)'}}>Open in Maps →</a>
            </div>
          </div>
          <div className="glass" style={{padding:'32px 36px'}}>
            <h3 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'1.3rem',fontWeight:400,color:'#C9A84C',marginBottom:'20px'}}>Opening Hours</h3>
            {[['Monday – Friday','12:00 PM – 11:00 PM'],['Saturday','11:00 AM – 11:30 PM'],['Sunday','11:00 AM – 10:30 PM']].map(([day,time])=>(
              <div key={day} style={{display:'flex',justifyContent:'space-between',padding:'11px 0',borderBottom:'1px solid rgba(201,168,76,.07)'}}>
                <span style={{fontFamily:"'Raleway',sans-serif",color:'#7A6A8A',fontSize:'0.85rem',fontWeight:300}}>{day}</span>
                <span style={{fontFamily:"'Raleway',sans-serif",color:'#F0E6D3',fontSize:'0.85rem',fontWeight:300}}>{time}</span>
              </div>
            ))}
          </div>
          <div style={{display:'flex',flexDirection:'column',gap:'14px'}}>
            {[['📞','Reservations','+91 22 4001 9999'],['✉️','Email','reserve@zamzam.in'],['📸','Instagram','@zamzam.karnataka']].map(([icon,label,val])=>(
              <div key={label} className="glass" style={{display:'flex',alignItems:'center',gap:'18px',padding:'16px 20px'}}>
                <span style={{fontSize:'1.2rem',flexShrink:0}}>{icon}</span>
                <div>
                  <p style={{fontFamily:"'Cinzel',serif",fontSize:'0.55rem',letterSpacing:'0.22em',textTransform:'uppercase',color:'#7A6A8A',marginBottom:'3px'}}>{label}</p>
                  <p style={{fontFamily:"'Raleway',sans-serif",color:'#F0E6D3',fontSize:'0.88rem',fontWeight:300}}>{val}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/* ─── FOOTER ─── */
function Footer({setActivePage}) {
  return (
    <footer style={{position:'relative',zIndex:1,background:'rgba(4,2,10,.97)',borderTop:'1px solid rgba(201,168,76,.09)',padding:'80px 64px 40px'}}>
      <div style={{maxWidth:'1300px',margin:'0 auto'}}>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))',gap:'48px',marginBottom:'60px'}}>
          <div>
            <div className="gstext" style={{fontFamily:"'Cinzel Decorative',serif",fontSize:'1.4rem',fontWeight:700,letterSpacing:'0.08em',marginBottom:'6px'}}>ZAMZAM</div>
            <div style={{fontFamily:"'Cormorant Garamond',serif",fontStyle:'italic',color:'#7A5A20',fontSize:'0.72rem',letterSpacing:'0.2em',marginBottom:'20px'}}>Fine South Indian Dining</div>
            <p style={{fontFamily:"'Raleway',sans-serif",color:'#4A3A5A',fontSize:'0.85rem',lineHeight:1.9,fontWeight:300,maxWidth:'260px'}}>Where every bite tells a story older than memory — and every meal becomes a legend of its own.</p>
          </div>
          <div>
            <p style={{fontFamily:"'Cinzel',serif",fontSize:'0.58rem',letterSpacing:'0.3em',textTransform:'uppercase',color:'#C9A84C',marginBottom:'22px'}}>Navigation</p>
            <ul style={{listStyle:'none',display:'flex',flexDirection:'column',gap:'12px'}}>
              {NAV_LINKS.map(p=>(
                <li key={p}><button onClick={()=>setActivePage(p)} style={{background:'none',border:'none',cursor:'pointer',fontFamily:"'Raleway',sans-serif",color:'#4A3A5A',fontSize:'0.88rem',fontWeight:300,transition:'color .3s'}} onMouseEnter={e=>e.target.style.color='#F0E6D3'} onMouseLeave={e=>e.target.style.color='#4A3A5A'}>{p}</button></li>
              ))}
            </ul>
          </div>
          <div>
            <p style={{fontFamily:"'Cinzel',serif",fontSize:'0.58rem',letterSpacing:'0.3em',textTransform:'uppercase',color:'#C9A84C',marginBottom:'22px'}}>Contact</p>
            <div style={{fontFamily:"'Raleway',sans-serif",color:'#4A3A5A',fontSize:'0.88rem',lineHeight:2.15,fontWeight:300}}>
              <p>12, Napean Sea Road, Malabar Hill</p><p>Karnataka 400 006</p>
              <p style={{marginTop:'12px'}}>+91 22 4001 9999</p><p>reserve@zamzam.in</p>
            </div>
          </div>
          <div>
            <p style={{fontFamily:"'Cinzel',serif",fontSize:'0.58rem',letterSpacing:'0.3em',textTransform:'uppercase',color:'#C9A84C',marginBottom:'22px'}}>Our Devotion</p>
            <p style={{fontFamily:"'Cormorant Garamond',serif",fontStyle:'italic',color:'#4A3A5A',fontSize:'0.95rem',lineHeight:1.9}}>"South India's kitchen is the oldest laboratory of flavour the world has ever known. We are merely its most devoted students."</p>
          </div>
        </div>
        <div style={{borderTop:'1px solid rgba(201,168,76,.07)',paddingTop:'28px',display:'flex',justifyContent:'space-between',flexWrap:'wrap',gap:'12px'}}>
          <p style={{fontFamily:"'Cinzel',serif",color:'#2A1A3A',fontSize:'0.58rem',letterSpacing:'0.2em'}}>© 2025 ZAMZAM Fine Dining. All rights reserved.</p>
          <p style={{fontFamily:"'Cinzel',serif",color:'#2A1A3A',fontSize:'0.58rem',letterSpacing:'0.2em'}}>Crafted with devotion in Karnataka</p>
        </div>
      </div>
    </footer>
  );
}

/* ─── APP ROOT ─── */
export default function App() {
  const [activePage,setActivePage]=useState('Home');
  const navigate=page=>{setActivePage(page);window.scrollTo({top:0,behavior:'smooth'});};
  const PAGE={Home,About,Services,Portfolio,Contact};
  const PageComponent=PAGE[activePage];
  return (
    <>
      <style>{GLOBAL_STYLES}</style>
      <Aurora/>
      <Stars/>
      <div style={{position:'relative',minHeight:'100vh'}}>
        <Navbar activePage={activePage} setActivePage={navigate}/>
        <main><PageComponent setActivePage={navigate}/></main>
        <Footer setActivePage={navigate}/>
      </div>
    </>
  );
}