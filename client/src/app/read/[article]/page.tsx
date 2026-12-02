import {cache} from "react";
import type {Metadata} from "next";
import Link from "next/link";
import {notFound} from "next/navigation";
import {ArrowLeft} from "lucide-react";
import Navbar from "@/app/components/Navbar";
import RichText from "@/app/components/RichText";
import {ApiError, getArticle} from "@/lib/api";
import {slugify} from "@/lib/slug";

type Props = {
  params: Promise<{article: string}>;
};

// Articles change rarely: refresh at most every 5 minutes.
export const revalidate = 300;

// Shared by generateMetadata and the page. A 404 shows not-found.tsx;
// other errors (e.g. server down) are handled by error.tsx.
const loadArticle = cache(async (slug: string) => {
  try {
    return await getArticle(slug, {next: {revalidate}});
  } catch (err) {
    if (err instanceof ApiError && err.status === 404) notFound();
    throw err;
  }
});

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {article} = await params;
  const found = await loadArticle(article);
  return {title: `${found.title} | dsa.uz`};
}

const ArticlePage = async ({params}: Props) => {
  const {article: slug} = await params;
  const article = await loadArticle(slug);
  const categoryHref = `/read#${slugify(article.category)}`;

  return (
    <div className='min-h-screen bg-[#0A0A0A]'>
      <Navbar />
      <div className='p-8 max-w-3xl mx-auto pt-28 pb-20'>
        <Link
          href={categoryHref}
          className='inline-flex items-center gap-1 text-sm text-[#888888] hover:text-white'>
          <ArrowLeft size={16} />
          Maqolalar
        </Link>

        <div className='mt-6'>
          <span className='inline-flex rounded-full border border-[#2E2E2E] bg-[#222222] px-3 py-1 text-xs text-white'>
            {article.category}
          </span>
          <h1 className='mt-4 text-5xl font-bold text-gray-100'>{article.title}</h1>
        </div>

        <div className='mt-8 text-lg [&_p]:text-[17px] [&_p]:text-[#c4c4c4] [&_li]:text-[#c4c4c4]'>
          <RichText text={article.content} />
        </div>

        {article.related.length > 0 && (
          <div className='mt-16 border-t border-[#2A2A2A] pt-8'>
            <h2 className='text-xl font-semibold text-white'>
              {article.category} bo&apos;yicha boshqa maqolalar
            </h2>
            <ul className='mt-4 space-y-2'>
              {article.related.map((r) => (
                <li key={r.slug}>
                  <Link
                    href={`/read/${r.slug}`}
                    className='text-[#9f9f9f] hover:text-white'>
                    {r.title} →
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default ArticlePage;
