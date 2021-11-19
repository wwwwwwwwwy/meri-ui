import { PropType } from 'vue';
import '../styles/index.less';
declare const Avatar: import("vue").DefineComponent<{
    readonly src: StringConstructor;
    readonly radius: StringConstructor;
    readonly fontSize: {
        readonly type: NumberConstructor;
        readonly default: 14;
    };
    readonly color: {
        readonly type: StringConstructor;
        readonly default: "#8d9399";
    };
    readonly bgColor: {
        readonly type: StringConstructor;
        readonly default: "#eff0f1";
    };
    readonly size: {
        readonly type: PropType<number | "small" | "medium" | "large">;
        readonly default: "medium";
    };
    readonly fit: {
        readonly type: PropType<"fill" | "none" | "contain" | "cover" | "scale-down">;
        readonly default: "fill";
    };
    readonly onError: PropType<(e: Event) => void>;
}, () => JSX.Element, unknown, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, Record<string, any>, string, import("vue").VNodeProps & import("vue").AllowedComponentProps & import("vue").ComponentCustomProps, Readonly<{
    readonly src?: unknown;
    readonly radius?: unknown;
    readonly fontSize?: unknown;
    readonly color?: unknown;
    readonly bgColor?: unknown;
    readonly size?: unknown;
    readonly fit?: unknown;
    readonly onError?: unknown;
} & {
    color: string;
    size: number | "small" | "medium" | "large";
    fontSize: number;
    bgColor: string;
    fit: "fill" | "none" | "contain" | "cover" | "scale-down";
} & {
    onError?: ((e: Event) => void) | undefined;
    src?: string | undefined;
    radius?: string | undefined;
}>, {
    color: string;
    size: number | "small" | "medium" | "large";
    fontSize: number;
    bgColor: string;
    fit: "fill" | "none" | "contain" | "cover" | "scale-down";
}>;
export default Avatar;
