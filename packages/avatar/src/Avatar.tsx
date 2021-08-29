/*
 * @Author: wangyongcun
 * @Date: 2021-08-15 23:56:12
 * @LastEditors: wangyongcun
 * @LastEditTime: 2021-08-26 23:38:19
 * @Description: 头像 Avatar
 */
import { h, ref, computed, defineComponent, PropType } from 'vue';
import classes from './index.module.css'

const avatarProps = {
    src: String,
    radius: String,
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
    setup(props) {
        const cssVars = computed(() => {
            const { size, radius } = props;
            let height: string
            if (typeof size === 'number') {
                height = `${size}px`
            } else {
                height = `var(--size-${size})`
            }
            return {
                '--border-radius': radius || '100%',
                '--size': height
            }
        });
        const classVars = computed(() => {
            let classStr: String = '';
            Object.keys(classes).forEach(c => {
                classStr += classes[c] + ' ';
            });
            return classStr;
        })
        return { cssVars, classVars };
    },
    render() {
        const { $props, $slots, cssVars, classVars } = this;
        const { size, src, onError } = $props;
        return (
            <span class={classVars} style={cssVars as any}>
                {
                    !$slots.default && src ?
                        (<img src={src} onError={onError}></img>) : ($slots)
                }
            </span>
        )
    }
})

export default Avatar;