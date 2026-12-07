import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
    appId: 'com.medexpert.app',
    appName: 'MedExpert',
    webDir: 'AndroidApp',
    plugins: {
        SplashScreen: {
            launchShowDuration: 0,
        },
    },
};  

export default config;