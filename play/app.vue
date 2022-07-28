<!--
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: Devin
 * @LastEditTime: 2022-07-27 19:12:22
-->
<template>
<<<<<<< HEAD
	<div class="main">
		<MFixedOverlay></MFixedOverlay>
		<div ref="origin" class="demo-flexible-overlay-origin">1312312</div>
		<button @click="modelValue = !modelValue">{{ title }}</button>
		<Teleport to="body">
			<MFlexibleOverlay
				v-model="modelValue"
				:showArrow="true"
				:origin="origin"
				:position="position"
				class="custom-overlay"
				:isArrowCenter="false"
				align="end"
			>
				<div>啊实打实的</div>
			</MFlexibleOverlay>
		</Teleport>
		<div class="main-h">
			<m-popover width="100px" content="default" :position="['bottom','bottom-start','top']" align="start">
				<m-button>default</m-button>
			</m-popover>
		</div>
	</div>
</template>

<script lang="ts">
import { computed, defineComponent, ref } from 'vue'

export default defineComponent({
	components: {},
	setup() {
		const modelValue = ref(false)
		const origin = ref()
		const position = ref(['right-end','right-start'])
		const title = computed(() => (modelValue.value ? '隐藏' : '显示'))
		return { modelValue, origin, position, title }
	}
})
=======
    正常<br>
    <m-input-number
      controls="normal"
      textAlign='center'
      v-model:modelValue="dataVal"
    ></m-input-number>
    <br>
    两侧icon带边框
    <br>
    <m-input-number
      errorText='111'
      @change="clickItem"
      controls="operator"
      :precision='2'
      :max="28"
      :step='0.5'
      v-model:modelValue="dataVal"
    ></m-input-number>
    <!-- <m-input-number controls="arrow" ></m-input-number> -->
    <br>
    <br>
    两侧icon
    <br>
    <m-input-number
      size='large'
      controls="operatorIcon"
      @change="clickItem"
      :precision='0'
      width='146px'
      v-model:modelValue="dataVal"
      :max='22'
      :step='0.5'
    ></m-input-number>
    <br>
    value:{{dataVal}}
    <br>
    右侧button
    <br>
    <m-input-number
    textAlign='left'
      :prefix='"123"'
      @change="clickItem"
      controls="rightButton"
      v-model="dataVal"
    >
      <template #suffix>
        元
      </template>
    </m-input-number>
  <br>

  <!-- <m-transfer :data="transferData.treeData" :linkage="true" @change="handleChange"
    :selectedIds="transferData.selectedIds"></m-transfer> -->
  <m-tree :data="transferData.treeData" v-model="transferData.selectedIds" multiple ignoreDisabled></m-tree>
  <m-sidebar-custom width="300" :show="true" :changeSize="true">
    侧边栏内容
  </m-sidebar-custom>
</template>

<script lang="ts">
import { defineComponent, reactive, ref, watch } from 'vue';

export default defineComponent({
  setup() {
    const transferData = reactive({
      treeData: [
        {
          id: '9', name: '顶级', open: true, checked: 'uncheck',
          children: [
            {
              id: '1', name: '一级1', open: true, checked: 'uncheck',
              children: [
                { id: '12', name: '一二级2', checked: 'uncheck' },
                { id: '121', name: '一二级3', checked: 'uncheck' },
                { id: '122', name: '一二级4', checked: 'uncheck' },
                {
                  id: '1321', name: '二级1', open: true, checked: 'uncheck',
                  children: [
                    { id: '13', name: '二三级2', checked: 'uncheck' },
                    { id: '131', name: '二三级3', checked: 'uncheck' },
                    { id: '132', name: '二三级4', checked: 'uncheck' },
                  ]
                }
              ]
            },
            {
              id: '2', name: '一级2', open: true, checked: 'uncheck',
              children: [
                { id: '222', name: '二二级2', checked: 'uncheck', disabled: true },
                { id: '2221', name: '二二级1', checked: 'uncheck' },
                { id: '2222', name: '二二级3', checked: 'uncheck' }
              ]
            },
            {
              id: '3', name: '一级3', open: true, checked: 'uncheck',
              children: [
                { id: '3220', name: '三二级0', checked: 'uncheck' },
                { id: '3221', name: '三二级1', checked: 'uncheck' },
                { id: '322', name: '三二级2', checked: 'uncheck' }
              ]
            }
          ]
        }
      ],
      value: '',
      selectedIds: [] as string[]
    })

    const handleChange = (row: any, data: any) => {
      console.log(row, data)
    }
    watch(transferData, (newVal) => {
      console.log(newVal)
    })
    const dataVal = ref<number>(18)
    transferData.selectedIds = ['9','1','12']
    return { transferData, handleChange,dataVal };
  }
});
>>>>>>> master
</script>

<style lang="less">
html,
body,
#app {
	height: 100%;
	margin: 0;
}
.main {
	display: flex;
	align-items: center;
	flex-direction: column;
	height: 2000px;
	margin-top: 400px;
}
.demo-flexible-overlay-origin {
	display: flex;
	align-items: center;
	justify-content: center;
	width: 100px;
	height: 100px;
	background: #e9edfa;
	color: #252b3a;
}

.custom-overlay {
	width: 100px;
	height: 150px;
	line-height: 100px;
	text-align: center;
}
</style>
