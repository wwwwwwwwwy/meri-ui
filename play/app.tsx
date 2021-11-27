import { defineComponent, h } from "vue";
export default defineComponent({

  setup() {

    const click = () => {
      console.log("Hello World")
    };

    return () => (
      <div>
        <div style={
          {
            color: 'red',
            fontSize: '24px'
          }
        }>
          <m-icon></m-icon>
        </div>
      </div>
    )
  }
})