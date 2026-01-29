import NativeTurboRestart from './NativeTurboRestart';

/**
 * TurboRestart - Restart your React Native app
 *
 * @example
 * ```typescript
 * import { TurboRestart } from 'react-native-turbo-restart';
 *
 * // Restart the app
 * TurboRestart.restart();
 * ```
 */
export const TurboRestart = {
  /**
   * Restarts the React Native application
   *
   * On iOS: Triggers a reload of the JavaScript bundle
   * On Android: Recreates the main activity, effectively restarting the app
   */
  restart: (): void => {
    NativeTurboRestart.restart();
  },
};

export default TurboRestart;
