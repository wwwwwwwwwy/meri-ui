<template>
	<m-button type="primary" @click="openDrawer">底部跟随</m-button>
	<m-drawer :show="drawerStatus" @close="closeDrawer" shadowClick="{true}" :footFixed="false" shadow="{true}">
		<template #title>
			标题111
			<!-- <m-button type="default" size="small">默认按钮</m-button> -->
		</template>
		<template #content>
			<div style="font-size: 20px; width: 500px; margin: 16px 0">标题11122</div>
			<div class="content">
				<m-modal
					type="info"
					:zIndex="3000"
					v-model:visible="show"
					:title="'我是一个小弹窗'"
					:content="' This is a message. 弹窗最小高度144px，最大高度166px (该对话框仅用于删除)'"
					@close="close"
				>
				</m-modal>
				<m-modal
					type="error"
					v-model:visible="showError"
					:title="'默认的警告弹窗'"
					:content="'底部样式可以自定义，标题可以没有，只有内容'"
					@close="close"
				>
				</m-modal>
				<m-modal
					type="error"
					v-model:visible="show2"
					:title="'这个弹窗只有有标题，没有内容。'"
					@close="close"
				></m-modal>
				<m-modal type="info" v-model:visible="show1" :content="'这个弹窗没有标题，只有内容'" @close="close">
				</m-modal>
				<div>
					<m-button type="primary" @click="openModal">默认info弹框</m-button>
					<m-button type="primary" @click="openModalError" style="margin-left: 20px">默认error弹框</m-button>
					<m-button type="primary" @click="openModal2" style="margin-left: 20px">没有内容，只有标题</m-button>
					<m-button type="primary" @click="openModal1" style="margin-left: 20px">没有标题，只有内容</m-button>
				</div>
			</div>
		</template>
		<template #handle>
			<m-button type="primary" size="medium">主要按钮</m-button>
			<m-button type="default" size="medium">主要按钮</m-button>
		</template>
	</m-drawer>

	<m-button type="primary" @click="openDrawer2">底部固定+mask高度</m-button>
	<m-drawer
		:show="drawerStatus2"
		@close="closeDrawer2"
		shadowClick="{true}"
		shadow="{true}"
		height="calc(100vh - 60px)"
	>
		<template #title>
			标题222
			<!-- <m-button type="default" size="small">默认按钮</m-button> -->
		</template>
		<template #content>
			<div style="font-size: 20px; width: 500px; height: 100vh">标题222</div>
		</template>
		<template #handle>
			<m-button type="primary" size="medium">主要按钮</m-button>
			<m-button type="default" size="medium">主要按钮</m-button>
		</template>
	</m-drawer>

	<m-button type="primary" @click="openDrawer3">无蒙层</m-button>
	<m-drawer :show="drawerStatus3" @close="closeDrawer3" shadowClick="{true}">
		<template #title>
			标题222
			<!-- <m-button type="default" size="small">默认按钮</m-button> -->
		</template>
		<template #content>
			<div style="font-size: 20px; width: 500px; height: 100vh">标题222</div>
		</template>
		<template #handle>
			<m-button type="primary" size="medium">主要按钮</m-button>
			<m-button type="default" size="medium">主要按钮</m-button>
		</template>
	</m-drawer>
	<m-button type="primary" @click="openDrawer4">无底部</m-button>
	<m-drawer :show="drawerStatus4" @close="closeDrawer4" shadowClick="{true}">
		<template #title>
			标题222
			<!-- <m-button type="default" size="small">默认按钮</m-button> -->
		</template>
		<template #content>
			<div style="font-size: 20px; width: 500px; height: 100vh">标题444</div>
		</template>
	</m-drawer>

	<div class="content">
		<m-modal
			type="info"
			:zIndex="3000"
			v-model:visible="show"
			:title="'我是一个小弹窗'"
			:content="' This is a message. 弹窗最小高度144px，最大高度166px (该对话框仅用于删除)'"
			@close="close"
		>
		</m-modal>
		<m-modal
			type="error"
			v-model:visible="showError"
			:title="'默认的警告弹窗'"
			:content="'底部样式可以自定义，标题可以没有，只有内容'"
			@close="close"
		>
		</m-modal>
		<m-modal
			type="error"
			v-model:visible="show2"
			:title="'这个弹窗只有有标题，没有内容。'"
			@close="close"
		></m-modal>
		<m-modal type="info" v-model:visible="show1" :content="'这个弹窗没有标题，只有内容'" @close="close"> </m-modal>
		<div>
			<m-button type="primary" @click="openModal">默认info弹框</m-button>
			<m-button type="primary" @click="openModalError" style="margin-left: 20px">默认error弹框</m-button>
			<m-button type="primary" @click="openModal2" style="margin-left: 20px">没有内容，只有标题</m-button>
			<m-button type="primary" @click="openModal1" style="margin-left: 20px">没有标题，只有内容</m-button>
		</div>
	</div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'

export default defineComponent({
	setup() {
		const drawerStatus = ref<boolean>(false)
		const drawerStatus2 = ref<boolean>(false)
		const drawerStatus3 = ref<boolean>(false)
		const drawerStatus4 = ref<boolean>(false)
		const openDrawer = () => {
			drawerStatus.value = true
		}
		const closeDrawer = () => {
			drawerStatus.value = false
		}

		const openDrawer2 = () => {
			drawerStatus2.value = true
		}
		const closeDrawer2 = () => {
			drawerStatus2.value = false
		}

		const openDrawer4 = () => {
			drawerStatus4.value = true
		}
		const closeDrawer4 = () => {
			drawerStatus4.value = false
		}
		const openDrawer3 = () => {
			drawerStatus3.value = true
		}
		const closeDrawer3 = () => {
			drawerStatus3.value = false
		}

		const show = ref(false)
		const show1 = ref(false)
		const show2 = ref(false)
		const showError = ref(false)
		const openModalError = () => {
			showError.value = true
		}
		const closeModal = () => {
			show.value = false
		}
		const close = () => {}
		const openModal = () => {
			show.value = true
		}
		const openModal1 = () => {
			show1.value = true
		}
		const openModal2 = () => {
			show2.value = true
		}
		return {
			openDrawer,
			drawerStatus,
			closeDrawer,
			openDrawer2,
			closeDrawer2,
			drawerStatus2,
			drawerStatus3,
			drawerStatus4,
			closeDrawer3,
			openDrawer3,
			openDrawer4,
			closeDrawer4,
			showError,
			openModalError,
			show,
			show1,
			show2,
			openModal1,
			openModal2,
			closeModal,
			close,
			openModal
		}
	}
})
</script>
