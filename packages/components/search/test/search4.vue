<!--
 * @FilePath: search4.vue
 * @Author: zhangjiaqi
 * @Date: 2022-07-21 10:32:43
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2024-02-26 11:34:05
 * Copyright: 2024 xxxTech CO.,LTD. All Rights Reserved.
 * @Descripttion: 
-->
<template>
	<div style="display: flex;width: 100%;justify-content: space-around;">
		<m-search @select="handleSelect" @change="handleChange" :fetch-suggestions="querySuggest" label="value">
			<template v-slot:empty>
				<div>自定义空状态</div>
			</template>
		</m-search>
		<m-search :border="false" @select="handleSelect" @change="handleChange" :fetch-suggestions="querySuggest2"
			label="address" />
	</div>
</template>

<script setup>
	const handleSelect = val => {
		console.log(val)
	}
	const handleChange = val => {
		console.log(val)
	}
	const suggestions = [
	]
	const querySuggest = (querystring, cb) => {
		const list = suggestions.filter(item => item.value.includes(querystring))
		cb(list)
	}
	const querySuggest2 = (querystring, cb) => {
		const list = suggestions.filter(item => item.address.includes(querystring))
		cb(list)
	}
</script>