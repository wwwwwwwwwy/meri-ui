import { defineComponent, h, computed } from 'vue';
import '../styles/index.less';
const buttonProps = {
    size: {
        type: [String, Number],
        default: 'medium'
    },
    type: {
        type: String
    }
};
const Button = defineComponent({
    name: "Button",
    props: buttonProps,
    setup(props, { slots }) {
        const classVars = 'm-button';
        const styleVars = computed(() => {
            const { size } = props;
            return {
                '--size': `var(--size-${size})`,
            };
        });
        return () => (h("button", { class: classVars, style: styleVars }, slots));
    }
});
export default Button;
