import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import exploreTajMahal from '../assets/images/explore_taj_mahal.jpeg';
import exploreAgraFort from '../assets/images/explore_agra_fort.jpg';
import exploreFatehpur from '../assets/images/explore_fatehpur_sikri.jpg';
import exploreItmad from '../assets/images/explore_itmad_ul_daula.jpg';
import exploreSikandra from '../assets/images/explore_sikandra.jpg';
import exploreMehtab from '../assets/images/explore_mehtab_bagh.jpg';
import exploreSaheed from '../assets/images/explore_saheed_park.jpg';
import { WHATSAPP_NUMBER } from '../data/rooms';

const PLACES = [
  { id:'taj-mahal', name:'Taj Mahal', dist:'3 km', emoji:'🕌',
    img: exploreTajMahal, heroImg: exploreTajMahal,
    tagline:'The Monument of Eternal Love',
    desc:'The Taj Mahal is an ivory-white marble mausoleum on the right bank of river Yamuna. It was commissioned in 1631 by the Mughal emperor Shah Jahan to house the tomb of his favourite wife Mumtaz Mahal.',
    history:'Construction of the Taj Mahal began in 1632 and was completed in 1653. Over 20,000 artisans worked under the guidance of a board of architects. The principal architect was Ustad Ahmad Lahauri.',
    facts:{ entry:'₹50 (Indians) / ₹1,100 (Foreigners)', timing:'Sunrise to Sunset (Closed Friday)', built:'1631–1653', builtBy:'Emperor Shah Jahan', unesco:'World Heritage Site 1983' },
    tips:['Visit at sunrise for the best photos and fewer crowds','Photography inside the main mausoleum is not allowed','Carry ID proof for ticket purchase','Wear comfortable shoes as you walk on marble floors'] },
  { id:'agra-fort', name:'Agra Fort', dist:'2.5 km', emoji:'🏰',
    img: exploreAgraFort, heroImg: exploreAgraFort,
    tagline:'The Mighty Mughal Fortress',
    desc:'Agra Fort is a UNESCO World Heritage site about 2.5 km northwest of the Taj Mahal. The Agra fort is a historical fort in the city of Agra in Uttar Pradesh, India.',
    history:'The Agra Fort was built by the Mughal Emperor Akbar in 1565. It was later used by Shah Jahan. The fort served as the main residence of the emperors of the Mughal Dynasty till 1638.',
    facts:{ entry:'₹40 (Indians) / ₹600 (Foreigners)', timing:'Sunrise to Sunset', built:'1565', builtBy:'Emperor Akbar', unesco:'World Heritage Site 1983' },
    tips:['Best visited in the morning or late afternoon','Hire a licensed guide inside for historical context','The Diwan-i-Am and Diwan-i-Khas are must-see halls','Excellent views of the Taj Mahal from the Musamman Burj'] },
  { id:'fatehpur-sikri', name:'Fatehpur Sikri', dist:'40 km', emoji:'🏛️',
    img: exploreFatehpur, heroImg: exploreFatehpur,
    tagline:'The Abandoned Mughal Capital',
    desc:'Fatehpur Sikri is a city and a municipal board in Agra district in the state of Uttar Pradesh, India. The city itself was founded as the capital of the Mughal Empire in 1571 by Emperor Akbar.',
    history:'Fatehpur Sikri was the capital of the Mughal Empire from 1571 to 1585. Akbar abandoned the city due to shortage of water. The entire city complex is built from red sandstone.',
    facts:{ entry:'₹40 (Indians) / ₹610 (Foreigners)', timing:'Sunrise to Sunset', built:'1571', builtBy:'Emperor Akbar', unesco:'World Heritage Site 1986' },
    tips:['Take a guided tour — complex is vast','Best combined with Agra Fort on the same day','The Buland Darwaza is the highest gateway in the world','Try to visit early morning to avoid heat'] },
  { id:'itmad-ul-daula', name:'Itmad-ul-Daula', dist:'4 km', emoji:'💎',
    img: exploreItmad, heroImg: exploreItmad,
    tagline:'The Baby Taj',
    desc:'The tomb of Itmad-ud-Daula is a Mughal mausoleum in Agra. Sometimes described as a jewel box, it is often called the Baby Taj as it is considered the draft for the Taj Mahal.',
    history:'Built between 1622 and 1628 by Nur Jahan (wife of Emperor Jahangir) for her father Mirza Ghiyas Beg. It was the first Mughal structure to be built entirely from white marble with pietra dura inlay work.',
    facts:{ entry:'₹25 (Indians) / ₹310 (Foreigners)', timing:'Sunrise to Sunset', built:'1622–1628', builtBy:'Empress Nur Jahan', unesco:'ASI Protected Monument' },
    tips:['Less crowded than Taj Mahal — great for photography','The inlay work is incredibly detailed up close','Located by the river — beautiful surroundings','Can be visited en route to Taj Mahal'] },
  { id:'sikandra', name:'Sikandra', dist:'13 km', emoji:'🌿',
    img: exploreSikandra, heroImg: exploreSikandra,
    tagline:"Emperor Akbar's Grand Mausoleum",
    desc:"Sikandra is a suburb of Agra city that holds the Tomb of Akbar the Great — the third Mughal emperor. The tomb is set in large grounds with deer, monkeys and birds freely roaming.",
    history:"Akbar himself designed and partially built his own tomb between 1600 and 1605. It was completed by his son Jahangir in 1613. The complex blends Hindu, Islamic and Christian styles of architecture.",
    facts:{ entry:'₹30 (Indians) / ₹310 (Foreigners)', timing:'Sunrise to Sunset', built:'1605–1613', builtBy:'Emperor Akbar / Jahangir', unesco:'ASI Protected Monument' },
    tips:['Deer roam freely inside — great for wildlife photography','The main gate is one of the finest examples of Mughal architecture','Combine with a visit to Taj Mahal on the same day','Morning visits recommended for clear photography'] },
  { id:'mehtab-bagh', name:'Mehtab Bagh', dist:'Near Taj Mahal', emoji:'🌙',
    img: exploreMehtab, heroImg: exploreMehtab,
    tagline:'The Moonlight Garden',
    desc:'Mehtab Bagh (Moonlight Garden) is a charbagh complex located in Agra, India, across the Yamuna river from the Taj Mahal. It offers the best unobstructed view of the Taj Mahal.',
    history:"Mehtab Bagh was originally built by the Mughal Emperor Babur in the 16th century. It was later restored by Shah Jahan as part of the extended Taj Mahal complex along the Yamuna riverfront.",
    facts:{ entry:'₹20 (Indians) / ₹200 (Foreigners)', timing:'Sunrise to Sunset', built:'16th Century', builtBy:'Emperor Babur', unesco:'Part of Taj Mahal Complex' },
    tips:['Best place to photograph Taj Mahal at sunset','Less crowded than the Taj Mahal itself','Walk along the Yamuna riverfront for beautiful views','Combine with Taj Mahal visit — located directly opposite'] },
];

// Detail Page
function ExploreDetailPage({ id }) {
  const place = PLACES.find(p => p.id === id);
  const [heroErr, setHeroErr] = useState(false);

  if (!place) return (
    <div className="v2" style={{ padding:'calc(var(--nav-h) + 48px) 16px 80px', textAlign:'center', minHeight:'60vh' }}>
      <h2 className="title">Place not found</h2>
      <Link to="/explore" className="btn btn-outline">← Back to Explore</Link>
    </div>
  );

  const h2 = { font:'800 1.5rem var(--display)', color:'var(--navy)', letterSpacing:'-0.02em', margin:'0 0 14px' };

  return (
    <div className="v2" style={{ background:'var(--bg)' }}>
      {/* Hero */}
      <div style={{ position:'relative', height:'min(520px, 70vh)', minHeight:380, overflow:'hidden', background:'var(--navy)' }}>
        {!heroErr ? (
          <img src={place.heroImg} alt={place.name} style={{ width:'100%', height:'100%', objectFit:'cover' }} onError={()=>setHeroErr(true)} />
        ) : (
          <div style={{ width:'100%', height:'100%', background:'linear-gradient(135deg,var(--sky),var(--sky-2))', display:'flex', alignItems:'center', justifyContent:'center', fontSize:100 }}>{place.emoji}</div>
        )}
        <div style={{ position:'absolute', inset:0, background:'linear-gradient(to top, rgba(6,26,58,0.85) 0%, rgba(6,26,58,0.3) 55%, rgba(6,26,58,0.15) 100%)' }} />
        <div className="container" style={{ position:'absolute', bottom:0, left:0, right:0, paddingBottom:40, color:'#fff' }}>
          <Link to="/explore" style={{ fontSize:13, color:'rgba(255,255,255,0.85)', textDecoration:'none', display:'inline-flex', alignItems:'center', gap:6, marginBottom:14 }}>← All Attractions</Link>
          <div style={{ font:'700 12px var(--display)', letterSpacing:'0.18em', color:'#A9C7F5', textTransform:'uppercase', marginBottom:8 }}>{place.dist} from Youth Hostel Agra</div>
          <h1 style={{ font:'800 clamp(2rem,5vw,3.4rem)/1.1 var(--display)', letterSpacing:'-0.03em', color:'#fff' }}>{place.name}</h1>
          <p style={{ fontSize:16, color:'rgba(255,255,255,0.88)', marginTop:8 }}>{place.tagline}</p>
        </div>
      </div>

      <section className="section" style={{ paddingTop:56 }}>
        <div className="container">
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap:40, alignItems:'start' }}>
            <div style={{ gridColumn:'span 1' }}>
              <p className="lead" style={{ color:'var(--text)', marginBottom:32 }}>{place.desc}</p>
              <h2 style={h2}>History</h2>
              <p className="prose" style={{ marginBottom:36 }}>{place.history}</p>
              <h2 style={h2}>Visitor Tips</h2>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap:14 }}>
                {place.tips.map((tip,i) => (
                  <div key={i} style={{ display:'flex', gap:12, padding:'16px 18px', background:'var(--bg-soft)', border:'1px solid var(--line)', borderRadius:12 }}>
                    <div style={{ width:22, height:22, borderRadius:'50%', background:'var(--green)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                      <span style={{ color:'#fff', fontSize:11, fontWeight:700 }}>✓</span>
                    </div>
                    <p style={{ fontSize:14, color:'var(--text)', lineHeight:1.6 }}>{tip}</p>
                  </div>
                ))}
              </div>
              <div className="panel" style={{ marginTop:40, background:'var(--sky)', borderColor:'var(--sky-2)' }}>
                <div style={{ font:'800 20px var(--display)', color:'var(--navy)', marginBottom:8 }}>Stay Nearby</div>
                <p style={{ fontSize:14.5, color:'var(--muted)', marginBottom:20 }}>Youth Hostel Agra is just {place.dist} from {place.name}. Plan your affordable stay with us.</p>
                <div style={{ display:'flex', gap:12, flexWrap:'wrap' }}>
                  <Link to="/rooms" className="btn btn-primary">Book Stay</Link>
                  <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer" className="btn btn-wa">WhatsApp</a>
                </div>
              </div>
            </div>

            {/* Sidebar facts */}
            <aside>
              <div className="panel" style={{ marginBottom:20 }}>
                <h2 style={{ marginBottom:16 }}>Key Facts</h2>
                {Object.entries(place.facts).map(([k,v],idx,arr) => (
                  <div key={k} style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', gap:12, padding:'12px 0', borderBottom: idx===arr.length-1?'none':'1px solid var(--line)' }}>
                    <span style={{ fontSize:12, color:'var(--muted)', textTransform:'uppercase', letterSpacing:'0.08em', fontWeight:700, flex:1 }}>{k.replace(/([A-Z])/g,' $1')}</span>
                    <span style={{ fontSize:14, color:'var(--navy)', fontWeight:600, textAlign:'right', flex:1.5 }}>{v}</span>
                  </div>
                ))}
              </div>
              <div className="panel" style={{ background:'var(--sky)', borderColor:'var(--sky-2)' }}>
                <div style={{ font:'700 12px var(--display)', color:'var(--blue)', letterSpacing:'0.16em', textTransform:'uppercase', marginBottom:8 }}>Distance from Hostel</div>
                <div style={{ font:'800 28px var(--display)', color:'var(--navy)' }}>{place.dist}</div>
                <div style={{ fontSize:13, color:'var(--muted)', marginTop:4 }}>Youth Hostel Agra</div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Other places */}
      <section className="section section--alt" style={{ paddingTop:64, paddingBottom:72 }}>
        <div className="container">
          <h2 className="title" style={{ fontSize:'1.9rem', marginTop:0 }}>Other Attractions</h2>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,240px),1fr))', gap:20 }}>
            {PLACES.filter(p=>p.id!==id).slice(0,4).map(p => (
              <Link key={p.id} to={`/explore/${p.id}`} style={{ textDecoration:'none' }}>
                <div className="room-card">
                  <div style={{ height:150, overflow:'hidden' }}>
                    <img src={p.img} alt={p.name} style={{ width:'100%', height:'100%', objectFit:'cover' }} />
                  </div>
                  <div style={{ padding:'14px 16px' }}>
                    <div style={{ font:'800 16px var(--display)', color:'var(--navy)', marginBottom:4 }}>{p.name}</div>
                    <div style={{ fontSize:13, color:'var(--blue)', fontWeight:600 }}>{p.dist} away</div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// List Page
function ExploreListPage() {
  const [imgErr, setImgErr] = useState({});
  return (
    <div className="v2" style={{ background:'var(--bg)' }}>
      <header className="page-head">
        <div className="container">
          <span className="eyebrow">Discover</span>
          <h1>Explore Agra</h1>
          <p className="lead" style={{ maxWidth:560 }}>UNESCO World Heritage Sites and magnificent monuments, all within easy reach of Youth Hostel Agra.</p>
        </div>
      </header>

      <section className="section section--alt" style={{ paddingTop:56 }}>
        <div className="container">
          <div className="grid" style={{ gridTemplateColumns:'repeat(auto-fill,minmax(min(100%,340px),1fr))' }}>
            {PLACES.map(p => (
              <Link key={p.id} to={`/explore/${p.id}`} style={{ textDecoration:'none' }}>
                <div className="room-card">
                  <div style={{ height:230, overflow:'hidden', position:'relative' }}>
                    {!imgErr[p.id] ? (
                      <img src={p.img} alt={p.name} style={{ width:'100%', height:'100%', objectFit:'cover' }}
                        onError={()=>setImgErr(e=>({...e,[p.id]:true}))} />
                    ) : (
                      <div style={{ width:'100%', height:'100%', background:'linear-gradient(135deg,var(--sky),var(--sky-2))', display:'flex', alignItems:'center', justifyContent:'center', fontSize:70 }}>{p.emoji}</div>
                    )}
                    <span className="badge" style={{ position:'absolute', top:14, right:14 }}>{p.dist}</span>
                  </div>
                  <div className="room-card__body">
                    <h3>{p.name}</h3>
                    <p>{p.desc}</p>
                    <span style={{ marginTop:'auto', fontSize:14, fontWeight:700, color:'var(--blue)' }}>Explore More →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default function ExplorePage() {
  const { placeId } = useParams();
  return placeId ? <ExploreDetailPage id={placeId} /> : <ExploreListPage />;
}
