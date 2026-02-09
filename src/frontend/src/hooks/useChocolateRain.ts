import { useState, useCallback } from 'react';

export function useChocolateRain() {
  const [isActive, setIsActive] = useState(false);
  const [intensity, setIntensity] = useState(1);

  const start = useCallback(() => {
    setIsActive(true);
  }, []);

  const stop = useCallback(() => {
    setIsActive(false);
  }, []);

  const toggle = useCallback(() => {
    setIsActive(prev => !prev);
  }, []);

  return {
    isActive,
    intensity,
    start,
    stop,
    toggle,
    setIntensity
  };
}
