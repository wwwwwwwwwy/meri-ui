/**
 * @Description:  notification 组件
 * @author: Xiao'Hong
 * @date: 2022/6/15
 * @fileName: notification
 */

import {defineComponent, h, createVNode, render} from 'vue';
import {notificationProps} from "./NotificationType";

const notificationIcons = {
    success: <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path fill-rule="evenodd" clip-rule="evenodd"
              d="M11 0C17.0751 0 22 4.92487 22 11C22 17.0751 17.0751 22 11 22C4.92487 22 0 17.0751 0 11C0 4.92487 4.92487 0 11 0Z"
              fill="#14C4C4"/>
        <path fill-rule="evenodd" clip-rule="evenodd"
              d="M14.6663 7.59114L15.2409 8.07323C15.5583 8.33933 15.5997 8.81239 15.3334 9.1297C15.3334 9.12975 15.3333 9.1298 15.3331 9.12972L10.3172 15.1042C10.0507 15.4213 9.57776 15.4626 9.26038 15.1965L8.11131 14.2324L13.6095 7.68345C13.876 7.36641 14.3489 7.3251 14.6663 7.59114Z"
              fill="white"/>
        <path fill-rule="evenodd" clip-rule="evenodd"
              d="M6.18837 11.5559L6.6916 10.997C6.96439 10.6941 7.42922 10.6645 7.73821 10.9304L11.2659 13.9667L10.3061 15.1216C10.0414 15.4402 9.56852 15.4838 9.24996 15.2191C9.24603 15.2158 9.24214 15.2125 9.23827 15.2091L6.25467 12.6247C5.94159 12.3535 5.90764 11.8798 6.17884 11.5667C6.18199 11.5631 6.18516 11.5595 6.18837 11.5559Z"
              fill="white"/>
    </svg>,
};


export default defineComponent({
    name: "Notification",
    props: notificationProps,
    render() {
        return (
            <div class="m-notification success left" role="alert">
                <div class="m-notification__group">
                    <div class="m-notification__icon">
                        {notificationIcons.success}
                    </div>

                    <div class="m-notification__group-box">
                        <div class="m-notification__group-title">启用策略 申请成功</div>
                        <div class="m-notification__group-text">2022.02.13所提交的启用策略申请已审批通过，所申请策略已流转到“已启用策略”中。</div>

                        <div class="m-notification__group-close">
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"
                                 xmlns="http://www.w3.org/2000/svg">
                                <path fill-rule="evenodd" clip-rule="evenodd"
                                      d="M7.15231 5.99086L12.7643 0.378906L13.8866 1.5013L8.2747 7.11326L13.8866 12.7252L12.7643 13.8476L7.15231 8.23565L1.54036 13.8476L0.417969 12.7252L6.02992 7.11326L0.417969 1.5013L1.54036 0.378906L7.15231 5.99086Z"
                                      fill="#8D9399"/>
                            </svg>
                        </div>
                    </div>



                </div>
                <div class="m-notification__link">查看详情</div>
            </div>
        )
    },
    setup(props: any, {emit}) {

    },

})


