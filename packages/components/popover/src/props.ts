import { PropType } from "vue";

export const commonProps = {
  content: {
    type: String,
  },
  trigger: {
    type: String as PropType<"hover" | "click" | "manual">,
    default: "hover",
  },
  disabled: Boolean,
};
