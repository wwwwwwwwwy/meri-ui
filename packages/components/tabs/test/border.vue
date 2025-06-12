<template>
	<div style="width: 100%">
		<div style="color: #ffa53d; margin-bottom: 10px">size：small：</div>
		<m-tabs :data="items" type="border" v-model="on" size="small">
      <template #name>
        123123123
      </template>
    </m-tabs>
	</div>

	<div style="width: 100%">
		<div style="color: #ffa53d; margin-bottom: 10px">size：medium：</div>
		<m-tabs :data="items" type="border" v-model="on" size="medium"></m-tabs>
	</div>

	<div style="width: 100%">
		<div style="color: #ffa53d; margin-bottom: 10px">size：large：</div>
		<m-tabs :data="items" type="border" v-model="on" size="large"></m-tabs>
	</div>

	<div style="width: 100%">
		<div style="color: #ffa53d; margin-bottom: 10px">size：large + 设置长度显示左右箭头：</div>
		<m-tabs :data="items2" type="border" :style="{ width: '658px' }" :scrollPosition="'end'" v-model="on2" size="large"></m-tabs>
	</div>

	<div style="width: 100%">
		<div style="color: #ffa53d; margin-bottom: 10px">size：large + 设置自定义item宽度 120：</div>
		<m-tabs :data="items" :item-width="120" type="border" v-model="on2" size="large"></m-tabs>
	</div>
  <div class="page-box">
    <div class="tab-box">
      <m-tabs :data="items" :style="{ width: '100%' }" type="border" size="large" :scrollPosition="'end'" v-model="on2" />
    </div>
    <div class="remind-text">size：medium + 设置长度显示左右箭头超超超超超超超超超超超超超超超超超超超超超超：</div>
	</div>
</template>

<script lang="ts">
import { defineComponent, ref,h } from 'vue'
// import { ref, , render } from 'vue'
import MBadge from '../../badge'
export default defineComponent({
	setup() {
		const items = ref<any[]>([
			{
				id: '1',
				name: `标签一`,
				disabled: false,
				slotName: 'name'
			},
			{
				id: '2',
				name: `标签二`,
				disabled: true
			},
			{
				id: '3',
				name: `选项三`,
        disabled: false,
        renderSlot: {
          component: h(MBadge, { count: 100, show: true }),
          style: {
            margin: '-10px 0px 4px 16px'
          }
        }
			},
			{
				id: '4',
				name: `标签四`,
				disabled: false,
				tip: 4
			},
			{
				id: '5',
				name: `标签五`
			},
			{
				id: '6',
				name: `标签六`
			}
		])
		const items2 = ref<any[]>([
			{
				id: '1',
				name: `标签一`,
				disabled: false
			},
			{
				id: '2',
				name: `标签二`,
				disabled: true
			},
			{
				id: '3',
				name: `选项三`,
				disabled: false
			},
			{
				id: '4',
				name: `标签四`,
				disabled: false,
				tip: 4
			},
			{
				id: '5',
				name: `标签五`
			},
			{
				id: '6',
				name: `标签六`
			},
			{
				id: '7',
				name: `标签七`
			},
			{
				id: '8',
				name: `标签八`
			},
			{
				id: '9',
				name: `标签九`
			},
			{
				id: '10',
				name: `标签十`
			},
			{
				id: '11',
				name: `标签十一`
			},
			{
				id: '12',
				name: `标签十二`
			}
		])

		const on = ref('1')
		const on2 = ref('12')

		return { items, on, on2, items2 }
	}
})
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
