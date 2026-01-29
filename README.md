# react-native-turbo-restart

🔄 TurboModule for restarting React Native apps with **New Architecture** support.

## Features

- ✅ Full New Architecture (Fabric + TurboModules) support
- ✅ Works with React Native 0.76+
- ✅ TypeScript support with Codegen
- ✅ Simple API: `TurboRestart.restart()`

## Installation

```bash
npm install react-native-turbo-restart
# or
yarn add react-native-turbo-restart
```

## Requirements

- React Native >= 0.76
- New Architecture enabled

## Usage

```typescript
import { TurboRestart } from 'react-native-turbo-restart';

// Restart the app
TurboRestart.restart();
```

## Why this package?

The popular `react-native-restart` package hasn't been updated in 3+ years and doesn't support New Architecture (TurboModules). This package provides a modern, maintained alternative.

## License

MIT
