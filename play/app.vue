<!--
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: yuanxiongfeng
 * @LastEditTime: 2022-07-18 12:44:58
-->
<template>
  <m-illustration :title="'暂无数据'"></m-illustration>
  <m-illustration :title="'1212121'" size="small" type="pageLoadFailure" content="121212121212">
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


  <m-button @click="createLoadingApi()">加载</m-button>
  <div class="test" style=" margin: 0 auto; width: 500px;height: 500px;background-color: red;border: 1px solid red;"></div>

  <div style="width: 100px;height: 2000px"></div>

</template>


<script lang="ts">
import {defineComponent, ref, h, nextTick} from "vue";
import notification from "../packages/components/notification";
import loading, {} from "../packages/components/loading/src/service";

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

      const l = loading({
        target: ".test",
        // fullscreen: true,
        // progressBar: true,
        // lock: true,
      });

      setTimeout(() => {
        // l.destroy()
      }, 5000)

    };

    // createLoadingApi({fullscreen:true})

    return {handleOpen, createLoadingApi};
  },

    const openError= ()=>{
      $Message.error({
        title: '1234345',
        showClose: true
        // button: 'default',
        // buttonClick: ()=>{
        //   console.log(list)
        // }
      });
    }
    const clickItem = (...argu: any) => console.log(argu);

    return { list, clickItem, openMessage, openError };
  },
});
</script>
<style>
html,
body,
#app {
  height: 100%;
  width: 100%;
  margin: 0;
}
* {
  box-sizing: border-box;
}
.aaa {
  width: 200px;
  text-overflow: ellipsis;
  overflow: hidden;
  white-space: nowrap;
}
.ssssss {
  height: 100%;
  width: 100%;
  display: flex;
}
.left {
  flex: 1;
  overflow: auto;
  margin-right: 20px;
}
.left > div {
  height: 200px;
}
.left > div:nth-of-type(even) {
  background-color: bisque;
}
.right {
  flex: 0 0 230px;
}
</style>
