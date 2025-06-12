<!--
 * @Author: qiaoyingchun yilia_qiaoyingchun@163.com
 * @Date: 2025-04-03 09:57:02
 * @LastEditors: qiaoyingchun yilia_qiaoyingchun@163.com
 * @LastEditTime: 2025-06-11 17:58:01
 * @FilePath: \meri-ui\packages\components\tabs\test\preIcon.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
	<div style="width: 100%">
		<span style="color: #ffa53d">自定义前置标签：</span>
		<!-- <m-tabs :data="items1" v-model="on" /> -->
	</div>
	<!--  <m-tabs :data="items" v-model="on" size="large"/>-->
</template>

<script setup lang="ts">
import { ref, h, render } from 'vue'
import MBadge from '../../badge'

const on = ref('3')

const items1 = ref<any[]>([
	{
		id: '1',
		name: `页签一`,
		disabled: false,

	},
	{
		id: '2',
		name: `页签二`,
		disabled: false,
        renderPreSlot: {
			iconName: 'IconMeriActionAdd',
		},
	},
	{
		id: '3',
		name: `页签三322`,
		disabled: false,
		renderPreSlot: {
			iconName: 'IconMeriActionSetting',
			iconSize: 16, // 默认为16
			iconColor: 'red', // 默认为16
			style: {
				margin: '0 8px 0 0' // 默认右边距侧4px
			}
		},
	},
	{
		id: '4',
		name: `页签四`,
		disabled: false,
	},
	{
		id: '5',
		name: `页签五`,
        renderPreSlot: {
		  html: `<div>(<span style="color: red">23</span>/100)</div>`,
		}
	},
	{
		id: '6',
		name: `页签六333`
	},
	{
		id: '7',
		name: `页签七`
	}
])
</script>
<style lang="less" scoped>
.icon-box {
    svg {
       font-size: 16;
    }
    
}
</style>
