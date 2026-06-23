import { useEffect, useState } from 'react';

export interface NetworkStatus {
  isConnected: boolean;
}

/**
 * Reports connectivity. Placeholder implementation — wire it to
 * `@react-native-community/netinfo` (add the dependency) to get real events.
 */
export function useNetworkStatus(): NetworkStatus {
  const [isConnected, setIsConnected] = useState(true);

  useEffect(() => {
    // TODO: subscribe to NetInfo.addEventListener and update `isConnected`.
    setIsConnected(true);
  }, []);

  return { isConnected };
}
