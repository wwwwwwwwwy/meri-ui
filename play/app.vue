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

    <div class="test"></div>

    <m-button @click="createLoadingApi({fullscreen:true})">加载</m-button>
  </div>
</template>

<script lang="ts">
import {defineComponent, ref, h, nextTick} from "vue";
import notification from "../packages/components/notification";
import loading from "../packages/components/loading/src/LoadingApi";

export default defineComponent({
  setup() {

    const handleOpen = (type: string, position: string, duration: number) => {
      if (type == 'clear') {
        notification.destroyAll();
        return;
      }
      notification[type]({
        title: '标题',
        // content: '2022.02.13所提交的启用策略申请已审批通过，所申请策略已流转到“已启用策略”中。',
        content: '<strong>This is <i>HTML</i> string</strong>',
        dangerouslyUseHTMLString: true,
        position: position,
        duration: duration,
        // showClose: false,

        footer: [
          {
            type: 'default',
            text: 'close',
            action: () => {
              console.log(11111111111)
            }
          },
          {
            type: 'primary',
            text: 'btn',
            action: () => {
              console.log(222)
            }
          },
          {
            type: 'link',
            text: '查看详情',
            action: () => {
              console.log('查看详情')
            }
          },
          // {
          //   type: 'custom',
          //   text: h('span', null, '查看详情'),
          //   action: () => {
          //     console.log('查看详情')
          //   }
          // },
          {
            type: 'custom',
            text: "<span style='color: red'>查看</span>",
            action: () => {
              console.log('查看详情')
            }
          }
        ],
        // footer: 'str',
        onClick: function () {
          console.log(111111)
        }
      })
    }

    const createLoadingApi = () => {
      const i: any = loading({});
      console.log(i);

    };

    return {handleOpen, createLoadingApi};
  },

});
</script>
