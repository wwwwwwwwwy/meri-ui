<template>
	<div style="width: 100%">
		<m-collapse v-model="data">
			<m-collapse-item title="黑铁" id="1">
				<template #title>
					<span>123 <IconMeriComponentDialogDelete /></span>
				</template>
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
	</div>
</template>

<script setup>
import { ref } from 'vue'
import { IconMeriComponentDialogDelete } from 'meri-icon'
const data = ref(['1'])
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
</style>
