import { templateRef, useEventListener,useVirtualList,UseVirtualListItem,useElementSize,useTemplateRefsList  } from '@vueuse/core';
import { defineComponent, h, ref ,Transition,PropType,toRaw, Ref, VNode, computed,Fragment,watch, nextTick,reactive, ComponentPublicInstance} from 'vue';
import treeProps, {TreeNode} from "./TreeSelectProps"
import '../styles/index.less'
import _ from 'lodash'
import Tree from '../../tree/src/Tree'
import Select from '../../select/src/Select'
const TreeSelect = defineComponent({
    name: "TreeSelect",
    props: treeProps,
    emits: ["focus", "blur", "update:modelValue","change","currentNode"],
    setup(props, { slots, attrs, emit,expose }) {

        const classNames = ref(new Set(['m-tree-select']));
        const renderFn = () => {
            return (
                <div class={Array.from(classNames.value)}>
                    树选择
                    <Select>
                        <Tree {...props} />
                    </Select>
                    
                </div>
            )
        }
        return {
            renderFn
        }
    },
    render(){
        return this.renderFn()
    }
})
export default TreeSelect;