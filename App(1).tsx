import { useState } from 'react';
import { Home, Compass, Clapperboard, MessageCircle, Bell, UserRound, BriefcaseBusiness, GraduationCap, Sparkles, Menu, Search, Plus, Heart, MessageSquare, Share2 } from 'lucide-react';

const sections = [
  { name: 'Home Feed', icon: Home }, { name: 'Explore', icon: Compass },
  { name: 'Reels', icon: Clapperboard }, { name: 'Messages', icon: MessageCircle },
  { name: 'Notifications', icon: Bell }, { name: 'Profile', icon: UserRound },
  { name: 'Creator Studio', icon: Sparkles }, { name: 'Business Hub', icon: BriefcaseBusiness },
  { name: 'DR Academy', icon: GraduationCap }, { name: 'AI Hub', icon: Sparkles }
];

export default function App() {
  const [active, setActive] = useState('Home Feed');
  const [post, setPost] = useState('');
  const [mobileMenu, setMobileMenu] = useState(false);
  const [liked, setLiked] = useState(false);
  return <div className="app-shell">
    <header className="topbar">
      <button className="mobile-menu" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Menu"><Menu /></button>
      <div className="brand-mark">DR<span>ONE</span></div>
      <div className="search"><Search size={18}/><input placeholder="Search people, posts, topics..." /></div>
      <div className="top-actions"><button title="Create"><Plus/></button><button title="Notifications"><Bell/></button><div className="avatar">DR</div></div>
    </header>
    <div className="layout">
      <aside className={`sidebar ${mobileMenu ? 'show' : ''}`}>
        <div className="side-label">YOUR SPACE</div>
        {sections.map(({name, icon: Icon}) => <button key={name} className={`nav-item ${active===name?'selected':''}`} onClick={()=>{setActive(name);setMobileMenu(false)}}><Icon size={19}/><span>{name}</span></button>)}
        <div className="side-footer"><b>DR Innovation Agency</b><small>Innovate. Build. Grow.</small><small>© 2026 DR One</small></div>
      </aside>
      <main className="feed">
        <div className="welcome"><div><span className="eyebrow">DR ONE PLATFORM</span><h1>{active}</h1><p>Connect. Create. Learn. Grow your business.</p></div><div className="welcome-icon"><Sparkles size={28}/></div></div>
        <div className="stories"><div className="story add-story"><div>+</div><span>Your story</span></div>{['DR Updates','Creator','Academy','Business'].map((s,i)=><div className="story" key={s}><div className={`story-ring ring-${i}`}>{s.slice(0,2).toUpperCase()}</div><span>{s}</span></div>)}</div>
        <section className="composer"><div className="avatar">DR</div><div className="composer-body"><textarea value={post} onChange={e=>setPost(e.target.value)} placeholder="Share an idea, update or creation..." rows={2}/><div className="composer-bottom"><span>🌐 Public audience</span><button className="primary" onClick={()=>{if(post.trim()){alert('Demo mode: post composer UI is ready. Connect Firebase posts service to publish live.');setPost('')}}}>Share Post</button></div></div></section>
        <article className="post-card"><div className="post-head"><div className="avatar">DR</div><div><b>DR Innovation Agency</b><small>@drinnovationagency24 · Official updates</small></div><button className="dots">•••</button></div><p>Welcome to <b>DR One</b> — a unified space for social networking, creators, businesses, learning and AI tools. Built to help you connect, create and grow. 🚀</p><div className="post-banner"><div className="banner-logo">DR<span>ONE</span></div><h2>One Platform.<br/>Many Possibilities.</h2><p>Social · Creator · Business · Academy · AI</p></div><div className="post-actions"><button onClick={()=>setLiked(!liked)} className={liked?'liked':''}><Heart size={18}/>{liked?'Liked':'Like'}</button><button><MessageSquare size={18}/>Comment</button><button><Share2 size={18}/>Share</button></div><div className="demo-note">Preview content · Live posting needs Firebase integration</div></article>
        <div className="feature-grid">{[{title:'Creator Studio',desc:'Create and manage your content',icon:'✨'},{title:'Business Hub',desc:'Showcase services and connect leads',icon:'💼'},{title:'DR Academy',desc:'Courses, lessons and certificates',icon:'🎓'},{title:'AI Hub',desc:'Explore AI-powered workflows',icon:'🤖'}].map(f=><button className="feature" key={f.title} onClick={()=>setActive(f.title)}><span>{f.icon}</span><b>{f.title}</b><small>{f.desc}</small></button>)}</div>
      </main>
      <aside className="right-panel"><div className="panel-card"><h3>Quick Access</h3>{['Creator tools','Business profile','Learning centre','AI workspace'].map((x,i)=><button key={x} onClick={()=>setActive(['Creator Studio','Business Hub','DR Academy','AI Hub'][i])}><span>{['✨','💼','🎓','🤖'][i]}</span>{x}<span className="arrow">›</span></button>)}</div><div className="panel-card agency"><span className="eyebrow">POWERED BY</span><h3>DR Innovation Agency</h3><p>Digital & Technology Services</p><a href="https://drinnovationagency.netlify.app" target="_blank" rel="noreferrer">Visit Agency ↗</a></div><div className="status"><span className="status-dot"/> Interface preview · Backend integration pending</div></aside>
    </div>
  </div>;
}