<template>
	<div class="container">
		<m-virtual-list style="max-height: 240px" :item-size="42" :items="items">
			<template #default="{ item }">
				<div :key="item.key" class="item" style="height: 42px">
					<img class="avatar" :src="item.avatar" alt="" />
					<span> {{ item.value }}</span>
				</div>
			</template>
		</m-virtual-list>
	</div>
</template>

<script setup>
const avatars = [
	'https://element-plus.org/images/element-plus-logo.svg',
	'https://echarts.apache.org/zh/images/logo.png?_v_=20240226'
]

const items = Array.from({ length: 10000 }, (_, i) => ({
	key: `${i}`,
	value: i,
	avatar: avatars[i % avatars.length]
}))
</script>
<style>
.container {
	width: 400px;
	height: 450px;
}
.item {
	display: flex;
	align-items: center;
}
.avatar {
	width: 28px;
	border-radius: 50%;
	margin-right: 10px;
}
</style>
