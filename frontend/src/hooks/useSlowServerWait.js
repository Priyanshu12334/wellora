import { useState, useRef, useEffect, useCallback } from 'react';

const CONNECTING_DELAY_MS = 5000;

export const useSlowServerWait = () => {
  const [showConnecting, setShowConnecting] = useState(false);
  const timerRef = useRef(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const resetWait = useCallback(() => {
    clearTimer();
    setShowConnecting(false);
  }, [clearTimer]);

  const startWait = useCallback(() => {
    clearTimer();
    setShowConnecting(false);
    timerRef.current = setTimeout(() => {
      setShowConnecting(true);
    }, CONNECTING_DELAY_MS);
  }, [clearTimer]);

  useEffect(() => {
    return () => {
      clearTimer();
    };
  }, [clearTimer]);

  return { showConnecting, startWait, resetWait };
};