/*
 * @Author: wangyongcun
 * @Date: 2021-08-15 23:56:12
 * @LastEditors: wangyongcun
 * @LastEditTime: 2021-08-25 21:13:44
 * @Description: 头像 Avatar
 */
import { h, defineComponent, PropType } from 'vue';
import classes from './index.module.css'

const avatarProps = {
    color: String,
    src: String,
    size: {
        type: [String, Number] as PropType<number | 'small' | 'medium' | 'large'>,
        default: 'medium'
    },
    shape: {
        type: String as PropType<'circle' | 'square'>,
        default: 'circle'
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
    render() {
        const { $slots, src } = this;
        return (
            <span class={classes.test}>
                {
                    !$slots.default && src ?
                        (<img src={src} onError={this.onError}></img>) : ($slots)
                }
            </span>
        )
    }
})

export default Avatar;