import { useEffect, useState } from 'react';
import { ArrowRight, Check, Menu, Phone, ShieldCheck, Sparkles, Truck, X } from 'lucide-react';

const phone = '919823498295';
const quoteLink = `https://wa.me/${phone}?text=${encodeURIComponent('Hello Vinit Creations, I would like a quote for custom uniforms.')}`;
const categories = [
  { title: 'Corporate', label: 'Sharp. Consistent. On-brand.', image: '/images/uniform-corporate.jpg' },
  { title: 'Healthcare', label: 'Comfort for every shift.', image: '/images/uniform-healthcare.jpg' },
  { title: 'Hospitality', label: 'Designed for memorable service.', image: '/images/uniform-hospitality.jpg' },
  { title: 'Industrial', label: 'Built to work as hard as you do.', image: '/images/uniform-industrial.jpg' },
];
const benefits = [
  ['01', 'Design that fits your brand', 'Colours, trims, silhouettes and logo placement developed around your identity.'],
  ['02', 'Sampling before production', 'Review fit, fabric and finish before your full order goes into production.'],
  ['03', 'Reliable bulk fulfilment', 'Consistent sizing, quality checks and organised delivery for teams of every scale.'],
];

function Header() {
  const [open, setOpen] = useState(false);
  const links = [['Collections', 'collections'], ['Why us', 'why-us'], ['Process', 'process'], ['Contact', 'contact']];
  return <>
    <div className="announcement">Custom uniforms • Bulk orders • Pan-India delivery</div>
    <header className="header">
      <a href="#home" className="brand" aria-label="Vinit Creations home"><img src="/images/logo.png" alt="" /><span><strong>Vinit Creations</strong><small>Uniforms, made remarkable</small></span></a>
      <nav className="desktop-nav">{links.map(([label,id]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav>
      <div className="header-actions"><a href="tel:+919823498295" className="phone"><Phone size={17}/> +91 98234 98295</a><a href={quoteLink} target="_blank" rel="noreferrer" className="button button-dark">Get a quote <ArrowRight size={16}/></a><button className="menu-button" onClick={() => setOpen(true)} aria-label="Open menu"><Menu/></button></div>
    </header>
    <div className={`mobile-panel ${open ? 'open' : ''}`}><button onClick={() => setOpen(false)} aria-label="Close menu"><X/></button>{links.map(([label,id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}<a href={quoteLink} className="button button-accent">Get a quote</a></div>
  </>;
}

export default function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => entry.isIntersecting && entry.target.classList.add('visible')), { threshold: .12 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return <div><Header/><main>
    <section className="hero" id="home"><img className="hero-image" fetchPriority="high" src="/images/uniform-hero.jpg" alt="Professionals wearing tailored corporate, healthcare, hospitality and industrial uniforms" /><div className="hero-shade"/><div className="hero-content reveal"><span className="eyebrow light"><Sparkles size={15}/> Made in Surat. Worn with pride.</span><h1>Uniforms that make<br/><em>your team</em> stand out.</h1><p>Thoughtfully designed, expertly made uniforms for businesses that care about how their people look, feel and perform.</p><div className="hero-buttons"><a href="#collections" className="button button-accent">Explore collections <ArrowRight size={17}/></a><a href={quoteLink} target="_blank" rel="noreferrer" className="button button-glass">Request a quote</a></div></div><div className="hero-proof"><span>500+<small>businesses served</small></span><span>50K+<small>uniforms delivered</small></span><span>50 pcs<small>starting quantity</small></span></div></section>
    <section className="trust-strip"><div><ShieldCheck/> Quality checked</div><div><Sparkles/> Custom branding</div><div><Truck/> Delivery across India</div><div><Check/> Sample approval</div></section>
    <section className="section collections" id="collections"><div className="section-heading reveal"><div><span className="eyebrow">Uniform collections</span><h2>Made for every<br/>working world.</h2></div><p>From boardrooms to hospital wards and factory floors, create a consistent team identity without compromising comfort.</p></div><div className="category-grid">{categories.map((item,i) => <article className="category-card reveal" key={item.title}><img src={item.image} loading="lazy" decoding="async" alt={`${item.title} uniform collection`}/><div className="category-gradient"/><div className="category-copy"><small>0{i+1}</small><h3>{item.title}</h3><p>{item.label}</p><a href="#contact">View options <ArrowRight size={16}/></a></div></article>)}</div></section>
    <section className="story section" id="why-us"><div className="story-image reveal"><img src="/images/craftsmanship.jpg" alt="Uniform maker measuring fabric in a Surat workshop"/><div className="image-note"><strong>Made with intent</strong><span>From first sketch to final stitch</span></div></div><div className="story-copy reveal"><span className="eyebrow">The Vinit standard</span><h2>Good uniforms do more than match.</h2><p className="lead">They create belonging, build trust and help people do their best work. That is why every Vinit uniform begins with your team—not a catalogue.</p><div className="benefits">{benefits.map(([n,t,d]) => <div className="benefit" key={n}><span>{n}</span><div><h3>{t}</h3><p>{d}</p></div></div>)}</div><a href="#process" className="text-link">See how we work <ArrowRight size={17}/></a></div></section>
    <section className="process section" id="process"><div className="process-head reveal"><span className="eyebrow light">Simple by design</span><h2>From brief to delivery,<br/>without the guesswork.</h2></div><div className="steps">{[['01','Tell us what you need','Share your team, quantities, colours, timeline and brand details.'],['02','Approve your sample','We refine fabric, fit, details and branding before production.'],['03','We make & inspect','Your order is produced with batch-level consistency and quality control.'],['04','Receive with confidence','Your uniforms arrive organised and ready for your team.']].map(([n,t,d]) => <div className="step reveal" key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></div>)}</div></section>
    <section className="quote section" id="contact"><div className="quote-copy reveal"><span className="eyebrow">Let’s outfit your team</span><h2>Ready for uniforms your people will be proud to wear?</h2><p>Tell us what you need. We will help with fabric selection, design, sizing, branding and a clear quote.</p><div className="contact-list"><a href="tel:+919823498295"><Phone size={18}/> +91 98234 98295</a><a href="mailto:vinitcreations23@gmail.com">vinitcreations23@gmail.com</a><span>Udhana, Surat, Gujarat</span></div></div><form className="quote-card reveal" onSubmit={e => {e.preventDefault(); const f=new FormData(e.currentTarget); const msg=`Hello Vinit Creations! I am ${f.get('name')} from ${f.get('company')}. I need ${f.get('category')} uniforms, approx. ${f.get('quantity')} pieces. Phone: ${f.get('phone')}.`; window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`,'_blank');}}><div className="form-row"><label>Name<input name="name" required placeholder="Your name"/></label><label>Company<input name="company" required placeholder="Company name"/></label></div><div className="form-row"><label>Phone<input name="phone" required type="tel" placeholder="+91"/></label><label>Uniform type<select name="category" required defaultValue=""><option value="" disabled>Select</option><option>Corporate</option><option>Healthcare</option><option>Hospitality</option><option>School</option><option>Industrial</option><option>Sports</option></select></label></div><label>Approx. quantity<input name="quantity" placeholder="e.g. 250"/></label><button className="button button-accent" type="submit">Send enquiry on WhatsApp <ArrowRight size={17}/></button><small>We usually respond during business hours.</small></form></section>
  </main><footer><div className="footer-brand"><img src="/images/logo.png" alt=""/><strong>Vinit Creations</strong></div><p>Custom uniforms made in Surat, delivered across India.</p><div><a href="#collections">Collections</a><a href="#why-us">Why us</a><a href="#contact">Contact</a><a href="https://www.instagram.com/vinit_with_creations/" target="_blank" rel="noreferrer">Instagram</a></div><small>© {new Date().getFullYear()} Vinit Creations. All rights reserved.</small></footer><a className="whatsapp" href={quoteLink} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">Chat with us <ArrowRight size={17}/></a></div>;
}
