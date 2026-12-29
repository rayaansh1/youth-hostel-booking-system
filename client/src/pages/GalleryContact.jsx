import React, { useState } from 'react';
import slide1 from '../assets/images/slide1.jpeg';
import slide2 from '../assets/images/slide2.jpeg';
import slide3 from '../assets/images/slide3.jpeg';
import acImg from '../assets/images/ac_room.jpeg';
import nonAcImg from '../assets/images/non-ac_room.jpeg';
import deluxImg from '../assets/images/delux_room.jpeg';
import dorm1 from '../assets/images/doormetry1.jpeg';
import dorm2 from '../assets/images/doormetry2.jpeg';
import dorm3 from '../assets/images/doormetry3.jpeg';
import conf1 from '../assets/images/confrence1.jpeg';
import conf2 from '../assets/images/confrence2.jpeg';
import dining1 from '../assets/images/dinning1.jpeg';
import dining2 from '../assets/images/dinning2.jpeg';
import parking1 from '../assets/images/parking1.jpeg';
import study1 from '../assets/images/study1.jpeg';
import rec1 from '../assets/images/reception1.jpeg';
import gallery from '../assets/images/gallery.jpeg';
import { PHONES, EMAIL, ADDRESS, SOCIAL, WHATSAPP_NUMBER } from '../data/rooms';

const PHOTOS = [
  { img:slide1, cat:'exterior', label:'Building Front' },
  { img:slide2, cat:'exterior', label:'Hostel Campus' },
  { img:slide3, cat:'exterior', label:'Hostel Facade' },
  { img:rec1, cat:'interior', label:'Reception' },
  { img:acImg, cat:'rooms', label:'AC Room' },
  { img:nonAcImg, cat:'rooms', label:'Non-AC Room' },
  { img:deluxImg, cat:'rooms', label:'Delux Room' },
  { img:dorm1, cat:'rooms', label:'Dormitory' },
  { img:dorm2, cat:'rooms', label:'Dormitory Beds' },
  { img:dorm3, cat:'rooms', label:'Dormitory View' },
  { img:conf1, cat:'venues', label:'Conference Hall' },
  { img:conf2, cat:'venues', label:'Conference Setup' },
  { img:dining1, cat:'dining', label:'Dining Hall' },
  { img:dining2, cat:'dining', label:'Canteen' },
  { img:parking1, cat:'amenities', label:'Parking Area' },
  { img:study1, cat:'amenities', label:'Study Room' },
  { img:gallery, cat:'amenities', label:'Common Area' },
];

const TABS = [
  { id:'all', label:'All' },
  { id:'exterior', label:'Exterior' },
  { id:'rooms', label:'Rooms' },
  { id:'venues', label:'Venues' },
  { id:'dining', label:'Dining' },
  { id:'amenities', label:'Amenities' },
];

export function GalleryPage() {
  const [tab, setTab] = useState('all');
  const [light, setLight] = useState(null);
  const photos = tab==='all' ? PHOTOS : PHOTOS.filter(p=>p.cat===tab);

  return (
    <div className="v2" style={{ background:'var(--bg)', minHeight:'100vh' }}>
      <header className="page-head">
        <div className="container">
          <span className="eyebrow">Photo Gallery</span>
          <h1>Gallery</h1>
          <p className="lead">A visual tour of Youth Hostel Agra.</p>
        </div>
      </header>

      <section className="section section--alt" style={{ paddingTop:40 }}>
        <div className="container">
          <div className="toolbar">
            <div className="chips" role="tablist">
              {TABS.map(t => (
                <button key={t.id} type="button" role="tab" aria-selected={tab===t.id} className={'chip'+(tab===t.id?' is-active':'')} onClick={()=>setTab(t.id)}>{t.label}</button>
              ))}
            </div>
          </div>
          <div style={{ columns:'3 280px', columnGap:20 }}>
            {photos.map((p,i) => (
              <div key={p.label+i} onClick={()=>setLight(p)} style={{ breakInside:'avoid', marginBottom:20, borderRadius:'var(--radius)', overflow:'hidden', cursor:'pointer', position:'relative', border:'1px solid var(--line)', boxShadow:'var(--shadow-1)', background:'#fff' }}>
                <img src={p.img} alt={p.label} loading="lazy" style={{ width:'100%', display:'block', objectFit:'cover' }} />
                <div style={{ position:'absolute', bottom:0, left:0, right:0, background:'linear-gradient(transparent,rgba(6,26,58,0.75))', padding:'28px 14px 12px' }}>
                  <span style={{ fontSize:13, fontWeight:600, color:'#fff' }}>{p.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {light && (
        <div onClick={()=>setLight(null)} style={{ position:'fixed', inset:0, background:'rgba(6,26,58,0.92)', zIndex:9999, display:'flex', alignItems:'center', justifyContent:'center', padding:24 }}>
          <img src={light.img} alt={light.label} style={{ maxWidth:'92vw', maxHeight:'85vh', objectFit:'contain', borderRadius:12 }} />
          <button type="button" aria-label="Close" onClick={()=>setLight(null)} style={{ position:'absolute', top:20, right:20, width:44, height:44, borderRadius:12, background:'#fff', border:0, color:'var(--navy)', fontSize:26, cursor:'pointer', lineHeight:1 }}>×</button>
        </div>
      )}
    </div>
  );
}

export function ContactPage() {
  const [form, setForm] = useState({ name:'', email:'', phone:'', message:'' });
  const [sent, setSent] = useState(false);
  const handleSubmit = (e) => { e.preventDefault(); setSent(true); };
  const insta = SOCIAL.find(s => s.id === 'instagram');
  const rowStyle = { display:'flex', gap:14, padding:'16px 18px', background:'#fff', border:'1px solid var(--line)', borderRadius:12, boxShadow:'var(--shadow-1)' };
  const labelStyle = { font:'700 11px var(--display)', letterSpacing:'0.14em', textTransform:'uppercase', color:'var(--blue)', marginBottom:4 };
  const valStyle = { fontSize:15, color:'var(--text)', fontWeight:500, overflowWrap:'anywhere' };
  const linkStyle = { color:'var(--navy)', fontWeight:600, textDecoration:'none' };

  return (
    <div className="v2" style={{ background:'var(--bg)', minHeight:'100vh' }}>
      <header className="page-head">
        <div className="container">
          <span className="eyebrow">Get in touch</span>
          <h1>Contact Us</h1>
          <p className="lead">We are here to help you plan your stay.</p>
        </div>
      </header>

      <section className="section section--alt" style={{ paddingTop:56 }}>
        <div className="container">
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(min(100%, 380px), 1fr))', gap:40, alignItems:'start' }}>
            <div>
              <h2 className="title" style={{ fontSize:'1.7rem', marginTop:0 }}>Contact Information</h2>
              <div style={{ display:'grid', gap:14, marginBottom:24 }}>
                <div style={rowStyle}>
                  <span style={{ fontSize:22 }}>📍</span>
                  <div><div style={labelStyle}>Address</div><div style={valStyle}>{ADDRESS}</div></div>
                </div>
                <div style={rowStyle}>
                  <span style={{ fontSize:22 }}>📞</span>
                  <div>
                    <div style={labelStyle}>Phone</div>
                    {PHONES.map(ph => (
                      <div key={ph.tel} style={valStyle}><a href={`tel:${ph.tel}`} style={linkStyle}>{ph.display}</a></div>
                    ))}
                  </div>
                </div>
                <div style={rowStyle}>
                  <span style={{ fontSize:22 }}>✉️</span>
                  <div><div style={labelStyle}>Email</div><div style={valStyle}><a href={`mailto:${EMAIL}`} style={linkStyle}>{EMAIL}</a></div></div>
                </div>
                <div style={rowStyle}>
                  <span style={{ fontSize:22 }}>⏰</span>
                  <div><div style={labelStyle}>Opening hours</div><div style={valStyle}>Open 24 hours, 7 days a week</div></div>
                </div>
                {insta && (
                  <div style={rowStyle}>
                    <span style={{ fontSize:22 }}>📷</span>
                    <div><div style={labelStyle}>Instagram</div><div style={valStyle}><a href={insta.href} target="_blank" rel="noreferrer" style={linkStyle}>{insta.handle || insta.label}</a></div></div>
                  </div>
                )}
              </div>
              <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer" className="btn btn-wa btn-lg">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
                Chat on WhatsApp
              </a>
            </div>

            <div className="panel">
              <h2>Write to Us</h2>
              {sent ? (
                <div style={{ padding:'32px 16px', background:'var(--green-bg)', border:'1px solid #BFE3BA', borderRadius:12, textAlign:'center' }}>
                  <div style={{ fontSize:44, marginBottom:12 }}>✅</div>
                  <div style={{ font:'800 20px var(--display)', color:'var(--navy)', marginBottom:8 }}>Message Sent</div>
                  <p style={{ fontSize:14, color:'var(--muted)' }}>We will get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="form-grid">
                    {['name','email','phone'].map(f => (
                      <div key={f} className={'field'+(f==='name'?' field--full':'')}>
                        <label htmlFor={'c-'+f}>{f.charAt(0).toUpperCase()+f.slice(1)}</label>
                        <input id={'c-'+f} type={f==='email'?'email':f==='phone'?'tel':'text'} className="input" required value={form[f]} onChange={e=>setForm({...form,[f]:e.target.value})} placeholder={`Your ${f}`} />
                      </div>
                    ))}
                    <div className="field field--full">
                      <label htmlFor="c-message">Message</label>
                      <textarea id="c-message" className="input" rows={5} required value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Tell us how we can help you..." />
                    </div>
                    <div className="field field--full">
                      <button type="submit" className="btn btn-primary btn-lg btn-block">Send Message</button>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
