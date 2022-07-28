/*
 * @Description: 级联选择器
 */
import {defineComponent, h, PropType, ref, reactive} from 'vue';
import CascaderProps from './CascaderProps';
import {IconMeriComponentArrowDown, IconMeriComponentArrowRight} from 'meri-icon';
import "meri-icon/lib/style.css";
import MCheckbox from "../../checkbox";

const Cascader = defineComponent({
    name: "Cascader",
    props: CascaderProps,
    emits: [],
    components: {
        IconMeriComponentArrowDown,
        IconMeriComponentArrowRight,
        MCheckbox,
    },
    setup(props, {slots, attrs, emit}) {
        // 帮助方法 - 处理数据
        const helpGetTreeData = (treeData: Array, parent: any) => {
            treeData.forEach((item: any) => {
                // 父级节点
                item.parent = parent;
                // 多选是否选中
                props.multiple && (item.checked = 'uncheck');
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
        // 获取当前选中节点的所有父节点id：用于显示选中态
        let selectParentIds = ref([]);
        // 初始化数据
        let itemList = reactive([props.options]);
        // let itemList = lists.value;

        // 帮助方法 - 拼接父级路径
        const helpGetFullPath = (data: any, result: Array) => {
            result.push({id: data.id, name: data.name});
            if (data.parent) {
                helpGetFullPath(data.parent, result);
            }
        }

        // 帮助方法 - 更改所有子级的选中状态
        const helpSetChildrenChecked = (treeData: any, value: any) => {
            if (Array.isArray(treeData) && treeData.length) {
                treeData.forEach(o => {
                    o.checked = value;
                    if (Array.isArray(o.children)) {
                        helpSetChildrenChecked(o.children);
                    }
                })
            }
        }

        // 帮助方法 - 更改所有父级的选中状态
        const helpSetParentChecked = (treeData: any, parent: any) => {
            // 取消选中(子集全部取消选中)、半选（子集有选中但未全选）、选中（子集全部选中）
            if (Array.isArray(treeData) && treeData.length) {
                if (treeData.every(child => child.checked === 'uncheck')) {
                    parent.checked = 'uncheck';
                } else if (treeData.every(child => child.checked === 'checked')) {
                    parent.checked = 'checked';
                } else {
                    parent.checked = 'notNull';
                }
                parent.parent && (helpSetParentChecked(parent.parent.children, parent.parent));
            }
        }

        // 事件 - 点击显示子级
        const handleClick = (item: any, level: Number) => {
            if (Array.isArray(itemList)) {
                let fullpath = [];
                helpGetFullPath(item, fullpath);
                // 1. 展开子节点
                if (Array.isArray(item.children) && item.children.length) {
                    itemList.splice(level + 1)
                    itemList.push(item.children)
                } else {
                    //2. 叶子节点，带着父级路径回显到input框中
                    inputValue.value = fullpath.map(o => o.name).reverse().join(' / ');
                    selectId.value = item.id;
                }
                // 获取当前选中项所有父级id列表
                selectParentIds.value = fullpath.map(o => o.id);
                console.log("点击事件：", item.id, selectParentIds.value);
            }
        }

        // 事件 - 多选框选中变更
        const handleCheckChange = (item: any) => {
            // test.value += 1;
            // 1. 非末级选中，更改所有子集的选中状态
            setTimeout(() => {
                if (Array.isArray(item.children) && item.children.length) {
                    helpSetChildrenChecked(item.children, item.checked);
                    console.log("触发change事件：", item);
                } else {
                    // 2. 末级选中，更改父级选中状态
                    item.parent && (helpSetParentChecked(item.parent.children, item.parent));
                }
            })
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
                    <IconMeriComponentArrowDown color="#C4C9CF"/>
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
                                                    class={['m-cascader__list_item', selectParentIds.value.includes(item.id) && 'active']}
                                                    onclick={() => {
                                                        handleClick(item, level)
                                                    }}
                                                >
                                                    <MCheckbox
                                                        v-model={item.checked}
                                                        onclick={() => handleCheckChange(item)}
                                                    />
                                                    <span>
                                                        <span class='m-cascader__list_item-text'>{item.name}</span>
                                                        {/*有子集的显示右侧的展开箭头*/}
                                                        {Array.isArray(item.children) && item.children.length &&
                                                        <IconMeriComponentArrowRight color="#8B949E"/>}
                                                    </span>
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

        return {renderUI, itemList, selectParentIds}
    },
    render() {
        return this.renderUI();
    }
})
export default Cascader;