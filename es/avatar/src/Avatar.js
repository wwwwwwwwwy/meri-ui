import { h, computed, defineComponent } from 'vue';
import '../styles/index.less';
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
const Avatar = defineComponent({
    name: 'Avatar',
    props: avatarProps,
    setup(props, { slots }) {
        const classVars = 'm-avatar';
        const styleVars = computed(() => {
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
        return () => (h("span", { class: classVars, style: styleVars.value }, !slots.default && src ?
            (h("img", { src: src, onError: onError })) : (slots)));
    }
});
export default Avatar;
