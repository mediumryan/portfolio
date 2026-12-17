import React from 'react';
import Title from '../Title';
import SkillsContentArea from './SkillsContentArea/SkillsContentArea';

export default function Skills() {
  return (
    <div id="skills" className="py-24">
      <Title text="Skills" />
      <div className="bg-card text-card-foreground border border-border rounded-2xl p-6 md:p-10 shadow-sm transition-shadow duration-300 hover:shadow-md">
        {/* tab */}
        <SkillsContentArea />
      </div>
    </div>
  );
}
