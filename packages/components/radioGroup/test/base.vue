<template>
    <div>
        <m-radio-group v-model="value">
            <div class="list">
                <m-radio v-for="item in options" :label="item.value"> 名称：{{ item.label }}，值：{{ item.value }}</m-radio>
            </div>
            当前选中的值为：{{ value }}
        </m-radio-group>
    </div>
</template>


<script lang="ts">
import { defineComponent, h, reactive, ref } from 'vue'
import _ from 'lodash'
export default defineComponent({
    components: {},
    setup() {
        const options = ref([
            {
                label: 'A',
                value: 1
            },
            {
                label: 'B',
                value: 2
            },
            {
                label: 'C',
                value: 3
            },
            {
                label: 'D',
                value: 4
            }
        ])

        const value = ref(1);

        return { options, value }
    }
})
</script>

<style scoped>
.list {
    display: flex;
    flex-flow: column nowrap;
    justify-content: flex-start;
    align-items: flex-start;
}

.list>* {
    margin: 8px 0;
}
</style>