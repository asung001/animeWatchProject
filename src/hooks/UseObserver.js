import { useEffect, useState } from 'react';

// Хук для отслеживания видимости элемента
export const useIsElementInViewport = (ref, options = {}) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!ref.current) return;

    const observer = new IntersectionObserver(([entry]) => {
      setIsVisible(entry.isIntersecting);
    }, {
      root: null, // По умолчанию viewport
      rootMargin: '0px', // Отступ от viewport
      threshold: 0.1, // Процент видимости (0.1 = 10% элемента видно)
      ...options,
    });

    observer.observe(ref.current);

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, [ref, options]);

  return isVisible;
};
