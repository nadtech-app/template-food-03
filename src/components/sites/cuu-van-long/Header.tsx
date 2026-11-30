import Link from 'next/link';
import { Menu } from 'lucide-react';
import site from '@/data/site.json';
export default function Header() {
  return <header className="site-header">
    <details className="desktop-menu"><summary><Menu size={18}/>Menu</summary><nav>{site.navigation.map(({label,href})=><Link key={href} href={href}>{label}</Link>)}</nav></details>
    <details className="mobile-nav"><summary aria-label="Mở menu"><Menu /></summary><nav>{site.navigation.map(({label,href})=><Link key={href} href={href}>{label}</Link>)}</nav></details>
    <Link href="/" className="brand"><img src={site.logo} alt={site.name}/></Link>
    <div className="header-actions"><Link className="reserve" href="/lien-he/">Đặt bàn</Link><Link className="reserve" href="/bang-gia/">Bảng giá</Link></div>
  </header>;
}
