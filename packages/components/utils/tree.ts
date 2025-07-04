// 定义节点接口
interface TreeNode {
    id: string | number
    name: string
    checked: 'checked' | 'uncheck' | 'notNull'
    children?: TreeNode[]
    [key: string]: any
}

/**
 * 根据子节点的 checked 状态更新父节点的 checked 状态
 * @param treeData 树形数据
 * @param childrenKey 子节点字段名，默认为 'children'
 * @returns 更新后的树形数据
 */
export function updateParentCheckedState(
    treeData: TreeNode[],
    childrenKey: string = 'children'
): TreeNode[] {

    /**
     * 递归更新节点的 checked 状态
     * @param nodes 节点数组
     * @returns 更新后的节点数组
     */
    function updateNodes(nodes: TreeNode[]): TreeNode[] {
        if (!nodes || nodes.length === 0) {
            return nodes
        }

        nodes.forEach(node => {
            const children = node[childrenKey]

            // 如果有子节点，先递归处理子节点
            if (children && children.length > 0) {
                node[childrenKey] = updateNodes(children)

                // 根据子节点的状态更新当前节点的状态
                node.checked = calculateParentCheckedState(children)
            }
        })

        return nodes
    }

    /**
     * 根据子节点的 checked 状态计算父节点的状态
     * @param children 子节点数组
     * @returns 父节点的 checked 状态
     */
    function calculateParentCheckedState(children: TreeNode[]): 'checked' | 'uncheck' | 'notNull' {
        if (!children || children.length === 0) {
            return 'uncheck'
        }

        const checkedCount = children.filter(child => child.checked === 'checked').length
        const uncheckCount = children.filter(child => child.checked === 'uncheck').length
        const notNullCount = children.filter(child => child.checked === 'notNull').length

        // 如果所有子节点都是 checked 状态
        if (checkedCount === children.length) {
            return 'checked'
        }

        // 如果所有子节点都是 uncheck 状态
        if (uncheckCount === children.length) {
            return 'uncheck'
        }

        // 如果子节点有 checked 和 uncheck 混合状态，或者有 notNull 状态
        return 'notNull'
    }

    return updateNodes(treeData)
}

/**
 * 更新单个节点的父级状态（从当前节点向上遍历）
 * @param node 当前节点
 * @param treeData 完整的树形数据
 * @param childrenKey 子节点字段名
 * @param parentKey 父节点字段名
 * @returns 更新后的树形数据
 */
export function updateParentCheckedStateFromNode(
    node: TreeNode,
    treeData: TreeNode[],
    childrenKey: string = 'children',
    parentKey: string = 'parent'
): TreeNode[] {

    /**
     * 向上更新父节点状态
     * @param currentNode 当前节点
     */
    function updateParentState(currentNode: TreeNode) {
        const parent = currentNode[parentKey]

        if (parent) {
            const siblings = parent[childrenKey] || []
            const checkedCount = siblings.filter((sibling: TreeNode) => sibling.checked === 'checked').length
            const uncheckCount = siblings.filter((sibling: TreeNode) => sibling.checked === 'uncheck').length

            if (checkedCount === siblings.length) {
                parent.checked = 'checked'
            } else if (uncheckCount === siblings.length) {
                parent.checked = 'uncheck'
            } else {
                parent.checked = 'notNull'
            }

            // 递归更新上级父节点
            updateParentState(parent)
        }
    }

    // 找到对应的节点并更新
    function findAndUpdateNode(nodes: TreeNode[], targetId: string | number): boolean {
        for (let i = 0; i < nodes.length; i++) {
            if (nodes[i].id === targetId) {
                updateParentState(nodes[i])
                return true
            }

            if (nodes[i][childrenKey] && nodes[i][childrenKey].length > 0) {
                if (findAndUpdateNode(nodes[i][childrenKey], targetId)) {
                    return true
                }
            }
        }
        return false
    }

    findAndUpdateNode(treeData, node.id)
    return treeData
}

/**
 * 批量更新多个节点的父级状态
 * @param nodeIds 需要更新的节点ID数组
 * @param treeData 完整的树形数据
 * @param childrenKey 子节点字段名
 * @param parentKey 父节点字段名
 * @returns 更新后的树形数据
 */
export function batchUpdateParentCheckedState(
    nodeIds: (string | number)[],
    treeData: TreeNode[],
    childrenKey: string = 'children',
    parentKey: string = 'parent'
): TreeNode[] {
    let updatedTree = JSON.parse(JSON.stringify(treeData))

    nodeIds.forEach(nodeId => {
        const node = findNodeById(updatedTree, nodeId)
        if (node) {
            updatedTree = updateParentCheckedStateFromNode(node, updatedTree, childrenKey, parentKey)
        }
    })

    return updatedTree
}

/**
 * 根据ID查找节点
 * @param treeData 树形数据
 * @param id 节点ID
 * @returns 找到的节点或null
 */
function findNodeById(treeData: TreeNode[], id: string | number): TreeNode | null {
    for (const node of treeData) {
        if (node.id === id) {
            return node
        }

        if (node.children && node.children.length > 0) {
            const found = findNodeById(node.children, id)
            if (found) {
                return found
            }
        }
    }

    return null
}

// 使用示例
export const exampleUsage = () => {
    const treeData: TreeNode[] = [
        {
            id: 1,
            name: '根节点',
            checked: 'uncheck',
            children: [
                {
                    id: 2,
                    name: '子节点1',
                    checked: 'checked',
                    children: [
                        { id: 4, name: '叶子节点1', checked: 'checked' },
                        { id: 5, name: '叶子节点2', checked: 'checked' }
                    ]
                },
                {
                    id: 3,
                    name: '子节点2',
                    checked: 'uncheck',
                    children: [
                        { id: 6, name: '叶子节点3', checked: 'uncheck' },
                        { id: 7, name: '叶子节点4', checked: 'uncheck' }
                    ]
                }
            ]
        }
    ]

    // 更新整个树的父级状态
    const updatedTree = updateParentCheckedState(treeData)
    console.log('更新后的树:', updatedTree)

    return updatedTree
} 