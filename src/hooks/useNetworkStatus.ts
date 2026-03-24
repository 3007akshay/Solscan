import { useEffect, useState } from 'react';
import * as Network from 'expo-network';

export default function useNetworkStatus() {
  const [isConnected, setIsConnected] = useState<boolean | null>(null);

  const checkNetwork = async () => {
    const state = await Network.getNetworkStateAsync();
    setIsConnected(state.isConnected ?? null);
  };

  useEffect(() => {
    checkNetwork();

    const interval = setInterval(checkNetwork, 3000); // check every 3 sec

    return () => clearInterval(interval);
  }, []);

  return isConnected;
}