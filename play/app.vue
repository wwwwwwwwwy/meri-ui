<template>
	<div class="container">
		<m-table
			:columns="list"
			:dataSource="data"
			:setting="true"
			:mergeMethod="mergeMethod"
			@checkedChange="console.log"
			:checkbox="true"
			:columnLine="true"
		>
		</m-table>
	</div>
</template>

<script>
import { defineComponent, ref } from 'vue'
import _ from 'lodash'
export default defineComponent({
	components: {},
	setup() {
		const data = ref([
			{
				cooperationMatters: ['测试一下', '测试一下下'],
				cooperationPerson: null,
				dateWorkPlanBoxVo: {
					checkPerson: ['13399182359', '13051194704'],
					executeDate: 1704470400000,
					id: '1742389444055400453',
					indexDay: 2,
					personNum: 2,
					startTime: '00:00'
				},
				finished: false,
				impactMeasureImplicits: ['热水供应中断', '热水温度可能超高'],
				inWorkPlan: true,
				inspectionName: '直梯的非征兆',
				instances: [
					{
						rwdInstanceId: 'Eq1530759738194272257',
						rwdInstanceName: 'F1_货梯1'
					}
				],
				klbMeasureId: '1726505660145565697',
				lockedState: true,
				objectCode: 'ELELEL',
				objectName: '直梯',
				checked: 'uncheck',
				id: '111',
				impactMeasureImplicitsStr: '热水供应中断、热水温度可能超高',
				objectNameStr: '直梯 · 1',
				dateWorkPlanBoxVoStr: '第2天-上午 2024.01.06',
				classification: '配合营造工况',
				cooperationContent: '测试一下下',
				key: '配合营造工况!@#$%测试一下下',
				disable: false,
				allFinished: false,
				allInstances: [
					{
						rwdInstanceId: 'Eq1530759738194272257',
						rwdInstanceName: 'F1_货梯1'
					}
				]
			},
			{
				cooperationMatters: ['测试6', '测试一下下'],
				cooperationPerson: null,
				dateWorkPlanBoxVo: null,
				finished: false,
				impactMeasureImplicits: ['执行期间冷机无法运行'],
				inWorkPlan: false,
				inspectionName: '电梯控制模块的征兆型',
				instances: [
					{
						rwdInstanceId: 'Eq99099900061526774461703938050',
						rwdInstanceName: 'F1_电梯控制模块_货梯1'
					}
				],
				klbMeasureId: '1726506081975107586',
				lockedState: false,
				objectCode: 'ELELCU',
				objectName: '电梯控制模块',
				checked: 'uncheck',
				id: '2222',
				impactMeasureImplicitsStr: '执行期间冷机无法运行',
				objectNameStr: '电梯控制模块 · 1',
				dateWorkPlanBoxVoStr: '',
				classification: '配合营造工况',
				cooperationContent: '测试一下下',
				key: '配合营造工况!@#$%测试一下下',
				disable: false,
				allFinished: false,
				allInstances: [
					{
						rwdInstanceId: 'Eq99099900061526774461703938050',
						rwdInstanceName: 'F1_电梯控制模块_货梯1'
					},
					{
						rwdInstanceId: 'Eq1546766925733654530',
						rwdInstanceName: 'F1_电梯控制模块_直梯_4#'
					}
				]
			},
			{
				cooperationMatters: ['测试6', '测试一下下'],
				cooperationPerson: null,
				dateWorkPlanBoxVo: {
					checkPerson: ['12000000002', '12332121234'],
					executeDate: 1704384000000,
					id: '1742389444055400451',
					indexDay: 1,
					personNum: 2,
					startTime: '12:01'
				},
				finished: true,
				impactMeasureImplicits: ['执行期间冷机无法运行'],
				inWorkPlan: true,
				inspectionName: '电梯控制模块的征兆型',
				instances: [
					{
						rwdInstanceId: 'Eq1546766925733654530',
						rwdInstanceName: 'F1_电梯控制模块_直梯_4#'
					}
				],
				klbMeasureId: '1726506081975107586',
				lockedState: false,
				objectCode: 'ELELCU',
				objectName: '电梯控制模块',
				checked: 'uncheck',
				id: '3333',
				impactMeasureImplicitsStr: '执行期间冷机无法运行',
				objectNameStr: '电梯控制模块 · 1',
				dateWorkPlanBoxVoStr: '第1天-下午 2024.01.05',
				classification: '配合营造工况',
				cooperationContent: '测试一下下',
				key: '配合营造工况!@#$%测试一下下',
				disable: true,
				allFinished: false,
				allInstances: [
					{
						rwdInstanceId: 'Eq99099900061526774461703938050',
						rwdInstanceName: 'F1_电梯控制模块_货梯1'
					},
					{
						rwdInstanceId: 'Eq1546766925733654530',
						rwdInstanceName: 'F1_电梯控制模块_直梯_4#'
					}
				]
			}
		])

		const list = ref([
			{
				dataIndex: 'inspectionName',
				title: '检查项'
			},
			{
				dataIndex: 'impactMeasureImplicitsStr',
				title: '执行过程影响'
			},
			{
				dataIndex: 'objectNameStr',
				title: '检查对象',
				width: 220
			},
			{
				dataIndex: 'dateWorkPlanBoxVoStr',
				title: '计划检查时段',
				width: 220
			},
			{
				dataIndex: 'cooperationPerson',
				title: '配合人员',
				width: 140
			},
			{
				dataIndex: 'operate',
				title: '状态',
				width: 80,
				minWidth: 60, //表格最小宽度98px
				headerSlot: 'headerOperateSlot'
			}
		])

		const cellList = ref([]) // 单元格数组
		const count = ref(0) // 计数
		const mergeMethod = (row, col, rowIndex, colIndex) => {
			if (rowIndex == 1 && [0].includes(colIndex)) {
				return {
					rowspan: 2,
					colspan: 1
				}
			}

			if (rowIndex == 2 && [0].includes(colIndex)) {
				return {
					rowspan: 0
				}
			}

			return {
				rowspan: 1,
				colspan: 1
			}
		}
		const computeCell = arr => {
			cellList.value = []
			count.value = []
			// 循环遍历表体数据
			for (let i = 0; i < arr.length; i++) {
				if (i === 0) {
					// 先设置第一项
					cellList.value.push(1) // 初为1，若下一项和此项相同，就往cellList数组中追加0
					count.value = 0 // 初始计数为0
				} else {
					// 判断当前项与上项的id是否相同，因为是合并这一列的单元格
					if (arr[i].id === arr[i - 1].id) {
						// 如果相等
						cellList.value[count.value] += 1 // 增加计数
						cellList.value.push(0) // 相等就往cellList数组中追加0
					} else {
						cellList.value.push(1) // 不等就往cellList数组中追加1
						count.value = i // 将索引赋值为计数
					}
				}
			}
		}
		computeCell(data)

		return { list, data, mergeMethod }
	}
})
</script>
<style>
.container {
	width: 100%;
	height: 450px;
}
</style>
