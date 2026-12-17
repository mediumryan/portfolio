'use client';

import { isHeaderOpenA } from '@/data/atom';
import { useSetAtom } from 'jotai';
import Link from 'next/link';
import React from 'react';

const innerLinkButtonStyle =
  'w-24 rounded-full border border-border px-3 py-1.5 font-bold transition-colors duration-300 hover:border-primary hover:bg-primary hover:text-primary-foreground';

export default function GreetingInnerLinks() {
  const setIsOpen = useSetAtom(isHeaderOpenA);

  const closeHeader = () => {
    setIsOpen(false);
  };

  return (
    <div className="flex items-center justify-center gap-4">
      <button onClick={closeHeader} className={innerLinkButtonStyle}>
        <Link href="#intro">Introduce</Link>
      </button>
      <button onClick={closeHeader} className={innerLinkButtonStyle}>
        <Link href="#skills">Skills</Link>
      </button>
      <button onClick={closeHeader} className={innerLinkButtonStyle}>
        <Link href="#projects">Projects</Link>
      </button>
    </div>
  );
}
