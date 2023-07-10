<!--
 * @Author: qiaoyingchun yilia_qiaoyingchun@163.com
 * @Date: 2022-07-21 10:35:55
 * @LastEditors: qiaoyingchun yilia_qiaoyingchun@163.com
 * @LastEditTime: 2023-07-10 15:49:59
 * @FilePath: \meri-ui\packages\components\illustration\test\normal.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
    <div :class="{'box': true,'small-box': 1817 > width }">
            <m-illustration title="暂无内容" type="noContent" content="这一行是说明文本">
            <template #footer>
                <m-button type="primary" style="margin-right: 6px" width="80">按钮</m-button>
                <m-button type="default" width="80">按钮</m-button>
            </template>
            </m-illustration>
            <m-illustration title="搜索无结果" type="noSearchResult" content="这一行是说明文本">
            <template #footer>
                <m-button type="primary" style="margin-right: 6px" width="80">按钮</m-button>
                <m-button type="default" width="80">按钮</m-button>
            </template>
            </m-illustration>
            <m-illustration title="暂无消息/通知" type="noMessage" content="这一行是说明文本">
            <template #footer>
                <m-button type="primary" style="margin-right: 6px" width="80">按钮</m-button>
                <m-button type="default" width="80">按钮</m-button>
            </template>
            </m-illustration>
            <m-illustration title="暂无权限" type="noAccess" content="这一行是说明文本">
            <template #footer>
                <m-button type="primary" style="margin-right: 6px" width="80">按钮</m-button>
                <m-button type="default" width="80">按钮</m-button>
            </template>
            </m-illustration>
            <m-illustration title="加载失败" type="pageLoadFailure" content="这一行是说明文本">
            <template #footer>
                <m-button type="primary" style="margin-right: 6px" width="80">按钮</m-button>
                <m-button type="default" width="80">按钮</m-button>
            </template>
            </m-illustration>
            <m-illustration title="恭喜，已成功/完成" type="success" content="这一行是说明文本">
            <template #footer>
                <m-button type="primary" style="margin-right: 6px" width="80">按钮</m-button>
                <m-button type="default" width="80">按钮</m-button>
            </template>
            </m-illustration>
            <m-illustration title="XXXXX错误" type="error" content="这一行是说明文本">
            <template #footer>
                <m-button type="primary" style="margin-right: 6px" width="80">按钮</m-button>
                <m-button type="default" width="80">按钮</m-button>
            </template>
            </m-illustration>
    </div>
</template>
<script lang="ts">
import { defineComponent, onMounted } from 'vue'

export default defineComponent({
    setup() {
        let width = window.innerWidth;
        onMounted(() => {
            window.addEventListener('resize', () => {
                width = window.innerWidth;
            })
        }) 
        return {
            width
        }
    },
    
})
</script>

<style lang="less" scoped>
.box{
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-start;
}
.illustration-box{
        margin-bottom: 30px;
        justify-content: space-between;
        width: 300px;
        
}
</style>