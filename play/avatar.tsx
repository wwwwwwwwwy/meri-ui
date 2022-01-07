import { defineComponent, h, ref } from "vue";
export default defineComponent({

  setup() {
      const slots = {
          default: () => <div>我是插槽内容哈</div>
      }
      const onError=(e:any)=>{
          console.log('出错了',e)
      }
    return () => (
        <div>
            <m-avatar type="text" v-slots={slots}/>
            <m-avatar type="text">
                {{
                    default: () => <div>我也是插槽内容哈</div>
                }}
            </m-avatar>
            <m-avatar size="large"/><br/>
            <m-avatar size="large" radius="0" />
            <m-avatar onError={onError} size={80} src="public/meri-plus/avatar-default.png"/>
        </div>
    )
  }
})