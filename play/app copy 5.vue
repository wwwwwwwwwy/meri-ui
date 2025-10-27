<!--
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: yuanxiongfeng
 * @LastEditTime: 2022-07-18 12:44:58
-->
<template>
	<div class="container">
		<m-tree-select v-model="value" :data="list" prefix="空间功能类型：" :multiple="true" has-check-all :size="240"
			clearable :searchable="true" :panel-searchable="true" menu-size="auto" has-confirm>
		</m-tree-select>
	</div>
</template>


<script lang="ts">
import { defineComponent, h, reactive, ref } from 'vue'
import _ from 'lodash'
export default defineComponent({
	components: {},
	setup() {

		const value =ref([]);

		const list = ref(
			[{ "code": "SFT-02.00.00", "name": "后勤服务空间", "sort": 2, "children": [{ "code": "SFT-02.07.00", "name": "强电机房", "sort": 7, "children": [{ "code": "SFT-02.07.01", "name": "开闭站", "spaceIdList": ["Sp610112201093663f80ee844b039a61c489ba1caa81"], "sort": 1, "id": "SFT-02.07.01" }, { "code": "SFT-02.07.02", "name": "变配电室", "spaceIdList": ["Sp6101122010b458f79084bc438aa8d655491c91942f", "Sp6101122010c0bf34669a3b4aaead2417d1e5ffcc88", "Sp610112201025665d89419c4473a1afdeb73e4f50fa"], "sort": 2, "id": "SFT-02.07.02" }], "id": "SFT-02.07.00" }], "id": "SFT-02.00.00" }]
		)

		return { list, value }
	}
})
</script>
<style>
.container {
	width: 100%;
	height: 450px;
}
</style>
