
import React, { useEffect } from 'react';
import { Wifi, WifiOff } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { setOnlineStatus } from '../store/slices/offlineSlice';

export const OfflineIndicator: React.FC = () => {
    const dispatch = useAppDispatch();
    const { isOnline, pendingActions } = useAppSelector((state) => state.offline);

    useEffect(() => {
        const handleOnline = () => dispatch(setOnlineStatus(true));
        const handleOffline = () => dispatch(setOnlineStatus(false));

        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);

        return () => {
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
        };
    }, [dispatch]);

    if (isOnline && pendingActions.length === 0) return null;

    return (
        <div
            className={`fixed bottom-4 right-4 px-4 py-3 rounded-lg shadow-lg flex items-center gap-3 z-50 transition-all ${
        isOnline
          ? 'bg-green-500 text-white'
          : 'bg-orange-500 text-white animate-pulse'
      }`}
    >
      {isOnline ? (
        <>
          <Wifi className="w-5 h-5" />
          <div>
            <p className="font-medium">Back Online</p>
            {pendingActions.length > 0 && (
              <p className="text-xs opacity-90">
                Syncing {pendingActions.length} pending action(s)...
              </p>
            )}
          </div>
        </>
      ) : (
        <>
          <WifiOff className="w-5 h-5" />
          <div>
            <p className="font-medium">Offline Mode</p>
            <p className="text-xs opacity-90">Changes will sync when online</p>
          </div>
        </>
      )}
    </div>
  );
};