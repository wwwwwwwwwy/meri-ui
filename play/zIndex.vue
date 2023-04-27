<template>
	<div>
		<m-modal type="default" v-model:visible="show" :title="'我是一个小弹窗'" @close="close" :width="550">
			<template #content>
				<div>
					<!-- <div v-if="isShow" style="width: 100px; height: 300px"></div> -->
					<section>
						<div>单选选择器</div>
						<m-select v-model="selectValue" :options="list"> </m-select>
						<div>单选级联</div>
						<m-cascader :options="cascaderlist"></m-cascader>
						<div>date</div>
						<m-date-picker></m-date-picker>
						<div>Search</div>
						<m-search
							@select="handleSelect"
							@change="handleChange"
							:fetch-suggestions="querySuggest"
							label="value"
						/>
						<div>time</div>
						<m-time-picker format="hm"></m-time-picker>
						<div>TreeSelect</div>
						<m-tree-select :data="data" v-model="selected" searchable> </m-tree-select>
						<div>Message</div>
						<m-button type="primary" @click="openDefaultMessage">普通信息提示</m-button>
						<div>MessageBox</div>
						<m-button type="primary" @click="open">点击打开confirm类型的message-box</m-button>
						<div>dropdown</div>
						<m-dropdown
							:options="drowdownlist.options"
							type="button"
							trigger="click"
							placement="bottom-end"
							text="Dropdown List"
						>
						</m-dropdown>
					</section>
				</div>
			</template>
			<template #footer>
				<m-button type="default" @click.stop="closeModal">close</m-button>
				<m-button type="primary">primary</m-button>
			</template>
		</m-modal>
		<m-button type="primary" @click="openModal" style="margin-right: 20px">打开高度不固定弹窗</m-button>
	</div>
</template>

<script lang="ts" setup>
import { getCurrentInstance, reactive, ref } from 'vue'
import { $Message } from '../packages/components'
import $notify from '../packages/components/notification/src/NotificationProps'
const testList = [
	{
		id: '111',
		name: '选项1'
	},
	{
		id: '222',
		name: '选项2',
		disabled: true
	},
	{
		id: '333',
		name: '选项3'
	},
	{
		id: '444',
		name: '选项4'
	},
	{
		id: '555',
		name: '选项5'
	},
	{
		id: '666',
		name: '选项6'
	},
	{
		id: '777',
		name: '选项7'
	},
	{
		id: '888',
		name: '选项8'
	},
	{
		id: '999',
		name: '选项9'
	}
]
// modal
const show = ref(false)
const closeModal = () => {
	show.value = false
}

const openModal = () => {
	show.value = true
}

// select
const selectValue = ref('999')
const list = ref(testList)

// cascader
const cascaderlist = ref([
	{
		id: '1',
		name: '选项1选项1选项1选项1选项1选项1选项1',
		children: [
			{
				id: '1-1',
				name: '选项1-1',
				children: [
					{
						id: '1-1-1',
						name: '选项1-1-1'
					}
				]
			},
			{
				id: '1-2',
				name: '选项1-2'
			},
			{
				id: '1-3',
				name: '选项1-3'
			}
		]
	},
	{
		id: '2',
		name: '选项2',
		children: [
			{
				id: '2-1',
				name: '选项2-1'
			},
			{
				id: '2-2',
				name: '选项2-2'
			},
			{
				id: '2-3',
				name: '选项2-3'
			}
		]
	},
	{
		id: '3',
		name: '选项3',
		children: [
			{
				id: '3-1',
				name: '选项3-1'
			},
			{
				id: '3-2',
				name: '选项3-2'
			},
			{
				id: '3-3',
				name: '选项3-3'
			}
		]
	}
])

// search
const handleSelect = () => {}
const handleChange = () => {}
const suggestions = [
	{ value: '三全鲜食（北新泾店）', address: '长宁区新渔路144号' },
	{ value: 'Hot honey 首尔炸鸡（仙霞路）', address: '上海市长宁区淞虹路661号' },
	{ value: '新旺角茶餐厅', address: '上海市普陀区真北路988号创邑金沙谷6号楼113' },
	{ value: '泷千家(天山西路店)', address: '天山西路438号' },
	{ value: '胖仙女纸杯蛋糕（上海凌空店）', address: '上海市长宁区金钟路968号1幢18号楼一层商铺18-101' },
	{ value: '贡茶', address: '上海市长宁区金钟路633号' },
	{ value: '豪大大香鸡排超级奶爸', address: '上海市嘉定区曹安公路曹安路1685号' },
	{ value: '茶芝兰（奶茶，手抓饼）', address: '上海市普陀区同普路1435号' },
	{ value: '十二泷町', address: '上海市北翟路1444弄81号B幢-107' },
	{ value: '星移浓缩咖啡', address: '上海市嘉定区新郁路817号' },
	{ value: '阿姨奶茶/豪大大', address: '嘉定区曹安路1611号' },
	{ value: '新麦甜四季甜品炸鸡', address: '嘉定区曹安公路2383弄55号' },
	{ value: 'Monica摩托主题咖啡店', address: '嘉定区江桥镇曹安公路2409号1F，2383弄62号1F' },
	{ value: '浮生若茶（凌空soho店）', address: '上海长宁区金钟路968号9号楼地下一层' },
	{ value: 'NONO JUICE  鲜榨果汁', address: '上海市长宁区天山西路119号' },
	{ value: 'CoCo都可(北新泾店）', address: '上海市长宁区仙霞西路' },
	{ value: '快乐柠檬（神州智慧店）', address: '上海市长宁区天山西路567号1层R117号店铺' },
	{ value: 'Merci Paul cafe', address: '上海市普陀区光复西路丹巴路28弄6号楼819' },
	{ value: '猫山王（西郊百联店）', address: '上海市长宁区仙霞西路88号第一层G05-F01-1-306' },
	{ value: '枪会山', address: '上海市普陀区棕榈路' },
	{ value: '纵食', address: '元丰天山花园(东门) 双流路267号' },
	{ value: '钱记', address: '上海市长宁区天山西路' },
	{ value: '壹杯加', address: '上海市长宁区通协路' },
	{ value: '唦哇嘀咖', address: '上海市长宁区新泾镇金钟路999号2幢（B幢）第01层第1-02A单元' },
	{ value: '爱茜茜里(西郊百联)', address: '长宁区仙霞西路88号1305室' },
	{ value: '爱茜茜里(近铁广场)', address: '上海市普陀区真北路818号近铁城市广场北区地下二楼N-B2-O2-C商铺' },
	{ value: '鲜果榨汁（金沙江路和美广店）', address: '普陀区金沙江路2239号金沙和美广场B1-10-6' },
	{ value: '开心丽果（缤谷店）', address: '上海市长宁区威宁路天山路341号' },
	{ value: '超级鸡车（丰庄路店）', address: '上海市嘉定区丰庄路240号' },
	{ value: '妙生活果园（北新泾店）', address: '长宁区新渔路144号' },
	{ value: '香宜度麻辣香锅', address: '长宁区淞虹路148号' },
	{ value: '凡仔汉堡（老真北路店）', address: '上海市普陀区老真北路160号' },
	{ value: '港式小铺', address: '上海市长宁区金钟路968号15楼15-105室' },
	{ value: '蜀香源麻辣香锅（剑河路店）', address: '剑河路443-1' },
	{ value: '北京饺子馆', address: '长宁区北新泾街道天山西路490-1号' },
	{ value: '饭典*新简餐（凌空SOHO店）', address: '上海市长宁区金钟路968号9号楼地下一层9-83室' },
	{ value: '焦耳·川式快餐（金钟路店）', address: '上海市金钟路633号地下一层甲部' },
	{ value: '动力鸡车', address: '长宁区仙霞西路299弄3号101B' },
	{ value: '浏阳蒸菜', address: '天山西路430号' },
	{ value: '四海游龙（天山西路店）', address: '上海市长宁区天山西路' },
	{ value: '樱花食堂（凌空店）', address: '上海市长宁区金钟路968号15楼15-105室' },
	{ value: '壹分米客家传统调制米粉(天山店)', address: '天山西路428号' },
	{ value: '福荣祥烧腊（平溪路店）', address: '上海市长宁区协和路福泉路255弄57-73号' },
	{ value: '速记黄焖鸡米饭', address: '上海市长宁区北新泾街道金钟路180号1层01号摊位' },
	{ value: '红辣椒麻辣烫', address: '上海市长宁区天山西路492号' },
	{ value: '(小杨生煎)西郊百联餐厅', address: '长宁区仙霞西路88号百联2楼' },
	{ value: '阳阳麻辣烫', address: '天山西路389号' },
	{ value: '南拳妈妈龙虾盖浇饭', address: '普陀区金沙江路1699号鑫乐惠美食广场A13' }
]
const querySuggest = (querystring: any, cb: any) => {
	const list = suggestions.filter(item => item.value.includes(querystring))
	cb(list)
}
const querySuggest2 = (querystring: any, cb: any) => {
	const list = suggestions.filter(item => item.address.includes(querystring))
	cb(list)
}

// TreeSelect
const data = ref([])
data.value = [
	{
		id: 'SE',
		name: '强电专业',
		children: [
			{
				id: 'SESD',
				name: '强电人防系统',
				children: [
					{
						id: 'SDCU',
						obj_code: 'SDCU',
						name: '强电人防控制模块'
					}
				]
			},
			{
				id: 'SELT',
				name: '照明系统',
				children: [
					{
						id: 'LTCU',
						obj_code: 'LTCU',
						name: '照明控制模块'
					},
					{
						id: 'LTLT',
						obj_code: 'LTLT',
						name: '照明灯具'
					},
					{
						id: 'LTCC',
						obj_code: 'LTCC',
						name: '照明回路'
					},
					{
						id: 'LTLG',
						obj_code: 'LTLG',
						name: '照明灯组'
					}
				]
			}
		]
	},
	{
		id: 'LT',
		name: '照明专业',
		children: []
	},
	{
		id: 'FG',
		name: '燃气专业',
		children: []
	},

	{
		id: 'SP',
		name: '安防专业',
		children: [
			{
				id: 'SPNP',
				name: '巡更系统',
				children: [
					{
						id: 'NPCU',
						obj_code: 'NPCU',
						name: '巡更控制模块'
					},
					{
						id: 'NPPS',
						obj_code: 'NPPS',
						name: '巡更棒'
					},
					{
						id: 'NPCP',
						obj_code: 'NPCP',
						name: '巡更通讯座'
					}
				]
			},
			{
				id: 'SPVS',
				name: '视频监控系统',
				children: [
					{
						id: 'VSCM',
						obj_code: 'VSCM',
						name: '监控摄像头'
					},
					{
						id: 'VSSD',
						obj_code: 'VSSD',
						name: '监控视频存储设备 '
					},
					{
						id: 'VSCU',
						obj_code: 'VSCU',
						name: '监控控制模块'
					},
					{
						id: 'VSVM',
						obj_code: 'VSVM',
						name: '监视器'
					},
					{
						id: 'VSHT',
						obj_code: 'VSHT',
						name: '监控主机'
					}
				]
			},
			{
				id: 'SPEG',
				name: '门禁系统',
				children: [
					{
						id: 'EGCR',
						obj_code: 'EGCR',
						name: '门禁读卡器'
					},
					{
						id: 'EGWT',
						obj_code: 'EGWT',
						name: '门禁对讲机'
					},
					{
						id: 'EGHT',
						obj_code: 'EGHT',
						name: '门禁主机'
					},
					{
						id: 'EGCP',
						obj_code: 'EGCP',
						name: '门禁控制面板'
					}
				]
			}
		]
	},
	{
		id: 'OT',
		name: '其他',
		children: [
			{
				id: 'OTAA',
				name: '气体管道及附件',
				children: [
					{
						id: 'AAPS',
						obj_code: 'AAPS',
						name: '气体管道支吊架'
					},
					{
						id: 'AAPL',
						obj_code: 'AAPL',
						name: '气体管道'
					}
				]
			},
			{
				id: 'OTAE',
				name: '执行器',
				children: [
					{
						id: 'AERL',
						obj_code: 'AERL',
						name: '继电器'
					},
					{
						id: 'AEIL',
						obj_code: 'AEIL',
						name: '提示灯'
					},
					{
						id: 'AEAL',
						obj_code: 'AEAL',
						name: '声光报警器'
					},
					{
						id: 'AEFC',
						obj_code: 'AEFC',
						name: '变频器'
					}
				]
			},
			{
				id: 'OTXX',
				name: '其他系统',
				children: [
					{
						id: 'XXCD',
						obj_code: 'XXCD',
						name: '打码机'
					},
					{
						id: 'XXCR',
						obj_code: 'XXCR',
						name: '扫地机器人'
					},
					{
						id: 'XXUA',
						obj_code: 'XXUA',
						name: '无人机'
					}
				]
			}
		]
	},
	{
		id: 'EL',
		name: '电梯专业',
		children: []
	}
]
const selected = ref([])

// Message
const openDefaultMessage = () => {
	$Message.Default({
		title: '成功信息提示',
		showClose: true,
		duration: 3000,
		className: 'message_custom',
		button: 'default',
		buttonClick: () => {
			console.log(1111)
		}
	})
}

// MessageBox
const _this: any = getCurrentInstance()?.proxy
const open = () => {
	_this
		.$messageBox({
			title: '标题',
			customClass: 'customClass',
			hasLoading: true,
			message: `This is a message. 弹窗最小高度154px，最大高度198px (即3行文字，文案最多不超过3行)his is a message. 弹窗最小高度154px，最大高度198px (即3行文字，文案最多不超过3行)`,
			beforeClose: (action: any, data: any, done: () => void) => {
				setTimeout(() => {
					done()
				}, 3000)
			}
		})
		.then(() => {
			$notify.success({ title: '点击确定', content: '点击确定' })
		})
		.catch(() => {
			$notify.success({ title: '点击取消或关闭', content: '点击取消或关闭' })
		})
}
const openalert = () => {
	_this.$alert({
		title: '标题',
		message: `11111111111111111111`
	})
}
const openscorll = () => {
	_this.$messageBox({
		title: '',
		message: `This is a message. 弹窗最小高度154px，最大高度198px (即3行文字，文案最多不超过3行)`,
		lockScroll: true
	})
}

// drowdownlist
const drowdownlist = reactive({
	options: [
		{
			label: '他知，大海无量。',
			key: '1'
		},
		{
			label: '流年',
			key: "brown's hotel, london"
		},
		{
			label: '袭月',
			key: 'atlantis nahamas, nassau'
		},
		{
			label: '只有',
			key: 'the beverly hills hotel, los angeles'
		},
		{
			label: '他知，大海无量',
			key: 'marina bay sands2'
		},
		{
			label: '流年',
			key: "brown's hotel, london2"
		},
		{
			label: '袭月',
			key: 'atlantis nahamas, nassau2'
		},
		{
			label: '只有',
			key: 'the beverly hills hotel, los angeles2'
		},
		{
			label: '他知，大海无量',
			key: 'marina bay sands3'
		},
		{
			label: '流年',
			key: "brown's hotel, london23"
		},
		{
			label: '袭月',
			key: 'atlantis nahamas, nassau23'
		},
		{
			label: '只有',
			key: 'the beverly hills hotel, los angeles23'
		},
		{
			label: '他知，大海无量',
			key: 'marina bay sands24'
		},
		{
			label: '流年',
			key: "brown's hotel, london24"
		},
		{
			label: '袭月',
			key: 'atlantis nahamas, nassau24'
		},
		{
			label: '只有',
			key: '2'
		}
	],
	data: '2'
})
</script>
<style>
html,
body,
#app {
	height: 100%;
	width: 100%;
	margin: 0;
}
* {
	box-sizing: border-box;
}
.aaa {
	width: 200px;
	text-overflow: ellipsis;
	overflow: hidden;
	white-space: nowrap;
}
/* .ssssss {
  height: 100%;
  width: 100%;
  display: flex;
} */
.left {
	flex: 1;
	overflow: auto;
	margin-right: 20px;
}
.left > div {
	height: 200px;
}
.left > div:nth-of-type(even) {
	background-color: bisque;
}
.right {
	flex: 0 0 230px;
}
</style>
