import Link from 'next/link';
import type { SitePage, Section } from '@/lib/data';
function SectionView({section}: {section: Section}) {
 const homeHero=section.className.includes('home-sec-1');
 if (homeHero) return <section className="home-hero"><video src="/videos/1005.mp4" autoPlay muted loop playsInline /><div><span>CỬU VÂN LONG</span><h1>{section.headings.at(-1) || 'Xứng tầm vị thế Buffet Premium'}</h1></div></section>;
 const title=section.headings.find((x)=>!['TRUYỀN THÔNG','BẢNG GIÁ'].includes(x));
 return <section className={`content-section ${section.className.split(' ')[0]}`}>
  <div className="section-inner">{title && <h2>{title}</h2>}{section.paragraphs.slice(0,5).map((p,i)=><p key={i}>{p}</p>)}{section.otherText && <p className="section-copy">{section.otherText}</p>}
  {section.cards.length>0 ? <div className="cards">{section.cards.map((card,i)=><Link className="card" href={card.href} key={`${card.href}-${i}`}><img src={card.image} alt=""/><h3>{card.title}</h3><p>{card.text.slice(0,180)}</p></Link>)}</div> : null}
  {section.images.length>0 && <div className="image-grid">{section.images.map((image,i)=><img key={`${image.src}-${i}`} src={image.src} alt={image.alt} loading="lazy" />)}</div>}
  {section.links.slice(0,6).map((link)=><Link className="text-link" href={link.href} key={`${link.href}-${link.label}`}>{link.label} →</Link>)}
  {!title && section.paragraphs.length===0 && section.images.length===0 && <p>{section.text}</p>}
  </div>
 </section>;
}
export function Archive({page}: {page: SitePage}) { return <><div className="page-hero"><h1>{page.title.replace(/\s\|.*$/,'')}</h1></div>{page.sections.map((s,i)=><SectionView section={s} key={`${s.className}-${i}`} />)}{page.sections.length===0&&<p className="empty-state">Chưa có bài viết.</p>}</> }
export function RegularPage({page}: {page: SitePage}) { return page.sections.length ? <>{page.sections.map((s,i)=><SectionView section={s} key={`${s.className}-${i}`} />)}</> : <div className="page-hero"><h1>{page.title.replace(/\s\|.*$/,'')}</h1>{page.description && <p>{page.description}</p>}</div> }
export function Article({page}: {page: SitePage}) { return <><div className="page-hero"><h1>{page.title.replace(/\s\|.*$/,'')}</h1><p>{page.date}{page.category ? ` · ${page.category}` : ''}</p></div>{page.body ? <article className="article-body"><p className="article-excerpt">{page.excerpt}</p><div className="rich-content" dangerouslySetInnerHTML={{__html:page.body}} /></article> : <RegularPage page={page}/>}</> }

export function ContactForm() { return <form className="contact-form" action="mailto:nad.duyna@gmail.com" method="post" encType="text/plain"><h2>Gửi lời nhắn cho chúng tôi</h2><label>Họ và tên<input required name="name" autoComplete="name" /></label><label>Số điện thoại<input required name="phone" type="tel" autoComplete="tel" /></label><label>Email<input name="email" type="email" autoComplete="email" /></label><label>Nội dung<textarea required name="message" rows={4}/></label><button type="submit">Gửi thông tin</button></form> }
export function ContactPage({page}: {page: SitePage}) { return <><RegularPage page={page}/><div className="contact-wrap"><ContactForm/></div></> }
