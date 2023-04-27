/*
 * @Author: Devin
 * @Date: 2022-05-10 11:08:57
 * @LastEditors: chenpeng 1983029606@qq.com
 * @LastEditTime: 2023-04-27 19:05:10
 */
import { PropType } from 'vue';

export type MaybeArray<T> = T | T[];
export type TagType = 'processing' | 'canceled' | 'completed' | 'rejected' | 'error' | 'dot';
export type TagSize = 'small' | 'medium' | 'large';
export enum TagHeight {
  small = '20px',
  medium = '24px',
  large = '32px',
}
export const commonProps = {
  color: {
    type: String
  },
  bgColor: { type: String },
  size: {
    type: String as PropType<TagSize>,
    default: 'medium'
  },
  type: {
    type: String as PropType<TagType>,
    default: ''
  },
  dot: Boolean,
  hasIcon: { type: Boolean, default: true },
  icon: String,
  onClose: [Array, Function] as PropType<MaybeArray<(e: MouseEvent) => void>>,
  hasPrefix: Boolean
};
