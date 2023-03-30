<template>
	<m-steps :layout="'horizontal'" style="margin: 0 auto">
		<m-step :index="0" :description="'提示文字'" :title="'第一次验收'"></m-step>
		<m-step :index="1" :title="'第一次验收'"> <template #description> 我是插槽description</template></m-step>
		<m-step :index="2" :description="'提示文字'">
			<template #title>
				我是插槽title我是插槽title我是插槽title我是插槽title我是插槽title我是插槽title我是插槽title</template
			>
		</m-step>
	</m-steps>
</template>
