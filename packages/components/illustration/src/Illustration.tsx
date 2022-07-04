import { defineComponent, h, ref, PropType, computed } from 'vue';
import { Disabled } from '../../utils/types';
import ikonProps from "./IllustrationProps"
import nocontent from '../static/normal/no-content.svg'
import noaccess from '../static/normal/no-access.svg'
import nomessage from '../static/normal/no-message.svg'
import networkdisconnected from '../static/normal/network-disconnected.svg'
import nodata from '../static/normal/no-data.svg'
import nosearchresult from '../static/normal/no-search-result.svg'
import pageloadfailure from '../static/normal/page-load-failure.svg'
import success from '../static/normal/success.svg'
const Illustration = defineComponent({
    name: "Illustration",
    props: ikonProps,
    emits: ['click'],
    setup(props, { slots, attrs, emit }) {
        console.log(props.size)
        
        return () => {
            const size = props.size == 'small' ? 'small' : 'normal';
            let img;
            let title ;
            let description;
            let handle;
            
            if( slots.img ) {
                img = <div className='img-box'>{slots.img()}</div>
                
            }else if( props.type ) {
                img = <div className='img-box'>
                        <img src={nomessage} alt="" />
                    </div>
                
            }
            
            if( slots.title ) {
                title = <div className='title-box'>{slots.title()}</div>
            }else if( props.title ) {
                title = <div className='title-box'>{props.title}</div>
            }
            if( slots.description ) {
                description = <div className='description-box'>{slots.description()}</div>
            }else if( props.description ) {
                description = <div className='description-box'>{props.description}</div>
            }
            if( slots.handle ) {
                handle = <div className='description-box'>{slots.handle()}</div>
            }
            return (
                <div className='illustration-box' v-show={title}>
                    {img ? img : ''}
                    {title ? title : ''}
                    {description ? description : ''}
                    {handle ? handle : ''}
                </div>
            )
        }
    }
})
export default Illustration;