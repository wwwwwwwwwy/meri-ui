<template>
    <m-steps v-model='model1' @change='onCurChanged' :source='activities' :layout='"horizontal"' :category='"number"'></m-steps>
    <m-steps v-model='model2' :source='activities' :layout='"horizontal"' :category='"number"' readonly></m-steps>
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
                title: '只读点击不生效',
            },
            {
                id: '2',
                tips: '不同状态的颜色',
                title: '只读点击不生效',
            },
            {
                id: '3',
                tips: '自定义的颜色',
                title: '只读点击不生效',
            },
        ])
        const model1 = ref('1')
        const model2 = ref('2')
        const onCurChanged = (cur: any, e: any) => {
            console.log(cur,e)
        }
        return { activities, model1, model2, onCurChanged }
    },
})
</script>