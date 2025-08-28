<template>
    <m-tree ref="tree" v-model="selected" :highlight-item="highlightItem" multiple virtual :data="data"
        return-parent-node :multiple-highlight="multipleHighlight" :check-highlight="false" :detach-check-action="false"
        @currentChange="currentChange">
    </m-tree>
</template>
<script setup>
import { nextTick, ref } from 'vue';
const selected = ref(['SDCU']);
const highlightItem = ref('SDCU');
let sel = 'SDCU';

const multipleHighlight = ref(false);
const data = ref([
    {
        id: 'SE',
        name: '强电专业',
        open: true,
        hideCheckbox: true,
        children: [
            {
                id: 'SESD',
                name: '强电人防系统',
                open: true,
                children: [
                    {
                        id: 'SDCU',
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
                        name: '照明控制模块'
                    },
                    {
                        id: 'LTLT',
                        name: '照明灯具'
                    },
                    {
                        id: 'LTCC',
                        name: '照明回路'
                    },
                    {
                        id: 'LTLG',
                        name: '照明灯组'
                    }
                ]
            }
        ]
    },
    {
        id: 'LT',
        name: '照明专业',
        children: [],
        hideCheckbox: true,
    },
    {
        id: 'FG',
        name: '燃气专业',
        children: [],
        hideCheckbox: true,
    }
]);



const currentChange = async (node) => {
    debugger;
    if (node.lv < 2) {
        await nextTick(() => {
            highlightItem.value = new Date().getTime().toString();
        })

        await nextTick(() => {
            highlightItem.value = sel;
            console.log(`highlightItem.value = ${sel};`)
        })
    } else {
        highlightItem.value = node.id;
        sel = node.id;
    }
}
</script>