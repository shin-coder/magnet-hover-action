'use client';

import useMouseFollowEffect from '@/hooks/useMouseFollowEffect';
import Link from 'next/link';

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

export default function Header() {
  const targetRef = useMouseFollowEffect(0.2);

  return (
    <>
      <div className="flex justify-between items-center mb-5">
        <h1 className="font-bold text-lg">Logo</h1>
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
