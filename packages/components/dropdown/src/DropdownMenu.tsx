/*
 * @Author: Devin
 * @Date: 2022-06-28 17:53:11
 * @LastEditors: Devin
 * @LastEditTime: 2022-07-28 18:35:47
 */
import { computed, defineComponent, h, ref, watch } from 'vue';
import { resolveWrappedSlot } from '../../utils/resolve-slot';
import DropdownDivider from './DropdownDivider';
import DropdownItem from './DropdownItem';
import MInput from '../../input';
export default defineComponent({
  props: {
    options: {
      type: Array,
      default: () => []
    },
    onSelect: {
      type: Function
    },
    showDropdown: Boolean,
    activeItem: String,
    emptyText: String,
    showSearch: Boolean,
    search: {
      type: [String, Number],
      default: ''
    }
  },
  emits: ['select', 'active', 'updateSearch'],
  components: { MInput },
  setup(props, { emit, slots }) {
    const active: any = ref<string | undefined>(props.activeItem);
    const search = ref<string | number>(props.search);
    watch(active, () => {
      emit(
        'select',
        active.value,
        props.options.find((item: any) => {
          return item.key === active.value;
        })
      );
      emit('active', active.value);
    });
    const searchFun = computed(() => {
      return (label: string) => {
        if (search.value) {
          return label.indexOf(search.value + '') !== -1;
        } else {
          return true;
        }
      };
    });
    const optionList = computed(() => {
      let list = props.options.filter((item: any) => {
        return searchFun.value(item.label) && !item.type;
      });
      return list;
    });
    return { active, search, searchFun, optionList };
  },
  render() {
    return (
      <>
        {this.showSearch ? (
          <div class="m-dropdown-input">
            <m-input
              value={this.search}
              onInput={(e: any) => {
                this.search = e.target.value;
                this.$emit('updateSearch', this.search);
              }}
              prefix-icon="IconMeriActionSearch"
              style="width:100%"
            ></m-input>
          </div>
        ) : null}

        <div class="m-dropdown-menu">
          {this.optionList.length !== 0
            ? this.options.map((dropdownitem: any) => {
                const classItem = {
                  'is-active': this.active === dropdownitem.key
                };
                if (dropdownitem.type === 'divider') {
                  return (
                    <DropdownDivider
                      {...dropdownitem}
                      style={{ display: this.search ? 'none' : 'block' }}
                    ></DropdownDivider>
                  );
                } else {
                  return (
                    <DropdownItem
                      style={{ display: this.searchFun(dropdownitem.label) ? 'block' : 'none' }}
                      {...dropdownitem}
                      value={dropdownitem.key}
                      class={classItem}
                      onSelect={(active) => (this.active = active)}
                      showDropdown={this.showDropdown}
                    >
                      {{
                        ...this.$slots
                      }}
                    </DropdownItem>
                  );
                }
              })
            : resolveWrappedSlot(this.$slots.empty, (empty) => empty) || (
                <div class="m-dropdown-empty">{this.emptyText}</div>
              )}
        </div>
      </>
    );
  }
});
