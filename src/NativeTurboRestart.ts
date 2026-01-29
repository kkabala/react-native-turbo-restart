import type { TurboModule } from 'react-native';
import { TurboModuleRegistry } from 'react-native';

/**
 * TurboModule spec for react-native-turbo-restart
 * This file is used by Codegen to generate native bindings
 */
export interface Spec extends TurboModule {
  /**
   * Restarts the React Native application
   * On iOS: Triggers RCTReloadCommand
   * On Android: Recreates the main activity
   */
  restart(): void;
}

export default TurboModuleRegistry.getEnforcing<Spec>('TurboRestart');
