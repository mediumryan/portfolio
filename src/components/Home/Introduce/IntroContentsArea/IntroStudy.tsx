import { introStudy } from '@/data/intro';
import React from 'react';
import { FaMedal, FaUserGraduate } from 'react-icons/fa';

export default function IntroStudy() {
  return (
    <div className="flex flex-col gap-4 p-1">
      {introStudy.map((study) => {
        return (
          <div
            key={`intro-study-${study.id}`}
            className={`${
              study.type === 'degree'
                ? 'bg-primary/5 border-primary/10'
                : 'bg-muted/50 border-border'
            } border p-5 md:p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300`}
          >
            <p className="flex items-center text-lg font-bold text-foreground mb-3">
              {study.type === 'degree' ? (
                <FaUserGraduate className="text-primary mr-3 text-xl" />
              ) : (
                <FaMedal className="text-amber-500 dark:text-amber-400 mr-3 text-xl" />
              )}
              {study.main}
            </p>
            <p className="text-foreground font-medium mb-1">{study.sub}</p>
            <p className="text-sm text-muted-foreground mb-4">{study.desc}</p>
            <div className="flex justify-end text-sm text-muted-foreground mt-2 pt-3 border-t border-border">
              <span className="font-medium">{study.period}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
