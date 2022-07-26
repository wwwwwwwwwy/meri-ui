import { computed, CSSProperties, defineComponent, ref } from 'vue';
import { flexibleOverlayProps, FlexibleOverlayProps } from './flexible-overlay-types';
import { useOverlay } from './use-flexible-overlay';
import './flexible-overlay.less';
import { useZIndex } from '../../../utils/z-index';

export const FlexibleOverlay = defineComponent({
  name: 'MFlexibleOverlay',
  inheritAttrs: false,
  props: flexibleOverlayProps,
  emits: ['update:modelValue', 'positionChange'],
  setup(props: FlexibleOverlayProps, { slots, attrs, emit, expose }) {
    const { arrowRef, overlayRef, updatePosition ,placement} = useOverlay(props, emit);
    // 设置z-index
    const zIndex = ref<Number>(props.zIndex || useZIndex().nextZIndex());
    console.log(placement.value);
    expose({ updatePosition });

    return () =>
      props.modelValue && (
        <div
          ref={overlayRef}
          class="m-flexible-overlay"
          style={{ 'z-index': zIndex.value } as CSSProperties}
          {...attrs}
          
        >
          {slots.default?.()}
          {props.showArrow && <div ref={arrowRef} class="m-flexible-overlay__arrow" data-placement={placement.value}></div>}
        </div>
      );
  }
});
