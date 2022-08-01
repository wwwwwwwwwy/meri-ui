import { Ref, ref, onMounted, onUpdated } from 'vue'

// 判断元素内是否出现了隐藏文字

export const useIsEllipsis = (target: Ref<HTMLElement>) => {
	const isEllipsis = ref(false)

	const countIsEllipsis = (): boolean => {
		return target.value?.scrollWidth > target.value?.clientWidth
	}

	onMounted(() => {
		isEllipsis.value = countIsEllipsis()
	})

	onUpdated(() => {
		isEllipsis.value = countIsEllipsis()
	})

	return isEllipsis
}
