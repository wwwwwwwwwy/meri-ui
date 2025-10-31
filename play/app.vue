<template>
	<m-tree-select
		v-model="roomFunctionType"
		multiple
		:data="data"
		searchable
		clearable
		virtual
		mode="tags"
		panel-searchable
		has-check-all
	/>
  </template>
  
  
  <script lang="ts">
  import { defineComponent, ref,watch,Ref } from "vue";
  import {TreeNode} from '../../tree/src/TreeProps'
  export default defineComponent({
	setup() {
	  const data:Ref<TreeNode[]> = ref([])
		const roomFunctionType = ref([]);
  
	  data.value = [
		  {
			  "children": [
				  {
					  "children": [
						  {
							  "children": [],
							  "code": "SFT-12.03.01",
							  "name": "室外泳池",
							  "parentCode": "SFT-12.03.00",
							  "parentTreeNodeCode": "SFT-12.03.00",
							  "treeNodeCode": "SFT-12.03.01"
						  },
						  {
							  "children": [],
							  "code": "SFT-12.03.02",
							  "name": "室内泳池",
							  "parentCode": "SFT-12.03.00",
							  "parentTreeNodeCode": "SFT-12.03.00",
							  "treeNodeCode": "SFT-12.03.02"
						  }
					  ],
					  "code": "SFT-12.03.00",
					  "name": "泳池",
					  "parentCode": "SFT-12.00.00",
					  "parentTreeNodeCode": "SFT-12.00.00",
					  "treeNodeCode": "SFT-12.03.00"
				  },
				  {
					  "children": [
						  {
							  "children": [],
							  "code": "SFT-12.02.10",
							  "name": "室内练靶场",
							  "parentCode": "SFT-12.02.00",
							  "parentTreeNodeCode": "SFT-12.02.00",
							  "treeNodeCode": "SFT-12.02.10"
						  },
						  {
							  "children": [],
							  "code": "SFT-12.02.06",
							  "name": "网球场",
							  "parentCode": "SFT-12.02.00",
							  "parentTreeNodeCode": "SFT-12.02.00",
							  "treeNodeCode": "SFT-12.02.06"
						  },
						  {
							  "children": [],
							  "code": "SFT-12.02.11",
							  "name": "跑道",
							  "parentCode": "SFT-12.02.00",
							  "parentTreeNodeCode": "SFT-12.02.00",
							  "treeNodeCode": "SFT-12.02.11"
						  },
						  {
							  "children": [],
							  "code": "SFT-12.02.13",
							  "name": "攀岩墙",
							  "parentCode": "SFT-12.02.00",
							  "parentTreeNodeCode": "SFT-12.02.00",
							  "treeNodeCode": "SFT-12.02.13"
						  },
						  {
							  "children": [],
							  "code": "SFT-12.02.12",
							  "name": "训练场",
							  "parentCode": "SFT-12.02.00",
							  "parentTreeNodeCode": "SFT-12.02.00",
							  "treeNodeCode": "SFT-12.02.12"
						  },
						  {
							  "children": [],
							  "code": "SFT-12.02.02",
							  "name": "篮球场",
							  "parentCode": "SFT-12.02.00",
							  "parentTreeNodeCode": "SFT-12.02.00",
							  "treeNodeCode": "SFT-12.02.02"
						  },
						  {
							  "children": [],
							  "code": "SFT-12.02.01",
							  "name": "足球场",
							  "parentCode": "SFT-12.02.00",
							  "parentTreeNodeCode": "SFT-12.02.00",
							  "treeNodeCode": "SFT-12.02.01"
						  },
						  {
							  "children": [],
							  "code": "SFT-12.02.09",
							  "name": "保龄球场",
							  "parentCode": "SFT-12.02.00",
							  "parentTreeNodeCode": "SFT-12.02.00",
							  "treeNodeCode": "SFT-12.02.09"
						  },
						  {
							  "children": [],
							  "code": "SFT-12.02.03",
							  "name": "排球场",
							  "parentCode": "SFT-12.02.00",
							  "parentTreeNodeCode": "SFT-12.02.00",
							  "treeNodeCode": "SFT-12.02.03"
						  },
						  {
							  "children": [],
							  "code": "SFT-12.02.05",
							  "name": "垒球场",
							  "parentCode": "SFT-12.02.00",
							  "parentTreeNodeCode": "SFT-12.02.00",
							  "treeNodeCode": "SFT-12.02.05"
						  },
						  {
							  "children": [],
							  "code": "SFT-12.02.08",
							  "name": "溜冰场",
							  "parentCode": "SFT-12.02.00",
							  "parentTreeNodeCode": "SFT-12.02.00",
							  "treeNodeCode": "SFT-12.02.08"
						  },
						  {
							  "children": [],
							  "code": "SFT-12.02.04",
							  "name": "棒球场",
							  "parentCode": "SFT-12.02.00",
							  "parentTreeNodeCode": "SFT-12.02.00",
							  "treeNodeCode": "SFT-12.02.04"
						  },
						  {
							  "children": [],
							  "code": "SFT-12.02.07",
							  "name": "高尔夫练习场",
							  "parentCode": "SFT-12.02.00",
							  "parentTreeNodeCode": "SFT-12.02.00",
							  "treeNodeCode": "SFT-12.02.07"
						  }
					  ],
					  "code": "SFT-12.02.00",
					  "name": "项目场地",
					  "parentCode": "SFT-12.00.00",
					  "parentTreeNodeCode": "SFT-12.00.00",
					  "treeNodeCode": "SFT-12.02.00"
				  },
				  {
					  "children": [
						  {
							  "children": [],
							  "code": "SFT-12.01.02",
							  "name": "普通看台",
							  "parentCode": "SFT-12.01.00",
							  "parentTreeNodeCode": "SFT-12.01.00",
							  "treeNodeCode": "SFT-12.01.02"
						  },
						  {
							  "children": [],
							  "code": "SFT-12.01.01",
							  "name": "主席台",
							  "parentCode": "SFT-12.01.00",
							  "parentTreeNodeCode": "SFT-12.01.00",
							  "treeNodeCode": "SFT-12.01.01"
						  }
					  ],
					  "code": "SFT-12.01.00",
					  "name": "看台",
					  "parentCode": "SFT-12.00.00",
					  "parentTreeNodeCode": "SFT-12.00.00",
					  "treeNodeCode": "SFT-12.01.00"
				  }
			  ],
			  "code": "SFT-12.00.00",
			  "name": "体育场馆空间",
			  "parentCode": null,
			  "parentTreeNodeCode": null,
			  "treeNodeCode": "SFT-12.00.00"
		  },
		  {
			  "children": [
				  {
					  "children": [],
					  "code": "SFT-04.02.00",
					  "name": "停车场坡道",
					  "parentCode": "SFT-04.00.00",
					  "parentTreeNodeCode": "SFT-04.00.00",
					  "treeNodeCode": "SFT-04.02.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-04.01.00",
					  "name": "停车场",
					  "parentCode": "SFT-04.00.00",
					  "parentTreeNodeCode": "SFT-04.00.00",
					  "treeNodeCode": "SFT-04.01.00"
				  }
			  ],
			  "code": "SFT-04.00.00",
			  "name": "停车场空间",
			  "parentCode": null,
			  "parentTreeNodeCode": null,
			  "treeNodeCode": "SFT-04.00.00"
		  },
		  {
			  "children": [
				  {
					  "children": [
						  {
							  "children": [],
							  "code": "SFT-03.04.01",
							  "name": "疏散楼梯间",
							  "parentCode": "SFT-03.04.00",
							  "parentTreeNodeCode": "SFT-03.04.00",
							  "treeNodeCode": "SFT-03.04.01"
						  },
						  {
							  "children": [],
							  "code": "SFT-03.04.02",
							  "name": "开敞楼梯",
							  "parentCode": "SFT-03.04.00",
							  "parentTreeNodeCode": "SFT-03.04.00",
							  "treeNodeCode": "SFT-03.04.02"
						  },
						  {
							  "children": [],
							  "code": "SFT-03.04.03",
							  "name": "非疏散楼梯",
							  "parentCode": "SFT-03.04.00",
							  "parentTreeNodeCode": "SFT-03.04.00",
							  "treeNodeCode": "SFT-03.04.03"
						  }
					  ],
					  "code": "SFT-03.04.00",
					  "name": "楼梯",
					  "parentCode": "SFT-03.00.00",
					  "parentTreeNodeCode": "SFT-03.00.00",
					  "treeNodeCode": "SFT-03.04.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-03.06.00",
					  "name": "码头",
					  "parentCode": "SFT-03.00.00",
					  "parentTreeNodeCode": "SFT-03.00.00",
					  "treeNodeCode": "SFT-03.06.00"
				  },
				  {
					  "children": [
						  {
							  "children": [],
							  "code": "SFT-03.02.01",
							  "name": "人行道",
							  "parentCode": "SFT-03.02.00",
							  "parentTreeNodeCode": "SFT-03.02.00",
							  "treeNodeCode": "SFT-03.02.01"
						  },
						  {
							  "children": [],
							  "code": "SFT-03.02.02",
							  "name": "人行坡道",
							  "parentCode": "SFT-03.02.00",
							  "parentTreeNodeCode": "SFT-03.02.00",
							  "treeNodeCode": "SFT-03.02.02"
						  },
						  {
							  "children": [],
							  "code": "SFT-03.02.03",
							  "name": "人行天桥",
							  "parentCode": "SFT-03.02.00",
							  "parentTreeNodeCode": "SFT-03.02.00",
							  "treeNodeCode": "SFT-03.02.03"
						  }
					  ],
					  "code": "SFT-03.02.00",
					  "name": "步行道",
					  "parentCode": "SFT-03.00.00",
					  "parentTreeNodeCode": "SFT-03.00.00",
					  "treeNodeCode": "SFT-03.02.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-03.05.00",
					  "name": "直升机坪",
					  "parentCode": "SFT-03.00.00",
					  "parentTreeNodeCode": "SFT-03.00.00",
					  "treeNodeCode": "SFT-03.05.00"
				  },
				  {
					  "children": [
						  {
							  "children": [],
							  "code": "SFT-03.03.03",
							  "name": "货梯井",
							  "parentCode": "SFT-03.03.00",
							  "parentTreeNodeCode": "SFT-03.03.00",
							  "treeNodeCode": "SFT-03.03.03"
						  },
						  {
							  "children": [],
							  "code": "SFT-03.03.02",
							  "name": "客梯井",
							  "parentCode": "SFT-03.03.00",
							  "parentTreeNodeCode": "SFT-03.03.00",
							  "treeNodeCode": "SFT-03.03.02"
						  },
						  {
							  "children": [],
							  "code": "SFT-03.03.05",
							  "name": "电梯底坑",
							  "parentCode": "SFT-03.03.00",
							  "parentTreeNodeCode": "SFT-03.03.00",
							  "treeNodeCode": "SFT-03.03.05"
						  },
						  {
							  "children": [],
							  "code": "SFT-03.03.04",
							  "name": "电梯机房",
							  "parentCode": "SFT-03.03.00",
							  "parentTreeNodeCode": "SFT-03.03.00",
							  "treeNodeCode": "SFT-03.03.04"
						  },
						  {
							  "children": [],
							  "code": "SFT-03.03.01",
							  "name": "电梯厅",
							  "parentCode": "SFT-03.03.00",
							  "parentTreeNodeCode": "SFT-03.03.00",
							  "treeNodeCode": "SFT-03.03.01"
						  },
						  {
							  "children": [],
							  "code": "SFT-03.03.06",
							  "name": "扶梯厅",
							  "parentCode": "SFT-03.03.00",
							  "parentTreeNodeCode": "SFT-03.03.00",
							  "treeNodeCode": "SFT-03.03.06"
						  }
					  ],
					  "code": "SFT-03.03.00",
					  "name": "电梯",
					  "parentCode": "SFT-03.00.00",
					  "parentTreeNodeCode": "SFT-03.00.00",
					  "treeNodeCode": "SFT-03.03.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-03.07.00",
					  "name": "车道",
					  "parentCode": "SFT-03.00.00",
					  "parentTreeNodeCode": "SFT-03.00.00",
					  "treeNodeCode": "SFT-03.07.00"
				  },
				  {
					  "children": [
						  {
							  "children": [],
							  "code": "SFT-03.01.08",
							  "name": "过道",
							  "parentCode": "SFT-03.01.00",
							  "parentTreeNodeCode": "SFT-03.01.00",
							  "treeNodeCode": "SFT-03.01.08"
						  },
						  {
							  "children": [],
							  "code": "SFT-03.01.06",
							  "name": "后勤通道",
							  "parentCode": "SFT-03.01.00",
							  "parentTreeNodeCode": "SFT-03.01.00",
							  "treeNodeCode": "SFT-03.01.06"
						  },
						  {
							  "children": [],
							  "code": "SFT-03.01.02",
							  "name": "出入口",
							  "parentCode": "SFT-03.01.00",
							  "parentTreeNodeCode": "SFT-03.01.00",
							  "treeNodeCode": "SFT-03.01.02"
						  },
						  {
							  "children": [],
							  "code": "SFT-03.01.05",
							  "name": "外廊",
							  "parentCode": "SFT-03.01.00",
							  "parentTreeNodeCode": "SFT-03.01.00",
							  "treeNodeCode": "SFT-03.01.05"
						  },
						  {
							  "children": [],
							  "code": "SFT-03.01.01",
							  "name": "走廊",
							  "parentCode": "SFT-03.01.00",
							  "parentTreeNodeCode": "SFT-03.01.00",
							  "treeNodeCode": "SFT-03.01.01"
						  },
						  {
							  "children": [],
							  "code": "SFT-03.01.07",
							  "name": "步行街",
							  "parentCode": "SFT-03.01.00",
							  "parentTreeNodeCode": "SFT-03.01.00",
							  "treeNodeCode": "SFT-03.01.07"
						  },
						  {
							  "children": [],
							  "code": "SFT-03.01.09",
							  "name": "门厅",
							  "parentCode": "SFT-03.01.00",
							  "parentTreeNodeCode": "SFT-03.01.00",
							  "treeNodeCode": "SFT-03.01.09"
						  },
						  {
							  "children": [],
							  "code": "SFT-03.01.04",
							  "name": "室外连廊",
							  "parentCode": "SFT-03.01.00",
							  "parentTreeNodeCode": "SFT-03.01.00",
							  "treeNodeCode": "SFT-03.01.04"
						  },
						  {
							  "children": [],
							  "code": "SFT-03.01.03",
							  "name": "室内连廊",
							  "parentCode": "SFT-03.01.00",
							  "parentTreeNodeCode": "SFT-03.01.00",
							  "treeNodeCode": "SFT-03.01.03"
						  }
					  ],
					  "code": "SFT-03.01.00",
					  "name": "公区连接",
					  "parentCode": "SFT-03.00.00",
					  "parentTreeNodeCode": "SFT-03.00.00",
					  "treeNodeCode": "SFT-03.01.00"
				  }
			  ],
			  "code": "SFT-03.00.00",
			  "name": "建筑交通空间",
			  "parentCode": null,
			  "parentTreeNodeCode": null,
			  "treeNodeCode": "SFT-03.00.00"
		  },
		  {
			  "children": [
				  {
					  "children": [
						  {
							  "children": [],
							  "code": "SFT-02.11.01",
							  "name": "架空管廊",
							  "parentCode": "SFT-02.11.00",
							  "parentTreeNodeCode": "SFT-02.11.00",
							  "treeNodeCode": "SFT-02.11.01"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.11.02",
							  "name": "地下管廊",
							  "parentCode": "SFT-02.11.00",
							  "parentTreeNodeCode": "SFT-02.11.00",
							  "treeNodeCode": "SFT-02.11.02"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.11.03",
							  "name": "地面管廊",
							  "parentCode": "SFT-02.11.00",
							  "parentTreeNodeCode": "SFT-02.11.00",
							  "treeNodeCode": "SFT-02.11.03"
						  }
					  ],
					  "code": "SFT-02.11.00",
					  "name": "管廊",
					  "parentCode": "SFT-02.00.00",
					  "parentTreeNodeCode": "SFT-02.00.00",
					  "treeNodeCode": "SFT-02.11.00"
				  },
				  {
					  "children": [
						  {
							  "children": [],
							  "code": "SFT-02.04.01",
							  "name": "空调机房",
							  "parentCode": "SFT-02.04.00",
							  "parentTreeNodeCode": "SFT-02.04.00",
							  "treeNodeCode": "SFT-02.04.01"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.04.02",
							  "name": "新风机房",
							  "parentCode": "SFT-02.04.00",
							  "parentTreeNodeCode": "SFT-02.04.00",
							  "treeNodeCode": "SFT-02.04.02"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.04.04",
							  "name": "排风机房",
							  "parentCode": "SFT-02.04.00",
							  "parentTreeNodeCode": "SFT-02.04.00",
							  "treeNodeCode": "SFT-02.04.04"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.04.03",
							  "name": "送风机房",
							  "parentCode": "SFT-02.04.00",
							  "parentTreeNodeCode": "SFT-02.04.00",
							  "treeNodeCode": "SFT-02.04.03"
						  }
					  ],
					  "code": "SFT-02.04.00",
					  "name": "空调末端机房",
					  "parentCode": "SFT-02.00.00",
					  "parentTreeNodeCode": "SFT-02.00.00",
					  "treeNodeCode": "SFT-02.04.00"
				  },
				  {
					  "children": [
						  {
							  "children": [],
							  "code": "SFT-02.08.01",
							  "name": "建筑设备监控机房",
							  "parentCode": "SFT-02.08.00",
							  "parentTreeNodeCode": "SFT-02.08.00",
							  "treeNodeCode": "SFT-02.08.01"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.08.02",
							  "name": "网络机房",
							  "parentCode": "SFT-02.08.00",
							  "parentTreeNodeCode": "SFT-02.08.00",
							  "treeNodeCode": "SFT-02.08.02"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.08.05",
							  "name": "广播机房",
							  "parentCode": "SFT-02.08.00",
							  "parentTreeNodeCode": "SFT-02.08.00",
							  "treeNodeCode": "SFT-02.08.05"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.08.03",
							  "name": "电话机房",
							  "parentCode": "SFT-02.08.00",
							  "parentTreeNodeCode": "SFT-02.08.00",
							  "treeNodeCode": "SFT-02.08.03"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.08.04",
							  "name": "电视机房",
							  "parentCode": "SFT-02.08.00",
							  "parentTreeNodeCode": "SFT-02.08.00",
							  "treeNodeCode": "SFT-02.08.04"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.08.06",
							  "name": "机柜间",
							  "parentCode": "SFT-02.08.00",
							  "parentTreeNodeCode": "SFT-02.08.00",
							  "treeNodeCode": "SFT-02.08.06"
						  }
					  ],
					  "code": "SFT-02.08.00",
					  "name": "弱电机房",
					  "parentCode": "SFT-02.00.00",
					  "parentTreeNodeCode": "SFT-02.00.00",
					  "treeNodeCode": "SFT-02.08.00"
				  },
				  {
					  "children": [
						  {
							  "children": [],
							  "code": "SFT-02.05.01",
							  "name": "生活水泵房",
							  "parentCode": "SFT-02.05.00",
							  "parentTreeNodeCode": "SFT-02.05.00",
							  "treeNodeCode": "SFT-02.05.01"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.05.08",
							  "name": "雨水收集机房",
							  "parentCode": "SFT-02.05.00",
							  "parentTreeNodeCode": "SFT-02.05.00",
							  "treeNodeCode": "SFT-02.05.08"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.05.03",
							  "name": "隔油池间",
							  "parentCode": "SFT-02.05.00",
							  "parentTreeNodeCode": "SFT-02.05.00",
							  "treeNodeCode": "SFT-02.05.03"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.05.05",
							  "name": "中水处理机房",
							  "parentCode": "SFT-02.05.00",
							  "parentTreeNodeCode": "SFT-02.05.00",
							  "treeNodeCode": "SFT-02.05.05"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.05.02",
							  "name": "生活水箱间",
							  "parentCode": "SFT-02.05.00",
							  "parentTreeNodeCode": "SFT-02.05.00",
							  "treeNodeCode": "SFT-02.05.02"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.05.04",
							  "name": "集水池",
							  "parentCode": "SFT-02.05.00",
							  "parentTreeNodeCode": "SFT-02.05.00",
							  "treeNodeCode": "SFT-02.05.04"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.05.07",
							  "name": "污水处理间",
							  "parentCode": "SFT-02.05.00",
							  "parentTreeNodeCode": "SFT-02.05.00",
							  "treeNodeCode": "SFT-02.05.07"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.05.09",
							  "name": "热水机房",
							  "parentCode": "SFT-02.05.00",
							  "parentTreeNodeCode": "SFT-02.05.00",
							  "treeNodeCode": "SFT-02.05.09"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.05.06",
							  "name": "太阳能热水机房",
							  "parentCode": "SFT-02.05.00",
							  "parentTreeNodeCode": "SFT-02.05.00",
							  "treeNodeCode": "SFT-02.05.06"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.05.11",
							  "name": "纯水机房",
							  "parentCode": "SFT-02.05.00",
							  "parentTreeNodeCode": "SFT-02.05.00",
							  "treeNodeCode": "SFT-02.05.11"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.05.10",
							  "name": "废水机房",
							  "parentCode": "SFT-02.05.00",
							  "parentTreeNodeCode": "SFT-02.05.00",
							  "treeNodeCode": "SFT-02.05.10"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.05.12",
							  "name": "喷灌机房",
							  "parentCode": "SFT-02.05.00",
							  "parentTreeNodeCode": "SFT-02.05.00",
							  "treeNodeCode": "SFT-02.05.12"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.05.13",
							  "name": "水景机房",
							  "parentCode": "SFT-02.05.00",
							  "parentTreeNodeCode": "SFT-02.05.00",
							  "treeNodeCode": "SFT-02.05.13"
						  }
					  ],
					  "code": "SFT-02.05.00",
					  "name": "给排水机房",
					  "parentCode": "SFT-02.00.00",
					  "parentTreeNodeCode": "SFT-02.00.00",
					  "treeNodeCode": "SFT-02.05.00"
				  },
				  {
					  "children": [
						  {
							  "children": [],
							  "code": "SFT-02.02.13",
							  "name": "消防补风井",
							  "parentCode": "SFT-02.02.00",
							  "parentTreeNodeCode": "SFT-02.02.00",
							  "treeNodeCode": "SFT-02.02.13"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.02.06",
							  "name": "空调送风井",
							  "parentCode": "SFT-02.02.00",
							  "parentTreeNodeCode": "SFT-02.02.00",
							  "treeNodeCode": "SFT-02.02.06"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.02.02",
							  "name": "给排水井",
							  "parentCode": "SFT-02.02.00",
							  "parentTreeNodeCode": "SFT-02.02.00",
							  "treeNodeCode": "SFT-02.02.02"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.02.11",
							  "name": "消防排烟井",
							  "parentCode": "SFT-02.02.00",
							  "parentTreeNodeCode": "SFT-02.02.00",
							  "treeNodeCode": "SFT-02.02.11"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.02.09",
							  "name": "排风井",
							  "parentCode": "SFT-02.02.00",
							  "parentTreeNodeCode": "SFT-02.02.00",
							  "treeNodeCode": "SFT-02.02.09"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.02.17",
							  "name": "燃气井",
							  "parentCode": "SFT-02.02.00",
							  "parentTreeNodeCode": "SFT-02.02.00",
							  "treeNodeCode": "SFT-02.02.17"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.02.16",
							  "name": "弱电井",
							  "parentCode": "SFT-02.02.00",
							  "parentTreeNodeCode": "SFT-02.02.00",
							  "treeNodeCode": "SFT-02.02.16"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.02.25",
							  "name": "无管风井",
							  "parentCode": "SFT-02.02.00",
							  "parentTreeNodeCode": "SFT-02.02.00",
							  "treeNodeCode": "SFT-02.02.25"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.02.04",
							  "name": "水管综合竖井",
							  "parentCode": "SFT-02.02.00",
							  "parentTreeNodeCode": "SFT-02.02.00",
							  "treeNodeCode": "SFT-02.02.04"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.02.07",
							  "name": "空调回风井",
							  "parentCode": "SFT-02.02.00",
							  "parentTreeNodeCode": "SFT-02.02.00",
							  "treeNodeCode": "SFT-02.02.07"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.02.03",
							  "name": "消防水井",
							  "parentCode": "SFT-02.02.00",
							  "parentTreeNodeCode": "SFT-02.02.00",
							  "treeNodeCode": "SFT-02.02.03"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.02.15",
							  "name": "消防电井",
							  "parentCode": "SFT-02.02.00",
							  "parentTreeNodeCode": "SFT-02.02.00",
							  "treeNodeCode": "SFT-02.02.15"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.02.08",
							  "name": "通风送风井",
							  "parentCode": "SFT-02.02.00",
							  "parentTreeNodeCode": "SFT-02.02.00",
							  "treeNodeCode": "SFT-02.02.08"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.02.18",
							  "name": "烟囱",
							  "parentCode": "SFT-02.02.00",
							  "parentTreeNodeCode": "SFT-02.02.00",
							  "treeNodeCode": "SFT-02.02.18"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.02.24",
							  "name": "风管综合竖井",
							  "parentCode": "SFT-02.02.00",
							  "parentTreeNodeCode": "SFT-02.02.00",
							  "treeNodeCode": "SFT-02.02.24"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.02.22",
							  "name": "中水管井",
							  "parentCode": "SFT-02.02.00",
							  "parentTreeNodeCode": "SFT-02.02.00",
							  "treeNodeCode": "SFT-02.02.22"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.02.01",
							  "name": "暖通水井",
							  "parentCode": "SFT-02.02.00",
							  "parentTreeNodeCode": "SFT-02.02.00",
							  "treeNodeCode": "SFT-02.02.01"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.02.05",
							  "name": "空调新风井",
							  "parentCode": "SFT-02.02.00",
							  "parentTreeNodeCode": "SFT-02.02.00",
							  "treeNodeCode": "SFT-02.02.05"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.02.19",
							  "name": "垃圾道",
							  "parentCode": "SFT-02.02.00",
							  "parentTreeNodeCode": "SFT-02.02.00",
							  "treeNodeCode": "SFT-02.02.19"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.02.20",
							  "name": "雨水管井",
							  "parentCode": "SFT-02.02.00",
							  "parentTreeNodeCode": "SFT-02.02.00",
							  "treeNodeCode": "SFT-02.02.20"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.02.21",
							  "name": "污水管井",
							  "parentCode": "SFT-02.02.00",
							  "parentTreeNodeCode": "SFT-02.02.00",
							  "treeNodeCode": "SFT-02.02.21"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.02.14",
							  "name": "强电井",
							  "parentCode": "SFT-02.02.00",
							  "parentTreeNodeCode": "SFT-02.02.00",
							  "treeNodeCode": "SFT-02.02.14"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.02.12",
							  "name": "消防加压送风井",
							  "parentCode": "SFT-02.02.00",
							  "parentTreeNodeCode": "SFT-02.02.00",
							  "treeNodeCode": "SFT-02.02.12"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.02.23",
							  "name": "冷媒管井",
							  "parentCode": "SFT-02.02.00",
							  "parentTreeNodeCode": "SFT-02.02.00",
							  "treeNodeCode": "SFT-02.02.23"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.02.10",
							  "name": "厨房排油烟井",
							  "parentCode": "SFT-02.02.00",
							  "parentTreeNodeCode": "SFT-02.02.00",
							  "treeNodeCode": "SFT-02.02.10"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.02.26",
							  "name": "综合管井",
							  "parentCode": "SFT-02.02.00",
							  "parentTreeNodeCode": "SFT-02.02.00",
							  "treeNodeCode": "SFT-02.02.26"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.02.27",
							  "name": "气体管道井",
							  "parentCode": "SFT-02.02.00",
							  "parentTreeNodeCode": "SFT-02.02.00",
							  "treeNodeCode": "SFT-02.02.27"
						  }
					  ],
					  "code": "SFT-02.02.00",
					  "name": "设备竖井",
					  "parentCode": "SFT-02.00.00",
					  "parentTreeNodeCode": "SFT-02.00.00",
					  "treeNodeCode": "SFT-02.02.00"
				  },
				  {
					  "children": [
						  {
							  "children": [],
							  "code": "SFT-02.06.09",
							  "name": "补风机房",
							  "parentCode": "SFT-02.06.00",
							  "parentTreeNodeCode": "SFT-02.06.00",
							  "treeNodeCode": "SFT-02.06.09"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.06.11",
							  "name": "消防合用风机房",
							  "parentCode": "SFT-02.06.00",
							  "parentTreeNodeCode": "SFT-02.06.00",
							  "treeNodeCode": "SFT-02.06.11"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.06.02",
							  "name": "消防水箱间",
							  "parentCode": "SFT-02.06.00",
							  "parentTreeNodeCode": "SFT-02.06.00",
							  "treeNodeCode": "SFT-02.06.02"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.06.01",
							  "name": "消防水泵房",
							  "parentCode": "SFT-02.06.00",
							  "parentTreeNodeCode": "SFT-02.06.00",
							  "treeNodeCode": "SFT-02.06.01"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.06.03",
							  "name": "消防水池",
							  "parentCode": "SFT-02.06.00",
							  "parentTreeNodeCode": "SFT-02.06.00",
							  "treeNodeCode": "SFT-02.06.03"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.06.10",
							  "name": "加压送风机房",
							  "parentCode": "SFT-02.06.00",
							  "parentTreeNodeCode": "SFT-02.06.00",
							  "treeNodeCode": "SFT-02.06.10"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.06.06",
							  "name": "微型消防站",
							  "parentCode": "SFT-02.06.00",
							  "parentTreeNodeCode": "SFT-02.06.00",
							  "treeNodeCode": "SFT-02.06.06"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.06.04",
							  "name": "报警阀室",
							  "parentCode": "SFT-02.06.00",
							  "parentTreeNodeCode": "SFT-02.06.00",
							  "treeNodeCode": "SFT-02.06.04"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.06.07",
							  "name": "钢瓶间",
							  "parentCode": "SFT-02.06.00",
							  "parentTreeNodeCode": "SFT-02.06.00",
							  "treeNodeCode": "SFT-02.06.07"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.06.05",
							  "name": "消防控制中心",
							  "parentCode": "SFT-02.06.00",
							  "parentTreeNodeCode": "SFT-02.06.00",
							  "treeNodeCode": "SFT-02.06.05"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.06.08",
							  "name": "排烟机房",
							  "parentCode": "SFT-02.06.00",
							  "parentTreeNodeCode": "SFT-02.06.00",
							  "treeNodeCode": "SFT-02.06.08"
						  }
					  ],
					  "code": "SFT-02.06.00",
					  "name": "消防机房",
					  "parentCode": "SFT-02.00.00",
					  "parentTreeNodeCode": "SFT-02.00.00",
					  "treeNodeCode": "SFT-02.06.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-02.10.00",
					  "name": "设备夹层",
					  "parentCode": "SFT-02.00.00",
					  "parentTreeNodeCode": "SFT-02.00.00",
					  "treeNodeCode": "SFT-02.10.00"
				  },
				  {
					  "children": [
						  {
							  "children": [],
							  "code": "SFT-02.09.01",
							  "name": "综合垃圾间",
							  "parentCode": "SFT-02.09.00",
							  "parentTreeNodeCode": "SFT-02.09.00",
							  "treeNodeCode": "SFT-02.09.01"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.09.02",
							  "name": "危险废物贮存室",
							  "parentCode": "SFT-02.09.00",
							  "parentTreeNodeCode": "SFT-02.09.00",
							  "treeNodeCode": "SFT-02.09.02"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.09.03",
							  "name": "干垃圾间",
							  "parentCode": "SFT-02.09.00",
							  "parentTreeNodeCode": "SFT-02.09.00",
							  "treeNodeCode": "SFT-02.09.03"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.09.04",
							  "name": "湿垃圾间",
							  "parentCode": "SFT-02.09.00",
							  "parentTreeNodeCode": "SFT-02.09.00",
							  "treeNodeCode": "SFT-02.09.04"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.09.05",
							  "name": "废物间",
							  "parentCode": "SFT-02.09.00",
							  "parentTreeNodeCode": "SFT-02.09.00",
							  "treeNodeCode": "SFT-02.09.05"
						  }
					  ],
					  "code": "SFT-02.09.00",
					  "name": "废物处理和回收空间",
					  "parentCode": "SFT-02.00.00",
					  "parentTreeNodeCode": "SFT-02.00.00",
					  "treeNodeCode": "SFT-02.09.00"
				  },
				  {
					  "children": [
						  {
							  "children": [],
							  "code": "SFT-02.07.03",
							  "name": "配电室",
							  "parentCode": "SFT-02.07.00",
							  "parentTreeNodeCode": "SFT-02.07.00",
							  "treeNodeCode": "SFT-02.07.03"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.07.02",
							  "name": "变配电室",
							  "parentCode": "SFT-02.07.00",
							  "parentTreeNodeCode": "SFT-02.07.00",
							  "treeNodeCode": "SFT-02.07.02"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.07.04",
							  "name": "发电机房",
							  "parentCode": "SFT-02.07.00",
							  "parentTreeNodeCode": "SFT-02.07.00",
							  "treeNodeCode": "SFT-02.07.04"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.07.01",
							  "name": "开闭站",
							  "parentCode": "SFT-02.07.00",
							  "parentTreeNodeCode": "SFT-02.07.00",
							  "treeNodeCode": "SFT-02.07.01"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.07.05",
							  "name": "UPS机房",
							  "parentCode": "SFT-02.07.00",
							  "parentTreeNodeCode": "SFT-02.07.00",
							  "treeNodeCode": "SFT-02.07.05"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.07.06",
							  "name": "柴油发电机房储油间",
							  "parentCode": "SFT-02.07.00",
							  "parentTreeNodeCode": "SFT-02.07.00",
							  "treeNodeCode": "SFT-02.07.06"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.07.07",
							  "name": "电力动力站",
							  "parentCode": "SFT-02.07.00",
							  "parentTreeNodeCode": "SFT-02.07.00",
							  "treeNodeCode": "SFT-02.07.07"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.07.08",
							  "name": "高压补偿室",
							  "parentCode": "SFT-02.07.00",
							  "parentTreeNodeCode": "SFT-02.07.00",
							  "treeNodeCode": "SFT-02.07.08"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.07.09",
							  "name": "高压变频器室",
							  "parentCode": "SFT-02.07.00",
							  "parentTreeNodeCode": "SFT-02.07.00",
							  "treeNodeCode": "SFT-02.07.09"
						  }
					  ],
					  "code": "SFT-02.07.00",
					  "name": "强电机房",
					  "parentCode": "SFT-02.00.00",
					  "parentTreeNodeCode": "SFT-02.00.00",
					  "treeNodeCode": "SFT-02.07.00"
				  },
				  {
					  "children": [
						  {
							  "children": [],
							  "code": "SFT-02.01.04",
							  "name": "保安室",
							  "parentCode": "SFT-02.01.00",
							  "parentTreeNodeCode": "SFT-02.01.00",
							  "treeNodeCode": "SFT-02.01.04"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.01.08",
							  "name": "工具间",
							  "parentCode": "SFT-02.01.00",
							  "parentTreeNodeCode": "SFT-02.01.00",
							  "treeNodeCode": "SFT-02.01.08"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.01.06",
							  "name": "物业值班室",
							  "parentCode": "SFT-02.01.00",
							  "parentTreeNodeCode": "SFT-02.01.00",
							  "treeNodeCode": "SFT-02.01.06"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.01.05",
							  "name": "保洁用房",
							  "parentCode": "SFT-02.01.00",
							  "parentTreeNodeCode": "SFT-02.01.00",
							  "treeNodeCode": "SFT-02.01.05"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.01.10",
							  "name": "车间",
							  "parentCode": "SFT-02.01.00",
							  "parentTreeNodeCode": "SFT-02.01.00",
							  "treeNodeCode": "SFT-02.01.10"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.01.01",
							  "name": "物业管理办公室",
							  "parentCode": "SFT-02.01.00",
							  "parentTreeNodeCode": "SFT-02.01.00",
							  "treeNodeCode": "SFT-02.01.01"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.01.02",
							  "name": "传达室",
							  "parentCode": "SFT-02.01.00",
							  "parentTreeNodeCode": "SFT-02.01.00",
							  "treeNodeCode": "SFT-02.01.02"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.01.09",
							  "name": "修理间",
							  "parentCode": "SFT-02.01.00",
							  "parentTreeNodeCode": "SFT-02.01.00",
							  "treeNodeCode": "SFT-02.01.09"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.01.03",
							  "name": "工程室",
							  "parentCode": "SFT-02.01.00",
							  "parentTreeNodeCode": "SFT-02.01.00",
							  "treeNodeCode": "SFT-02.01.03"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.01.11",
							  "name": "污物间",
							  "parentCode": "SFT-02.01.00",
							  "parentTreeNodeCode": "SFT-02.01.00",
							  "treeNodeCode": "SFT-02.01.11"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.01.12",
							  "name": "污洗间",
							  "parentCode": "SFT-02.01.00",
							  "parentTreeNodeCode": "SFT-02.01.00",
							  "treeNodeCode": "SFT-02.01.12"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.01.13",
							  "name": "开水间",
							  "parentCode": "SFT-02.01.00",
							  "parentTreeNodeCode": "SFT-02.01.00",
							  "treeNodeCode": "SFT-02.01.13"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.01.14",
							  "name": "车间洁具间",
							  "parentCode": "SFT-02.01.00",
							  "parentTreeNodeCode": "SFT-02.01.00",
							  "treeNodeCode": "SFT-02.01.14"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.01.15",
							  "name": "车间清洗间",
							  "parentCode": "SFT-02.01.00",
							  "parentTreeNodeCode": "SFT-02.01.00",
							  "treeNodeCode": "SFT-02.01.15"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.01.16",
							  "name": "车间外清间",
							  "parentCode": "SFT-02.01.00",
							  "parentTreeNodeCode": "SFT-02.01.00",
							  "treeNodeCode": "SFT-02.01.16"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.01.17",
							  "name": "车间储物间",
							  "parentCode": "SFT-02.01.00",
							  "parentTreeNodeCode": "SFT-02.01.00",
							  "treeNodeCode": "SFT-02.01.17"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.01.18",
							  "name": "车间更衣室",
							  "parentCode": "SFT-02.01.00",
							  "parentTreeNodeCode": "SFT-02.01.00",
							  "treeNodeCode": "SFT-02.01.18"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.01.19",
							  "name": "车间备用间",
							  "parentCode": "SFT-02.01.00",
							  "parentTreeNodeCode": "SFT-02.01.00",
							  "treeNodeCode": "SFT-02.01.19"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.01.20",
							  "name": "车间工具间",
							  "parentCode": "SFT-02.01.00",
							  "parentTreeNodeCode": "SFT-02.01.00",
							  "treeNodeCode": "SFT-02.01.20"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.01.21",
							  "name": "车间培训室",
							  "parentCode": "SFT-02.01.00",
							  "parentTreeNodeCode": "SFT-02.01.00",
							  "treeNodeCode": "SFT-02.01.21"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.01.22",
							  "name": "车间仓库",
							  "parentCode": "SFT-02.01.00",
							  "parentTreeNodeCode": "SFT-02.01.00",
							  "treeNodeCode": "SFT-02.01.22"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.01.23",
							  "name": "产线辅料间",
							  "parentCode": "SFT-02.01.00",
							  "parentTreeNodeCode": "SFT-02.01.00",
							  "treeNodeCode": "SFT-02.01.23"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.01.24",
							  "name": "老化房",
							  "parentCode": "SFT-02.01.00",
							  "parentTreeNodeCode": "SFT-02.01.00",
							  "treeNodeCode": "SFT-02.01.24"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.01.25",
							  "name": "测试房",
							  "parentCode": "SFT-02.01.00",
							  "parentTreeNodeCode": "SFT-02.01.00",
							  "treeNodeCode": "SFT-02.01.25"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.01.27",
							  "name": "点胶房",
							  "parentCode": "SFT-02.01.00",
							  "parentTreeNodeCode": "SFT-02.01.00",
							  "treeNodeCode": "SFT-02.01.27"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.01.26",
							  "name": "充电房",
							  "parentCode": "SFT-02.01.00",
							  "parentTreeNodeCode": "SFT-02.01.00",
							  "treeNodeCode": "SFT-02.01.26"
						  }
					  ],
					  "code": "SFT-02.01.00",
					  "name": "物业管理用房",
					  "parentCode": "SFT-02.00.00",
					  "parentTreeNodeCode": "SFT-02.00.00",
					  "treeNodeCode": "SFT-02.01.00"
				  },
				  {
					  "children": [
						  {
							  "children": [],
							  "code": "SFT-02.03.02",
							  "name": "锅炉房",
							  "parentCode": "SFT-02.03.00",
							  "parentTreeNodeCode": "SFT-02.03.00",
							  "treeNodeCode": "SFT-02.03.02"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.03.08",
							  "name": "膨胀水箱间",
							  "parentCode": "SFT-02.03.00",
							  "parentTreeNodeCode": "SFT-02.03.00",
							  "treeNodeCode": "SFT-02.03.08"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.03.10",
							  "name": "室外机放置间",
							  "parentCode": "SFT-02.03.00",
							  "parentTreeNodeCode": "SFT-02.03.00",
							  "treeNodeCode": "SFT-02.03.10"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.03.01",
							  "name": "制冷机房",
							  "parentCode": "SFT-02.03.00",
							  "parentTreeNodeCode": "SFT-02.03.00",
							  "treeNodeCode": "SFT-02.03.01"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.03.03",
							  "name": "储油间",
							  "parentCode": "SFT-02.03.00",
							  "parentTreeNodeCode": "SFT-02.03.00",
							  "treeNodeCode": "SFT-02.03.03"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.03.05",
							  "name": "换热站",
							  "parentCode": "SFT-02.03.00",
							  "parentTreeNodeCode": "SFT-02.03.00",
							  "treeNodeCode": "SFT-02.03.05"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.03.06",
							  "name": "市热站",
							  "parentCode": "SFT-02.03.00",
							  "parentTreeNodeCode": "SFT-02.03.00",
							  "treeNodeCode": "SFT-02.03.06"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.03.09",
							  "name": "空气压缩机房",
							  "parentCode": "SFT-02.03.00",
							  "parentTreeNodeCode": "SFT-02.03.00",
							  "treeNodeCode": "SFT-02.03.09"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.03.07",
							  "name": "空调水泵房",
							  "parentCode": "SFT-02.03.00",
							  "parentTreeNodeCode": "SFT-02.03.00",
							  "treeNodeCode": "SFT-02.03.07"
						  },
						  {
							  "children": [],
							  "code": "SFT-02.03.04",
							  "name": "调压间",
							  "parentCode": "SFT-02.03.00",
							  "parentTreeNodeCode": "SFT-02.03.00",
							  "treeNodeCode": "SFT-02.03.04"
						  }
					  ],
					  "code": "SFT-02.03.00",
					  "name": "冷热源机房",
					  "parentCode": "SFT-02.00.00",
					  "parentTreeNodeCode": "SFT-02.00.00",
					  "treeNodeCode": "SFT-02.03.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-02.12.00",
					  "name": "风道",
					  "parentCode": "SFT-02.00.00",
					  "parentTreeNodeCode": "SFT-02.00.00",
					  "treeNodeCode": "SFT-02.12.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-02.13.00",
					  "name": "生活消防共用水泵房",
					  "parentCode": "SFT-02.00.00",
					  "parentTreeNodeCode": "SFT-02.00.00",
					  "treeNodeCode": "SFT-02.13.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-02.14.00",
					  "name": "负压机房",
					  "parentCode": "SFT-02.00.00",
					  "parentTreeNodeCode": "SFT-02.00.00",
					  "treeNodeCode": "SFT-02.14.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-02.15.00",
					  "name": "蒸汽发生器间",
					  "parentCode": "SFT-02.00.00",
					  "parentTreeNodeCode": "SFT-02.00.00",
					  "treeNodeCode": "SFT-02.15.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-02.16.00",
					  "name": "汇流排间",
					  "parentCode": "SFT-02.00.00",
					  "parentTreeNodeCode": "SFT-02.00.00",
					  "treeNodeCode": "SFT-02.16.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-02.17.00",
					  "name": "液氧站",
					  "parentCode": "SFT-02.00.00",
					  "parentTreeNodeCode": "SFT-02.00.00",
					  "treeNodeCode": "SFT-02.17.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-02.18.00",
					  "name": "真空泵房",
					  "parentCode": "SFT-02.00.00",
					  "parentTreeNodeCode": "SFT-02.00.00",
					  "treeNodeCode": "SFT-02.18.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-02.19.00",
					  "name": "制氮机房",
					  "parentCode": "SFT-02.00.00",
					  "parentTreeNodeCode": "SFT-02.00.00",
					  "treeNodeCode": "SFT-02.19.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-02.21.00",
					  "name": "化学品仓库",
					  "parentCode": "SFT-02.00.00",
					  "parentTreeNodeCode": "SFT-02.00.00",
					  "treeNodeCode": "SFT-02.21.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-02.20.00",
					  "name": "化学品站房",
					  "parentCode": "SFT-02.00.00",
					  "parentTreeNodeCode": "SFT-02.00.00",
					  "treeNodeCode": "SFT-02.20.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-02.22.00",
					  "name": "气化专业操作间",
					  "parentCode": "SFT-02.00.00",
					  "parentTreeNodeCode": "SFT-02.00.00",
					  "treeNodeCode": "SFT-02.22.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-02.23.00",
					  "name": "槽车间",
					  "parentCode": "SFT-02.00.00",
					  "parentTreeNodeCode": "SFT-02.00.00",
					  "treeNodeCode": "SFT-02.23.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-02.26.00",
					  "name": "蒸发车间",
					  "parentCode": "SFT-02.00.00",
					  "parentTreeNodeCode": "SFT-02.00.00",
					  "treeNodeCode": "SFT-02.26.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-02.25.00",
					  "name": "污泥车间",
					  "parentCode": "SFT-02.00.00",
					  "parentTreeNodeCode": "SFT-02.00.00",
					  "treeNodeCode": "SFT-02.25.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-02.24.00",
					  "name": "硅片投料间",
					  "parentCode": "SFT-02.00.00",
					  "parentTreeNodeCode": "SFT-02.00.00",
					  "treeNodeCode": "SFT-02.24.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-02.28.00",
					  "name": "物化反应池间",
					  "parentCode": "SFT-02.00.00",
					  "parentTreeNodeCode": "SFT-02.00.00",
					  "treeNodeCode": "SFT-02.28.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-02.27.00",
					  "name": "生化反应池间",
					  "parentCode": "SFT-02.00.00",
					  "parentTreeNodeCode": "SFT-02.00.00",
					  "treeNodeCode": "SFT-02.27.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-02.29.00",
					  "name": "废水调节事故池间",
					  "parentCode": "SFT-02.00.00",
					  "parentTreeNodeCode": "SFT-02.00.00",
					  "treeNodeCode": "SFT-02.29.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-02.30.00",
					  "name": "回用水调节事故池间",
					  "parentCode": "SFT-02.00.00",
					  "parentTreeNodeCode": "SFT-02.00.00",
					  "treeNodeCode": "SFT-02.30.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-02.31.00",
					  "name": "废气处理设备间",
					  "parentCode": "SFT-02.00.00",
					  "parentTreeNodeCode": "SFT-02.00.00",
					  "treeNodeCode": "SFT-02.31.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-02.32.00",
					  "name": "液氮储罐区",
					  "parentCode": "SFT-02.00.00",
					  "parentTreeNodeCode": "SFT-02.00.00",
					  "treeNodeCode": "SFT-02.32.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-02.33.00",
					  "name": "电池设备间",
					  "parentCode": "SFT-02.00.00",
					  "parentTreeNodeCode": "SFT-02.00.00",
					  "treeNodeCode": "SFT-02.33.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-02.34.00",
					  "name": "废水在线检测室",
					  "parentCode": "SFT-02.00.00",
					  "parentTreeNodeCode": "SFT-02.00.00",
					  "treeNodeCode": "SFT-02.34.00"
				  }
			  ],
			  "code": "SFT-02.00.00",
			  "name": "后勤服务空间",
			  "parentCode": null,
			  "parentTreeNodeCode": null,
			  "treeNodeCode": "SFT-02.00.00"
		  },
		  {
			  "children": [
				  {
					  "children": [],
					  "code": "SFT-15.03.00",
					  "name": "图书馆陈列室",
					  "parentCode": "SFT-15.00.00",
					  "parentTreeNodeCode": "SFT-15.00.00",
					  "treeNodeCode": "SFT-15.03.00"
				  },
				  {
					  "children": [
						  {
							  "children": [],
							  "code": "SFT-15.02.03",
							  "name": "珍善本、舆图阅览室",
							  "parentCode": "SFT-15.02.00",
							  "parentTreeNodeCode": "SFT-15.02.00",
							  "treeNodeCode": "SFT-15.02.03"
						  },
						  {
							  "children": [],
							  "code": "SFT-15.02.06",
							  "name": "期刊阅览室",
							  "parentCode": "SFT-15.02.00",
							  "parentTreeNodeCode": "SFT-15.02.00",
							  "treeNodeCode": "SFT-15.02.06"
						  },
						  {
							  "children": [],
							  "code": "SFT-15.02.02",
							  "name": "老年阅览室",
							  "parentCode": "SFT-15.02.00",
							  "parentTreeNodeCode": "SFT-15.02.00",
							  "treeNodeCode": "SFT-15.02.02"
						  },
						  {
							  "children": [],
							  "code": "SFT-15.02.04",
							  "name": "青少年阅览室",
							  "parentCode": "SFT-15.02.00",
							  "parentTreeNodeCode": "SFT-15.02.00",
							  "treeNodeCode": "SFT-15.02.04"
						  },
						  {
							  "children": [],
							  "code": "SFT-15.02.05",
							  "name": "多媒体阅览室",
							  "parentCode": "SFT-15.02.00",
							  "parentTreeNodeCode": "SFT-15.02.00",
							  "treeNodeCode": "SFT-15.02.05"
						  },
						  {
							  "children": [],
							  "code": "SFT-15.02.01",
							  "name": "一般阅览室",
							  "parentCode": "SFT-15.02.00",
							  "parentTreeNodeCode": "SFT-15.02.00",
							  "treeNodeCode": "SFT-15.02.01"
						  }
					  ],
					  "code": "SFT-15.02.00",
					  "name": "阅览室",
					  "parentCode": "SFT-15.00.00",
					  "parentTreeNodeCode": "SFT-15.00.00",
					  "treeNodeCode": "SFT-15.02.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-15.01.00",
					  "name": "图书馆架藏",
					  "parentCode": "SFT-15.00.00",
					  "parentTreeNodeCode": "SFT-15.00.00",
					  "treeNodeCode": "SFT-15.01.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-15.04.00",
					  "name": "出纳厅",
					  "parentCode": "SFT-15.00.00",
					  "parentTreeNodeCode": "SFT-15.00.00",
					  "treeNodeCode": "SFT-15.04.00"
				  },
				  {
					  "children": [
						  {
							  "children": [],
							  "code": "SFT-15.05.02",
							  "name": "编目室",
							  "parentCode": "SFT-15.05.00",
							  "parentTreeNodeCode": "SFT-15.05.00",
							  "treeNodeCode": "SFT-15.05.02"
						  },
						  {
							  "children": [],
							  "code": "SFT-15.05.03",
							  "name": "修缮室",
							  "parentCode": "SFT-15.05.00",
							  "parentTreeNodeCode": "SFT-15.05.00",
							  "treeNodeCode": "SFT-15.05.03"
						  },
						  {
							  "children": [],
							  "code": "SFT-15.05.01",
							  "name": "装裱室",
							  "parentCode": "SFT-15.05.00",
							  "parentTreeNodeCode": "SFT-15.05.00",
							  "treeNodeCode": "SFT-15.05.01"
						  }
					  ],
					  "code": "SFT-15.05.00",
					  "name": "工作间",
					  "parentCode": "SFT-15.00.00",
					  "parentTreeNodeCode": "SFT-15.00.00",
					  "treeNodeCode": "SFT-15.05.00"
				  }
			  ],
			  "code": "SFT-15.00.00",
			  "name": "图书馆空间",
			  "parentCode": null,
			  "parentTreeNodeCode": null,
			  "treeNodeCode": "SFT-15.00.00"
		  },
		  {
			  "children": [
				  {
					  "children": [
						  {
							  "children": [],
							  "code": "SFT-10.03.02",
							  "name": "教师办公室",
							  "parentCode": "SFT-10.03.00",
							  "parentTreeNodeCode": "SFT-10.03.00",
							  "treeNodeCode": "SFT-10.03.02"
						  },
						  {
							  "children": [],
							  "code": "SFT-10.03.01",
							  "name": "教具室",
							  "parentCode": "SFT-10.03.00",
							  "parentTreeNodeCode": "SFT-10.03.00",
							  "treeNodeCode": "SFT-10.03.01"
						  },
						  {
							  "children": [],
							  "code": "SFT-10.03.03",
							  "name": "准备室",
							  "parentCode": "SFT-10.03.00",
							  "parentTreeNodeCode": "SFT-10.03.00",
							  "treeNodeCode": "SFT-10.03.03"
						  }
					  ],
					  "code": "SFT-10.03.00",
					  "name": "教师办公用房",
					  "parentCode": "SFT-10.00.00",
					  "parentTreeNodeCode": "SFT-10.00.00",
					  "treeNodeCode": "SFT-10.03.00"
				  },
				  {
					  "children": [
						  {
							  "children": [],
							  "code": "SFT-10.01.01",
							  "name": "普通教室",
							  "parentCode": "SFT-10.01.00",
							  "parentTreeNodeCode": "SFT-10.01.00",
							  "treeNodeCode": "SFT-10.01.01"
						  },
						  {
							  "children": [],
							  "code": "SFT-10.01.02",
							  "name": "合班教室",
							  "parentCode": "SFT-10.01.00",
							  "parentTreeNodeCode": "SFT-10.01.00",
							  "treeNodeCode": "SFT-10.01.02"
						  },
						  {
							  "children": [],
							  "code": "SFT-10.01.05",
							  "name": "计算机教室",
							  "parentCode": "SFT-10.01.00",
							  "parentTreeNodeCode": "SFT-10.01.00",
							  "treeNodeCode": "SFT-10.01.05"
						  },
						  {
							  "children": [],
							  "code": "SFT-10.01.07",
							  "name": "研讨室",
							  "parentCode": "SFT-10.01.00",
							  "parentTreeNodeCode": "SFT-10.01.00",
							  "treeNodeCode": "SFT-10.01.07"
						  },
						  {
							  "children": [],
							  "code": "SFT-10.01.06",
							  "name": "礼堂/讲堂",
							  "parentCode": "SFT-10.01.00",
							  "parentTreeNodeCode": "SFT-10.01.00",
							  "treeNodeCode": "SFT-10.01.06"
						  },
						  {
							  "children": [],
							  "code": "SFT-10.01.03",
							  "name": "专用教室",
							  "parentCode": "SFT-10.01.00",
							  "parentTreeNodeCode": "SFT-10.01.00",
							  "treeNodeCode": "SFT-10.01.03"
						  },
						  {
							  "children": [],
							  "code": "SFT-10.01.04",
							  "name": "实验室",
							  "parentCode": "SFT-10.01.00",
							  "parentTreeNodeCode": "SFT-10.01.00",
							  "treeNodeCode": "SFT-10.01.04"
						  }
					  ],
					  "code": "SFT-10.01.00",
					  "name": "教室",
					  "parentCode": "SFT-10.00.00",
					  "parentTreeNodeCode": "SFT-10.00.00",
					  "treeNodeCode": "SFT-10.01.00"
				  },
				  {
					  "children": [
						  {
							  "children": [],
							  "code": "SFT-10.02.04",
							  "name": "教工活动室",
							  "parentCode": "SFT-10.02.00",
							  "parentTreeNodeCode": "SFT-10.02.00",
							  "treeNodeCode": "SFT-10.02.04"
						  },
						  {
							  "children": [],
							  "code": "SFT-10.02.01",
							  "name": "教务处",
							  "parentCode": "SFT-10.02.00",
							  "parentTreeNodeCode": "SFT-10.02.00",
							  "treeNodeCode": "SFT-10.02.01"
						  },
						  {
							  "children": [],
							  "code": "SFT-10.02.02",
							  "name": "教研室",
							  "parentCode": "SFT-10.02.00",
							  "parentTreeNodeCode": "SFT-10.02.00",
							  "treeNodeCode": "SFT-10.02.02"
						  },
						  {
							  "children": [],
							  "code": "SFT-10.02.03",
							  "name": "校长办公室",
							  "parentCode": "SFT-10.02.00",
							  "parentTreeNodeCode": "SFT-10.02.00",
							  "treeNodeCode": "SFT-10.02.03"
						  },
						  {
							  "children": [],
							  "code": "SFT-10.02.05",
							  "name": "党员活动室",
							  "parentCode": "SFT-10.02.00",
							  "parentTreeNodeCode": "SFT-10.02.00",
							  "treeNodeCode": "SFT-10.02.05"
						  }
					  ],
					  "code": "SFT-10.02.00",
					  "name": "教学管理用房",
					  "parentCode": "SFT-10.00.00",
					  "parentTreeNodeCode": "SFT-10.00.00",
					  "treeNodeCode": "SFT-10.02.00"
				  },
				  {
					  "children": [
						  {
							  "children": [],
							  "code": "SFT-10.04.02",
							  "name": "风雨操场",
							  "parentCode": "SFT-10.04.00",
							  "parentTreeNodeCode": "SFT-10.04.00",
							  "treeNodeCode": "SFT-10.04.02"
						  },
						  {
							  "children": [],
							  "code": "SFT-10.04.01",
							  "name": "操场",
							  "parentCode": "SFT-10.04.00",
							  "parentTreeNodeCode": "SFT-10.04.00",
							  "treeNodeCode": "SFT-10.04.01"
						  }
					  ],
					  "code": "SFT-10.04.00",
					  "name": "体育活动空间",
					  "parentCode": "SFT-10.00.00",
					  "parentTreeNodeCode": "SFT-10.00.00",
					  "treeNodeCode": "SFT-10.04.00"
				  }
			  ],
			  "code": "SFT-10.00.00",
			  "name": "教育培训空间",
			  "parentCode": null,
			  "parentTreeNodeCode": null,
			  "treeNodeCode": "SFT-10.00.00"
		  },
		  {
			  "children": [
				  {
					  "children": [],
					  "code": "SFT-16.08.00",
					  "name": "茶水间",
					  "parentCode": "SFT-16.00.00",
					  "parentTreeNodeCode": "SFT-16.00.00",
					  "treeNodeCode": "SFT-16.08.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-16.09.00",
					  "name": "厨房空间",
					  "parentCode": "SFT-16.00.00",
					  "parentTreeNodeCode": "SFT-16.00.00",
					  "treeNodeCode": "SFT-16.09.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-16.02.00",
					  "name": "西餐厅",
					  "parentCode": "SFT-16.00.00",
					  "parentTreeNodeCode": "SFT-16.00.00",
					  "treeNodeCode": "SFT-16.02.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-16.06.00",
					  "name": "酒吧",
					  "parentCode": "SFT-16.00.00",
					  "parentTreeNodeCode": "SFT-16.00.00",
					  "treeNodeCode": "SFT-16.06.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-16.03.00",
					  "name": "宴会厅",
					  "parentCode": "SFT-16.00.00",
					  "parentTreeNodeCode": "SFT-16.00.00",
					  "treeNodeCode": "SFT-16.03.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-16.14.00",
					  "name": "家用餐厅",
					  "parentCode": "SFT-16.00.00",
					  "parentTreeNodeCode": "SFT-16.00.00",
					  "treeNodeCode": "SFT-16.14.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-16.12.00",
					  "name": "员工餐厅",
					  "parentCode": "SFT-16.00.00",
					  "parentTreeNodeCode": "SFT-16.00.00",
					  "treeNodeCode": "SFT-16.12.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-16.05.00",
					  "name": "美食广场",
					  "parentCode": "SFT-16.00.00",
					  "parentTreeNodeCode": "SFT-16.00.00",
					  "treeNodeCode": "SFT-16.05.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-16.04.00",
					  "name": "就餐区",
					  "parentCode": "SFT-16.00.00",
					  "parentTreeNodeCode": "SFT-16.00.00",
					  "treeNodeCode": "SFT-16.04.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-16.07.00",
					  "name": "咖啡厅",
					  "parentCode": "SFT-16.00.00",
					  "parentTreeNodeCode": "SFT-16.00.00",
					  "treeNodeCode": "SFT-16.07.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-16.10.00",
					  "name": "冷藏室",
					  "parentCode": "SFT-16.00.00",
					  "parentTreeNodeCode": "SFT-16.00.00",
					  "treeNodeCode": "SFT-16.10.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-16.01.00",
					  "name": "中餐厅",
					  "parentCode": "SFT-16.00.00",
					  "parentTreeNodeCode": "SFT-16.00.00",
					  "treeNodeCode": "SFT-16.01.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-16.13.00",
					  "name": "家用厨房",
					  "parentCode": "SFT-16.00.00",
					  "parentTreeNodeCode": "SFT-16.00.00",
					  "treeNodeCode": "SFT-16.13.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-16.11.00",
					  "name": "冷冻室",
					  "parentCode": "SFT-16.00.00",
					  "parentTreeNodeCode": "SFT-16.00.00",
					  "treeNodeCode": "SFT-16.11.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-16.15.00",
					  "name": "备餐间",
					  "parentCode": "SFT-16.00.00",
					  "parentTreeNodeCode": "SFT-16.00.00",
					  "treeNodeCode": "SFT-16.15.00"
				  }
			  ],
			  "code": "SFT-16.00.00",
			  "name": "餐饮类空间",
			  "parentCode": null,
			  "parentTreeNodeCode": null,
			  "treeNodeCode": "SFT-16.00.00"
		  },
		  {
			  "children": [
				  {
					  "children": [
						  {
							  "children": [],
							  "code": "SFT-01.07.05",
							  "name": "更衣室",
							  "parentCode": "SFT-01.07.00",
							  "parentTreeNodeCode": "SFT-01.07.00",
							  "treeNodeCode": "SFT-01.07.05"
						  },
						  {
							  "children": [],
							  "code": "SFT-01.07.04",
							  "name": "儿童活动室",
							  "parentCode": "SFT-01.07.00",
							  "parentTreeNodeCode": "SFT-01.07.00",
							  "treeNodeCode": "SFT-01.07.04"
						  },
						  {
							  "children": [],
							  "code": "SFT-01.07.03",
							  "name": "母婴室",
							  "parentCode": "SFT-01.07.00",
							  "parentTreeNodeCode": "SFT-01.07.00",
							  "treeNodeCode": "SFT-01.07.03"
						  },
						  {
							  "children": [],
							  "code": "SFT-01.07.02",
							  "name": "休息室",
							  "parentCode": "SFT-01.07.00",
							  "parentTreeNodeCode": "SFT-01.07.00",
							  "treeNodeCode": "SFT-01.07.02"
						  },
						  {
							  "children": [],
							  "code": "SFT-01.07.01",
							  "name": "休息区",
							  "parentCode": "SFT-01.07.00",
							  "parentTreeNodeCode": "SFT-01.07.00",
							  "treeNodeCode": "SFT-01.07.01"
						  }
					  ],
					  "code": "SFT-01.07.00",
					  "name": "休息空间",
					  "parentCode": "SFT-01.00.00",
					  "parentTreeNodeCode": "SFT-01.00.00",
					  "treeNodeCode": "SFT-01.07.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-01.05.00",
					  "name": "挑空",
					  "parentCode": "SFT-01.00.00",
					  "parentTreeNodeCode": "SFT-01.00.00",
					  "treeNodeCode": "SFT-01.05.00"
				  },
				  {
					  "children": [
						  {
							  "children": [],
							  "code": "SFT-01.06.06",
							  "name": "家用卫生间",
							  "parentCode": "SFT-01.06.00",
							  "parentTreeNodeCode": "SFT-01.06.00",
							  "treeNodeCode": "SFT-01.06.06"
						  },
						  {
							  "children": [],
							  "code": "SFT-01.06.05",
							  "name": "中性卫生间",
							  "parentCode": "SFT-01.06.00",
							  "parentTreeNodeCode": "SFT-01.06.00",
							  "treeNodeCode": "SFT-01.06.05"
						  },
						  {
							  "children": [],
							  "code": "SFT-01.06.02",
							  "name": "女卫生间",
							  "parentCode": "SFT-01.06.00",
							  "parentTreeNodeCode": "SFT-01.06.00",
							  "treeNodeCode": "SFT-01.06.02"
						  },
						  {
							  "children": [],
							  "code": "SFT-01.06.03",
							  "name": "无障碍卫生间",
							  "parentCode": "SFT-01.06.00",
							  "parentTreeNodeCode": "SFT-01.06.00",
							  "treeNodeCode": "SFT-01.06.03"
						  },
						  {
							  "children": [],
							  "code": "SFT-01.06.01",
							  "name": "男卫生间",
							  "parentCode": "SFT-01.06.00",
							  "parentTreeNodeCode": "SFT-01.06.00",
							  "treeNodeCode": "SFT-01.06.01"
						  },
						  {
							  "children": [],
							  "code": "SFT-01.06.04",
							  "name": "洗手区",
							  "parentCode": "SFT-01.06.00",
							  "parentTreeNodeCode": "SFT-01.06.00",
							  "treeNodeCode": "SFT-01.06.04"
						  }
					  ],
					  "code": "SFT-01.06.00",
					  "name": "卫生间",
					  "parentCode": "SFT-01.00.00",
					  "parentTreeNodeCode": "SFT-01.00.00",
					  "treeNodeCode": "SFT-01.06.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-01.10.00",
					  "name": "保安岗",
					  "parentCode": "SFT-01.00.00",
					  "parentTreeNodeCode": "SFT-01.00.00",
					  "treeNodeCode": "SFT-01.10.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-01.01.00",
					  "name": "大厅",
					  "parentCode": "SFT-01.00.00",
					  "parentTreeNodeCode": "SFT-01.00.00",
					  "treeNodeCode": "SFT-01.01.00"
				  },
				  {
					  "children": [
						  {
							  "children": [],
							  "code": "SFT-01.12.03",
							  "name": "中性淋浴室",
							  "parentCode": "SFT-01.12.00",
							  "parentTreeNodeCode": "SFT-01.12.00",
							  "treeNodeCode": "SFT-01.12.03"
						  },
						  {
							  "children": [],
							  "code": "SFT-01.12.02",
							  "name": "女淋浴室",
							  "parentCode": "SFT-01.12.00",
							  "parentTreeNodeCode": "SFT-01.12.00",
							  "treeNodeCode": "SFT-01.12.02"
						  },
						  {
							  "children": [],
							  "code": "SFT-01.12.04",
							  "name": "家用浴室",
							  "parentCode": "SFT-01.12.00",
							  "parentTreeNodeCode": "SFT-01.12.00",
							  "treeNodeCode": "SFT-01.12.04"
						  },
						  {
							  "children": [],
							  "code": "SFT-01.12.01",
							  "name": "男淋浴室",
							  "parentCode": "SFT-01.12.00",
							  "parentTreeNodeCode": "SFT-01.12.00",
							  "treeNodeCode": "SFT-01.12.01"
						  }
					  ],
					  "code": "SFT-01.12.00",
					  "name": "淋浴室",
					  "parentCode": "SFT-01.00.00",
					  "parentTreeNodeCode": "SFT-01.00.00",
					  "treeNodeCode": "SFT-01.12.00"
				  },
				  {
					  "children": [
						  {
							  "children": [],
							  "code": "SFT-01.03.05",
							  "name": "值班室",
							  "parentCode": "SFT-01.03.00",
							  "parentTreeNodeCode": "SFT-01.03.00",
							  "treeNodeCode": "SFT-01.03.05"
						  },
						  {
							  "children": [],
							  "code": "SFT-01.03.01",
							  "name": "接待中心",
							  "parentCode": "SFT-01.03.00",
							  "parentTreeNodeCode": "SFT-01.03.00",
							  "treeNodeCode": "SFT-01.03.01"
						  },
						  {
							  "children": [],
							  "code": "SFT-01.03.03",
							  "name": "客户服务中心",
							  "parentCode": "SFT-01.03.00",
							  "parentTreeNodeCode": "SFT-01.03.00",
							  "treeNodeCode": "SFT-01.03.03"
						  },
						  {
							  "children": [],
							  "code": "SFT-01.03.02",
							  "name": "咨询台",
							  "parentCode": "SFT-01.03.00",
							  "parentTreeNodeCode": "SFT-01.03.00",
							  "treeNodeCode": "SFT-01.03.02"
						  },
						  {
							  "children": [],
							  "code": "SFT-01.03.04",
							  "name": "接待室",
							  "parentCode": "SFT-01.03.00",
							  "parentTreeNodeCode": "SFT-01.03.00",
							  "treeNodeCode": "SFT-01.03.04"
						  }
					  ],
					  "code": "SFT-01.03.00",
					  "name": "接待服务空间",
					  "parentCode": "SFT-01.00.00",
					  "parentTreeNodeCode": "SFT-01.00.00",
					  "treeNodeCode": "SFT-01.03.00"
				  },
				  {
					  "children": [
						  {
							  "children": [],
							  "code": "SFT-01.09.06",
							  "name": "行李寄存处",
							  "parentCode": "SFT-01.09.00",
							  "parentTreeNodeCode": "SFT-01.09.00",
							  "treeNodeCode": "SFT-01.09.06"
						  },
						  {
							  "children": [],
							  "code": "SFT-01.09.01",
							  "name": "仓库",
							  "parentCode": "SFT-01.09.00",
							  "parentTreeNodeCode": "SFT-01.09.00",
							  "treeNodeCode": "SFT-01.09.01"
						  },
						  {
							  "children": [],
							  "code": "SFT-01.09.04",
							  "name": "储藏室",
							  "parentCode": "SFT-01.09.00",
							  "parentTreeNodeCode": "SFT-01.09.00",
							  "treeNodeCode": "SFT-01.09.04"
						  },
						  {
							  "children": [],
							  "code": "SFT-01.09.05",
							  "name": "衣帽寄存处",
							  "parentCode": "SFT-01.09.00",
							  "parentTreeNodeCode": "SFT-01.09.00",
							  "treeNodeCode": "SFT-01.09.05"
						  },
						  {
							  "children": [],
							  "code": "SFT-01.09.03",
							  "name": "装卸区",
							  "parentCode": "SFT-01.09.00",
							  "parentTreeNodeCode": "SFT-01.09.00",
							  "treeNodeCode": "SFT-01.09.03"
						  },
						  {
							  "children": [],
							  "code": "SFT-01.09.07",
							  "name": "物流服务站点",
							  "parentCode": "SFT-01.09.00",
							  "parentTreeNodeCode": "SFT-01.09.00",
							  "treeNodeCode": "SFT-01.09.07"
						  },
						  {
							  "children": [],
							  "code": "SFT-01.09.08",
							  "name": "套内储藏空间",
							  "parentCode": "SFT-01.09.00",
							  "parentTreeNodeCode": "SFT-01.09.00",
							  "treeNodeCode": "SFT-01.09.08"
						  },
						  {
							  "children": [],
							  "code": "SFT-01.09.02",
							  "name": "物业仓库",
							  "parentCode": "SFT-01.09.00",
							  "parentTreeNodeCode": "SFT-01.09.00",
							  "treeNodeCode": "SFT-01.09.02"
						  },
						  {
							  "children": [],
							  "code": "SFT-01.09.09",
							  "name": "耗材库",
							  "parentCode": "SFT-01.09.00",
							  "parentTreeNodeCode": "SFT-01.09.00",
							  "treeNodeCode": "SFT-01.09.09"
						  },
						  {
							  "children": [],
							  "code": "SFT-01.09.10",
							  "name": "被服间",
							  "parentCode": "SFT-01.09.00",
							  "parentTreeNodeCode": "SFT-01.09.00",
							  "treeNodeCode": "SFT-01.09.10"
						  },
						  {
							  "children": [],
							  "code": "SFT-01.09.11",
							  "name": "暂存间",
							  "parentCode": "SFT-01.09.00",
							  "parentTreeNodeCode": "SFT-01.09.00",
							  "treeNodeCode": "SFT-01.09.11"
						  }
					  ],
					  "code": "SFT-01.09.00",
					  "name": "仓储空间",
					  "parentCode": "SFT-01.00.00",
					  "parentTreeNodeCode": "SFT-01.00.00",
					  "treeNodeCode": "SFT-01.09.00"
				  },
				  {
					  "children": [
						  {
							  "children": [],
							  "code": "SFT-01.08.07",
							  "name": "露台",
							  "parentCode": "SFT-01.08.00",
							  "parentTreeNodeCode": "SFT-01.08.00",
							  "treeNodeCode": "SFT-01.08.07"
						  },
						  {
							  "children": [],
							  "code": "SFT-01.08.03",
							  "name": "屋顶花园",
							  "parentCode": "SFT-01.08.00",
							  "parentTreeNodeCode": "SFT-01.08.00",
							  "treeNodeCode": "SFT-01.08.03"
						  },
						  {
							  "children": [],
							  "code": "SFT-01.08.01",
							  "name": "屋顶",
							  "parentCode": "SFT-01.08.00",
							  "parentTreeNodeCode": "SFT-01.08.00",
							  "treeNodeCode": "SFT-01.08.01"
						  },
						  {
							  "children": [],
							  "code": "SFT-01.08.09",
							  "name": "雨蓬",
							  "parentCode": "SFT-01.08.00",
							  "parentTreeNodeCode": "SFT-01.08.00",
							  "treeNodeCode": "SFT-01.08.09"
						  },
						  {
							  "children": [],
							  "code": "SFT-01.08.08",
							  "name": "阳台",
							  "parentCode": "SFT-01.08.00",
							  "parentTreeNodeCode": "SFT-01.08.00",
							  "treeNodeCode": "SFT-01.08.08"
						  },
						  {
							  "children": [],
							  "code": "SFT-01.08.04",
							  "name": "外广场",
							  "parentCode": "SFT-01.08.00",
							  "parentTreeNodeCode": "SFT-01.08.00",
							  "treeNodeCode": "SFT-01.08.04"
						  },
						  {
							  "children": [],
							  "code": "SFT-01.08.02",
							  "name": "休闲平台",
							  "parentCode": "SFT-01.08.00",
							  "parentTreeNodeCode": "SFT-01.08.00",
							  "treeNodeCode": "SFT-01.08.02"
						  },
						  {
							  "children": [],
							  "code": "SFT-01.08.05",
							  "name": "绿化景观",
							  "parentCode": "SFT-01.08.00",
							  "parentTreeNodeCode": "SFT-01.08.00",
							  "treeNodeCode": "SFT-01.08.05"
						  },
						  {
							  "children": [],
							  "code": "SFT-01.08.10",
							  "name": "消防救援场地",
							  "parentCode": "SFT-01.08.00",
							  "parentTreeNodeCode": "SFT-01.08.00",
							  "treeNodeCode": "SFT-01.08.10"
						  }
					  ],
					  "code": "SFT-01.08.00",
					  "name": "半开放区域",
					  "parentCode": "SFT-01.00.00",
					  "parentTreeNodeCode": "SFT-01.00.00",
					  "treeNodeCode": "SFT-01.08.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-01.02.00",
					  "name": "中庭",
					  "parentCode": "SFT-01.00.00",
					  "parentTreeNodeCode": "SFT-01.00.00",
					  "treeNodeCode": "SFT-01.02.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-01.11.00",
					  "name": "吸烟室",
					  "parentCode": "SFT-01.00.00",
					  "parentTreeNodeCode": "SFT-01.00.00",
					  "treeNodeCode": "SFT-01.11.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-01.13.00",
					  "name": "风淋室",
					  "parentCode": "SFT-01.00.00",
					  "parentTreeNodeCode": "SFT-01.00.00",
					  "treeNodeCode": "SFT-01.13.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-01.14.00",
					  "name": "作业平台",
					  "parentCode": "SFT-01.00.00",
					  "parentTreeNodeCode": "SFT-01.00.00",
					  "treeNodeCode": "SFT-01.14.00"
				  }
			  ],
			  "code": "SFT-01.00.00",
			  "name": "建筑附属功能",
			  "parentCode": null,
			  "parentTreeNodeCode": null,
			  "treeNodeCode": "SFT-01.00.00"
		  },
		  {
			  "children": [
				  {
					  "children": [
						  {
							  "children": [],
							  "code": "SFT-14.07.03",
							  "name": "摄影工作室",
							  "parentCode": "SFT-14.07.00",
							  "parentTreeNodeCode": "SFT-14.07.00",
							  "treeNodeCode": "SFT-14.07.03"
						  },
						  {
							  "children": [],
							  "code": "SFT-14.07.02",
							  "name": "艺术家工作室",
							  "parentCode": "SFT-14.07.00",
							  "parentTreeNodeCode": "SFT-14.07.00",
							  "treeNodeCode": "SFT-14.07.02"
						  },
						  {
							  "children": [],
							  "code": "SFT-14.07.04",
							  "name": "媒体制作",
							  "parentCode": "SFT-14.07.00",
							  "parentTreeNodeCode": "SFT-14.07.00",
							  "treeNodeCode": "SFT-14.07.04"
						  },
						  {
							  "children": [],
							  "code": "SFT-14.07.01",
							  "name": "录音室",
							  "parentCode": "SFT-14.07.00",
							  "parentTreeNodeCode": "SFT-14.07.00",
							  "treeNodeCode": "SFT-14.07.01"
						  }
					  ],
					  "code": "SFT-14.07.00",
					  "name": "创意空间",
					  "parentCode": "SFT-14.00.00",
					  "parentTreeNodeCode": "SFT-14.00.00",
					  "treeNodeCode": "SFT-14.07.00"
				  },
				  {
					  "children": [
						  {
							  "children": [],
							  "code": "SFT-14.06.01",
							  "name": "博物馆画廊",
							  "parentCode": "SFT-14.06.00",
							  "parentTreeNodeCode": "SFT-14.06.00",
							  "treeNodeCode": "SFT-14.06.01"
						  },
						  {
							  "children": [],
							  "code": "SFT-14.06.02",
							  "name": "博物馆陈列室",
							  "parentCode": "SFT-14.06.00",
							  "parentTreeNodeCode": "SFT-14.06.00",
							  "treeNodeCode": "SFT-14.06.02"
						  }
					  ],
					  "code": "SFT-14.06.00",
					  "name": "博物馆空间",
					  "parentCode": "SFT-14.00.00",
					  "parentTreeNodeCode": "SFT-14.00.00",
					  "treeNodeCode": "SFT-14.06.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-14.01.00",
					  "name": "露天剧场",
					  "parentCode": "SFT-14.00.00",
					  "parentTreeNodeCode": "SFT-14.00.00",
					  "treeNodeCode": "SFT-14.01.00"
				  },
				  {
					  "children": [
						  {
							  "children": [],
							  "code": "SFT-14.03.02",
							  "name": "观众包厢",
							  "parentCode": "SFT-14.03.00",
							  "parentTreeNodeCode": "SFT-14.03.00",
							  "treeNodeCode": "SFT-14.03.02"
						  },
						  {
							  "children": [],
							  "code": "SFT-14.03.01",
							  "name": "观众席空间",
							  "parentCode": "SFT-14.03.00",
							  "parentTreeNodeCode": "SFT-14.03.00",
							  "treeNodeCode": "SFT-14.03.01"
						  }
					  ],
					  "code": "SFT-14.03.00",
					  "name": "观众空间",
					  "parentCode": "SFT-14.00.00",
					  "parentTreeNodeCode": "SFT-14.00.00",
					  "treeNodeCode": "SFT-14.03.00"
				  },
				  {
					  "children": [
						  {
							  "children": [],
							  "code": "SFT-14.04.02",
							  "name": "检修通道",
							  "parentCode": "SFT-14.04.00",
							  "parentTreeNodeCode": "SFT-14.04.00",
							  "treeNodeCode": "SFT-14.04.02"
						  },
						  {
							  "children": [],
							  "code": "SFT-14.04.03",
							  "name": "舞台侧翼",
							  "parentCode": "SFT-14.04.00",
							  "parentTreeNodeCode": "SFT-14.04.00",
							  "treeNodeCode": "SFT-14.04.03"
						  },
						  {
							  "children": [],
							  "code": "SFT-14.04.06",
							  "name": "候场区",
							  "parentCode": "SFT-14.04.00",
							  "parentTreeNodeCode": "SFT-14.04.00",
							  "treeNodeCode": "SFT-14.04.06"
						  },
						  {
							  "children": [],
							  "code": "SFT-14.04.01",
							  "name": "放映室",
							  "parentCode": "SFT-14.04.00",
							  "parentTreeNodeCode": "SFT-14.04.00",
							  "treeNodeCode": "SFT-14.04.01"
						  },
						  {
							  "children": [],
							  "code": "SFT-14.04.04",
							  "name": "电影屏幕空间",
							  "parentCode": "SFT-14.04.00",
							  "parentTreeNodeCode": "SFT-14.04.00",
							  "treeNodeCode": "SFT-14.04.04"
						  },
						  {
							  "children": [],
							  "code": "SFT-14.04.05",
							  "name": "化妆间",
							  "parentCode": "SFT-14.04.00",
							  "parentTreeNodeCode": "SFT-14.04.00",
							  "treeNodeCode": "SFT-14.04.05"
						  }
					  ],
					  "code": "SFT-14.04.00",
					  "name": "后台区",
					  "parentCode": "SFT-14.00.00",
					  "parentTreeNodeCode": "SFT-14.00.00",
					  "treeNodeCode": "SFT-14.04.00"
				  },
				  {
					  "children": [
						  {
							  "children": [],
							  "code": "SFT-14.05.03",
							  "name": "观赏园",
							  "parentCode": "SFT-14.05.00",
							  "parentTreeNodeCode": "SFT-14.05.00",
							  "treeNodeCode": "SFT-14.05.03"
						  },
						  {
							  "children": [],
							  "code": "SFT-14.05.01",
							  "name": "展览画廊",
							  "parentCode": "SFT-14.05.00",
							  "parentTreeNodeCode": "SFT-14.05.00",
							  "treeNodeCode": "SFT-14.05.01"
						  },
						  {
							  "children": [],
							  "code": "SFT-14.05.02",
							  "name": "雕塑园",
							  "parentCode": "SFT-14.05.00",
							  "parentTreeNodeCode": "SFT-14.05.00",
							  "treeNodeCode": "SFT-14.05.02"
						  },
						  {
							  "children": [],
							  "code": "SFT-14.05.04",
							  "name": "观景台",
							  "parentCode": "SFT-14.05.00",
							  "parentTreeNodeCode": "SFT-14.05.00",
							  "treeNodeCode": "SFT-14.05.04"
						  }
					  ],
					  "code": "SFT-14.05.00",
					  "name": "展览空间",
					  "parentCode": "SFT-14.00.00",
					  "parentTreeNodeCode": "SFT-14.00.00",
					  "treeNodeCode": "SFT-14.05.00"
				  },
				  {
					  "children": [
						  {
							  "children": [],
							  "code": "SFT-14.02.01",
							  "name": "舞台",
							  "parentCode": "SFT-14.02.00",
							  "parentTreeNodeCode": "SFT-14.02.00",
							  "treeNodeCode": "SFT-14.02.01"
						  },
						  {
							  "children": [],
							  "code": "SFT-14.02.03",
							  "name": "排练空间",
							  "parentCode": "SFT-14.02.00",
							  "parentTreeNodeCode": "SFT-14.02.00",
							  "treeNodeCode": "SFT-14.02.03"
						  },
						  {
							  "children": [],
							  "code": "SFT-14.02.04",
							  "name": "演艺厅",
							  "parentCode": "SFT-14.02.00",
							  "parentTreeNodeCode": "SFT-14.02.00",
							  "treeNodeCode": "SFT-14.02.04"
						  },
						  {
							  "children": [],
							  "code": "SFT-14.02.02",
							  "name": "乐池",
							  "parentCode": "SFT-14.02.00",
							  "parentTreeNodeCode": "SFT-14.02.00",
							  "treeNodeCode": "SFT-14.02.02"
						  }
					  ],
					  "code": "SFT-14.02.00",
					  "name": "一般表演空间",
					  "parentCode": "SFT-14.00.00",
					  "parentTreeNodeCode": "SFT-14.00.00",
					  "treeNodeCode": "SFT-14.02.00"
				  }
			  ],
			  "code": "SFT-14.00.00",
			  "name": "文化博览空间",
			  "parentCode": null,
			  "parentTreeNodeCode": null,
			  "treeNodeCode": "SFT-14.00.00"
		  },
		  {
			  "children": [
				  {
					  "children": [],
					  "code": "SFT-05.04.00",
					  "name": "物资库",
					  "parentCode": "SFT-05.00.00",
					  "parentTreeNodeCode": "SFT-05.00.00",
					  "treeNodeCode": "SFT-05.04.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-05.08.00",
					  "name": "滤毒室",
					  "parentCode": "SFT-05.00.00",
					  "parentTreeNodeCode": "SFT-05.00.00",
					  "treeNodeCode": "SFT-05.08.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-05.03.00",
					  "name": "避难通道",
					  "parentCode": "SFT-05.00.00",
					  "parentTreeNodeCode": "SFT-05.00.00",
					  "treeNodeCode": "SFT-05.03.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-05.06.00",
					  "name": "医疗救护站",
					  "parentCode": "SFT-05.00.00",
					  "parentTreeNodeCode": "SFT-05.00.00",
					  "treeNodeCode": "SFT-05.06.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-05.02.00",
					  "name": "避难层",
					  "parentCode": "SFT-05.00.00",
					  "parentTreeNodeCode": "SFT-05.00.00",
					  "treeNodeCode": "SFT-05.02.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-05.07.00",
					  "name": "集气室",
					  "parentCode": "SFT-05.00.00",
					  "parentTreeNodeCode": "SFT-05.00.00",
					  "treeNodeCode": "SFT-05.07.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-05.01.00",
					  "name": "避难空间",
					  "parentCode": "SFT-05.00.00",
					  "parentTreeNodeCode": "SFT-05.00.00",
					  "treeNodeCode": "SFT-05.01.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-05.05.00",
					  "name": "前室",
					  "parentCode": "SFT-05.00.00",
					  "parentTreeNodeCode": "SFT-05.00.00",
					  "treeNodeCode": "SFT-05.05.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-05.09.00",
					  "name": "除尘室",
					  "parentCode": "SFT-05.00.00",
					  "parentTreeNodeCode": "SFT-05.00.00",
					  "treeNodeCode": "SFT-05.09.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-05.11.00",
					  "name": "防化值班室",
					  "parentCode": "SFT-05.00.00",
					  "parentTreeNodeCode": "SFT-05.00.00",
					  "treeNodeCode": "SFT-05.11.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-05.10.00",
					  "name": "扩散室",
					  "parentCode": "SFT-05.00.00",
					  "parentTreeNodeCode": "SFT-05.00.00",
					  "treeNodeCode": "SFT-05.10.00"
				  }
			  ],
			  "code": "SFT-05.00.00",
			  "name": "人防避难",
			  "parentCode": null,
			  "parentTreeNodeCode": null,
			  "treeNodeCode": "SFT-05.00.00"
		  },
		  {
			  "children": [
				  {
					  "children": [],
					  "code": "SFT-08.03.00",
					  "name": "酒店旅馆后勤区",
					  "parentCode": "SFT-08.00.00",
					  "parentTreeNodeCode": "SFT-08.00.00",
					  "treeNodeCode": "SFT-08.03.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-08.02.00",
					  "name": "布草间",
					  "parentCode": "SFT-08.00.00",
					  "parentTreeNodeCode": "SFT-08.00.00",
					  "treeNodeCode": "SFT-08.02.00"
				  },
				  {
					  "children": [
						  {
							  "children": [],
							  "code": "SFT-08.01.01",
							  "name": "标准间",
							  "parentCode": "SFT-08.01.00",
							  "parentTreeNodeCode": "SFT-08.01.00",
							  "treeNodeCode": "SFT-08.01.01"
						  },
						  {
							  "children": [],
							  "code": "SFT-08.01.03",
							  "name": "套房",
							  "parentCode": "SFT-08.01.00",
							  "parentTreeNodeCode": "SFT-08.01.00",
							  "treeNodeCode": "SFT-08.01.03"
						  },
						  {
							  "children": [],
							  "code": "SFT-08.01.02",
							  "name": "大床房",
							  "parentCode": "SFT-08.01.00",
							  "parentTreeNodeCode": "SFT-08.01.00",
							  "treeNodeCode": "SFT-08.01.02"
						  }
					  ],
					  "code": "SFT-08.01.00",
					  "name": "客房",
					  "parentCode": "SFT-08.00.00",
					  "parentTreeNodeCode": "SFT-08.00.00",
					  "treeNodeCode": "SFT-08.01.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-08.06.00",
					  "name": "洗衣/干洗房",
					  "parentCode": "SFT-08.00.00",
					  "parentTreeNodeCode": "SFT-08.00.00",
					  "treeNodeCode": "SFT-08.06.00"
				  }
			  ],
			  "code": "SFT-08.00.00",
			  "name": "酒店类空间",
			  "parentCode": null,
			  "parentTreeNodeCode": null,
			  "treeNodeCode": "SFT-08.00.00"
		  },
		  {
			  "children": [
				  {
					  "children": [],
					  "code": "SFT-07.04.00",
					  "name": "资料室",
					  "parentCode": "SFT-07.00.00",
					  "parentTreeNodeCode": "SFT-07.00.00",
					  "treeNodeCode": "SFT-07.04.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-07.06.00",
					  "name": "财务室",
					  "parentCode": "SFT-07.00.00",
					  "parentTreeNodeCode": "SFT-07.00.00",
					  "treeNodeCode": "SFT-07.06.00"
				  },
				  {
					  "children": [
						  {
							  "children": [],
							  "code": "SFT-07.02.06",
							  "name": "会议厅",
							  "parentCode": "SFT-07.02.00",
							  "parentTreeNodeCode": "SFT-07.02.00",
							  "treeNodeCode": "SFT-07.02.06"
						  },
						  {
							  "children": [],
							  "code": "SFT-07.02.04",
							  "name": "开放讨论区",
							  "parentCode": "SFT-07.02.00",
							  "parentTreeNodeCode": "SFT-07.02.00",
							  "treeNodeCode": "SFT-07.02.04"
						  },
						  {
							  "children": [],
							  "code": "SFT-07.02.02",
							  "name": "多功能厅",
							  "parentCode": "SFT-07.02.00",
							  "parentTreeNodeCode": "SFT-07.02.00",
							  "treeNodeCode": "SFT-07.02.02"
						  },
						  {
							  "children": [],
							  "code": "SFT-07.02.01",
							  "name": "会议室",
							  "parentCode": "SFT-07.02.00",
							  "parentTreeNodeCode": "SFT-07.02.00",
							  "treeNodeCode": "SFT-07.02.01"
						  },
						  {
							  "children": [],
							  "code": "SFT-07.02.03",
							  "name": "洽谈室",
							  "parentCode": "SFT-07.02.00",
							  "parentTreeNodeCode": "SFT-07.02.00",
							  "treeNodeCode": "SFT-07.02.03"
						  },
						  {
							  "children": [],
							  "code": "SFT-07.02.05",
							  "name": "培训室",
							  "parentCode": "SFT-07.02.00",
							  "parentTreeNodeCode": "SFT-07.02.00",
							  "treeNodeCode": "SFT-07.02.05"
						  }
					  ],
					  "code": "SFT-07.02.00",
					  "name": "会议空间",
					  "parentCode": "SFT-07.00.00",
					  "parentTreeNodeCode": "SFT-07.00.00",
					  "treeNodeCode": "SFT-07.02.00"
				  },
				  {
					  "children": [
						  {
							  "children": [],
							  "code": "SFT-07.01.04",
							  "name": "租赁办公空间",
							  "parentCode": "SFT-07.01.00",
							  "parentTreeNodeCode": "SFT-07.01.00",
							  "treeNodeCode": "SFT-07.01.04"
						  },
						  {
							  "children": [],
							  "code": "SFT-07.01.02",
							  "name": "开放办公区",
							  "parentCode": "SFT-07.01.00",
							  "parentTreeNodeCode": "SFT-07.01.00",
							  "treeNodeCode": "SFT-07.01.02"
						  },
						  {
							  "children": [],
							  "code": "SFT-07.01.01",
							  "name": "办公室",
							  "parentCode": "SFT-07.01.00",
							  "parentTreeNodeCode": "SFT-07.01.00",
							  "treeNodeCode": "SFT-07.01.01"
						  },
						  {
							  "children": [],
							  "code": "SFT-07.01.03",
							  "name": "工位",
							  "parentCode": "SFT-07.01.00",
							  "parentTreeNodeCode": "SFT-07.01.00",
							  "treeNodeCode": "SFT-07.01.03"
						  }
					  ],
					  "code": "SFT-07.01.00",
					  "name": "办公空间",
					  "parentCode": "SFT-07.00.00",
					  "parentTreeNodeCode": "SFT-07.00.00",
					  "treeNodeCode": "SFT-07.01.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-07.05.00",
					  "name": "企业展示区",
					  "parentCode": "SFT-07.00.00",
					  "parentTreeNodeCode": "SFT-07.00.00",
					  "treeNodeCode": "SFT-07.05.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-07.03.00",
					  "name": "复印室",
					  "parentCode": "SFT-07.00.00",
					  "parentTreeNodeCode": "SFT-07.00.00",
					  "treeNodeCode": "SFT-07.03.00"
				  }
			  ],
			  "code": "SFT-07.00.00",
			  "name": "办公类空间",
			  "parentCode": null,
			  "parentTreeNodeCode": null,
			  "treeNodeCode": "SFT-07.00.00"
		  },
		  {
			  "children": [
				  {
					  "children": [
						  {
							  "children": [],
							  "code": "SFT-09.02.03",
							  "name": "双人宿舍",
							  "parentCode": "SFT-09.02.00",
							  "parentTreeNodeCode": "SFT-09.02.00",
							  "treeNodeCode": "SFT-09.02.03"
						  },
						  {
							  "children": [],
							  "code": "SFT-09.02.02",
							  "name": "单人宿舍",
							  "parentCode": "SFT-09.02.00",
							  "parentTreeNodeCode": "SFT-09.02.00",
							  "treeNodeCode": "SFT-09.02.02"
						  },
						  {
							  "children": [],
							  "code": "SFT-09.02.01",
							  "name": "宿舍",
							  "parentCode": "SFT-09.02.00",
							  "parentTreeNodeCode": "SFT-09.02.00",
							  "treeNodeCode": "SFT-09.02.01"
						  }
					  ],
					  "code": "SFT-09.02.00",
					  "name": "宿舍空间",
					  "parentCode": "SFT-09.00.00",
					  "parentTreeNodeCode": "SFT-09.00.00",
					  "treeNodeCode": "SFT-09.02.00"
				  },
				  {
					  "children": [
						  {
							  "children": [],
							  "code": "SFT-09.01.09",
							  "name": "庭院",
							  "parentCode": "SFT-09.01.00",
							  "parentTreeNodeCode": "SFT-09.01.00",
							  "treeNodeCode": "SFT-09.01.09"
						  },
						  {
							  "children": [],
							  "code": "SFT-09.01.03",
							  "name": "起居室",
							  "parentCode": "SFT-09.01.00",
							  "parentTreeNodeCode": "SFT-09.01.00",
							  "treeNodeCode": "SFT-09.01.03"
						  },
						  {
							  "children": [],
							  "code": "SFT-09.01.06",
							  "name": "卧室",
							  "parentCode": "SFT-09.01.00",
							  "parentTreeNodeCode": "SFT-09.01.00",
							  "treeNodeCode": "SFT-09.01.06"
						  }
					  ],
					  "code": "SFT-09.01.00",
					  "name": "住宅与公寓",
					  "parentCode": "SFT-09.00.00",
					  "parentTreeNodeCode": "SFT-09.00.00",
					  "treeNodeCode": "SFT-09.01.00"
				  }
			  ],
			  "code": "SFT-09.00.00",
			  "name": "住宅空间",
			  "parentCode": null,
			  "parentTreeNodeCode": null,
			  "treeNodeCode": "SFT-09.00.00"
		  },
		  {
			  "children": [
				  {
					  "children": [],
					  "code": "SFT-11.09.00",
					  "name": "实验室的存储空间",
					  "parentCode": "SFT-11.00.00",
					  "parentTreeNodeCode": "SFT-11.00.00",
					  "treeNodeCode": "SFT-11.09.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-11.03.00",
					  "name": "物理科学实验室",
					  "parentCode": "SFT-11.00.00",
					  "parentTreeNodeCode": "SFT-11.00.00",
					  "treeNodeCode": "SFT-11.03.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-11.04.00",
					  "name": "天文实验室",
					  "parentCode": "SFT-11.00.00",
					  "parentTreeNodeCode": "SFT-11.00.00",
					  "treeNodeCode": "SFT-11.04.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-11.06.00",
					  "name": "鉴识实验室",
					  "parentCode": "SFT-11.00.00",
					  "parentTreeNodeCode": "SFT-11.00.00",
					  "treeNodeCode": "SFT-11.06.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-11.07.00",
					  "name": "心理学实验室",
					  "parentCode": "SFT-11.00.00",
					  "parentTreeNodeCode": "SFT-11.00.00",
					  "treeNodeCode": "SFT-11.07.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-11.10.00",
					  "name": "实验室支持空间",
					  "parentCode": "SFT-11.00.00",
					  "parentTreeNodeCode": "SFT-11.00.00",
					  "treeNodeCode": "SFT-11.10.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-11.08.00",
					  "name": "集成实验室",
					  "parentCode": "SFT-11.00.00",
					  "parentTreeNodeCode": "SFT-11.00.00",
					  "treeNodeCode": "SFT-11.08.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-11.05.00",
					  "name": "地球与环境科学实验室",
					  "parentCode": "SFT-11.00.00",
					  "parentTreeNodeCode": "SFT-11.00.00",
					  "treeNodeCode": "SFT-11.05.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-11.02.00",
					  "name": "生物科学实验室",
					  "parentCode": "SFT-11.00.00",
					  "parentTreeNodeCode": "SFT-11.00.00",
					  "treeNodeCode": "SFT-11.02.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-11.01.00",
					  "name": "化学实验室",
					  "parentCode": "SFT-11.00.00",
					  "parentTreeNodeCode": "SFT-11.00.00",
					  "treeNodeCode": "SFT-11.01.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-11.11.00",
					  "name": "生命信息实验室",
					  "parentCode": "SFT-11.00.00",
					  "parentTreeNodeCode": "SFT-11.00.00",
					  "treeNodeCode": "SFT-11.11.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-11.13.00",
					  "name": "技研实验室",
					  "parentCode": "SFT-11.00.00",
					  "parentTreeNodeCode": "SFT-11.00.00",
					  "treeNodeCode": "SFT-11.13.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-11.12.00",
					  "name": "中研实验室",
					  "parentCode": "SFT-11.00.00",
					  "parentTreeNodeCode": "SFT-11.00.00",
					  "treeNodeCode": "SFT-11.12.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-11.14.00",
					  "name": "体外诊断实验室",
					  "parentCode": "SFT-11.00.00",
					  "parentTreeNodeCode": "SFT-11.00.00",
					  "treeNodeCode": "SFT-11.14.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-11.15.00",
					  "name": "工程实验室",
					  "parentCode": "SFT-11.00.00",
					  "parentTreeNodeCode": "SFT-11.00.00",
					  "treeNodeCode": "SFT-11.15.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-11.16.00",
					  "name": "医学影像实验室",
					  "parentCode": "SFT-11.00.00",
					  "parentTreeNodeCode": "SFT-11.00.00",
					  "treeNodeCode": "SFT-11.16.00"
				  }
			  ],
			  "code": "SFT-11.00.00",
			  "name": "实验室空间",
			  "parentCode": null,
			  "parentTreeNodeCode": null,
			  "treeNodeCode": "SFT-11.00.00"
		  },
		  {
			  "children": [
				  {
					  "children": [],
					  "code": "SFT-06.03.00",
					  "name": "自动贩卖机区",
					  "parentCode": "SFT-06.00.00",
					  "parentTreeNodeCode": "SFT-06.00.00",
					  "treeNodeCode": "SFT-06.03.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-06.06.00",
					  "name": "多种经营点",
					  "parentCode": "SFT-06.00.00",
					  "parentTreeNodeCode": "SFT-06.00.00",
					  "treeNodeCode": "SFT-06.06.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-06.01.00",
					  "name": "商铺",
					  "parentCode": "SFT-06.00.00",
					  "parentTreeNodeCode": "SFT-06.00.00",
					  "treeNodeCode": "SFT-06.01.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-06.02.00",
					  "name": "展示空间",
					  "parentCode": "SFT-06.00.00",
					  "parentTreeNodeCode": "SFT-06.00.00",
					  "treeNodeCode": "SFT-06.02.00"
				  },
				  {
					  "children": [],
					  "code": "SFT-06.05.00",
					  "name": "收银台",
					  "parentCode": "SFT-06.00.00",
					  "parentTreeNodeCode": "SFT-06.00.00",
					  "treeNodeCode": "SFT-06.05.00"
				  }
			  ],
			  "code": "SFT-06.00.00",
			  "name": "商业类空间",
			  "parentCode": null,
			  "parentTreeNodeCode": null,
			  "treeNodeCode": "SFT-06.00.00"
		  },
		  {
			  "children": [
				  {
					  "children": [],
					  "code": "SFT-13.00.01",
					  "name": "公园",
					  "parentCode": "SFT-13.00.00",
					  "parentTreeNodeCode": "SFT-13.00.00",
					  "treeNodeCode": "SFT-13.00.01"
				  },
				  {
					  "children": [],
					  "code": "SFT-13.00.02",
					  "name": "游乐园",
					  "parentCode": "SFT-13.00.00",
					  "parentTreeNodeCode": "SFT-13.00.00",
					  "treeNodeCode": "SFT-13.00.02"
				  },
				  {
					  "children": [],
					  "code": "SFT-13.00.03",
					  "name": "游戏室",
					  "parentCode": "SFT-13.00.00",
					  "parentTreeNodeCode": "SFT-13.00.00",
					  "treeNodeCode": "SFT-13.00.03"
				  },
				  {
					  "children": [],
					  "code": "SFT-13.00.04",
					  "name": "棋牌室",
					  "parentCode": "SFT-13.00.00",
					  "parentTreeNodeCode": "SFT-13.00.00",
					  "treeNodeCode": "SFT-13.00.04"
				  },
				  {
					  "children": [],
					  "code": "SFT-13.00.05",
					  "name": "电竞室",
					  "parentCode": "SFT-13.00.00",
					  "parentTreeNodeCode": "SFT-13.00.00",
					  "treeNodeCode": "SFT-13.00.05"
				  },
				  {
					  "children": [],
					  "code": "SFT-13.00.06",
					  "name": "健身中心",
					  "parentCode": "SFT-13.00.00",
					  "parentTreeNodeCode": "SFT-13.00.00",
					  "treeNodeCode": "SFT-13.00.06"
				  },
				  {
					  "children": [],
					  "code": "SFT-13.00.07",
					  "name": "电影院",
					  "parentCode": "SFT-13.00.00",
					  "parentTreeNodeCode": "SFT-13.00.00",
					  "treeNodeCode": "SFT-13.00.07"
				  }
			  ],
			  "code": "SFT-13.00.00",
			  "name": "休闲娱乐空间",
			  "parentCode": null,
			  "parentTreeNodeCode": null,
			  "treeNodeCode": "SFT-13.00.00"
		  },
		  {
			  "children": [
				  {
					  "children": [],
					  "code": "SFT-17.01.00",
					  "name": "祈祷室",
					  "parentCode": "SFT-17.00.00",
					  "parentTreeNodeCode": "SFT-17.00.00",
					  "treeNodeCode": "SFT-17.01.00"
				  }
			  ],
			  "code": "SFT-17.00.00",
			  "name": "宗教类空间",
			  "parentCode": null,
			  "parentTreeNodeCode": null,
			  "treeNodeCode": "SFT-17.00.00"
		  },
		  {
			  "children": [
				  {
					  "children": [
						  {
							  "children": [],
							  "code": "SFT-18.03.01",
							  "name": "挂号/收费室",
							  "parentCode": "SFT-18.03.00",
							  "parentTreeNodeCode": "SFT-18.03.00",
							  "treeNodeCode": "SFT-18.03.01"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.03.02",
							  "name": "注射室",
							  "parentCode": "SFT-18.03.00",
							  "parentTreeNodeCode": "SFT-18.03.00",
							  "treeNodeCode": "SFT-18.03.02"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.03.03",
							  "name": "血液化验存储室",
							  "parentCode": "SFT-18.03.00",
							  "parentTreeNodeCode": "SFT-18.03.00",
							  "treeNodeCode": "SFT-18.03.03"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.03.04",
							  "name": "隔离诊室",
							  "parentCode": "SFT-18.03.00",
							  "parentTreeNodeCode": "SFT-18.03.00",
							  "treeNodeCode": "SFT-18.03.04"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.03.05",
							  "name": "诊室",
							  "parentCode": "SFT-18.03.00",
							  "parentTreeNodeCode": "SFT-18.03.00",
							  "treeNodeCode": "SFT-18.03.05"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.03.06",
							  "name": "处置室/换药室/石膏室",
							  "parentCode": "SFT-18.03.00",
							  "parentTreeNodeCode": "SFT-18.03.00",
							  "treeNodeCode": "SFT-18.03.06"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.03.07",
							  "name": "治疗室",
							  "parentCode": "SFT-18.03.00",
							  "parentTreeNodeCode": "SFT-18.03.00",
							  "treeNodeCode": "SFT-18.03.07"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.03.08",
							  "name": "配药室",
							  "parentCode": "SFT-18.03.00",
							  "parentTreeNodeCode": "SFT-18.03.00",
							  "treeNodeCode": "SFT-18.03.08"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.03.09",
							  "name": "输液室",
							  "parentCode": "SFT-18.03.00",
							  "parentTreeNodeCode": "SFT-18.03.00",
							  "treeNodeCode": "SFT-18.03.09"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.03.10",
							  "name": "抢救室",
							  "parentCode": "SFT-18.03.00",
							  "parentTreeNodeCode": "SFT-18.03.00",
							  "treeNodeCode": "SFT-18.03.10"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.03.11",
							  "name": "复苏间",
							  "parentCode": "SFT-18.03.00",
							  "parentTreeNodeCode": "SFT-18.03.00",
							  "treeNodeCode": "SFT-18.03.11"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.03.12",
							  "name": "清创室",
							  "parentCode": "SFT-18.03.00",
							  "parentTreeNodeCode": "SFT-18.03.00",
							  "treeNodeCode": "SFT-18.03.12"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.03.13",
							  "name": "洗胃室",
							  "parentCode": "SFT-18.03.00",
							  "parentTreeNodeCode": "SFT-18.03.00",
							  "treeNodeCode": "SFT-18.03.13"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.03.14",
							  "name": "手术室",
							  "parentCode": "SFT-18.03.00",
							  "parentTreeNodeCode": "SFT-18.03.00",
							  "treeNodeCode": "SFT-18.03.14"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.03.15",
							  "name": "缓冲间",
							  "parentCode": "SFT-18.03.00",
							  "parentTreeNodeCode": "SFT-18.03.00",
							  "treeNodeCode": "SFT-18.03.15"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.03.16",
							  "name": "发药柜台",
							  "parentCode": "SFT-18.03.00",
							  "parentTreeNodeCode": "SFT-18.03.00",
							  "treeNodeCode": "SFT-18.03.16"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.03.17",
							  "name": "药房",
							  "parentCode": "SFT-18.03.00",
							  "parentTreeNodeCode": "SFT-18.03.00",
							  "treeNodeCode": "SFT-18.03.17"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.03.18",
							  "name": "生化临检区",
							  "parentCode": "SFT-18.03.00",
							  "parentTreeNodeCode": "SFT-18.03.00",
							  "treeNodeCode": "SFT-18.03.18"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.03.19",
							  "name": "留观室",
							  "parentCode": "SFT-18.03.00",
							  "parentTreeNodeCode": "SFT-18.03.00",
							  "treeNodeCode": "SFT-18.03.19"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.03.20",
							  "name": "病房",
							  "parentCode": "SFT-18.03.00",
							  "parentTreeNodeCode": "SFT-18.03.00",
							  "treeNodeCode": "SFT-18.03.20"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.03.21",
							  "name": "直线加速器室",
							  "parentCode": "SFT-18.03.00",
							  "parentTreeNodeCode": "SFT-18.03.00",
							  "treeNodeCode": "SFT-18.03.21"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.03.22",
							  "name": "太极刀室",
							  "parentCode": "SFT-18.03.00",
							  "parentTreeNodeCode": "SFT-18.03.00",
							  "treeNodeCode": "SFT-18.03.22"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.03.23",
							  "name": "伽马刀室",
							  "parentCode": "SFT-18.03.00",
							  "parentTreeNodeCode": "SFT-18.03.00",
							  "treeNodeCode": "SFT-18.03.23"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.03.24",
							  "name": "后装机室",
							  "parentCode": "SFT-18.03.00",
							  "parentTreeNodeCode": "SFT-18.03.00",
							  "treeNodeCode": "SFT-18.03.24"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.03.25",
							  "name": "麻醉室",
							  "parentCode": "SFT-18.03.00",
							  "parentTreeNodeCode": "SFT-18.03.00",
							  "treeNodeCode": "SFT-18.03.25"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.03.27",
							  "name": "化疗间",
							  "parentCode": "SFT-18.03.00",
							  "parentTreeNodeCode": "SFT-18.03.00",
							  "treeNodeCode": "SFT-18.03.27"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.03.26",
							  "name": "静脉配液室",
							  "parentCode": "SFT-18.03.00",
							  "parentTreeNodeCode": "SFT-18.03.00",
							  "treeNodeCode": "SFT-18.03.26"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.03.29",
							  "name": "活动机康复训练区",
							  "parentCode": "SFT-18.03.00",
							  "parentTreeNodeCode": "SFT-18.03.00",
							  "treeNodeCode": "SFT-18.03.29"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.03.28",
							  "name": "静脉注射室",
							  "parentCode": "SFT-18.03.00",
							  "parentTreeNodeCode": "SFT-18.03.00",
							  "treeNodeCode": "SFT-18.03.28"
						  }
					  ],
					  "code": "SFT-18.03.00",
					  "name": "诊疗服务区域",
					  "parentCode": "SFT-18.00.00",
					  "parentTreeNodeCode": "SFT-18.00.00",
					  "treeNodeCode": "SFT-18.03.00"
				  },
				  {
					  "children": [
						  {
							  "children": [],
							  "code": "SFT-18.04.01",
							  "name": "MRI室",
							  "parentCode": "SFT-18.04.00",
							  "parentTreeNodeCode": "SFT-18.04.00",
							  "treeNodeCode": "SFT-18.04.01"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.04.02",
							  "name": "DR室",
							  "parentCode": "SFT-18.04.00",
							  "parentTreeNodeCode": "SFT-18.04.00",
							  "treeNodeCode": "SFT-18.04.02"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.04.03",
							  "name": "CT室",
							  "parentCode": "SFT-18.04.00",
							  "parentTreeNodeCode": "SFT-18.04.00",
							  "treeNodeCode": "SFT-18.04.03"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.04.04",
							  "name": "B超室",
							  "parentCode": "SFT-18.04.00",
							  "parentTreeNodeCode": "SFT-18.04.00",
							  "treeNodeCode": "SFT-18.04.04"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.04.05",
							  "name": "心电图室",
							  "parentCode": "SFT-18.04.00",
							  "parentTreeNodeCode": "SFT-18.04.00",
							  "treeNodeCode": "SFT-18.04.05"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.04.07",
							  "name": "PET-CT室",
							  "parentCode": "SFT-18.04.00",
							  "parentTreeNodeCode": "SFT-18.04.00",
							  "treeNodeCode": "SFT-18.04.07"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.04.06",
							  "name": "SPECT室",
							  "parentCode": "SFT-18.04.00",
							  "parentTreeNodeCode": "SFT-18.04.00",
							  "treeNodeCode": "SFT-18.04.06"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.04.08",
							  "name": "ECT室",
							  "parentCode": "SFT-18.04.00",
							  "parentTreeNodeCode": "SFT-18.04.00",
							  "treeNodeCode": "SFT-18.04.08"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.04.09",
							  "name": "PET检查室",
							  "parentCode": "SFT-18.04.00",
							  "parentTreeNodeCode": "SFT-18.04.00",
							  "treeNodeCode": "SFT-18.04.09"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.04.10",
							  "name": "DSA室",
							  "parentCode": "SFT-18.04.00",
							  "parentTreeNodeCode": "SFT-18.04.00",
							  "treeNodeCode": "SFT-18.04.10"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.04.11",
							  "name": "钼靶（乳腺检查室）",
							  "parentCode": "SFT-18.04.00",
							  "parentTreeNodeCode": "SFT-18.04.00",
							  "treeNodeCode": "SFT-18.04.11"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.04.12",
							  "name": "骨密度检查室（成像检查）",
							  "parentCode": "SFT-18.04.00",
							  "parentTreeNodeCode": "SFT-18.04.00",
							  "treeNodeCode": "SFT-18.04.12"
						  }
					  ],
					  "code": "SFT-18.04.00",
					  "name": "医学成像区域",
					  "parentCode": "SFT-18.00.00",
					  "parentTreeNodeCode": "SFT-18.00.00",
					  "treeNodeCode": "SFT-18.04.00"
				  },
				  {
					  "children": [
						  {
							  "children": [],
							  "code": "SFT-18.05.01",
							  "name": "分诊大厅",
							  "parentCode": "SFT-18.05.00",
							  "parentTreeNodeCode": "SFT-18.05.00",
							  "treeNodeCode": "SFT-18.05.01"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.05.02",
							  "name": "患者（家属）等候区",
							  "parentCode": "SFT-18.05.00",
							  "parentTreeNodeCode": "SFT-18.05.00",
							  "treeNodeCode": "SFT-18.05.02"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.05.03",
							  "name": "平车轮椅停放区",
							  "parentCode": "SFT-18.05.00",
							  "parentTreeNodeCode": "SFT-18.05.00",
							  "treeNodeCode": "SFT-18.05.03"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.05.04",
							  "name": "取药等候区",
							  "parentCode": "SFT-18.05.00",
							  "parentTreeNodeCode": "SFT-18.05.00",
							  "treeNodeCode": "SFT-18.05.04"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.05.05",
							  "name": "医疗自助服务区",
							  "parentCode": "SFT-18.05.00",
							  "parentTreeNodeCode": "SFT-18.05.00",
							  "treeNodeCode": "SFT-18.05.05"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.05.06",
							  "name": "护士站",
							  "parentCode": "SFT-18.05.00",
							  "parentTreeNodeCode": "SFT-18.05.00",
							  "treeNodeCode": "SFT-18.05.06"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.05.07",
							  "name": "医生工作站",
							  "parentCode": "SFT-18.05.00",
							  "parentTreeNodeCode": "SFT-18.05.00",
							  "treeNodeCode": "SFT-18.05.07"
						  }
					  ],
					  "code": "SFT-18.05.00",
					  "name": "患者服务与等候区域",
					  "parentCode": "SFT-18.00.00",
					  "parentTreeNodeCode": "SFT-18.00.00",
					  "treeNodeCode": "SFT-18.05.00"
				  },
				  {
					  "children": [
						  {
							  "children": [],
							  "code": "SFT-18.06.02",
							  "name": "医疗报告室",
							  "parentCode": "SFT-18.06.00",
							  "parentTreeNodeCode": "SFT-18.06.00",
							  "treeNodeCode": "SFT-18.06.02"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.06.01",
							  "name": "医疗检验区",
							  "parentCode": "SFT-18.06.00",
							  "parentTreeNodeCode": "SFT-18.06.00",
							  "treeNodeCode": "SFT-18.06.01"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.06.03",
							  "name": "医用高压灭菌室",
							  "parentCode": "SFT-18.06.00",
							  "parentTreeNodeCode": "SFT-18.06.00",
							  "treeNodeCode": "SFT-18.06.03"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.06.04",
							  "name": "加药间",
							  "parentCode": "SFT-18.06.00",
							  "parentTreeNodeCode": "SFT-18.06.00",
							  "treeNodeCode": "SFT-18.06.04"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.06.05",
							  "name": "灭菌室",
							  "parentCode": "SFT-18.06.00",
							  "parentTreeNodeCode": "SFT-18.06.00",
							  "treeNodeCode": "SFT-18.06.05"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.06.056",
							  "name": "尿常规检查室",
							  "parentCode": "SFT-18.06.00",
							  "parentTreeNodeCode": "SFT-18.06.00",
							  "treeNodeCode": "SFT-18.06.056"
						  }
					  ],
					  "code": "SFT-18.06.00",
					  "name": "卫生与设施区域",
					  "parentCode": "SFT-18.00.00",
					  "parentTreeNodeCode": "SFT-18.00.00",
					  "treeNodeCode": "SFT-18.06.00"
				  },
				  {
					  "children": [
						  {
							  "children": [],
							  "code": "SFT-18.07.01",
							  "name": "医院污染区",
							  "parentCode": "SFT-18.07.00",
							  "parentTreeNodeCode": "SFT-18.07.00",
							  "treeNodeCode": "SFT-18.07.01"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.07.02",
							  "name": "医院洁净区",
							  "parentCode": "SFT-18.07.00",
							  "parentTreeNodeCode": "SFT-18.07.00",
							  "treeNodeCode": "SFT-18.07.02"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.07.03",
							  "name": "卫生通过区",
							  "parentCode": "SFT-18.07.00",
							  "parentTreeNodeCode": "SFT-18.07.00",
							  "treeNodeCode": "SFT-18.07.03"
						  }
					  ],
					  "code": "SFT-18.07.00",
					  "name": "交通与流通区域",
					  "parentCode": "SFT-18.00.00",
					  "parentTreeNodeCode": "SFT-18.00.00",
					  "treeNodeCode": "SFT-18.07.00"
				  },
				  {
					  "children": [
						  {
							  "children": [],
							  "code": "SFT-18.01.02",
							  "name": "一脱室",
							  "parentCode": "SFT-18.01.00",
							  "parentTreeNodeCode": "SFT-18.01.00",
							  "treeNodeCode": "SFT-18.01.02"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.01.01",
							  "name": "医疗设备控制室",
							  "parentCode": "SFT-18.01.00",
							  "parentTreeNodeCode": "SFT-18.01.00",
							  "treeNodeCode": "SFT-18.01.01"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.01.04",
							  "name": "三脱室",
							  "parentCode": "SFT-18.01.00",
							  "parentTreeNodeCode": "SFT-18.01.00",
							  "treeNodeCode": "SFT-18.01.04"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.01.03",
							  "name": "二脱室",
							  "parentCode": "SFT-18.01.00",
							  "parentTreeNodeCode": "SFT-18.01.00",
							  "treeNodeCode": "SFT-18.01.03"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.01.05",
							  "name": "麻醉废气泵房",
							  "parentCode": "SFT-18.01.00",
							  "parentTreeNodeCode": "SFT-18.01.00",
							  "treeNodeCode": "SFT-18.01.05"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.01.06",
							  "name": "医学影片阅片室",
							  "parentCode": "SFT-18.01.00",
							  "parentTreeNodeCode": "SFT-18.01.00",
							  "treeNodeCode": "SFT-18.01.06"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.01.07",
							  "name": "换鞋间",
							  "parentCode": "SFT-18.01.00",
							  "parentTreeNodeCode": "SFT-18.01.00",
							  "treeNodeCode": "SFT-18.01.07"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.01.08",
							  "name": "遗容整理间",
							  "parentCode": "SFT-18.01.00",
							  "parentTreeNodeCode": "SFT-18.01.00",
							  "treeNodeCode": "SFT-18.01.08"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.01.09",
							  "name": "太平间",
							  "parentCode": "SFT-18.01.00",
							  "parentTreeNodeCode": "SFT-18.01.00",
							  "treeNodeCode": "SFT-18.01.09"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.01.10",
							  "name": "格栅间",
							  "parentCode": "SFT-18.01.00",
							  "parentTreeNodeCode": "SFT-18.01.00",
							  "treeNodeCode": "SFT-18.01.10"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.01.11",
							  "name": "盐酸间",
							  "parentCode": "SFT-18.01.00",
							  "parentTreeNodeCode": "SFT-18.01.00",
							  "treeNodeCode": "SFT-18.01.11"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.01.12",
							  "name": "消毒间",
							  "parentCode": "SFT-18.01.00",
							  "parentTreeNodeCode": "SFT-18.01.00",
							  "treeNodeCode": "SFT-18.01.12"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.01.13",
							  "name": "除臭间",
							  "parentCode": "SFT-18.01.00",
							  "parentTreeNodeCode": "SFT-18.01.00",
							  "treeNodeCode": "SFT-18.01.13"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.01.14",
							  "name": "污泥池间",
							  "parentCode": "SFT-18.01.00",
							  "parentTreeNodeCode": "SFT-18.01.00",
							  "treeNodeCode": "SFT-18.01.14"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.01.15",
							  "name": "医疗档案室",
							  "parentCode": "SFT-18.01.00",
							  "parentTreeNodeCode": "SFT-18.01.00",
							  "treeNodeCode": "SFT-18.01.15"
						  }
					  ],
					  "code": "SFT-18.01.00",
					  "name": "其他功能区域",
					  "parentCode": "SFT-18.00.00",
					  "parentTreeNodeCode": "SFT-18.00.00",
					  "treeNodeCode": "SFT-18.01.00"
				  },
				  {
					  "children": [
						  {
							  "children": [],
							  "code": "SFT-18.02.01",
							  "name": "医疗器械设备库",
							  "parentCode": "SFT-18.02.00",
							  "parentTreeNodeCode": "SFT-18.02.00",
							  "treeNodeCode": "SFT-18.02.01"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.02.02",
							  "name": "医用试剂库",
							  "parentCode": "SFT-18.02.00",
							  "parentTreeNodeCode": "SFT-18.02.00",
							  "treeNodeCode": "SFT-18.02.02"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.02.03",
							  "name": "医用样本库",
							  "parentCode": "SFT-18.02.00",
							  "parentTreeNodeCode": "SFT-18.02.00",
							  "treeNodeCode": "SFT-18.02.03"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.02.04",
							  "name": "医用无菌库",
							  "parentCode": "SFT-18.02.00",
							  "parentTreeNodeCode": "SFT-18.02.00",
							  "treeNodeCode": "SFT-18.02.04"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.02.05",
							  "name": "敷料制作间",
							  "parentCode": "SFT-18.02.00",
							  "parentTreeNodeCode": "SFT-18.02.00",
							  "treeNodeCode": "SFT-18.02.05"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.02.06",
							  "name": "医疗用品洗消间",
							  "parentCode": "SFT-18.02.00",
							  "parentTreeNodeCode": "SFT-18.02.00",
							  "treeNodeCode": "SFT-18.02.06"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.02.07",
							  "name": "污车存放间",
							  "parentCode": "SFT-18.02.00",
							  "parentTreeNodeCode": "SFT-18.02.00",
							  "treeNodeCode": "SFT-18.02.07"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.02.09",
							  "name": "医疗用品发放间",
							  "parentCode": "SFT-18.02.00",
							  "parentTreeNodeCode": "SFT-18.02.00",
							  "treeNodeCode": "SFT-18.02.09"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.02.08",
							  "name": "脱包间",
							  "parentCode": "SFT-18.02.00",
							  "parentTreeNodeCode": "SFT-18.02.00",
							  "treeNodeCode": "SFT-18.02.08"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.02.10",
							  "name": "换床间",
							  "parentCode": "SFT-18.02.00",
							  "parentTreeNodeCode": "SFT-18.02.00",
							  "treeNodeCode": "SFT-18.02.10"
						  },
						  {
							  "children": [],
							  "code": "SFT-18.02.11",
							  "name": "标本陈列室",
							  "parentCode": "SFT-18.02.00",
							  "parentTreeNodeCode": "SFT-18.02.00",
							  "treeNodeCode": "SFT-18.02.11"
						  }
					  ],
					  "code": "SFT-18.02.00",
					  "name": "医疗后勤支持区域",
					  "parentCode": "SFT-18.00.00",
					  "parentTreeNodeCode": "SFT-18.00.00",
					  "treeNodeCode": "SFT-18.02.00"
				  }
			  ],
			  "code": "SFT-18.00.00",
			  "name": "医疗类空间",
			  "parentCode": null,
			  "parentTreeNodeCode": null,
			  "treeNodeCode": "SFT-18.00.00"
		  },
		  {
			  "children": [],
			  "code": "SFT-19.00.00",
			  "name": "闲置/未知区域",
			  "parentCode": null,
			  "parentTreeNodeCode": null,
			  "treeNodeCode": "SFT-19.00.00"
		  }
	  ];
  
		const dg = r => {
			(r || []).forEach(item => {
				item.id = item.code;
				dg(item.children);
			});
		};
		dg(data.value || []);
		console.log(data.value, 'ddd');
	  const selected = ref(['SDCU'])
	  watch(selected,()=>{
		console.log(selected.value)
	  })
  
	  const handleChange = (data1,data2) => {
		console.log("触发change事件：",data1,data2)
	  }
	  return { data,selected,handleChange};
	},
  });
  </script>