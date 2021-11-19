import { App } from 'vue';
export * from './components';
declare const install: (app: App, demand?: string[], theme?: string | undefined, prefix?: string) => void;
export default install;
