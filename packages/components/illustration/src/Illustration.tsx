import { defineComponent, h, ref, PropType, computed } from 'vue';
import { Disabled } from '../../utils/types';
import illustrationProps from "./IllustrationProps"

import NocontentIcon from './icons/NoContentIcon'
import NoAccessIcon from './icons/NoAccessIcon'
import NoMessageIcon from './icons/NoMessageIcon'
import NetworkDisconnectedIcon from './icons/NetworkDisconnectedIcon'
import NoSearchResultIcon from './icons/NoSearchResultIcon'
import NoDataIcon from './icons/NoDataIcon'
import PageLoadFailureIcon from './icons/PageLoadFailureIcon'
import SuccessIcon from './icons/SuccessIcon'

const iconRenderMap = {
    noContent: (size:any) => <NocontentIcon size={size}/>,
    noAccess: (size:any) => <NoAccessIcon size={size}/>,
    noMessage: (size:any) => <NoMessageIcon />,
    networkDisconnected: (size:any) => <NetworkDisconnectedIcon size={size}/>,
    noSearchResult: (size:any) => <NoSearchResultIcon size={size}/>,
    noData: (size:any) => <NoDataIcon />,
    pageLoadFailure: (size:any) => <PageLoadFailureIcon size={size}/>,
    success: (size:any) => <SuccessIcon size={size} />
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
            const size = props.size == 'small' ? 'small' : 'normal';
            let img;
            let title ;
            let content;
            let footer;
            
            if( slots.img ) {
                img = <div className='img-box'>{slots.img()}</div>
            }else if( props.type ) {
                img = <div className='img-box'>
                        {iconRenderMap[props.type](size)}
                    </div>
                
            }
            
            if( slots.title ) {
                title = <div className='title-box'>{slots.title()}</div>
            }else if( props.title ) {
                title = <div className='title-box'>{props.title}</div>
            }
            if( slots.content ) {
                content = <div className='description-box'>{slots.content()}</div>
            }else if( props.content ) {
                content = <div className='description-box'>{props.content}</div>
            }
            if( slots.footer ) {
                footer = <div className='footer-box'>{slots.footer()}</div>
            }
            return (
                <div className='illustration-box' v-show={title}>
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