"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const vue_1 = require("vue");
require("../styles/index.less");
const buttonProps = {
    size: {
        type: [String, Number],
        default: 'medium'
    },
    type: {
        type: String
    }
};
const Button = (0, vue_1.defineComponent)({
    name: "Button",
    props: buttonProps,
    setup(props, { slots }) {
        const classVars = 'm-button';
        const styleVars = (0, vue_1.computed)(() => {
            const { size } = props;
            return {
                '--size': `var(--size-${size})`,
            };
        });
        return () => ((0, vue_1.h)("button", { class: classVars, style: styleVars }, slots));
    }
});
exports.default = Button;
