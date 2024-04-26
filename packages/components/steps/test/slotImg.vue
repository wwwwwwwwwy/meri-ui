<!--
 * @Author: guoxiaohuan
 * @Date: 2023-06-15 17:41:49
 * @LastEditors: guoxiaohuan
 * @LastEditTime: 2023-06-15 18:25:40
 * @Description: 
-->
<template>
	<m-steps :layout="'horizontal'" :category="'icon'" style="margin: 0 auto" :defaultSet="false">
		<m-step :index="0" :description="'提示文字'" :title="'第一次验收'">	
			<template #defaultImg>
				<img src="../../../../public/avatar-default.png" />
			</template>
	    </m-step>
		<m-step :index="1" :description="'提示文字'" :title="'第一次验收'">
			<template #defaultImg>
				<img src="../../../../public/avatar-default.png" />
			</template>
		</m-step>
		<m-step :index="2" :description="'提示文字'" :title="'第一次验收'">
			<template #defaultImg>
				<img src="../../../../public/avatar-default.png" />
			</template>
			</m-step>
	</m-steps>
</template>