/*
 * @Description: 级联选择器
 */
import {defineComponent, h, PropType, ref, reactive} from 'vue';
import CascaderProps from './CascaderProps'

const Cascader = defineComponent({
    name: "Cascader",
    props: CascaderProps,
    emits: [],
    components: {},
    setup(props, {slots, attrs, emit}) {
        // 帮助方法 - 处理数据
        const helpGetTreeData = (treeData: Array, parent: any) => {
            treeData.forEach((item : any) => {
                item.parent = parent;
                if (Array.isArray(item.children)) {
                    helpGetTreeData(item.children, item);
                }
            })
        }
        helpGetTreeData(props.options, null);

        // 选中的数据
        let inputValue = ref('');
        // 当前选中的数据Id
        let selectId = ref('');
        // 当前点击项所在的层级下标
        let clickLevel = ref(0);
        // 初始化数据
        let itemList = reactive([props.options]);

        // 帮助方法 - 拼接父级路径
        const helpGetFullPath = (data: any, result: Array) => {
            result.push(data.name);
            if (data.parent) {
                helpGetFullPath(data.parent, result);
            }
        }

        // 点击显示子级，需要往数据列表里添加
        const handleClick = (item: any, level: Number) => {
            // 1. 是否是叶子节点
            if (Array.isArray(itemList)) {
                if (Array.isArray(item.children) && item.children.length) {
                    // 考虑需要追加还是重新赋值
                    itemList.splice(level + 1)
                    itemList.push(item.children)
                } else {
                    // 叶子节点，带着父级路径回显到input框中
                    let fullpath = [];
                    helpGetFullPath(item, fullpath);
                    inputValue.value = fullpath.join(' / ');
                    selectId.value = item.id;
                }
            }
            console.log("点击事件：", itemList);
        }

        const renderUI = () => {
            return (<div
                class={[
                    'm-cascader',
                ]}
            >
                <div
                    class='m-cascader__result'
                    style={{width: `${props.width}px`}}
                >
                    <span class='m-cascader__result_caption'>标签：</span>
                    <input
                        class='m-cascader__result_input'
                        type="text"
                        placeholder="请选择"
                        value={inputValue.value}
                        // readonly
                    />
                    <span>*</span>
                </div>
                {/*需要放到popver中*/}

                <div>
                    <div class='m-cascader__list-box'>
                        {
                            itemList.map((o, level) => {
                                return (<div
                                    class='m-cascader__list'
                                    style={{width: `${props.width / 2}px`}}
                                >
                                    {
                                        o.map(item => {
                                            return (
                                                <span
                                                    class={['m-cascader__list_item', item.id === selectId.value ? 'active' : '']}
                                                    onClick={() => {
                                                        handleClick(item, level)
                                                    }}
                                                >
                                                    <span class='m-cascader__list_item-text'>{item.name}</span>
                                                    <span class='m-cascader__list_item-arrow'>&</span>
                                                </span>
                                            )
                                        })
                                    }
                                </div>)
                            })
                        }
                    </div>

                </div>
            </div>)
        }

        return {renderUI, itemList}
    },
    render() {
        return this.renderUI();
    }
})
export default Cascader;