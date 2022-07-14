<template>
  <div>
    <m-illustration :title="'暂无数据'"></m-illustration>
    <m-illustration :title="'1212121'" size="small" type="success" content="121212121212">
      <template #footer>
        <m-button type="primary">topRight</m-button>
      </template>
    </m-illustration>
    <m-illustration :title="'1212121'" type="noData">
      <template #footer>
        <m-button @click="handleOpen('success','topRight',0)">topRight</m-button>
        <m-button @click="handleOpen('error','topLeft',2000)">topLeft</m-button>
        <m-button @click="handleOpen('info','bottomLeft',6000)">bottomLeft</m-button>
        <m-button @click="handleOpen('warning','bottomRight',8000)">bottonRight</m-button>
        
      </template>
    </m-illustration>
    <br/>
    <m-button @click="handleOpen('success','topRight',8000)">topRight</m-button>
    <m-button @click="handleOpen('clear','bottomRight',0)">destroyAll</m-button>
    <m-button @click="close()">close</m-button>
  </div>
  <div class="box" ref="boxDom" id="box">
    box-------
  </div>
</template>

<script lang="ts">
import {defineComponent, ref,h, onMounted} from "vue";
import notification from "../packages/components/notification";
const boxDom = ref<HTMLElement|null>();
const notifications = ref<any>();
export default defineComponent({
  setup() {
    const handleOpen = (type: string,position: string,duration: number) => {
      if( type == 'clear' ) {
        notification.destroyAll();
        return;
      }
      let notificationA = notification[type]({
        title: '标题',
        content: '<strong>This is <i>HTML</i> string</strong>',
        dangerouslyUseHTMLString: true,
        position: position,
        customClass: 'customNotification',
        duration: duration,
        // maxCount: 4,
        // offset: 20,
        // showClose: false,
        // appendTo: document.getElementById('box'),
        footer: [
              {
                type: 'default',
                text: 'close',
                action: () => {
                  console.log('close')
                }
              },
              {
                type: 'primary',
                text: 'btn',
                action: () => {
                  console.log('btn')
                }
              },
              {
                type: 'link',
                text: '查看详情',
                action: () => {
                  console.log('查看详情1')
                }
              },
              {
                type: '',
                text: "关闭",
                action: (res: any) => {
                  // console.log(res)
                  res.close()
                }
              }
        ],
        onClick: function() {
          console.log('点击')
        },
        onClose: function() {
          console.log('关闭')
        }
      })
      
      notifications.value = notificationA;
      
    }
    const close = () => {
      notification.close(notifications.value)
    }
    return {handleOpen,close};
  },
  

});
</script>
