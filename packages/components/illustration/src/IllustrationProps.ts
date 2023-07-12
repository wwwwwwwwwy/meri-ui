/*
 * @Author: qiaoyingchun yilia_qiaoyingchun@163.com
 * @Date: 2022-07-18 09:50:00
 * @LastEditors: qiaoyingchun yilia_qiaoyingchun@163.com
 * @LastEditTime: 2023-07-10 15:46:46
 * @FilePath: \meri-ui\packages\components\illustration\src\IllustrationProps.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { PropType, VNodeChild } from "vue";
type IllustrationType = 'noContent'| 'noAccess' | 'noMessage' | 'networkDisconnected' | 'noSearchResult' | 'noData' | 'pageLoadFailure' | 'success' | 'error' ;
type SizeType = 'small | normal'
const illustrationProps = {
    // size: {//大小norma'/small
    //     type: String as PropType<SizeType>,
    //     default: 'normal',
    // },
    type: {//类型
        type: String as PropType<IllustrationType>,
        default: ""
    },
    title: {//标题 必填项
        type: String as PropType<string>,
        default: ""
    },
    content: {//描述
        type: String as PropType<string>,
        default: ""
    },
} as const;


export default illustrationProps;