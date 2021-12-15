
import { defineComponent, h, ref, PropType, computed } from 'vue';
import { } from '../../utils/types';
import { } from "./SelctOptionProps"

const selctOptionProps = {

} as const;

const SelctOption = defineComponent({
    name: "SelctOption",
    props: selctOptionProps,
    emits: ['click'],
    setup(props, { slots, attrs, emit }) {


        return () => {

            return (
                <div>
                    {slots.default?.()}
                </div>
            )
        }
    }
})
export default SelctOption;
