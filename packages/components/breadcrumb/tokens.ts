import type {InjectionKey} from 'vue'
import type BreadcrumbProps from './src/BreadcrumbProps';

export const mBreadcrumbKey: InjectionKey<typeof BreadcrumbProps> =
    Symbol('mBreadcrumbKey')
