'use client';

import { isHeaderOpenA } from '@/data/atom';
import { useAtom } from 'jotai';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import { BsBox } from 'react-icons/bs';
import { FaCaretDown } from 'react-icons/fa';
import { IoCloseCircleSharp } from 'react-icons/io5';

const toggleIconStyle =
  'w-6 h-6 text-primary cursor-pointer transition-colors duration-300 hover:text-primary/70';

const listStyle =
  'text-center font-bold mx-auto my-1 p-1 border-b border-border hover:border-primary hover:text-primary transition-colors duration-300';

export default function Header() {
  const pathName = usePathname();

  const [isOpen, setIsOpen] = useAtom(isHeaderOpenA);

  const toggleHeader = () => {
    setIsOpen(!isOpen);
  };

  return (
    <header
      id="header"
      className="sticky top-0 z-40 px-4 py-2 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80"
    >
      {/* header */}
      <div className="flex items-center justify-between mb-2">
        <Link href="/">
          <BsBox className="w-8 h-8 ml-4 text-primary" />
        </Link>
        {isOpen ? (
          <IoCloseCircleSharp
            onClick={toggleHeader}
            className={toggleIconStyle}
          />
        ) : (
          <FaCaretDown onClick={toggleHeader} className={toggleIconStyle} />
        )}
      </div>
      {/* header menu */}
      <ul
        className={`overflow-hidden transition-all duration-500 ease-in-out ${
          isOpen ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
        } flex flex-col items-center justify-center`}
      >
        <li onClick={() => setIsOpen(false)} className={listStyle}>
          <Link href="/">Home</Link>
        </li>
        <li onClick={() => setIsOpen(false)} className={listStyle}>
          <Link href="/project">Project</Link>
        </li>
      </ul>
    </header>
  );
}
