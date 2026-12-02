"use client";
import Link from "next/link";
import {useEffect, useState} from "react";
import Sidebar from "./sidebar";
import type {ArticleListItem} from "@/types/article";

export type ArticleSection = {
  id: string; // slug of the category, used as the section's HTML id
  name: string;
  articles: ArticleListItem[];
};

type Props = {
  sections: ArticleSection[];
};

const ArticlesView = ({sections}: Props) => {
  const [activeId, setActiveId] = useState("");

  // Highlight the category currently scrolled into view in the sidebar.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      {rootMargin: "-100px 0px -50% 0px"}
    );

    sections.forEach(({id}) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [sections]);

  return (
    <>
      <Sidebar
        sections={sections}
        activeId={activeId}
      />
      <div className='p-8 mx-auto mt-[80px] ml-[260px]'>
        {sections.map((section) => (
          <div
            key={section.id}
            id={section.id}
            className='mb-12 scroll-mt-24'>
            <div className='flex items-center gap-4 mb-4'>
              <h3 className='text-3xl font-bold text-white'>{section.name}</h3>
            </div>
            <table
              className='text-sm text-left text-gray-400 w-full mb-4'
              style={{borderCollapse: "separate", borderSpacing: "0px 6px"}}>
              <tbody>
                {section.articles.map((article) => (
                  <tr
                    key={article.slug}
                    className='bg-[#181818] hover:bg-[#202020] hover:scale-[1.01] transition-all duration-200 border-l-2 border-transparent hover:border-[#4A4A4A]'>
                    <td className='rounded-lg'>
                      <Link
                        href={`/read/${article.slug}`}
                        className='block text-white hover:text-gray-300 px-5 py-3'>
                        <h3 className='text-[18px] font-semibold'>{article.title}</h3>
                        <p className='text-[#888888] text-sm mt-1'>{article.excerpt}</p>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </div>
    </>
  );
};

export default ArticlesView;
