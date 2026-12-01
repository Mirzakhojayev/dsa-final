"use client";
import Link from "next/link";
import React from "react";
import UserMenu from "./UserMenu";
import NavbarSearch from "./NavbarSearch";

const Navbar = () => {
  return (
    <header className='w-full py-3 fixed top-0 z-50 text-white border-b border-primary backdrop-blur-sm bg-transparent'>
      <div className='container-wrapper flex justify-between px-4 mx-4'>
        <div className='flex items-center gap-10'>
          {/* Logo */}
          <h1
            className='ml-8 text-2xl font-extrabold text-gray-100 cursor-pointer'
            onClick={() => (window.location.href = "/")}>
            DSA.uz
          </h1>

          {/* Navigation Links */}
          <nav className='flex items-center gap-4 text-primary'>
            <Link
              role='link'
              tabIndex={0}
              className=' hover:text-white cursor-pointer ml-3'
              href='/'>
              Asosiy
            </Link>
            <Link
              role='link'
              tabIndex={0}
              className=' hover:text-white cursor-pointer ml-3'
              href='/problemset'>
              Masalalar
            </Link>
            <Link
              role='link'
              tabIndex={0}
              className=' hover:text-white cursor-pointer ml-3'
              href='/read'>
              Maqolalar
            </Link>
            <Link
              role='link'
              tabIndex={0}
              className=' hover:text-white cursor-pointer ml-3'
              href='/roadmap'>
              Roadmap
            </Link>
            <Link
              role='link'
              tabIndex={0}
              className=' hover:text-white cursor-pointer ml-3'
              href='/about'>
              Biz haqimizda
            </Link>
          </nav>
        </div>

        {/* Search Bar */}
        <div className='flex items-center gap-4'>
          <NavbarSearch />

          <UserMenu />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
