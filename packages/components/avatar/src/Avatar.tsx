/*
 * @Author: wangyongcun
 * @Date: 2021-08-15 23:56:12
 * @LastEditors: wangyongcun
 * @LastEditTime: 2021-10-19 14:42:22
 * @Description: 头像 Avatar
 */
import { h, computed, defineComponent, PropType } from 'vue';
import '../styles/index.less';
import avatarDefault from '../../../static/img/avatar_default.png'
import MIcon from "../../icon"
const avatarProps = {
    type:{
        type: String as PropType<'image' | 'logo' | 'text'>,
        default: 'image'
    },
    iconName:String,
    src:{
        type: String,
        default: avatarDefault
    },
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
            const { size, radius, color, bgColor, fontSize } = props;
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
        const { src, onError,type, iconName} = props;
        return () => (
            <span class={classVars} style={styleVars.value as any}>
                {
                    type === 'image' ? (<img src={src} onError={onError}></img>)
                        : type === 'logo' ? (<MIcon type={iconName} />)
                        : slots.default ? slots.default()
                            : (<div>示例</div>)
                }
            </span>
        )
    }
})

export default Avatar;