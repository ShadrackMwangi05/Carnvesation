import { useEffect, useMemo, useState } from 'react'

type Page =
  | 'home' | 'shop' | 'categories' | 'find' | 'product' | 'login' | 'register'
  | 'cart' | 'checkout' | 'customer' | 'admin' | 'about' | 'contact'

type IconName =
  | 'search' | 'heart' | 'cart' | 'user' | 'menu' | 'x' | 'arrow' | 'chevron'
  | 'star' | 'check' | 'truck' | 'shield' | 'tag' | 'box' | 'grid' | 'filter'
  | 'logout' | 'settings' | 'pin' | 'phone' | 'mail' | 'eye' | 'trash' | 'minus'
  | 'plus' | 'card' | 'orders' | 'chart' | 'users' | 'package'

const paths: Record<IconName, React.ReactNode> = {
  search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
  heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.7-7.5a5.5 5.5 0 0 0 1.1-8.9Z"/>,
  cart: <><circle cx="9" cy="20" r="1"/><circle cx="19" cy="20" r="1"/><path d="M3 3h2l2.4 11.4a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.6L21 7H6"/></>,
  user: <><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></>,
  menu: <path d="M4 7h16M4 12h16M4 17h16"/>,
  x: <path d="m6 6 12 12M18 6 6 18"/>,
  arrow: <path d="M5 12h14m-5-5 5 5-5 5"/>,
  chevron: <path d="m9 18 6-6-6-6"/>,
  star: <path d="m12 2.5 3 6 6.5 1-4.7 4.6 1.1 6.4-5.9-3.1-5.9 3.1 1.1-6.4-4.7-4.6 6.5-1Z"/>,
  check: <path d="m5 12 4 4L19 6"/>,
  truck: <><path d="M3 5h11v11H3zM14 9h4l3 3v4h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></>,
  shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/>,
  tag: <path d="M20 13 13 20l-9-9V4h7l9 9Z"/>,
  box: <><path d="m21 8-9 5-9-5 9-5 9 5Z"/><path d="m3 8 9 5v9M21 8l-9 5"/></>,
  grid: <><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></>,
  filter: <path d="M4 5h16M7 12h10M10 19h4"/>,
  logout: <><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5M21 12H9"/></>,
  settings: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1A1.7 1.7 0 0 0 9 4.6 1.7 1.7 0 0 0 10 3V2.8h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z"/></>,
  pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
  phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2.1Z"/>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
  eye: <><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></>,
  trash: <><path d="M3 6h18M8 6V3h8v3M6 6l1 15h10l1-15"/></>,
  minus: <path d="M5 12h14"/>,
  plus: <path d="M12 5v14M5 12h14"/>,
  card: <><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></>,
  orders: <><path d="M6 2h12v20H6zM9 6h6M9 10h6M9 14h4"/></>,
  chart: <path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>,
  users: <><circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M17 5a4 4 0 0 1 0 7M19 15a6 6 0 0 1 3 6"/></>,
  package: <><path d="m21 8-9 5-9-5 9-5 9 5Z"/><path d="M3 8v9l9 5 9-5V8M12 13v9"/></>,
}

function Icon({ name, size = 20, filled = false }: { name: IconName; size?: number; filled?: boolean }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{paths[name]}</svg>
}

const productImages = [
  'https://images.unsplash.com/photo-1606577924006-27d39b132ae2?auto=format&fit=crop&w=700&q=85',
  'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=700&q=85',
  'https://images.unsplash.com/photo-1600861194942-f883de0dfe96?auto=format&fit=crop&w=700&q=85',
  'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=700&q=85',
  'https://images.unsplash.com/photo-1625047509168-a7026f36de04?auto=format&fit=crop&w=700&q=85',
  'https://images.unsplash.com/photo-1632823469850-1b7b1e8b7e6e?auto=format&fit=crop&w=700&q=85',
]

const products = [
  { name: 'Premium Ceramic Brake Pads', brand: 'BOSCH', price: '8,450', old: '10,200', image: productImages[0], fit: 'Toyota • Nissan • Mazda', badge: 'BESTSELLER' },
  { name: 'Iridium Spark Plug Set', brand: 'NGK', price: '4,800', old: '5,600', image: productImages[1], fit: 'Universal fit • Set of 4', badge: '15% OFF' },
  { name: 'High-Flow Oil Filter', brand: 'MANN FILTER', price: '2,150', old: '', image: productImages[2], fit: 'BMW • Mercedes-Benz', badge: 'NEW' },
  { name: 'Performance Shock Absorber', brand: 'KYB', price: '12,900', old: '14,500', image: productImages[3], fit: 'Subaru • Mitsubishi', badge: 'TOP RATED' },
  { name: 'Heavy Duty Timing Belt Kit', brand: 'GATES', price: '16,400', old: '18,900', image: productImages[4], fit: 'Toyota • Lexus', badge: '13% OFF' },
  { name: '12V AGM Car Battery', brand: 'VARTA', price: '24,750', old: '', image: productImages[5], fit: 'DIN 66 • 3 Year Warranty', badge: 'IN STOCK' },
]

const categories = [
  ['Engine Parts', '240+ products', productImages[1]],
  ['Braking System', '120+ products', productImages[0]],
  ['Suspension', '180+ products', productImages[3]],
  ['Transmission', '96+ products', productImages[4]],
  ['Electrical Parts', '310+ products', productImages[5]],
  ['Cooling System', '140+ products', productImages[2]],
  ['Body Parts', '220+ products', 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=700&q=85'],
  ['Wheels & Tyres', '155+ products', 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=700&q=85'],
]

function Logo({ compact = false }: { compact?: boolean }) {
  return <button className="logo" onClick={() => go('home')} aria-label="CANVERSATIONS home">
    <span className="logo-mark"><span /></span>
    {!compact && <span>CAN<span>VERSATIONS</span></span>}
  </button>
}

let navigate: (page: Page) => void = () => {}
function go(page: Page) { navigate(page) }

function Header({ cartCount }: { cartCount: number }) {
  const [open, setOpen] = useState(false)
  const links: [string, Page][] = [['Home','home'],['Shop','shop'],['Categories','categories'],['Find Parts','find'],['About Us','about'],['Contact','contact']]
  return <>
    <div className="topbar"><div className="container topbar-inner"><span>Kenya's trusted automotive parts marketplace</span><div><span><Icon name="phone" size={14}/> +254 700 123 456</span><span><Icon name="truck" size={15}/> Nationwide Delivery</span></div></div></div>
    <header className="header">
      <div className="container header-inner">
        <Logo />
        <nav className={open ? 'nav open' : 'nav'}>
          {links.map(([label,page]) => <button key={page} onClick={() => {go(page); setOpen(false)}}>{label}</button>)}
        </nav>
        <div className="header-actions">
          <button className="icon-btn" aria-label="Search" onClick={() => go('shop')}><Icon name="search"/></button>
          <button className="icon-btn hide-mobile" aria-label="Wishlist"><Icon name="heart"/></button>
          <button className="icon-btn cart-icon" aria-label="Cart" onClick={() => go('cart')}><Icon name="cart"/>{cartCount > 0 && <b>{cartCount}</b>}</button>
          <button className="login-link hide-tablet" onClick={() => go('login')}>Log in</button>
          <button className="btn btn-orange btn-sm hide-tablet" onClick={() => go('register')}>Register</button>
          <button className="icon-btn menu-btn" onClick={() => setOpen(v => !v)}><Icon name={open ? 'x' : 'menu'}/></button>
        </div>
      </div>
    </header>
  </>
}

function Footer() {
  return <footer>
    <div className="container footer-grid">
      <div className="footer-brand"><Logo/><p>Quality parts. Perfect fit. Every time. Kenya's dependable marketplace for authentic automotive parts and accessories.</p><div className="socials"><span>f</span><span>in</span><span>𝕏</span><span>◎</span></div></div>
      <div><h4>Quick Links</h4><button onClick={() => go('shop')}>Shop All Parts</button><button onClick={() => go('find')}>Find Your Parts</button><button onClick={() => go('about')}>About Us</button><button>Delivery & Returns</button></div>
      <div><h4>Top Categories</h4><button>Engine Parts</button><button>Braking System</button><button>Electrical Parts</button><button>Wheels & Tyres</button></div>
      <div><h4>Get in Touch</h4><p className="contact-line"><Icon name="pin" size={17}/> Industrial Area, Nairobi, Kenya</p><p className="contact-line"><Icon name="phone" size={17}/> +254 700 123 456</p><p className="contact-line"><Icon name="mail" size={17}/> help@canversations.co.ke</p></div>
    </div>
    <div className="container footer-bottom"><span>© 2025 CANVERSATIONS. All rights reserved.</span><div className="payments"><span>M-PESA</span><span>VISA</span><span>mastercard.</span></div></div>
  </footer>
}

function SelectField({ label, dark = false }: { label: string; dark?: boolean }) {
  return <label className={dark ? 'select-field dark' : 'select-field'}><span>{label}</span><select defaultValue=""><option value="" disabled>Select {label}</option><option>All {label}s</option><option>Popular {label}</option></select></label>
}

function VehicleFinder({ compact = false }) {
  return <div className={compact ? 'vehicle-finder finder-compact' : 'vehicle-finder'}>
    {!compact && <div className="finder-heading"><span><Icon name="search" size={24}/></span><div><h3>Find Parts That Fit Your Vehicle</h3><p>Tell us what you drive and we'll show you the perfect match.</p></div></div>}
    <div className="finder-fields"><SelectField label="Make"/><SelectField label="Model"/><SelectField label="Year"/><SelectField label="Engine"/><button className="btn btn-orange"><Icon name="search" size={18}/> Search Parts</button></div>
  </div>
}

function Stars({ score = '4.9' }: { score?: string }) {
  return <div className="rating"><span>{[0,1,2,3,4].map(i => <Icon key={i} name="star" size={14} filled/>)}</span><small>{score}</small></div>
}

function ProductCard({ product = products[0], onAdd }: { product?: typeof products[number]; onAdd: () => void }) {
  return <article className="product-card">
    <div className="product-image" role="button" tabIndex={0} onClick={() => go('product')} onKeyDown={(e) => e.key === 'Enter' && go('product')}><img src={product.image} alt={product.name}/><span className="pill">{product.badge}</span><button className="wish" onClick={(e) => e.stopPropagation()} aria-label="Save to wishlist"><Icon name="heart" size={19}/></button></div>
    <div className="product-info"><small className="brand">{product.brand}</small><h3>{product.name}</h3><Stars/><p className="fit"><Icon name="check" size={14}/> {product.fit}</p><div className="price-row"><div><strong>KES {product.price}</strong>{product.old && <del>KES {product.old}</del>}</div><button className="add-btn" onClick={onAdd} aria-label="Add to cart"><Icon name="cart" size={19}/></button></div></div>
  </article>
}

function SectionTitle({ eyebrow, title, action }: { eyebrow?: string; title: string; action?: () => void }) {
  return <div className="section-title"><div>{eyebrow && <small>{eyebrow}</small>}<h2>{title}</h2></div>{action && <button onClick={action}>View all <Icon name="arrow" size={17}/></button>}</div>
}

function Home({ add }: { add: () => void }) {
  return <>
    <section className="hero">
      <div className="hero-image"/>
      <div className="container hero-content"><div className="hero-copy"><div className="eyebrow"><span/> KENYA'S AUTOMOTIVE PARTS EXPERTS</div><h1>Find the Right Parts.<br/><em>Keep Your Car Moving.</em></h1><p>Discover quality automotive spare parts for your vehicle. Shop trusted brands, explore thousands of products, and find the perfect fit.</p><div className="hero-buttons"><button className="btn btn-orange btn-lg" onClick={() => go('shop')}>Shop Now <Icon name="arrow"/></button><button className="btn btn-outline btn-lg" onClick={() => go('find')}>Find Your Parts</button></div><div className="hero-trust"><span><Icon name="check" size={16}/> Genuine products</span><span><Icon name="check" size={16}/> Secure payments</span><span><Icon name="check" size={16}/> Fast delivery</span></div></div></div>
    </section>
    <main>
      <div className="container finder-wrap"><VehicleFinder/></div>
      <section className="section container"><SectionTitle eyebrow="EXPLORE OUR RANGE" title="Shop by Category" action={() => go('categories')}/><div className="category-grid">{categories.map(([name,count,img]) => <button className="category-card" key={name} onClick={() => go('shop')}><img src={img} alt=""/><span className="category-overlay"/><div><h3>{name}</h3><p>{count}</p><b><Icon name="arrow" size={18}/></b></div></button>)}</div></section>
      <section className="section products-section"><div className="container"><SectionTitle eyebrow="HANDPICKED FOR YOU" title="Featured Products" action={() => go('shop')}/><div className="product-grid">{products.slice(0,4).map(p => <ProductCard key={p.name} product={p} onAdd={add}/>)}</div></div></section>
      <section className="section container vehicles"><SectionTitle eyebrow="FIND YOUR PERFECT FIT" title="Shop Parts by Vehicle"/><div className="vehicle-brands">{['TOYOTA','NISSAN','mazda','SUBARU','HONDA','MITSUBISHI','BMW','Mercedes-Benz'].map((v,i) => <button key={v} onClick={() => go('find')}><span>{i === 2 ? 'm' : i === 6 ? '◒' : '◆'}</span><b>{v}</b></button>)}</div></section>
      <section className="promo"><div className="container promo-inner"><div><small>BUILT FOR EVERY JOURNEY</small><h2>Everything Your Vehicle Needs.<br/>All in One Place.</h2><p>From routine maintenance to serious upgrades, shop trusted parts backed by expert support.</p><button className="btn btn-orange btn-lg" onClick={() => go('shop')}>Explore All Parts <Icon name="arrow"/></button></div><div className="promo-stat"><strong>10K+</strong><span>Quality parts in stock</span><div><b>98%</b><small>Customer satisfaction</small></div></div></div></section>
      <section className="section container"><SectionTitle eyebrow="THE CANVERSATIONS PROMISE" title="Why Drivers Choose Us"/><div className="features">{[
        ['shield','Quality Products','Every part is carefully sourced from trusted global brands.'],
        ['tag','Competitive Prices','Great value without compromising on quality or reliability.'],
        ['card','Secure Payments','Pay safely via M-Pesa, Visa, Mastercard, or bank transfer.'],
        ['truck','Reliable Delivery','Fast, tracked delivery to every corner of Kenya.'],
      ].map(([icon,title,text]) => <div className="feature-card" key={title}><span><Icon name={icon as IconName} size={25}/></span><h3>{title}</h3><p>{text}</p></div>)}</div></section>
      <section className="reviews"><div className="container"><SectionTitle eyebrow="TRUSTED BY KENYAN DRIVERS" title="What Our Customers Say"/><div className="review-grid">{[
        ['“The brake pads were exactly as described and fit my Toyota perfectly. Delivery to Nakuru took just one day.”','James K.','Nakuru'],
        ['“Finally, a parts shop that makes compatibility clear. Great service and the packaging was excellent.”','Mercy A.','Nairobi'],
        ['“Genuine parts, fair pricing, and the support team actually knows cars. I’ll definitely order again.”','Brian O.','Mombasa'],
      ].map(([text,name,place]) => <article key={name}><Stars score="5.0"/><p>{text}</p><div><span>{name[0]}</span><b>{name}<small>{place} • Verified Buyer</small></b></div></article>)}</div></div></section>
    </main>
  </>
}

function Breadcrumb({ current }: { current: string }) {
  return <div className="breadcrumb"><button onClick={() => go('home')}>Home</button><Icon name="chevron" size={14}/><span>{current}</span></div>
}

function Shop({ add }: { add: () => void }) {
  const [filters, setFilters] = useState(false)
  return <main className="page-bg"><div className="page-heading"><div className="container"><Breadcrumb current="Shop"/><h1>Shop Automotive Parts</h1><p>Explore quality parts from trusted brands, selected for performance and reliability.</p></div></div>
    <div className="container catalog-layout">
      <aside className={filters ? 'filters mobile-show' : 'filters'}><div className="filter-title"><h3>Filters</h3><button>Clear all</button></div>{['Vehicle Make','Product Category','Product Brand','Condition','Availability'].map((group,gi) => <div className="filter-group" key={group}><h4>{group}<span>−</span></h4>{(gi===0?['Toyota','Nissan','Mazda','Subaru']:gi===1?['Engine Parts','Brakes','Suspension','Electrical']:gi===2?['Bosch','NGK','KYB','Mann Filter']:gi===3?['New','Refurbished']:['In Stock','On Sale']).map((x,i) => <label key={x}><input type="checkbox" defaultChecked={gi===3&&i===0}/><span>{x}</span><small>{18+i*13}</small></label>)}</div>)}<div className="filter-group"><h4>Price Range</h4><input type="range" className="range"/><div className="range-label"><span>KES 0</span><span>KES 50,000+</span></div></div></aside>
      <section className="catalog"><div className="catalog-toolbar"><div><button className="mobile-filter" onClick={() => setFilters(v=>!v)}><Icon name="filter"/> Filters</button><b>1,248</b> products found</div><select><option>Sort: Featured</option><option>Price: Low to High</option><option>Highest Rated</option></select></div><div className="product-grid catalog-grid">{[...products,...products].slice(0,9).map((p,i) => <ProductCard key={i} product={p} onAdd={add}/>)}</div><div className="pagination"><button>‹</button><button className="active">1</button><button>2</button><button>3</button><span>…</span><button>12</button><button>›</button></div></section>
    </div></main>
}

function Categories() {
  return <main className="page-bg"><div className="page-heading"><div className="container"><Breadcrumb current="Categories"/><h1>Product Categories</h1><p>Everything your vehicle needs, organized for easy browsing.</p></div></div><section className="section container"><div className="category-grid category-page">{categories.map(([name,count,img]) => <button className="category-card" key={name} onClick={() => go('shop')}><img src={img}/><span className="category-overlay"/><div><h3>{name}</h3><p>{count}</p><b><Icon name="arrow" size={18}/></b></div></button>)}</div></section></main>
}

function FindParts() {
  return <main><section className="find-hero"><div className="container"><Breadcrumb current="Find Parts"/><small>PRECISION PART MATCHING</small><h1>Parts Made for<br/><em>Your Vehicle</em></h1><p>Select your vehicle details and we'll filter thousands of products to show only guaranteed-compatible parts.</p></div></section><section className="container find-panel"><h2>Tell Us What You Drive</h2><p>Complete all fields for the most accurate results.</p><div className="find-grid"><SelectField label="Vehicle Make"/><SelectField label="Vehicle Model"/><SelectField label="Year"/><SelectField label="Engine Type"/><SelectField label="Transmission"/><SelectField label="Part Category"/></div><button className="btn btn-orange btn-lg" onClick={() => go('shop')}><Icon name="search"/> Find Compatible Parts</button></section><section className="section container"><div className="how-it-works"><SectionTitle eyebrow="SIMPLE & ACCURATE" title="How It Works"/><div>{[['01','Choose your vehicle','Enter your make, model, year, and engine.'],['02','Browse perfect matches','We show only parts verified to fit your car.'],['03','Order with confidence','Checkout securely and track your delivery.']].map(([n,t,p])=><article key={n}><b>{n}</b><h3>{t}</h3><p>{p}</p></article>)}</div></div></section></main>
}

function ProductDetails({ add }: { add: () => void }) {
  const p=products[0]; const [qty,setQty]=useState(1)
  return <main className="page-bg"><div className="container product-page"><Breadcrumb current={p.name}/><div className="product-detail"><div className="gallery"><div className="main-product-img"><img src={p.image}/><span className="pill">BESTSELLER</span></div><div className="thumbnails">{productImages.slice(0,4).map((x,i)=><button className={i===0?'active':''}><img src={x}/></button>)}</div></div><div className="detail-copy"><small className="brand">BOSCH • BRAKING SYSTEM</small><h1>{p.name}</h1><div className="detail-rating"><Stars/><span>124 verified reviews</span></div><div className="detail-price">KES {p.price} <del>KES {p.old}</del><span>Save 17%</span></div><p className="detail-desc">Premium low-dust ceramic brake pads engineered for smooth, quiet stopping power. Built to meet or exceed original equipment specifications.</p><div className="spec-mini"><div><span>Part Number</span><b>BP-TOY-4470</b></div><div><span>Condition</span><b>Brand New</b></div><div><span>Availability</span><b className="success">In Stock</b></div><div><span>Warranty</span><b>12 Months</b></div></div><div className="fit-box"><Icon name="check"/><div><b>Compatible with your vehicle</b><span>Toyota Prado 2015–2023 • Front Axle</span></div><button onClick={()=>go('find')}>Change</button></div><div className="buy-row"><div className="qty"><button onClick={()=>setQty(Math.max(1,qty-1))}><Icon name="minus" size={16}/></button><b>{qty}</b><button onClick={()=>setQty(qty+1)}><Icon name="plus" size={16}/></button></div><button className="btn btn-orange btn-lg" onClick={add}><Icon name="cart"/> Add to Cart</button><button className="btn btn-navy btn-lg" onClick={()=>go('checkout')}>Buy Now</button></div><div className="delivery-note"><span><Icon name="truck"/><b>Fast Delivery<small>1–3 business days</small></b></span><span><Icon name="shield"/><b>Secure Purchase<small>Easy 14-day returns</small></b></span></div></div></div><div className="tabs"><button className="active">Description</button><button>Specifications</button><button>Compatibility</button><button>Customer Reviews (124)</button></div><div className="tab-content"><h2>Built for Reliable Performance</h2><p>Bosch ceramic brake pads deliver exceptional stopping power while reducing noise, vibration, and dust. Each set includes premium hardware and is rigorously tested for consistent performance in demanding driving conditions.</p></div><SectionTitle title="You May Also Like"/><div className="product-grid">{products.slice(1,5).map(x=><ProductCard product={x} onAdd={add}/>)}</div></div></main>
}

function Auth({ register = false }: { register?: boolean }) {
  return <main className="auth-page"><section className="auth-visual"><div className="auth-photo"/><div className="auth-overlay"/><div className="auth-brand"><Logo/><div><small>{register?'JOIN THE CANVERSATIONS COMMUNITY':'WELCOME BACK'}</small><h1>{register?'Drive with confidence.':'Your garage, one click away.'}</h1><p>{register?'Create your account to get personalized parts, faster checkout, and easy order tracking.':'Sign in to access your orders, saved vehicles, and exclusive member offers.'}</p></div><div className="auth-trust"><span><Icon name="shield"/> Secure & trusted</span><span><Icon name="truck"/> Nationwide delivery</span></div></div></section><section className="auth-form-wrap"><div className="auth-form"><h2>{register?'Create your account':'Welcome back'}</h2><p>{register?'Start finding the perfect parts for your vehicle.':'Enter your details to access your account.'}</p>{register&&<><label>Full name<input placeholder="e.g. John Kamau"/></label><label>Phone number<input placeholder="+254 700 000 000"/></label></>}<label>Email address<input type="email" placeholder="you@example.com"/></label><label>Password<div className="password"><input type="password" placeholder="••••••••"/><Icon name="eye"/></div></label>{register&&<label>Confirm password<input type="password" placeholder="••••••••"/></label>}<div className="form-options"><label className="checkline"><input type="checkbox"/><span>{register?'I agree to the Terms & Privacy Policy':'Remember me'}</span></label>{!register&&<button>Forgot password?</button>}</div><button className="btn btn-orange btn-lg full" onClick={()=>go('customer')}>{register?'Create Account':'Log In'}</button><div className="or"><span/>or continue with<span/></div><button className="btn social-login">G&nbsp;&nbsp; Continue with Google</button><p className="auth-switch">{register?'Already have an account?':'New to CANVERSATIONS?'} <button onClick={()=>go(register?'login':'register')}>{register?'Log in':'Create an account'}</button></p></div></section></main>
}

function Cart({ count, setCount }: { count:number; setCount:(n:number)=>void }) {
  const qty=Math.max(count,1)
  return <main className="page-bg"><div className="page-heading slim"><div className="container"><Breadcrumb current="Shopping Cart"/><h1>Your Cart <span>({count || 1} item)</span></h1></div></div><div className="container cart-layout"><section className="cart-items"><div className="cart-head"><span>Product</span><span>Price</span><span>Quantity</span><span>Subtotal</span></div><article className="cart-item"><img src={products[0].image}/><div><small>BOSCH</small><h3>{products[0].name}</h3><p>Part no: BP-TOY-4470</p><span className="compat"><Icon name="check" size={13}/> Fits your Toyota Prado</span></div><strong>KES 8,450</strong><div className="qty"><button onClick={()=>setCount(Math.max(1,qty-1))}><Icon name="minus" size={14}/></button><b>{qty}</b><button onClick={()=>setCount(qty+1)}><Icon name="plus" size={14}/></button></div><strong>KES {(8450*qty).toLocaleString()}</strong><button className="trash"><Icon name="trash"/></button></article><button className="continue" onClick={()=>go('shop')}>← Continue Shopping</button></section><OrderSummary qty={qty}/></div></main>
}

function OrderSummary({ qty=1, checkout=false }: { qty?:number; checkout?:boolean }) {
  const subtotal=8450*qty
  return <aside className="order-summary"><h2>Order Summary</h2>{checkout&&<div className="summary-product"><img src={products[0].image}/><div><b>{products[0].name}</b><span>Qty: {qty}</span></div><strong>KES {subtotal.toLocaleString()}</strong></div>}<div className="summary-lines"><p><span>Subtotal</span><b>KES {subtotal.toLocaleString()}</b></p><p><span>Delivery</span><b>KES 350</b></p><p className="discount"><span>Discount</span><b>− KES 0</b></p></div>{!checkout&&<div className="coupon"><input placeholder="Promo code"/><button>Apply</button></div>}<div className="summary-total"><span>Total <small>VAT included</small></span><strong>KES {(subtotal+350).toLocaleString()}</strong></div>{!checkout&&<button className="btn btn-orange btn-lg full" onClick={()=>go('checkout')}>Proceed to Checkout <Icon name="arrow"/></button>}<p className="secure"><Icon name="shield" size={16}/> Secure, encrypted checkout</p></aside>
}

function Checkout() {
  const [pay,setPay]=useState('mpesa')
  return <main className="page-bg"><div className="checkout-top"><div className="container"><Logo/><div><span className="done">1</span><b>Cart</b><i/><span className="active">2</span><b>Checkout</b><i/><span>3</span><b>Confirmation</b></div></div></div><div className="container checkout-layout"><section className="checkout-form"><h1>Checkout</h1><div className="checkout-card"><h2><span>1</span> Contact Information</h2><div className="two-fields"><label>First name<input placeholder="John"/></label><label>Last name<input placeholder="Kamau"/></label></div><div className="two-fields"><label>Email address<input placeholder="john@example.com"/></label><label>Phone number<input placeholder="+254 700 000 000"/></label></div></div><div className="checkout-card"><h2><span>2</span> Delivery Address</h2><label>Street address<input placeholder="Building, street, or estate"/></label><div className="two-fields"><label>City / Town<input placeholder="Nairobi"/></label><label>County<select><option>Select county</option><option>Nairobi</option><option>Mombasa</option></select></label></div><label>Delivery notes <small>(optional)</small><textarea placeholder="Any helpful directions for the courier..."/></label></div><div className="checkout-card"><h2><span>3</span> Payment Method</h2><button className={pay==='mpesa'?'payment-option active':'payment-option'} onClick={()=>setPay('mpesa')}><span className="mpesa">M-PESA</span><div><b>Pay with M-Pesa</b><small>You'll receive an STK push on your phone</small></div><i/></button><button className={pay==='card'?'payment-option active':'payment-option'} onClick={()=>setPay('card')}><Icon name="card"/><div><b>Credit or Debit Card</b><small>Visa, Mastercard</small></div><i/></button>{pay==='mpesa'&&<label>M-Pesa phone number<input placeholder="+254 700 000 000"/></label>}</div></section><div><OrderSummary checkout/><button className="btn btn-orange btn-lg full place-order">Place Order • KES 8,800 <Icon name="arrow"/></button></div></div></main>
}

const customerNav:[IconName,string][]=[['grid','Overview'],['orders','My Orders'],['truck','Track Orders'],['heart','Wishlist'],['pin','Addresses'],['user','My Profile'],['settings','Settings']]
const adminNav:[IconName,string][]=[['grid','Overview'],['package','Products'],['grid','Categories'],['box','Vehicle Makes'],['orders','Orders'],['users','Customers'],['package','Inventory'],['star','Reviews'],['chart','Analytics'],['settings','Settings']]

function DashboardShell({admin=false}:{admin?:boolean}) {
  const nav=admin?adminNav:customerNav
  return <main className="dashboard"><aside className="dash-side"><Logo/><div className="dash-user"><span>{admin?'AM':'JK'}</span><div><b>{admin?'Admin Manager':'John Kamau'}</b><small>{admin?'Super Administrator':'Customer account'}</small></div></div><nav>{nav.map(([ic,t],i)=><button className={i===0?'active':''} key={t}><Icon name={ic}/>{t}{t==='Orders'&&admin?<b>12</b>:null}</button>)}</nav><button className="dash-logout"><Icon name="logout"/> Log out</button></aside><section className="dash-main"><div className="dash-top"><button className="dash-menu"><Icon name="menu"/></button><div className="dash-search"><Icon name="search"/><input placeholder={admin?'Search orders, products, customers...':'Search your orders...'}/></div><div><button className="icon-btn"><Icon name="mail"/></button><button className="dash-avatar">{admin?'AM':'JK'}</button></div></div>{admin?<AdminContent/>:<CustomerContent/>}</section></main>
}

function CustomerContent(){
 return <div className="dash-content"><div className="welcome"><div><small>MONDAY, 19 MAY 2025</small><h1>Welcome back, John</h1><p>Here's what's happening with your orders and saved parts.</p></div><button className="btn btn-orange" onClick={()=>go('find')}>Find Parts <Icon name="arrow"/></button></div><div className="stats">{[['orders','Total Orders','12','2 in progress'],['truck','In Transit','2','Arriving this week'],['heart','Saved Items','8','View wishlist'],['tag','Reward Points','1,240','KES 1,240 value']].map(([i,l,n,s],x)=><article className={x===0?'featured':''}><span><Icon name={i as IconName}/></span><div><small>{l}</small><strong>{n}</strong><p>{s}</p></div></article>)}</div><div className="dash-grid"><section className="dash-panel"><div className="panel-title"><h2>Recent Orders</h2><button>View all</button></div><div className="order-table"><div className="table-row head"><span>Order</span><span>Date</span><span>Total</span><span>Status</span><span/></div>{[['#CV-10482','17 May 2025','KES 12,900','In Transit'],['#CV-10391','02 May 2025','KES 8,450','Delivered'],['#CV-10274','18 Apr 2025','KES 21,200','Delivered']].map((r,i)=><div className="table-row">{r.map((x,j)=><span className={j===3?`status s${i}`:''}>{x}</span>)}<button>View</button></div>)}</div></section><aside className="dash-panel track-card"><div className="panel-title"><h2>Track Your Order</h2></div><span className="truck-icon"><Icon name="truck" size={29}/></span><h3>Order #CV-10482</h3><p>Your package is on the way to Nairobi.</p><div className="progress"><span/><i/></div><div className="track-labels"><b>Dispatched</b><b>In Transit</b><span>Delivered</span></div><small>Estimated arrival: <b>Tomorrow, 20 May</b></small><button className="btn btn-navy full">View Tracking</button></aside></div></div>
}

function AdminContent(){
 return <div className="dash-content"><div className="welcome"><div><small>MONDAY, 19 MAY 2025</small><h1>Business Overview</h1><p>Monitor store performance, orders, and inventory.</p></div><div><button className="btn btn-white">Export Report</button><button className="btn btn-orange">+ Add Product</button></div></div><div className="stats admin-stats">{[['chart','Total Revenue','KES 2.84M','+12.5%'],['orders','Total Orders','1,482','+8.2%'],['users','Customers','3,814','+18.1%'],['package','Products','1,248','32 low stock']].map(([i,l,n,s],x)=><article><span><Icon name={i as IconName}/></span><div><small>{l}</small><strong>{n}</strong><p className={x===3?'warn':''}>{s}</p></div></article>)}</div><div className="admin-charts"><section className="dash-panel"><div className="panel-title"><div><h2>Revenue Overview</h2><small>January – May 2025</small></div><select><option>Last 6 months</option></select></div><div className="chart"><div className="chart-y"><span>800K</span><span>600K</span><span>400K</span><span>200K</span><span>0</span></div><svg viewBox="0 0 700 220" preserveAspectRatio="none"><defs><linearGradient id="fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1769AA" stopOpacity=".22"/><stop offset="1" stopColor="#1769AA" stopOpacity="0"/></linearGradient></defs><path className="area" d="M0 180 C80 150 100 165 165 120 S270 145 330 85 S440 100 500 48 S620 80 700 25 V220 H0Z"/><path className="line" d="M0 180 C80 150 100 165 165 120 S270 145 330 85 S440 100 500 48 S620 80 700 25"/></svg><div className="chart-x"><span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span></div></div></section><aside className="dash-panel best-sellers"><div className="panel-title"><h2>Best Sellers</h2><button>View all</button></div>{products.slice(0,4).map((p,i)=><div><img src={p.image}/><span><b>{p.name}</b><small>{84-i*11} sold</small></span><strong>KES {p.price}</strong></div>)}</aside></div><section className="dash-panel"><div className="panel-title"><h2>Recent Orders</h2><button>View all orders</button></div><div className="order-table admin-table"><div className="table-row head"><span>Order ID</span><span>Customer</span><span>Date</span><span>Total</span><span>Payment</span><span>Status</span></div>{[['#CV-10496','Anne Wanjiku','19 May, 10:42','KES 18,450','M-Pesa','Processing'],['#CV-10495','Daniel Otieno','19 May, 09:18','KES 7,200','Card','Confirmed'],['#CV-10494','Peter Mwangi','18 May, 16:34','KES 24,750','M-Pesa','Dispatched']].map((r,i)=><div className="table-row">{r.map((x,j)=><span className={j===5?`status s${i}`:''}>{x}</span>)}</div>)}</div></section></div>
}

function InfoPage({contact=false}:{contact?:boolean}){
 return <main className="page-bg"><div className="page-heading"><div className="container"><Breadcrumb current={contact?'Contact':'About Us'}/><h1>{contact?'Talk to a Parts Expert':'Built for the Road Ahead'}</h1><p>{contact?"We’re here to help you find the right part, every time.":'Making quality automotive parts more accessible to drivers across Kenya.'}</p></div></div><section className="section container info-layout">{contact?<><div className="contact-cards">{[['phone','Call Us','+254 700 123 456'],['mail','Email Us','help@canversations.co.ke'],['pin','Visit Us','Industrial Area, Nairobi']].map(([i,t,p])=><article><span><Icon name={i as IconName}/></span><h3>{t}</h3><p>{p}</p></article>)}</div><form className="contact-form"><h2>Send us a message</h2><div className="two-fields"><label>Your name<input placeholder="Full name"/></label><label>Email address<input placeholder="you@example.com"/></label></div><label>How can we help?<select><option>Help me find a part</option></select></label><label>Message<textarea placeholder="Tell us about your vehicle and the part you need..."/></label><button className="btn btn-orange btn-lg">Send Message</button></form></>:<><div><small className="orange-label">OUR STORY</small><h2>Parts you can trust.<br/>Service you can count on.</h2><p>CANVERSATIONS was created to take the guesswork out of buying automotive parts. We connect Kenyan drivers, garages, and fleet owners with trusted products from the world's leading manufacturers.</p><p>Every product in our catalogue is selected for quality and verified for compatibility, backed by knowledgeable support and reliable nationwide delivery.</p></div><img className="about-img" src="/assets/canversations-hero.png"/></>}</section></main>
}

export default function App() {
  const [page,setPage]=useState<Page>('home')
  const [cart,setCart]=useState(0)
  navigate=(p) => { setPage(p); window.scrollTo({top:0,behavior:'smooth'}) }
  useEffect(()=>{ document.title=`CANVERSATIONS — ${page[0].toUpperCase()+page.slice(1)}` },[page])
  const content=useMemo(()=>{
    const add=()=>setCart(c=>c+1)
    switch(page){
      case 'home': return <Home add={add}/>
      case 'shop': return <Shop add={add}/>
      case 'categories': return <Categories/>
      case 'find': return <FindParts/>
      case 'product': return <ProductDetails add={add}/>
      case 'login': return <Auth/>
      case 'register': return <Auth register/>
      case 'cart': return <Cart count={cart} setCount={setCart}/>
      case 'checkout': return <Checkout/>
      case 'customer': return <DashboardShell/>
      case 'admin': return <DashboardShell admin/>
      case 'about': return <InfoPage/>
      case 'contact': return <InfoPage contact/>
    }
  },[page,cart])
  const standalone=['login','register','customer','admin','checkout'].includes(page)
  return <>{!standalone&&<Header cartCount={cart}/>} {content} {!standalone&&<Footer/>}</>
}
