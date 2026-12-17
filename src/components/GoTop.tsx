'use client';

import { isHeaderOpenA } from '@/data/atom';
import { useSetAtom } from 'jotai';
import React, { useEffect, useState } from 'react';
import { FaArrowCircleUp } from 'react-icons/fa';

export default function GoTop() {
  const [isVisible, setIsVisible] = useState(false);
  const setIsOpen = useSetAtom(isHeaderOpenA);

  const handleScroll = () => {
    if (window.scrollY > 100) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const goToTop = () => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  };

  return (
    <div
      className={`fixed bottom-[5%] right-[5%] md:bottom-[10%] cursor-pointer transition-transform duration-500 origin-center ${
        isVisible ? 'scale-100' : 'scale-0'
      }`}
    >
      <FaArrowCircleUp
        onClick={() => {
          goToTop();
          setIsOpen(false);
        }}
        className="w-10 h-10 md:w-12 md:h-12 text-primary hover:text-primary/70 transition-colors duration-300"
      />
    </div>
  );
}
