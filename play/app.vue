<template>
	<div class="content">
		<br />
		<br />
		<br />
		<br />
		<m-form
			labelPosition="top"
			:model="params"
			:rules="{
				username: [
					{
						required: true,
						message: '请输入用户名',
						trigger: ['blur']
					}
				]
			}"
			ref="Mform"
		>
			<m-form-item
				prop="username"
				label="用户名"
				:rules="[{ min: 3, max: 5, message: 'Length should be 3 to 5', trigger: ['blur', 'change'] }]"
				labelWidth="100%"
			>
				<m-input v-model="params.username"></m-input>
			</m-form-item>
			<m-form-item
				label="密码"
				labelWidth="100%"
				v-for="(item, i) in params.list"
				:key="i"
				:prop="'list.' + i + '.password'"
				:item-model="item.password"
				:rules="[
					{
						required: true,
						message: '请输入密码',
						trigger: ['blur']
					}
				]"
			>
				<m-input v-model="item.password"></m-input>
			</m-form-item>
		</m-form>
		<br />
		<br />
		<br />
		<br />
		<m-button @click="validate">按钮</m-button>
		<m-button @click="add">添加</m-button>
		<m-button @click="clearValidate">清空校验</m-button>
	</div>
</template>
<script lang="ts">
import { defineComponent, reactive, toRefs, ref } from 'vue'
export default defineComponent({
	setup() {
		const state = reactive({
			params: { username: '', list: [{ password: '' }, { password: '' }] }
		})
		const Mform = ref<any>(null)
		const add = () => {
			state.params.list.push({ password: '' })
		}
		return {
			...toRefs(state),
			Mform,
			add,
			validate() {
				Mform.value.validate((valid: boolean, error: any) => {
					console.log(valid)
					console.log(error)
				})
			},
			clearValidate() {
				Mform.value.clearValidate('')
			}
		}
	}
})
</script>
<style lang="less">
html,
body {
	height: 100%;
}

.content {
	width: 50%;
	margin: 200px auto;
	height: 100%;
	display: flex;
	align-items: center;
	flex-direction: column;
	border: 1px solid #123a12;
}
</style>
