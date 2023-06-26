import { CSSProperties } from "vue"
import { ThumbProps } from "./thumb-types"

export const BAROFFSET = 4 // 滚动条差值
export const BOUNDARY = 'end'
export type BOUNDARY = 'end'

export const BAR_VAR = {
  vertical: { // y轴使用的值
    offset: 'offsetHeight',
    scroll: 'scrollTop',
    scrollSize: 'scrollHeight',
    size: 'height',
    key: 'vertical',
    axis: 'Y',
    client: 'clientY',
    direction: 'top',
  },
  horizontal: { // x轴使用的值
    offset: 'offsetWidth',
    scroll: 'scrollLeft',
    scrollSize: 'scrollWidth',
    size: 'width',
    key: 'horizontal',
    axis: 'X',
    client: 'clientX',
    direction: 'left',
  },
} as const

export const renderThumbStyle = ({
  move,
  size,
  bar,
}: Pick<ThumbProps, 'move' | 'size'> & {
  bar: typeof BAR_VAR[keyof typeof BAR_VAR]
}): CSSProperties => ({
  [bar.size]: size,
  transform: `translate${bar.axis}(${move}%)`,
})

export const classNamespace = (name: string) => 'm-scrollbar__' + name