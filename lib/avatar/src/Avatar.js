"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const vue_1 = require("vue");
require("../styles/index.less");
const avatarProps = {
    src: String,
    radius: String,
    fontSize: {
        type: Number,
        default: 14
    },
    color: {
        type: String,
        default: '#8d9399'
    },
    bgColor: {
        type: String,
        default: '#eff0f1'
    },
    size: {
        type: [String, Number],
        default: 'medium'
    },
    fit: {
        type: String,
        default: 'fill'
    },
    onError: Function,
};
const Avatar = (0, vue_1.defineComponent)({
    name: 'Avatar',
    props: avatarProps,
    setup(props, { slots }) {
        const classVars = 'm-avatar';
        const styleVars = (0, vue_1.computed)(() => {
            const { size, radius, color, bgColor, fontSize, } = props;
            let height;
            if (typeof size === 'number') {
                height = `${size}`;
            }
            else {
                height = `var(--size-${size})`;
            }
            return {
                '--border-radius': radius || '100%',
                '--size': height,
                '--color': color,
                '--bgColor': bgColor,
                '--fontSize': fontSize,
            };
        });
        const { src, onError } = props;
        return () => ((0, vue_1.h)("span", { class: classVars, style: styleVars.value }, !slots.default && src ?
            ((0, vue_1.h)("img", { src: src, onError: onError })) : (slots)));
    }
});
exports.default = Avatar;
