<!--
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: yuanxiongfeng
 * @LastEditTime: 2022-07-18 12:44:58
-->
<template>
  <div class="ssssss">
    <div
      class="left"
      v-if="false"
    >
      <div id="base"><button @click="handleClick">11111</button></div>
      <div id="取消背景">取消背景</div>
      <div id="取消侧面的轨道">取消侧面的轨道</div>
      <div
        id="固定位置"
        style="padding-left: 200px"
      >
        固定位置
        <br />
        <br />
        <m-popover :show-arrow="false">
          <template #content>
            <m-tag color="#078372"> 自动计算背景色12123123123123123 </m-tag>
            <m-tag color="#078372"> 自动计 </m-tag>
          </template>
          <template #trigger>
            <m-tag color="#078372"> 自动计算背景色12123123123123123 </m-tag>
          </template>
        </m-popover>
        <br />
        <br />
        <m-popover
          trigger="click"
          placement="bottom"
          :beforeShow="beforeShow"
          @show="show"
        >
          <template #content>
            <m-tag color="#078372"> 自动计算背景色12123123123123123 </m-tag>
            <m-tag color="#078372"> 自动计 </m-tag>
          </template>
          <template #trigger>
            <m-tag color="#078372"> 自动计算背景色12123123123123123 </m-tag>
          </template>
        </m-popover>
        <br />
        <br />
        <m-popover
          trigger="click"
          v-model:visible="visible"
        >
          <template #content>
            <m-tag color="#078372"> 自动计算背景色12123123123123123 </m-tag>
            <m-tag color="#078372"> 自动计 </m-tag>
          </template>
          <template #trigger>
            <m-tag color="#078372"> 噢！我要自己手动！ </m-tag>
          </template>
        </m-popover>
      </div>
      <div
        id="滚动到"
        style="padding-left: 200px"
      >
        <m-dropdown
          :options="options"
          @select="select"
          @show="showDrop"
        >
          <m-tag color="#078372"> 自动计算背景色12123123123123123 </m-tag>
        </m-dropdown>
      </div>
      <div id="滚动到">
        滚动到
        <div
          class="aaa"
          v-ellipsis
        >滚动到滚动到滚动到滚动到滚动到滚动到</div>
        <m-popover
          placement="top-start"
          trigger="click"
        >
          <template #content>
            <m-tag color="#078372"> 自动计算背景色12123123123123123 </m-tag>
            <m-tag color="#078372"> 自动计 </m-tag>
          </template>
          <template #trigger>
            <m-tag color="#078372"> 自动计算背景色12123123123123123 </m-tag>
          </template>
        </m-popover>
        <m-popover
          placement="top-end"
          trigger="click"
        >
          <template #content>
            <m-tag color="#078372"> 自动计算背景色12123123123123123 </m-tag>
            <m-tag color="#078372"> 自动计 </m-tag>
          </template>
          <template #trigger>
            <m-tag color="#078372"> 自动计算背景色12123123123123123 </m-tag>
          </template>
        </m-popover>
      </div>
      <div
        id="anchor"
        style="padding-left: 200px"
      >
        <m-dropdown
          :options="options"
          @select="select"
          @show="showDrop"
          text="Dropdown List"
        > </m-dropdown>
        <br />
        <br />
        <m-dropdown
          :options="options"
          @select="select"
          @show="showDrop"
          type="button"
          text="Dropdown List"
          @btnClick="btnClick"
        >
        </m-dropdown>
        <br />
        <br />
        <m-dropdown
          :options="options1"
          @select="select"
          @show="showDrop"
          type="button"
          text="Dropdown List"
          @btnClick="btnClick"
        >
        </m-dropdown>
      </div>
      <div id="anchorFun"></div>
      <div>
        <m-pagination
          background
          :page-num="pageNum"
          :total="200"
          layout="total,prev,pager,next"
          @page-change="changepag"
        ></m-pagination>
        <br />
        <br />
        <m-pagination
          :page-num="pageNum"
          :total="200"
          layout="total,prev,pager,next"
        ></m-pagination>
        <br />
        <br />
        <m-pagination
          disabled
          background
          :page-num="pageNum"
          :total="200"
          layout="total,prev,pager,next"
        ></m-pagination>
        <br />
        <br />
        <m-pagination
          disabled
          :page-num="pageNum"
          :total="200"
          layout="total,prev,pager,next"
        ></m-pagination>
      </div>
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <div style="height: 500px"></div>
    </div>
    <div
      class="right"
      v-if="false"
    >
      <m-anchor
        :sections="sections"
        target=".left"
        width="200px"
      > </m-anchor>
    </div>
    <m-search :suggestions="suggestions" label="value" @select="sss" @change="sss">
      <template v-slot="slotScope">
          <div>{{slotScope.value}}</div>
          <div>{{slotScope.address}}</div>
      </template>
    </m-search>
    <br>
    <m-search
      :border="false"
      :key="1"
    ></m-search>
  </div>
</template>


<script lang="ts">
import { defineComponent, ref } from 'vue'
import { $Message } from '../packages/components'
export default defineComponent({
	setup() {
		const list = ref([
			{
				id: 1,
				name: 11
			},
			{
				id: 1,
				name: 22
			},
			{
				id: 1,
				name: 33
			}
		])

		const openMessage = () => {
			$Message.success({
				title: '1234345',
				showClose: false,
				duration: 2000,
				className: 'message_custom'
				// button: 'default',
				// buttonClick: ()=>{
				//   console.log(list)
				// }
			})
		}

		const openError = () => {
			$Message.error({
				title: '1234345',
				showClose: true
				// button: 'default',
				// buttonClick: ()=>{
				//   console.log(list)
				// }
			})
		}
		const clickItem = (...argu: any) => console.log(argu)
    const suggestions = [
          { "value": "三全鲜食（北新泾店）", "address": "长宁区新渔路144号" },
          { "value": "Hot honey 首尔炸鸡（仙霞路）", "address": "上海市长宁区淞虹路661号" },
          { "value": "新旺角茶餐厅", "address": "上海市普陀区真北路988号创邑金沙谷6号楼113" },
          { "value": "泷千家(天山西路店)", "address": "天山西路438号" },
          { "value": "胖仙女纸杯蛋糕（上海凌空店）", "address": "上海市长宁区金钟路968号1幢18号楼一层商铺18-101" },
          { "value": "贡茶", "address": "上海市长宁区金钟路633号" },
          { "value": "豪大大香鸡排超级奶爸", "address": "上海市嘉定区曹安公路曹安路1685号" },
          { "value": "茶芝兰（奶茶，手抓饼）", "address": "上海市普陀区同普路1435号" },
          { "value": "十二泷町", "address": "上海市北翟路1444弄81号B幢-107" },
          { "value": "星移浓缩咖啡", "address": "上海市嘉定区新郁路817号" },
          { "value": "阿姨奶茶/豪大大", "address": "嘉定区曹安路1611号" },
          { "value": "新麦甜四季甜品炸鸡", "address": "嘉定区曹安公路2383弄55号" },
          { "value": "Monica摩托主题咖啡店", "address": "嘉定区江桥镇曹安公路2409号1F，2383弄62号1F" },
          { "value": "浮生若茶（凌空soho店）", "address": "上海长宁区金钟路968号9号楼地下一层" },
          { "value": "NONO JUICE  鲜榨果汁", "address": "上海市长宁区天山西路119号" },
          { "value": "CoCo都可(北新泾店）", "address": "上海市长宁区仙霞西路" },
          { "value": "快乐柠檬（神州智慧店）", "address": "上海市长宁区天山西路567号1层R117号店铺" },
          { "value": "Merci Paul cafe", "address": "上海市普陀区光复西路丹巴路28弄6号楼819" },
          { "value": "猫山王（西郊百联店）", "address": "上海市长宁区仙霞西路88号第一层G05-F01-1-306" },
          { "value": "枪会山", "address": "上海市普陀区棕榈路" },
          { "value": "纵食", "address": "元丰天山花园(东门) 双流路267号" },
          { "value": "钱记", "address": "上海市长宁区天山西路" },
          { "value": "壹杯加", "address": "上海市长宁区通协路" },
          { "value": "唦哇嘀咖", "address": "上海市长宁区新泾镇金钟路999号2幢（B幢）第01层第1-02A单元" },
          { "value": "爱茜茜里(西郊百联)", "address": "长宁区仙霞西路88号1305室" },
          { "value": "爱茜茜里(近铁广场)", "address": "上海市普陀区真北路818号近铁城市广场北区地下二楼N-B2-O2-C商铺" },
          { "value": "鲜果榨汁（金沙江路和美广店）", "address": "普陀区金沙江路2239号金沙和美广场B1-10-6" },
          { "value": "开心丽果（缤谷店）", "address": "上海市长宁区威宁路天山路341号" },
          { "value": "超级鸡车（丰庄路店）", "address": "上海市嘉定区丰庄路240号" },
          { "value": "妙生活果园（北新泾店）", "address": "长宁区新渔路144号" },
          { "value": "香宜度麻辣香锅", "address": "长宁区淞虹路148号" },
          { "value": "凡仔汉堡（老真北路店）", "address": "上海市普陀区老真北路160号" },
          { "value": "港式小铺", "address": "上海市长宁区金钟路968号15楼15-105室" },
          { "value": "蜀香源麻辣香锅（剑河路店）", "address": "剑河路443-1" },
          { "value": "北京饺子馆", "address": "长宁区北新泾街道天山西路490-1号" },
          { "value": "饭典*新简餐（凌空SOHO店）", "address": "上海市长宁区金钟路968号9号楼地下一层9-83室" },
          { "value": "焦耳·川式快餐（金钟路店）", "address": "上海市金钟路633号地下一层甲部" },
          { "value": "动力鸡车", "address": "长宁区仙霞西路299弄3号101B" },
          { "value": "浏阳蒸菜", "address": "天山西路430号" },
          { "value": "四海游龙（天山西路店）", "address": "上海市长宁区天山西路" },
          { "value": "樱花食堂（凌空店）", "address": "上海市长宁区金钟路968号15楼15-105室" },
          { "value": "壹分米客家传统调制米粉(天山店)", "address": "天山西路428号" },
          { "value": "福荣祥烧腊（平溪路店）", "address": "上海市长宁区协和路福泉路255弄57-73号" },
          { "value": "速记黄焖鸡米饭", "address": "上海市长宁区北新泾街道金钟路180号1层01号摊位" },
          { "value": "红辣椒麻辣烫", "address": "上海市长宁区天山西路492号" },
          { "value": "(小杨生煎)西郊百联餐厅", "address": "长宁区仙霞西路88号百联2楼" },
          { "value": "阳阳麻辣烫", "address": "天山西路389号" },
          { "value": "南拳妈妈龙虾盖浇饭", "address": "普陀区金沙江路1699号鑫乐惠美食广场A13" }
        ]

    const sss = (val:any) => {
      console.log(val);
      
    }
		return { list, clickItem, openMessage, openError, suggestions, sss }
	}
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
