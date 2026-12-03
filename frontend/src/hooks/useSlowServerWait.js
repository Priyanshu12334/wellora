import { useState, useRef, useEffect, useCallback } from 'react';
import api from '../utils/api';

const CONNECTING_DELAY_MS = 3000;
const WAKING_DELAY_MS = 8000;

export const useSlowServerWait = () => {
  const [waitStage, setWaitStage] = useState(0);
  const timersRef = useRef([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  }, []);

  const resetWait = useCallback(() => {
    clearTimers();
    setWaitStage((prev) => (prev === 0 ? prev : 0));
  }, [clearTimers]);

  const startWait = useCallback(() => {
    clearTimers();
    setWaitStage((prev) => (prev === 0 ? prev : 0));

    const connectingTimer = setTimeout(() => {
      setWaitStage((prev) => (prev === 1 ? prev : 1));
    }, CONNECTING_DELAY_MS);

    const wakingTimer = setTimeout(() => {
      setWaitStage((prev) => (prev === 2 ? prev : 2));
    }, WAKING_DELAY_MS);

    timersRef.current = [connectingTimer, wakingTimer];
  }, [clearTimers]);

  // Fire-and-forget warmup ping on page mount without blocking render
  useEffect(() => {
    api.get('/health').catch(() => {});
  }, []);

  // Clear timers and reset stage on pageshow, visibilitychange, and unmount
  useEffect(() => {
    window.addEventListener('pageshow', resetWait);
    document.addEventListener('visibilitychange', resetWait);

    return () => {
      window.removeEventListener('pageshow', resetWait);
      document.removeEventListener('visibilitychange', resetWait);
      clearTimers();
    };
  }, [resetWait, clearTimers]);

  return { waitStage, startWait, resetWait };
};
