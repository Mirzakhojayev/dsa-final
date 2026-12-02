import type {Metadata} from "next";
import Navbar from "../components/Navbar";
import ArticlesView, {type ArticleSection} from "./articlesView";
import {getArticles} from "@/lib/api";
import {slugify} from "@/lib/slug";
import type {ArticleListItem} from "@/types/article";

export const metadata: Metadata = {
  title: "Maqolalar | dsa.uz",
  description: "Ma'lumot tuzilmalari, algoritmlar va matematika bo'yicha maqolalar.",
};

// The article list is refreshed every 5 minutes.
export const revalidate = 300;

// Group by category, keeping categories in the order of their first article.
const groupByCategory = (articles: ArticleListItem[]): ArticleSection[] => {
  const sections = new Map<string, ArticleSection>();
  for (const article of articles) {
    const id = slugify(article.category);
    if (!sections.has(id)) sections.set(id, {id, name: article.category, articles: []});
    sections.get(id)!.articles.push(article);
  }
  return [...sections.values()];
};

const ReadPage = async () => {
  let sections: ArticleSection[] | null = null;
  try {
    sections = groupByCategory(await getArticles({next: {revalidate}}));
  } catch {
    sections = null;
  }

  return (
    <div className='relative min-h-screen bg-gradient-to-br from-[#0A0A0A] via-[#000000] to-[#0F0F0F]'>
      <Navbar />
      {sections === null ? (
        <p className='pt-32 text-center text-red-400'>
          Maqolalarni yuklab bo&apos;lmadi. Keyinroq qayta urinib ko&apos;ring.
        </p>
      ) : sections.length === 0 ? (
        <p className='pt-32 text-center text-[#888888]'>Hozircha maqolalar yo&apos;q.</p>
      ) : (
        <ArticlesView sections={sections} />
      )}
    </div>
  );
};

export default ReadPage;
