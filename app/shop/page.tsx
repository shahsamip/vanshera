import Image from "next/image";
import { ProductCard, TrustStrip } from "../components";
import { products } from "../data";

export const metadata = { title: "Shop" };
export default function Shop() { return <><section className="shop-hero"><div className="shop-lines"/><div className="shell shop-hero-grid"><div><span className="eyebrow gold">The Vanshera collection</span><h1>Useful things.<br/><em>Beautifully done.</em></h1><p>A focused collection for better rituals and calmer spaces, backed by secure Amazon checkout.</p></div><div className="shop-sigil"><Image src="/logo.jpg" fill priority sizes="380px" alt="Vanshera"/></div></div></section><section className="collection-intro shell"><span>Current collection</span><p>Two considered essentials.<br/>One elevated point of view.</p></section><section className="section shell shop-section"><div className="products shop-products">{products.map((p, i) => <ProductCard key={p.slug} product={p} index={i}/>)}</div></section><TrustStrip/></>; }
