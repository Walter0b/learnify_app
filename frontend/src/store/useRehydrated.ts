
import { useEffect, useState } from 'react';
import { useAppSelector } from '../store/hooks';

export const useRehydrated = (): boolean => {
    const [rehydrated, setRehydrated] = useState(false);


    const persistRehydrated = useAppSelector(

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (state: any) => state._persist?.rehydrated ?? false
    );

    useEffect(() => {
        if (persistRehydrated) {

            const timer = setTimeout(() => {
                setRehydrated(true);
            }, 50);
            return () => clearTimeout(timer);
        }
    }, [persistRehydrated]);

    return rehydrated;
};