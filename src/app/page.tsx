import { findPage } from '@/lib/data';
import { RegularPage } from '@/components/sites/cuu-van-long/Content';
export default function Home() { const page=findPage(''); return page ? <RegularPage page={page}/> : null; }
