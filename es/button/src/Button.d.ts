import { PropType } from 'vue';
import '../styles/index.less';
declare const Button: import("vue").DefineComponent<{
    readonly size: {
        readonly type: PropType<number | "small" | "medium" | "large">;
        readonly default: "medium";
    };
    readonly type: {
        readonly type: PropType<"text" | "primary" | "success" | "warning" | "danger" | "info">;
    };
}, () => JSX.Element, unknown, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, Record<string, any>, string, import("vue").VNodeProps & import("vue").AllowedComponentProps & import("vue").ComponentCustomProps, Readonly<{
    readonly size?: unknown;
    readonly type?: unknown;
} & {
    size: number | "small" | "medium" | "large";
} & {
    type?: "text" | "primary" | "success" | "warning" | "danger" | "info" | undefined;
}>, {
    size: number | "small" | "medium" | "large";
}>;
export default Button;
