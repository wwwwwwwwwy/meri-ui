import { defineComponent, h, ref } from "vue";
export default defineComponent({

  setup() {
      const slots = {
          default: () => <div>我是插槽内容哈</div>
      }
      const avatar=ref()
      const onError=(e:any)=>{
          console.log('出错了',e)
      }
    return () => (
        <div>
            <m-icon type="iconxunjian" />
            <m-avatar v-slots={slots} color="#fff" />
            <m-avatar color="#fff">
                {{
                    default: () => <div>我也是插槽内容哈</div>
                }}
            </m-avatar>
            <m-avatar size="large"/>
            <m-avatar size="large" radius="0" />
            <m-avatar ref={avatar} onError={onError} size={50} src="https://gimg2.baidu.com/image_search/src=http%3A%2F%2Fseopic.699pic.com%2Fphoto%2F40002%2F4104.jpg_wh1200.jpg&refer=http%3A%2F%2Fseopic.699pic.com&app=2002&size=f9999,10000&q=a80&n=0&g=0n&fmt=jpeg?sec=1641717743&t=5b7cc9033ff47de1e2b16073d245e64c"/>
            <m-avatar ref={avatar} onError={onError} size={50} src="public/avatar-default.png"/>
        </div>
    )
  }
})