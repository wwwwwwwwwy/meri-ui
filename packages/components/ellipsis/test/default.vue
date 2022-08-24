<template>
	<m-button @click="disabled = !disabled">{{ !disabled ? '关闭' : '开启' }}tooltip</m-button>
	<div style="width: 250px" class="m-ellipsis" v-ellipsis="{ disabled: disabled }">
		{{ text }}
	</div>
	<div style="width: 250px; height: 70px" class="m-ellipsis1" v-ellipsis>
		{{ text }}
	</div>
	<m-button @click="add">增加字数</m-button>
</template>

<script lang="ts">
import { defineComponent, reactive, ref, toRefs } from 'vue'

export default defineComponent({
	setup() {
		const state = reactive({
			text: '长路漫漫,惟剑做伴。'
		})
		const add = () => {
			state.text += '且随疾风前行,身后亦需留心。'
		}
		return { ...toRefs(state), add, disabled: ref(false) }
	}
})
</script>
<style lang="less" scoped>
.m-ellipsis1 {
	overflow: hidden;
	text-overflow: ellipsis;
	display: -webkit-box;
	-webkit-line-clamp: 3;
	-webkit-box-orient: vertical;
}
</style>
