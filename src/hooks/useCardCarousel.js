import { useEffect, useRef, useState } from 'react';

// shared by the Reviews / Partners videos carousels: scroll by one card, disable arrows at the ends
const useCardCarousel = (gap = 20) => {
  const ref = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const update = () =>
      setEdges({
        start: el.scrollLeft <= 4,
        end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4,
      });
    update();
    el.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      el.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const scrollByCards = (dir) => {
    const el = ref.current;
    if (!el) return;
    const card = el.firstElementChild;
    const step = card ? card.getBoundingClientRect().width + gap : el.clientWidth * 0.8;
    const max = el.scrollWidth - el.clientWidth;
    el.scrollTo({ left: Math.max(0, Math.min(max, Math.round(el.scrollLeft + dir * step))), behavior: 'smooth' });
  };

  return { ref, edges, scrollByCards };
};

export default useCardCarousel;
