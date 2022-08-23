import { Ref, ref } from 'vue'
import { useEventListener, tryOnMounted } from '@vueuse/core'
// 判断元素内是否出现了隐藏文字

export const useIsShowTips = (target: Ref<HTMLElement>): Ref<boolean> => {
	const isShowTips = ref(false)

	useEventListener(target, 'mouseenter', evt => {
		isShowTips.value = target.value?.scrollWidth > target.value?.clientWidth
	})

	useEventListener(target, 'mouseleave', evt => {
		isShowTips.value = false
	})

	return isShowTips
}
