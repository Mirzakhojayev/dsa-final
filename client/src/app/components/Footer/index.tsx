import {Mail} from "lucide-react";
import Link from "next/link";
import React from "react";
import {FaFacebook, FaInstagram, FaTelegramPlane} from "react-icons/fa";

type Props = {};

// No href = no page yet: shown as plain text.
type FooterLink = {label: string; href?: string};

const problems = (label: string, category: string): FooterLink => ({
  label,
  href: `/problemset?q=${encodeURIComponent(category)}`,
});

// Article sections on /read use slug ids (see lib/slug.ts).
const articles = (label: string, section?: string): FooterLink => ({
  label,
  href: section ? `/read#${section}` : "/read",
});

const COLUMNS: {title: string; links: FooterLink[]}[] = [
  {
    title: "Kompaniya",
    links: [
      {label: "Biz haqimizda", href: "/about"},
      {label: "Blog"},
      {label: "Hamkorlik"},
      {label: "Karyera"},
      {label: "Aloqa"},
    ],
  },
  {
    title: "Masalalar",
    links: [
      problems("Massiv", "Array"),
      problems("Stack", "Stack"),
      problems("Queue", "Queue"),
      problems("Linked List", "Linked List"),
      problems("Tree", "Tree"),
      problems("Graph", "Graph"),
      problems("Hash Table", "Hash Table"),
      problems("Sorting", "Sorting"),
      problems("Searching", "Binary Search"),
      problems("Dynamic Programming", "Dynamic Programming"),
      problems("Greedy Algorithms", "Greedy"),
      problems("Rekursiya", "Backtracking"),
    ],
  },
  {
    title: "Maqolalar",
    links: [
      articles("Matematika", "math"),
      articles("Hisob", "calculus"),
      articles("Geometriya", "geometry"),
      articles("Algoritmlar"),
      articles("Massiv", "data-structures"),
      articles("Stack", "data-structures"),
      articles("Queue", "data-structures"),
      articles("Linked List", "data-structures"),
      articles("Tree", "data-structures"),
      articles("Graph", "data-structures"),
      articles("Hash Table", "data-structures"),
      articles("Sorting"),
      articles("Searching"),
      articles("Dynamic Programming"),
      articles("Greedy Algorithms"),
      articles("Rekursiya"),
    ],
  },
  {
    title: "Havolalar",
    links: [
      {label: "Home", href: "/"},
      {label: "Masalalar", href: "/problemset"},
      {label: "Maqolalar", href: "/read"},
      {label: "Roadmap", href: "/roadmap"},
      {label: "Biz haqimizda", href: "/about"},
    ],
  },
];

const SOCIAL_ICON_CLASS =
  "w-10 h-10 bg-[#222222] items-center justify-center rounded-full flex cursor-pointer hover:bg-white hover:text-black relative";

const Footer = (props: Props) => {
  return (
    <div className='w-full border-t border-primary'>
      <div className='grid grid-cols-5 gap-6 px-6 py-10'>
        {/* Logo */}
        <div>
          <Link
            href='/'
            className='text-2xl font-extrabold text-white'>
            DSA.uz
          </Link>
          <p className='mt-2 text-sm text-primary max-w-xs'>
            Ma&apos;lumot turlari va Algoritmlarni O&apos;zbek tilida o&apos;rganing
          </p>
          <div className='flex gap-2 mt-2'>
            <div className={SOCIAL_ICON_CLASS}>
              <Mail className='h-6 w-6 z-10' />
            </div>
            <div className={SOCIAL_ICON_CLASS}>
              <FaTelegramPlane className='h-6 w-6 z-10' />
            </div>
            <div className={SOCIAL_ICON_CLASS}>
              <FaInstagram className='h-6 w-6 z-10' />
            </div>
            <div className={SOCIAL_ICON_CLASS}>
              <FaFacebook className='h-6 w-6 z-10' />
            </div>
          </div>
        </div>

        {COLUMNS.map((column) => (
          <div
            key={column.title}
            className='text-bold text-white'>
            <h3 className='text-lg font-semibold mb-2'>{column.title}</h3>
            <ul className='text-primary text-sm'>
              {column.links.map((link) => (
                <li key={link.label}>
                  {link.href ? (
                    <Link
                      href={link.href}
                      className='hover:text-white'>
                      {link.label}
                    </Link>
                  ) : (
                    <span>{link.label}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className='w-full items-center text-center py-4 border-t border-primary'>
        <p className='text-sm text-primary'>
          &copy; 2025 dsa.com.uz. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default Footer;
