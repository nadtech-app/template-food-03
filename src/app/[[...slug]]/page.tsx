import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPage, routes } from "@/lib/pages";

type Props = { params: Promise<{ slug?: string[] }> };

export const dynamicParams = false;
export const generateStaticParams = () => routes.map((r) => ({ slug: r ? r.split("/") : [] }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getPage((await params).slug);
  return { title: page?.title, description: page?.description };
}

export default async function Page({ params }: Props) {
  const page = getPage((await params).slug);
  if (!page) notFound();
  return <div style={{ display: "contents" }} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: page.html }} />;
}
