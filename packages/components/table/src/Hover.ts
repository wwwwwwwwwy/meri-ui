import { InjectionKey, provide } from "vue";

// 当前高亮的行数
export const lineNumberOn: InjectionKey<string> = Symbol()