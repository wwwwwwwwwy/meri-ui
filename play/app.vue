<template>
	<div class="container">
		<m-collapse v-model="data" >
			<m-collapse-item title="标题1" name="1" :icon="IconMeriComponentChevronRight">
				<m-tag color="#4E1BA7" size="large" style="margin-left: 12px">
					<template #icon="{ color }">
						<IconMeriActionStop size="14" :color="color" />
					</template>
					大标签
				</m-tag>
			</m-collapse-item>
			<m-collapse-item title="标题2" name="2">内容2</m-collapse-item>
		</m-collapse>
	</div>
</template>

<script setup>
import { ref } from 'vue'
import { IconMeriComponentChevronRight } from 'meri-icon'
import { IconMeriActionStop } from 'meri-icon'
const data = ref(['1'])

</script>
<style>
.container {
	height: 200px;
}
</style>
