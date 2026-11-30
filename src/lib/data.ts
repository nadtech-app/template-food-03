import pagesData from '@/data/pages.json';

export type Section = { className: string; headings: string[]; paragraphs: string[]; text: string; otherText: string; images: { src: string; alt: string }[]; links: { label: string; href: string }[]; cards: { href: string; title: string; image: string; text: string }[] };
export type SitePage = { route: string; title: string; description: string; kind: string; sections: Section[]; body?: string; date?: string; category?: string; excerpt?: string };
export const pages = pagesData as SitePage[];
export const findPage = (route: string) => pages.find((page) => page.route === route);
export const pathFor = (route: string) => route ? `/${route}/` : '/';
