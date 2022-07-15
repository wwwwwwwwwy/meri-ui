<template>
<div class="box">
    <m-illustration title="页面暂无内容" type="noContent" size="small" content="这一行是说明文本，也可以没有">
      <template #footer>
        <m-button type="primary">Button</m-button>
      </template>
    </m-illustration>
    <m-illustration title="页面暂无内容" type="noAccess" size="small" content="这一行是说明文本，也可以没有">
      <template #footer>
        <m-button type="primary">Button</m-button>
      </template>
    </m-illustration>
    <m-illustration title="页面暂无内容" type="noMessage" size="small" content="这一行是说明文本，也可以没有">
      <template #footer>
        <m-button type="primary">Button</m-button>
      </template>
    </m-illustration>
    <m-illustration title="页面暂无内容" type="networkDisconnected" size="small" content="这一行是说明文本，也可以没有">
      <template #footer>
        <m-button type="primary">Button</m-button>
      </template>
    </m-illustration>
    <m-illustration title="页面暂无内容" type="noSearchResult" size="small" content="这一行是说明文本，也可以没有">
      <template #footer>
        <m-button type="primary">Button</m-button>
      </template>
    </m-illustration>
    <m-illustration title="页面暂无内容" type="noData" size="small" content="这一行是说明文本，也可以没有">
      <template #footer>
        <m-button type="primary">Button</m-button>
      </template>
    </m-illustration>
    <m-illustration title="页面暂无内容" type="pageLoadFailure" size="small" content="这一行是说明文本，也可以没有">
      <template #footer>
        <m-button type="primary">Button</m-button>
      </template>
    </m-illustration>
    <m-illustration title="页面暂无内容" type="success" size="small" content="这一行是说明文本，也可以没有">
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