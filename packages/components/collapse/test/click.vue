<template>
	<div style="width: 100%">
		<m-collapse v-model="data" :before-click="beforeclick">
			<m-collapse-item v-for="item in list" :key="item.id" :title="item.title" :id="item.id">
				<template #icon="{ isActive }">
					<span class="m-collapse-item__header-icon" :class="{ 'is-active': isActive }" style="margin: 0">
						<IconMeriComponentButtonGrey
							v-if="item.loading"
							class="icon-loading"
						></IconMeriComponentButtonGrey>
						<IconMeriComponentChevronRight v-else />
					</span>
				</template>
				<div class="text">{{ item.text }}</div>
			</m-collapse-item>
		</m-collapse>
	</div>
</template>

<script setup>
import { ref } from 'vue'
import { IconMeriComponentChevronRight, IconMeriComponentButtonGrey } from 'meri-icon'
const data = ref(['1'])
const list = ref([
	{ id: 1, title: '黑铁', text: '坚韧黑铁', loading: false },
	{ id: 2, title: '青铜', text: '英勇黄铜', loading: false },
	{ id: 3, title: '白银', text: '不屈白银', loading: false },
	{ id: 4, title: '黄金', text: '荣耀黄金', loading: false }
])
const beforeclick = (id, isActive, done) => {
	const item = list.value.find(item => item.id === id)
	if (isActive) {
		done()
		return
	}
	item.loading = true
	setTimeout(() => {
		item.loading = false
		done()
	}, 2000)
}
</script>
<style scoped>
.text {
	height: 100px;
	width: 100%;
	display: flex;
	align-items: center;
	background-color: var(--gray-100);
	padding: 12px;
}
.icon-loading {
	animation: rotate 1s linear infinite;
}
</style>
