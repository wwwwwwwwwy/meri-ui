/*
 * @Author: wangyongcun
 * @Date: 2021-08-15 23:56:12
 * @LastEditors: wangyongcun
 * @LastEditTime: 2021-10-19 14:42:22
 * @Description: 头像 Avatar
 */
import { h, computed, defineComponent, PropType } from 'vue';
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
        default: '#0091FF'
    },
    bgColor: {
        type: String,
        default: '#eff0f1'
    },
    size: {
        type: [String, Number] as PropType<number | 'small' | 'medium' | 'large'>,
        default: 'medium'
    },
    fit: {
        type: String as PropType<'fill' | 'contain' | 'cover' | 'none' | 'scale-down'>,
        default: 'fill'
    },
    onError: Function as PropType<(e: Event) => void>,
} as const;

const Avatar = defineComponent({
    name: 'Avatar',
    props: avatarProps,
    setup(props, { slots }) {
        const classVars = 'm-avatar';
        const styleVars = computed(() => {
            const { size, radius, color, bgColor, fontSize, } = props;
            let height: string
            if (typeof size === 'number') {
                height = `${size}`
            } else {
                height = `var(--size-${size})`
            }
            return {
                '--border-radius': radius || '100%',
                '--size': height,
                '--color': color,
                '--bgColor': bgColor,
                '--fontSize': fontSize,
            }
        });
        const { src, onError } = props;
        return () => (
            <span class={classVars} style={styleVars.value as any}>
                {
                    !slots.default && src ?
                        (<img src={src} onError={onError}></img>) : slots.default?slots.default():''
                }
            </span>
        )
    }
})

export default Avatar;