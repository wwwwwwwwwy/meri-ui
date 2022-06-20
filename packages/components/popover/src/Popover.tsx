import { defineComponent, h } from "vue";
import { resolveWrappedSlot } from "../../utils/resolve-slot";

export default defineComponent({
  render() {
    return (
      <div>
        <div class="m-popover-content">
          {resolveWrappedSlot(
            this.$slots.content,
            (children) => children && <div class="m-tag__icon">{children}</div>
          )}
        </div>
        <div>
          {resolveWrappedSlot(
            this.$slots.default,
            (children) => children && <div class="m-tag__icon">{children}</div>
          )}
        </div>
      </div>
    );
  },
});
