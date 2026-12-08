import { useEffect, useState } from "react";

export function useLocalStorage<T>(key: string, initialValue: T) {

    const [value, setValue] = useState<T>(() => {
        const stored = localStorage.getItem(key);
        if (!stored) {
            return initialValue;
        }
        try {
            return JSON.parse(stored);
        } catch {
            return initialValue;
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch(e) {
            console.error(e);
        }
    }, [value, key]);

    return [value, setValue] as const;
}