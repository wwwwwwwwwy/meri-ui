<template>
	<div class="form-box">
		<m-form ref="Mform" labelWidth="100px" :rules="rules" :model="params" errorUsePopover :showMessage="false">
			<m-form-item label="用户名" prop="username">
				<m-input v-model="params.username"></m-input>
			</m-form-item>
			<m-form-item label="电话" prop="phone" :errorUsePopover="false">
				<m-input v-model="params.phone"></m-input>
			</m-form-item>
			<m-form-item label="邮箱" prop="email" :errorUsePopover="false">
				<template #error="{ error }">
					<span v-if="error" style="color: blueviolet;font-weight: bold;">这里是插槽展示{{ error }}</span>
				</template>
				<m-input v-model="params.email"></m-input>
			</m-form-item>
			<m-form-item>
				<m-button type="primary" @click="sumbit">提交</m-button>
			</m-form-item>
		</m-form>
	</div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'
export default defineComponent({
	setup() {
		const params = ref({
			username: '',
			phone: '',
			email: ''
		})
		const rules = ref({
			username: [
				{ required: true, message: '请输入用户名', trigger: 'blur' },
				{ min: 3, max: 5, message: '长度3 ~ 5', trigger: ['blur', 'change'] }
			],
			phone: [{ required: true, message: '请输入电话', trigger: ['blur', 'change'] }],
			email: [{ required: true, message: '请输入邮箱', trigger: ['blur', 'change'] }]
		})
		const Mform = ref<any>(null)
		const sumbit = () => {
			Mform.value.validate((valid: boolean, error: any) => {
				console.log(valid)
				console.log(error)
			})
		}
		return {
			params,
			rules,
			Mform,
			sumbit,
			clearValidate() {
				Mform.value.clearValidate('')
			}
		}
	}
})
</script>
<style scoped lang="less">
.form-box {
	width: 100%;
}
</style>
