import { introWork } from '@/data/intro';
import React from 'react';
import { FaBuilding } from 'react-icons/fa';

export default function IntroWork() {
  return (
    <div className="flex flex-col gap-4 p-1">
      {introWork.map((work) => {
        return (
          <div
            key={`intro-work-${work.id}`}
            className="bg-card text-card-foreground border border-border p-5 md:p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300"
          >
            <p className="flex items-center text-lg font-bold text-foreground mb-3">
              <FaBuilding className="text-primary mr-3 text-xl" />
              {work.company}
            </p>
            <p className="text-foreground font-medium mb-1">{work.work}</p>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-sm text-muted-foreground mt-4 pt-4 border-t border-border">
              <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-semibold mb-2 sm:mb-0 inline-block w-max">
                {work.position}
              </span>
              <span className="font-medium text-muted-foreground">{work.period}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
