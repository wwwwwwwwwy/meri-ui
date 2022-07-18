/*
 * @Author: Devin
 * @Date: 2022-05-10 11:08:57
 * @LastEditors: Devin
 * @LastEditTime: 2022-06-15 15:01:44
 */
import { PropType } from "vue";

export type MaybeArray<T> = T | T[]

export const commonProps = {
  color: {
    type: String,
  },
  bgColor: { type: String },
  size: {
    type: String as PropType<"small" | "medium" | "large">,
    default: "small",
  },
  type: {
    type: String as PropType<
      "processing" | "canceled" | "completed" | "rejected" | "error" | "dot"
    >,
    default: "",
  },
  dot: Boolean,
  hasIcon: { type: Boolean, default: true },
  icon: String,
  onClose: [Array, Function] as PropType<MaybeArray<(e: MouseEvent) => void>>,
};
