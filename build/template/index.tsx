import { defineComponent, h, ref, PropType, computed } from 'vue';
import { } from '../../utils/types';
import { } from "./${componentName}Props"

const ${ dir }Props = {

} as const;

const ${ componentName } = defineComponent({
    name: "${componentName}",
    props: ${ dir }Props,
    emits: ['click'],
    setup(props, { slots, attrs, emit }) {


    return() => {

    return (
        <div>
            {slots.default?.()}
        </div>
    )
}
                }
            })
export default ${ componentName };