import type { ExtractPropTypes } from 'vue'
import type Bar from './bar.vue'

export const barProps = {
  always: {
    type: Boolean,
    default: false,
  },
  width: String,
  height: String,
  ratioX: {
    type: Number,
    default: 1,
  },
  ratioY: {
    type: Number,
    default: 1,
  },
  barBackgroundColor: String,
  thumbColor: String,
	thumbHoverColor: String,
  barSize: String,
  barHoverString: String
}
export type BarProps = ExtractPropTypes<typeof barProps>

export type BarInstance = InstanceType<typeof Bar>