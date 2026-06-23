/**
 * Connectivity abstraction injected into repositories so they can decide
 * between remote and local data sources without depending on a concrete lib.
 */
export interface NetworkStatus {
  isConnected(): Promise<boolean>;
}

/**
 * Default implementation — always reports online.
 * TODO: back this with `@react-native/netinfo` (NetInfo.fetch()).
 */
export class NetworkStatusImpl implements NetworkStatus {
  async isConnected(): Promise<boolean> {
    return true;
  }
}
