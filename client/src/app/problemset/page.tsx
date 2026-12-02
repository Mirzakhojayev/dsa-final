import React, {Suspense} from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import ProblemsTable from "../components/ProblemsTable";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";

type Props = {};

type Course = {
  title: string;
  subtitle: string;
  gradient: string;
  href?: string; // no href = no content yet
};

const COURSES: Course[] = [
  {
    title: "DSA's Data Structures Crash Course:",
    subtitle: "Data Structures & Algorithms",
    gradient: "from-green-700 to-green-900 border-green-600/20",
    href: "/read#data-structures",
  },
  {
    title: "DSA's Algorithms Crash Course:",
    subtitle: "Algorithms & Problem Solving",
    gradient: "from-blue-700 to-blue-900 border-blue-600/20",
    href: "/roadmap",
  },
  {
    title: "DSA's System Design Crash Course:",
    subtitle: "System Design & Architecture",
    gradient: "from-purple-700 to-purple-900 border-purple-600/20",
  },
  {
    title: "DSA's Databases Crash Course:",
    subtitle: "Databases & Data Management",
    gradient: "from-orange-600 to-red-800 border-orange-500/20",
  },
];

const ProblemSetPage = (props: Props) => {
  return (
    <div>
      <Navbar />
      <div className='relative w-full max-w-[80%] mx-auto mt-[80px]'>
        <Carousel className='w-full h-full p-4'>
          <CarouselPrevious className='absolute left-0 top-1/2 -translate-y-1/2 h-10 w-10 bg-[#1E1E1E] hover:bg-[#2E2E2E] border-gray-800 z-10' />
          <CarouselNext className='absolute right-0 top-1/2 -translate-y-1/2 h-10 w-10 bg-[#1E1E1E] hover:bg-[#2E2E2E] border-gray-800 z-10' />
          <CarouselContent className='[&>*]:basis-[280px] md:[&>*]:basis-[320px] lg:[&>*]:basis-[320px] [&>*]:h-[190px]'>
            {COURSES.map((course) => (
              <CarouselItem key={course.title}>
                <div
                  className={`h-[180px] flex flex-col justify-between px-3 py-4 rounded-xl bg-gradient-to-br border shadow-lg ${course.gradient}`}>
                  <div className='space-y-1'>
                    <h2 className='font-semibold text-lg leading-tight min-h-[20px]'>
                      {course.title}
                    </h2>
                    <p className='opacity-70 text-sm leading-snug'>{course.subtitle}</p>
                  </div>
                  {course.href ? (
                    <Button
                      asChild
                      className='bg-[#FFFFFF] hover:bg-[#d9d9d9] cursor-pointer text-black w-[120px] h-7'>
                      <Link href={course.href}>Start Learning</Link>
                    </Button>
                  ) : (
                    <Button
                      disabled
                      className='bg-[#FFFFFF]/60 text-black w-[120px] h-7'>
                      Tez orada
                    </Button>
                  )}
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>

      <div className='relative overflow-x-auto mx-auto mt-4 px-6 pb-10'>
          {/* ProblemsTable reads ?q= with useSearchParams, which needs a Suspense boundary */}
          <Suspense>
            <ProblemsTable />
          </Suspense>
      </div>
    </div>
  );
};

export default ProblemSetPage;
