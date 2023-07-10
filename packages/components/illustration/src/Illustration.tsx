import { defineComponent, h, ref, PropType, computed } from 'vue';
import { Disabled } from '../../utils/types';
import illustrationProps from "./IllustrationProps"

import NocontentIcon from './svg/NoContentIcon'
import NoAccessIcon from './svg/NoAccessIcon'
import NoMessageIcon from './svg/NoMessageIcon'
import NetworkDisconnectedIcon from './svg/NetworkDisconnectedIcon'
import NoSearchResultIcon from './svg/NoSearchResultIcon'
import NoDataIcon from './svg/NoDataIcon'
import PageLoadFailureIcon from './svg/PageLoadFailureIcon'
import SuccessIcon from './svg/SuccessIcon'
import ErrorIcon from './svg/ErrorIcon'

const iconRenderMap = {
    noContent: (size:any) => <NocontentIcon />,
    noAccess: (size:any) => <NoAccessIcon />,
    noMessage: (size:any) => <NoMessageIcon/>,
    networkDisconnected: (size:any) => <NetworkDisconnectedIcon />,
    noSearchResult: (size:any) => <NoSearchResultIcon />,
    noData: (size:any) => <NoDataIcon />,
    pageLoadFailure: (size:any) => <PageLoadFailureIcon />,
    success: (size:any) => <SuccessIcon />,
    error: (size:any) => <ErrorIcon />
}
const Illustration = defineComponent({
    name: "Illustration",
    props: illustrationProps,
    emits: ['click'],
    setup(props, { slots, attrs }) {
        return () => {
            if( !props.title && !slots.title) {
                return ''
            }
            const size = props.size || 'normal';
            let img;
            let title ;
            let content;
            let footer;
            
            if( slots.img ) {
                img = <div  class='img-box'>{slots.img()}</div>
            }else if( props.type ) {
                img = <div  class='img-box'>
                        {iconRenderMap[props.type](size)}
                    </div>
                
            }
            
            if( slots.title ) {
                title = <div  class='title-box'>{slots.title()}</div>
            }else if( props.title ) {
                title = <div  class='title-box'>{props.title}</div>
            }
            if( slots.content ) {
                content = <div  class='description-box'>{slots.content()}</div>
            }else if( props.content ) {
                content = <div  class='description-box'>{props.content}</div>
            }
            if( slots.footer ) {
                footer = <div  class='footer-box'>{slots.footer()}</div>
            }
            return (
                <div  class='illustration-box' v-show={title}>
                    {img ? img : ''}
                    {title ? title : ''}
                    {content ? content : ''}
                    {footer ? footer : ''}
                </div>
            )
        }
    }
})
export default Illustration;
