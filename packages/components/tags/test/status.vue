<template>
  <div style="gap: 0">
    <m-tag type="processing">Processing</m-tag>
    <m-tag type="error">Error</m-tag>
    <m-tag type="completed">Completed</m-tag>
    <m-tag type="rejected">Rejected</m-tag>
    <m-tag type="canceled">Canceled</m-tag>
    <m-tag icon="IconTransfer" style="margin-left: 12px" color="#AC2F28" size="large"> 红酒 </m-tag>
    <m-tag color="#4E1BA7" size="large" style="margin-left: 12px">
      <template #icon>
        <i class="m-icon IconStrategy"></i>
      </template>
      大标签
    </m-tag>
  </div>
</template>
