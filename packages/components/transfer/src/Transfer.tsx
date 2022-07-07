import { defineComponent, h, ref, PropType, computed } from 'vue';
import TransferProps from "./TransferProps"

const Button = defineComponent({
    name: "Transfer",
    props: TransferProps,
    emits: ['click'],
    setup(props, { slots, attrs, emit }) {
        console.log(props)

        return () => {

            return (
                <div class={}>

                </div>
            )
        }
    }
})
export default Button;