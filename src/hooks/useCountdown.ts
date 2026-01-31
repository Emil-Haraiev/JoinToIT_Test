import { useCallback, useEffect, useRef, useState } from 'react';

export function useCountdown(initialTime: number) {
    const [timeLeft, setTimeLeft] = useState<number>(initialTime);
    const [isRunning, setIsRunning] = useState<boolean>(false);

    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

    const clearTimer = useCallback(() => {
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }
    }, []);

    const start = useCallback(() => {
        if (isRunning) return;

        setIsRunning(true);

        intervalRef.current = setInterval(() => {
            setTimeLeft(prev => {
                if (prev <= 1) {
                    clearTimer();
                    setIsRunning(false);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
    }, [isRunning, clearTimer]);

    const pause = useCallback(() => {
        clearTimer();
        setIsRunning(false);
    }, [clearTimer]);

    const reset = useCallback(() => {
        clearTimer();
        setIsRunning(false);
        setTimeLeft(initialTime);
    }, [clearTimer, initialTime]);

    useEffect(() => {
        return () => {
            clearTimer();
        };
    }, [clearTimer]);

    return {
        timeLeft,
        isRunning,
        start,
        pause,
        reset,
    };
}
