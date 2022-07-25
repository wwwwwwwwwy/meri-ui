<template>
 <div> 
   <div style="margin-right:30px;" v-tooltip.right.dark="'这是黑色白字样式'">这是右边</div>
   <div style="margin-top:30px"  v-tooltip.rightTop.dark="'这是黑色白字样式'">这是右上</div>
   <div style=";margin-top:30px"  v-tooltip.rightBottom.dark="'这是黑色白字样式'">这是右下</div>
   <div style="margin-top:30px"  v-tooltip.top.dark="'这是黑色白字样式'">这是上</div>
   <div style="margin-left:250px;margin-top:30px"  v-tooltip.bottom.light="'这是白底黑字'">这是下</div>
   <div style="margin-left:250px;margin-top:30px"  v-tooltip.left.light="'这是白底黑字'">这是左</div>
   <div style="margin-left:250px;margin-top:30px"  v-tooltip.leftTop.light="'这是白底黑字'">这是左上</div>
   <div style="margin-left:250px;margin-top:30px"  v-tooltip.leftBottom.light="'这是白底黑字'">这是左下</div>
 </div>
</template>