import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface ExperienceNavProps {
  items: { company: string; role: string }[];
  activeIndex: number;
  onSelect: (index: number) => void;
}

export const ExperienceNav: React.FC<ExperienceNavProps> = ({
  items,
  activeIndex,
  onSelect,
}) => {
  const navRef = useRef<HTMLUListElement>(null);

  // Ensure the active item is scrolled into view on selection
  useEffect(() => {
    const ul = navRef.current;
    if (!ul) return;
    const activeEl = ul.children[activeIndex] as HTMLElement;
    activeEl?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, [activeIndex]);

  // Keyboard navigation support (ArrowUp/Down)
  const handleKeyDown = (e: React.KeyboardEvent<HTMLUListElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      onSelect((activeIndex + 1) % items.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      onSelect((activeIndex - 1 + items.length) % items.length);
    }
  };

  return (
    <nav aria-label="Experience navigation">
      <ul
        ref={navRef}
        role="listbox"
        aria-activedescendant={`exp-nav-item-${activeIndex}`}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        className="flex flex-col gap-4 p-2 md:sticky md:top-24"
      >
        {items.map((item, idx) => (
          <li key={idx} id={`exp-nav-item-${idx}`}>
            <button
              type="button"
              onClick={() => onSelect(idx)}
              className={`text-left w-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg p-2 
                ${idx === activeIndex ? 'text-primary font-semibold' : 'text-gray-400 hover:text-gray-200'}
              `}
              aria-selected={idx === activeIndex}
            >
              <span className="block text-sm uppercase tracking-widest">{item.role}</span>
              <span className="block text-xs font-medium">{item.company}</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
};
