<template>
    <div class="box">
            <m-illustration title="页面暂无内容" type="noContent" content="这一行是说明文本，也可以没有">
            <template #footer>
                <m-button type="primary">Button</m-button>
            </template>
            </m-illustration>

            <m-illustration title="页面暂无内容" type="noAccess" content="这一行是说明文本，也可以没有">
            <template #footer>
                <m-button type="primary">Button</m-button>
            </template>
            </m-illustration>

            <m-illustration title="页面暂无内容" type="noMessage" content="这一行是说明文本，也可以没有">
            <template #footer>
                <m-button type="primary">Button</m-button>
            </template>
            </m-illustration>

            <m-illustration title="页面暂无内容" type="networkDisconnected" content="这一行是说明文本，也可以没有">
            <template #footer>
                <m-button type="primary">Button</m-button>
            </template>
            </m-illustration>
            <m-illustration title="页面暂无内容" type="noSearchResult" content="这一行是说明文本，也可以没有">
            <template #footer>
                <m-button type="primary">Button</m-button>
            </template>
            </m-illustration>
            <m-illustration title="页面暂无内容" type="noData" content="这一行是说明文本，也可以没有">
            <template #footer>
                <m-button type="primary">Button</m-button>
            </template>
            </m-illustration>
            <m-illustration title="页面暂无内容" type="pageLoadFailure" content="这一行是说明文本，也可以没有">
            <template #footer>
                <m-button type="primary">Button</m-button>
            </template>
            </m-illustration>
            <m-illustration title="页面暂无内容" type="success" content="这一行是说明文本，也可以没有">
            <template #footer>
                <m-button type="primary">Button</m-button>
            </template>
            </m-illustration>
    </div>
</template>
<style lang="less" scoped>
.box{
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
}
.illustration-box{
        margin-bottom: 30px;
        justify-content: space-between;
        width: 300px;
        
}
</style>