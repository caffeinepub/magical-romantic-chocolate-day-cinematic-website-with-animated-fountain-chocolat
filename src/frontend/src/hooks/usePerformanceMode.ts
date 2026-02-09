import { create } from 'zustand';
import { useEffect } from 'react';

interface PerformanceState {
  isLowPerformance: boolean;
  setLowPerformance: (value: boolean) => void;
}

const usePerformanceStore = create<PerformanceState>((set) => ({
  isLowPerformance: false,
  setLowPerformance: (value: boolean) => set({ isLowPerformance: value })
}));

export function usePerformanceMode() {
  const { isLowPerformance, setLowPerformance } = usePerformanceStore();

  useEffect(() => {
    // Check for reduced motion preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      setLowPerformance(true);
    }

    const handleChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        setLowPerformance(true);
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [setLowPerformance]);

  return { isLowPerformance, setLowPerformance };
}
