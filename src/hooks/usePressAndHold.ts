import { useCallback, useEffect, useRef, useState } from 'react';

export function usePressAndHold(
    callback: () => void,
    delay: number
) {
    const [isHeld, setIsHeld] = useState<boolean>(false);
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const onPressIn = useCallback(() => {
        timeoutRef.current = setTimeout(() => {
            setIsHeld(true);
            callback();
        }, delay);
    }, [callback, delay]);

    const onPressOut = useCallback(() => {
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
            timeoutRef.current = null;
        }
        setIsHeld(false);
    }, []);

    useEffect(() => {
        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, []);

    return {
        onPressIn,
        onPressOut,
        isHeld,
    };
}
