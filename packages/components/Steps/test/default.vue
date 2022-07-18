<template>
    <m-steps :source='activities' :layout='"vertical"' :lineType='"solid"'></m-steps>
    <m-steps :source='activities1' :layout='"vertical"' :lineType='"dashed"' :category='"default"'></m-steps>
    <m-steps :source='activities1' :layout='"vertical"' :lineType='"dashed"' :defaultColor='false'></m-steps>
    <m-steps :source='activities1' :layout='"horizontal"' :lineType='"dashed"' :defaultColor='false'></m-steps>

</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'

export default defineComponent({
    setup() {
        const activities = ref([
            {
                type: 'success',
                id: '1',
                tips: '默认的颜色',
                title: '第一次验收',
            },
            {
                id:'2',
                tips: '不同状态的颜色',
                title: '第一次验收',
            },
            {
                id: '3',
                tips: '自定义的颜色',
                title: '第一次验收',
            },
        ])
        const activities1 = ref([
            {
                type: 'success',
                id: '1',
                tips: '默认的颜色',
                title: '第一次验收',
                icon: 'el-icon-more',
                color: '#AD82F7',
                status: 'finish',
            },
            {
                id: '2',
                tips: '不同状态的颜色',
                title: '第一次验收',
                status: 'success',
                color: '#F1E05A',
            },
            {
                id: '3',
                tips: '自定义的颜色',
                title: '第一次验收',
                color: '#1B2129',
                status: 'error',
            },
        ])
        return { activities, activities1 }
    },
})
</script>