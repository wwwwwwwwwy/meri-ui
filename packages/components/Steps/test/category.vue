<template>
    <m-steps v-model='on' :source='activities1' :layout='"vertical"' :category='"number"'></m-steps>
    <m-steps v-model='on1' :source='activities1' :layout='"vertical"' :category='"icon"' :defaultColor='false'></m-steps>
    <m-steps v-model='on2' :current='2' :source='activities1' :layout='"horizontal"' :category='"number"' :size='"small"' :lineType='"solid"'></m-steps>
    <m-steps v-model='on3' :current='3' :source='activities1' :layout='"horizontal"' :category='"icon"' :size='"small"' :lineType='"solid"'></m-steps>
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
                icon: 'IconMeriActionLock',
            },
            {
                id: '2',
                tips: '不同状态的颜色',
                title: '第一次验收',
                icon: 'IconMeriActionHelp',
            },
            {
                id: '3',
                tips: '自定义的颜色',
                title: '第一次验收',
                icon: 'IconMeriActionDetails',
            },
        ])
        const activities1 = ref([
            {
                type: 'success',
                id: '1',
                tips: '默认的颜色',
                title: '第一次验收',
                icon: 'IconMeriActionLock',
                color: '#AD82F7',
                status: 'finish',
            },
            {
                id: '2',
                tips: '不同状态的颜色',
                title: '第一次验收',
                status: 'success',
                color: '#F1E05A',
                icon: 'IconMeriActionHelp',
            },
            {
                id: '3',
                tips: '自定义的颜色',
                title: '第一次验收',
                color: '#1B2129',
                status: 'error',
                icon: 'IconMeriActionDetails',
            },
        ])
        const on = ref('1')
        const on1 = ref('2')
        const on2 = ref('1')
        const on3 = ref('2')
        const clickItem = (...argu: any) => console.log(argu)
        return { activities, activities1, clickItem, on, on1, on2, on3 }
    },
})
</script>