import { defineComponent, h, ref, PropType, computed } from 'vue';
import { Disabled, Size } from '../../utils/types';
import tableProps from "./TableProps"
import TableHeader from "./TableHeader"


const Table = defineComponent({
    name: "Table",
    props: tableProps,
    emits: [],
    setup(props, { slots, attrs, emit }) {

        return () => {

            return (
                <div class='m-table' >
                    <div class="container-left boxshow">
                        <div class="m-table-header">
                    
                            <div class="m-table-header-group">
                                {/* 单独的列 */}
                                <div class="m-table-header-group-column">

                                    <div class="m-table-header-group-column-cell">

                                        <span class="m-table-header-group-column-cell-title">
                                            1
                                        </span>

                                    </div>



                                    <div class="m-table-header-group">
                                        <div class="m-table-header-group-column">
                                            <div class="m-table-header-group-column-cell">

                                                <span class="m-table-header-group-column-cell-title">
                                                    11
                                                </span>

                                            </div>
                                        </div>
                                        <div class="m-table-header-group-column">
                                            <div class="m-table-header-group-column-cell">
                                                <span class="m-table-header-group-column-cell-title">
                                                    12
                                                </span>
                                            </div>

                                            <div class="m-table-header-group">
                                                <div class="m-table-header-group-column">
                                                    <div class="m-table-header-group-column-cell">

                                                        <span class="m-table-header-group-column-cell-title">
                                                            121
                                                        </span>

                                                    </div>
                                                </div>
                                                <div class="m-table-header-group-column">
                                                    <div class="m-table-header-group-column-cell">
                                                        <span class="m-table-header-group-column-cell-title">
                                                            122
                                                        </span>
                                                    </div>
                                                    <div class="m-table-header-group">
                                                        <div class="m-table-header-group-column">
                                                            <div class="m-table-header-group-column-cell">

                                                                <span class="m-table-header-group-column-cell-title">
                                                                    1221
                                                                </span>

                                                            </div>
                                                        </div>
                                                        <div class="m-table-header-group-column">
                                                            <div class="m-table-header-group-column-cell">
                                                                <span class="m-table-header-group-column-cell-title">
                                                                    1222
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                        </div>
                                    </div>
                                </div>

                            </div>


                        </div>
                    </div>
                    <div class="container"></div>
                    <div class="container-right boxshow"></div>
                </div>
            )
        }
    }
})
export default Table;