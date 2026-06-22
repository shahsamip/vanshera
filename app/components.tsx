import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Leaf, Menu, ShieldCheck, Sparkles } from "lucide-react";
import { amazonStore, products } from "./data";

export function Header() {
  return <header className="header"><div className="shell nav">
    <Link href="/" className="brand" aria-label="Vanshera home"><span className="brand-name">Vanshera</span></Link>
    <nav className="links" aria-label="Main navigation"><Link href="/shop">Shop</Link><Link href="/about">Our story</Link><Link href="/#philosophy">Philosophy</Link><Link href="/#faq">FAQ</Link></nav>
    <a className="amazon-link" href={amazonStore} target="_blank" rel="noreferrer">Shop on Amazon <ArrowUpRight size={16}/></a>
    <details className="mobile-nav"><summary aria-label="Open navigation"><Menu /></summary><nav aria-label="Mobile navigation"><Link href="/shop">Shop</Link><Link href="/about">Our story</Link><Link href="/#philosophy">Philosophy</Link><Link href="/#faq">FAQ</Link><a href={amazonStore} target="_blank" rel="noreferrer">Amazon UK <ArrowUpRight size={15}/></a></nav></details>
  </div></header>;
}

export function Footer() {
  return <footer><div className="shell footer-top"><div className="footer-brand"><div><strong>Vanshera</strong><p>Thoughtful by nature. Useful by design.</p></div></div><p className="footer-statement">Elevated essentials for skin, home<br/>and the rhythm of everyday life.</p></div><div className="shell footer-grid"><div><h3>Explore</h3><Link href="/shop">Shop all</Link><Link href="/about">Our story</Link><Link href="/#faq">FAQ</Link></div><div><h3>Our world</h3><Link href="/#philosophy">Philosophy</Link><a href={amazonStore} target="_blank" rel="noreferrer">Amazon UK</a></div><div><h3>Secure checkout</h3><p>Orders, delivery and eligible returns are handled securely by Amazon UK.</p></div></div><div className="shell footer-bottom"><span>© {new Date().getFullYear()} Vanshera</span><a className="creator-credit" href="https://samipshah.com" target="_blank" rel="noreferrer">Designed &amp; built by Samip Shah</a><span>Beauty · Home · Everyday</span></div></footer>;
}

export function ProductCard({ product = products[0], index = 0 }: { product?: typeof products[number], index?: number }) {
  return <article className="product-card"><div className="product-image"><span className="product-number">0{index + 1}</span><span className="pill">{product.badge}</span><Image src={product.image} fill sizes="(max-width: 700px) 100vw, 50vw" alt={product.name}/></div><div className="product-copy"><div className="product-meta"><span>{product.category}</span><span>Vanshera selection</span></div><h3>{product.name}</h3><p className="subtitle">{product.subtitle}</p><p>{product.description}</p><a className="product-button" href={product.amazon} target="_blank" rel="noreferrer"><span>Shop on Amazon</span><ArrowUpRight size={18}/></a></div></article>;
}

export function TrustStrip() {
  return <section className="trust"><div className="shell trust-grid"><div><Sparkles/><span><strong>Thoughtful essentials</strong>Chosen to elevate everyday routines</span></div><div><Leaf/><span><strong>Designed for real life</strong>Practical, considered and easy to love</span></div><div><ShieldCheck/><span><strong>Secure Amazon checkout</strong>Trusted payment, delivery and returns</span></div></div></section>;
}
