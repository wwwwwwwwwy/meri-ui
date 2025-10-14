<template>
	<div style="width: 100%">
		<span style="color: #ffa53d">size：medium + 设置长度显示左右箭头：</span>
		<m-tabs :data="items1" :style="{ width: '375px' }" :scrollPosition="'end'" v-model="on" @change="tabChange" />
	</div>
  
	<div style="width: 100%">
		<span style="color: #ffa53d">size：large + 插槽长：</span>
		<m-tabs :data="items2" size="large" v-model="on">
			<template #name="{ item, index }"><del style="color: red;font-weight: 700;">{{ item.name  + index}}</del></template>
		</m-tabs>
	</div>

  <div class="page-box">
    <div class="tab-box">
      <m-tabs :data="items3" :style="{ width: '100%' }" size="large"  :scrollPosition="'end'" v-model="on" />
    </div>
    <div class="remind-text">size：medium + 左右箭头</div>
	</div>
</template>

<script setup lang="ts">
import { ref, h, render } from 'vue'
import MBadge from '../../badge'

const on = ref('6')

const items1 = ref<any[]>([
	{
		id: '1',
		name: `页签一`,
		disabled: false,

	},
	{
		id: '2',
		name: `页签二`,
		disabled: true,
	},
	{
		id: '3',
		name: `页签三322`,
		disabled: false
		// renderSlot: {
		//   html: `<div>(<span style="color: red">23</span>/100)</div>`,
		// }
		// renderSlot: {
		//   component: h(MLogo, {count: 10, show: true}),
		//   style: {
		//     margin: '-7px 0px 4px 16px'
		//   }
		// },
	},
	{
		id: '4',
		name: `页签四`,
		disabled: false
	},
	{
		id: '5',
		name: `页签五`
	},
	{
		id: '6',
    name: `页签六333`,
    renderSlot: {
			component: h(MBadge, { count: 100, show: true }),
			style: {
				margin: '-10px 0px 4px 16px'
			}
		}
	},
	{
		id: '7',
		name: `页签七`
	}
])

const items2 = ref<any[]>([
	{
		id: '1',
		name: `页签一`,
		disabled: false,
    slotName: 'name'
	},
	{
		id: '2',
		name: `页签二`,
		disabled: true
	},
	{
		id: '3',
		name: `页签三322`,
		disabled: false,
		renderSlot: {
			component: h(MBadge, { count: 100, show: true }),
			style: {
				margin: '-7px 0px 4px 16px'
			}
		}
	},
	{
		id: '4',
		name: `页签四`,
		disabled: false
	},
	{
		id: '5',
		name: `页签五`,
		renderSlot: {
			html: `<div>(<span style="color: red">23</span>/100)</div>`
		}
	},
	{
		id: '6',
		name: `页签六333`
	}
])
const items3 = ref<any[]>([
	{
		id: '1',
		name: `页签一`,
		disabled: false,

	},
	{
		id: '2',
		name: `页签二`,
		disabled: true,
	},
	{
		id: '3',
		name: `页签三322`,
	},
	{
		id: '4',
		name: `页签四`,
		disabled: false
	},
	{
		id: '5',
		name: `页签五`
	},
	{
		id: '6',
    name: `页签六333`,
    renderSlot: {
			component: h(MBadge, { count: 100, show: true }),
			style: {
				margin: '-10px 0px 4px 16px'
			}
		}
	},
	{
		id: '7',
		name: `页签八`
	},{
		id: '8',
		name: `页签九`
	},{
		id: '9',
		name: `页签十`
	},{
		id: '10',
		name: `页签十一`
	},{
		id: '11',
		name: `页签十二`
	},{
		id: '12',
		name: `页签十三`
	}
])
const tabChange = (val: string) => {
  console.log('tab---',val)
}
</script>
<style lang="less" scoped>
.page-box {
  display: flex;
  align-items: center;
  width: 100%;
}
.tab-box {
  flex: 1;
  display: flex;
  overflow: hidden;
}
.remind-text {
  overflow: hidden;
  white-space: nowrap;
}
</style>
