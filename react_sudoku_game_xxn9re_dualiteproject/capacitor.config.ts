import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.sudoku.react.app',
  appName: 'Sudoku Game',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  }
};

export default config;
