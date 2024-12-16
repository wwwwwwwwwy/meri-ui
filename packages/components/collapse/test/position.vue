<template>
	<div style="width: 100%">
		<h2>Header Top</h2>
		<m-collapse v-model="data" headerPosition="top">
			<m-collapse-item title="黑铁" id="1">
				<div class="text">坚韧黑铁</div>
			</m-collapse-item>
			<m-collapse-item title="青铜" id="2">
				<div class="text">英勇黄铜</div>
			</m-collapse-item>
			<m-collapse-item title="白银" id="3">
				<div class="text">不屈白银</div>
			</m-collapse-item>
			<m-collapse-item title="黄金" id="4">
				<div class="text">荣耀黄金</div>
			</m-collapse-item>
		</m-collapse>
		<br />
		<h2>Header Bottom</h2>
		<m-collapse v-model="data1" headerPosition="bottom">
			<m-collapse-item title="青铜bottom" id="2">
				<div class="text">英勇黄铜</div>
			</m-collapse-item>
			<m-collapse-item title="白银top" id="3">
				<div class="text">不屈白银</div>
			</m-collapse-item>
			<m-collapse-item title="黄金bottom" id="4">
				<div class="text">荣耀黄金</div>
			</m-collapse-item>
			<m-collapse-item title="黑铁bottom" id="1" min-height="50px">
				<template #title="{ isActive }">
					<div
						style="
							color: var(--blue-500);
							display: flex;
							align-items: center;
							justify-content: center;
							width: 100%;
							background-color: var(--blue-100);
						"
					>
						展开更多
						<span
							class="m-collapse-item__header-icon down"
							:class="{ 'is-active': isActive }"
							style="margin: 0"
						>
							<IconMeriComponentChevronDown color="var(--blue-500)" />
						</span>
					</div>
				</template>
				<template #icon>
					<span></span>
				</template>
				<div class="text">
					<m-scrollbar>
						<m-list-skeleton v-for="i in 10" />
					</m-scrollbar>
				</div>
			</m-collapse-item>
		</m-collapse>
		<h2>Icon Left</h2>
		<m-collapse v-model="data2" iconPosition="left">
			<m-collapse-item title="青铜bottom" id="2">
				<div class="text">英勇黄铜</div>
			</m-collapse-item>
			<m-collapse-item title="白银top" id="3" headerPosition="top">
				<div class="text">不屈白银</div>
			</m-collapse-item>
			<m-collapse-item title="黄金bottom" id="4">
				<div class="text">荣耀黄金</div>
			</m-collapse-item>
			<m-collapse-item title="黑铁bottom" id="1">
				<m-list-skeleton />
			</m-collapse-item>
		</m-collapse>
	</div>
</template>

<script setup>
import { IconMeriComponentChevronDown } from 'meri-icon'
import { ref } from 'vue'
const data = ref(['1'])
const data1 = ref(['1'])
const data2 = ref([])
</script>
<style scoped>
.text {
	height: 200px;
	width: 100%;
	padding: 12px;
}
.down.is-active {
	transform: rotate(-180deg);
}
</style>
