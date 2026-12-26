import React from 'react';
import { SoftwareStrip } from './SoftwareStrip';

/**
 * Skills section: now just the "My Tech Stack" logo strip.
 * The Technical Skills cards were removed (covered by "What I do" and the tech stack).
 * Keeps id="skills" so the navbar SKILLS link scrolls here.
 */
export const Skills: React.FC = () => {
  return (
    <section
      id="skills"
      className="relative w-full text-gray-100 py-12 md:py-16 px-6 md:px-12 lg:px-20 flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Software & tools capsules */}
      <SoftwareStrip />
    </section>
  );
};