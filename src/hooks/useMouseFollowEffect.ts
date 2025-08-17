import { useEffect, useRef } from 'react';

export default function useMouseFollowEffect(intensity: number = 0.2) {
  const targetRef = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const cleanupFunctions: (() => void)[] = [];
    targetRef.current.forEach((target) => {
      if (target) {
        let elemData: DOMRect;

        // reference: https://fullscale.jp/journal/3493/
        const handleMouseEnter = () => {
          elemData = target.getBoundingClientRect();
        };

        const handleMouseMove = (e: MouseEvent) => {
          const transX =
            (e.clientX - elemData.width / 2 - elemData.left) * intensity;
          const transY =
            (e.clientY - elemData.height / 2 - elemData.top) * intensity;
          target.style.transform = `translate(${transX}px, ${transY}px)`;
        };

        const handleMouseLeave = () => {
          target.style.transform = 'translate(0px, 0px)';
        };

        target.addEventListener('mouseenter', handleMouseEnter);
        target.addEventListener('mousemove', handleMouseMove);
        target.addEventListener('mouseleave', handleMouseLeave);

        cleanupFunctions.push(() => {
          target.removeEventListener('mouseenter', handleMouseEnter);
          target.removeEventListener('mousemove', handleMouseMove);
          target.removeEventListener('mouseleave', handleMouseLeave);
        });
      }
    });

    return () => {
      cleanupFunctions.forEach((cleanup) => cleanup());
    };
  }, [intensity]);

  return targetRef;
}
