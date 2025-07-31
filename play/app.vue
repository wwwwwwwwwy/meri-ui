<template>
    <div>
        {{ positionArr.join(',') }}
        <m-tree-select v-model="positionArr" :return-parent-node="false" placeholder="不选择时，表示不限制位置" multiple searchable
            panel-searchable :data="positionTreeData" :size="375" mode="tags" :max-tag-count="3" :max-tag-width="90"
            @change="handleChange"
            clearable>
        </m-tree-select>
    </div>
</template>
<script setup>
import { ref } from 'vue';
const treeData = [
    {
        id: 'kjlx',
        name: '空间类型',
        children: [
            {
                code: 'SFT-01.00.00',
                name: '建筑附属功能',
                sort: 1,
                children: [{
                    code: 'SFT-01.06.00',
                    name: '卫生间',
                    sort: 3,
                    children: [
                        { code: 'SFT-01.06.01', name: '男卫生间', sort: 1, count: 33, id: 'SFT-01.06.01' },
                        { code: 'SFT-01.06.03', name: '无障碍卫生间', sort: 2, count: 9, id: 'SFT-01.06.03' },
                        { code: 'SFT-01.06.04', name: '洗手区', sort: 3, count: 4, id: 'SFT-01.06.04' },
                        { code: 'SFT-01.06.05', name: '中性卫生间', sort: 4, count: 9, id: 'SFT-01.06.05' }
                    ],
                    count: 55,
                    id: 'SFT-01.06.00'
                }],
                count: 260,
                id: 'SFT-01.00.00'
            }
        ]
    }
];
const positionTreeData = ref(treeData);
const positionArr = ref([]);
const handleChange = (ids) => {
    console.log(ids);
}
</script>
