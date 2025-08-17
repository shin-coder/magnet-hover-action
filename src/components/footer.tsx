'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';

const navItem = [
  {
    id: 1,
    slug: '/about',
    item: 'about',
  },
  {
    id: 2,
    slug: '/works',
    item: 'works',
  },
  {
    id: 3,
    slug: '/service',
    item: 'service',
  },
  {
    id: 4,
    slug: '/contact',
    item: 'contact',
  },
];

export default function Footer() {
  const targetRef = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    targetRef.current.forEach((target) => {
      if (target) {
        let elemData: DOMRect;

        const handleMouseEnter = (e: MouseEvent) => {
          elemData = target.getBoundingClientRect();
        };

        const handleMouseMove = (e: MouseEvent) => {
          const transX = (e.clientX - elemData.width / 2 - elemData.left) * 0.2;
          const transY = (e.clientY - elemData.height / 2 - elemData.top) * 0.2;
          target.style.transform = `translate(${transX}px, ${transY}px)`;
        };

        const handleMouseLeave = (e: MouseEvent) => {
          target.style.transform = 'translate(0px, 0px)';
        };

        target.addEventListener('mouseenter', handleMouseEnter);
        target.addEventListener('mousemove', handleMouseMove);
        target.addEventListener('mouseleave', handleMouseLeave);
      }
    });
  }, []);

  return (
    <>
      <div className="flex justify-between items-center">
        <nav>
          <ul className="flex gap-5">
            {navItem.map(({ id, slug, item }, index) => (
              <li key={id}>
                <Link
                  className="p-3 block"
                  href={slug}
                  ref={(element) => {
                    targetRef.current[index] = element;
                  }}
                >
                  <span>{item}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
}
