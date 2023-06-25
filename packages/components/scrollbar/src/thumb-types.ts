import type { ExtractPropTypes } from 'vue'
import type Thumb from './thumb.vue'

export const thumbProps = {
  vertical: Boolean,
  size: String,
  move: Number,
  ratio: {
    type: Number,
    required: true,
  },
  always: {
    type: Boolean,
    default: false,
  },
}
export type ThumbProps = ExtractPropTypes<typeof thumbProps>

export type ThumbInstance = InstanceType<typeof Thumb>
