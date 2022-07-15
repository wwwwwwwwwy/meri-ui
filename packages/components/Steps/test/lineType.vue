<template>
    <m-steps :source='activities' :layout='"vertical"' :size='"small"' :lineType='"solid"'></m-steps>
    <m-steps :source='activities' :layout='"horizontal"' :lineType='"dashed"'></m-steps>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'

export default defineComponent({
    setup() {
        const activities = ref([
            {
                id: '1wwww',
                tips: '支持使用图标支持使用图标支持使用图标支持使用图标支持使用图标支持使用图标',
                title: '2018-04-12 20:462018-04-12 20:462018-04-12 20:462018-04-12 20:462018-04-12 20:46',
            },
            {
                id: 'ssssd',
                tips: '111111aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasdddddddddddddddd',
                title: '2018-04-03 20:46',
            },
            {
                id: '4222',
                tips: 'hdsjssks',
                title: '2018-04-03 20:46',
            },
        ])
        return { activities }
    },
})
</script>