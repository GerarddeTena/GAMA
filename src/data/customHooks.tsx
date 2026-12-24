import { useEffect, useState } from "react";

export function useUser<T>(key: string, initialState: T) {
    const [value, setValue] = useState<T>(() => {
        const stored = localStorage.getItem(key);
        if (stored === null) return initialState;

        try {
            return JSON.parse(stored) as T;
        } catch {
            return stored as unknown as T;
        }
    });

    useEffect(() => {
        localStorage.setItem(key, JSON.stringify(value));
    }, [key, value]);

    return [value, setValue] as const;
}