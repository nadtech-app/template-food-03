import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Article, Archive, ContactPage, RegularPage } from '@/components/sites/cuu-van-long/Content';
import { findPage, pages } from '@/lib/data';
export const dynamicParams=false;
export function generateStaticParams() { return pages.filter((p)=>p.route).map((p)=>({path:p.route.split('/')})); }
type Props={params:Promise<{path:string[]}>};
export async function generateMetadata({params}:Props):Promise<Metadata> { const {path}=await params; return {title:findPage(path.join('/'))?.title}; }
export default async function Page({params}:Props) { const {path}=await params; const page=findPage(path.join('/')); if(!page) notFound(); if(page.kind==='article') return <Article page={page}/>; if(page.route==='lien-he') return <ContactPage page={page}/>; if(page.kind==='archive') return <Archive page={page}/>; return <RegularPage page={page}/>; }
