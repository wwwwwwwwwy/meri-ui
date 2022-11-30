<template>
	<div class="form-box">
		<m-form ref="Mform" labelWidth="100px" :rules="rules" :model="params">
			<m-form-item label="用户名" prop="username">
				<m-input v-model="params.username"></m-input>
			</m-form-item>
			<m-form-item label="年龄" prop="age">
				<m-input-number v-model="params.age" style="width: 200px"></m-input-number>
			</m-form-item>
			<m-form-item label="性别" prop="sex">
				<m-radio v-model="params.sex" label="radio" margin="30">保密</m-radio>
				<m-radio v-model="params.sex" label="radio" margin="30">男</m-radio>
				<m-radio v-model="params.sex" label="radio" margin="30">女</m-radio>
			</m-form-item>
			<m-form-item label="电话" prop="phone">
				<m-input v-model="params.phone"></m-input>
			</m-form-item>
			<m-form-item label="邮箱" prop="email">
				<m-input v-model="params.email"></m-input>
			</m-form-item>
			<m-form-item label="爱好" prop="hobby">
				<m-checkbox v-model="params.hobby">羽毛球</m-checkbox>
				<m-checkbox v-model="params.hobby">乒乓球</m-checkbox>
				<m-checkbox v-model="params.hobby">踢毽子</m-checkbox>
				<m-checkbox v-model="params.hobby">玩泥巴</m-checkbox>
			</m-form-item>
			<m-form-item label="地址" prop="address">
				<m-cascader v-model="params.address" :options="listAddress" clearable
					@change="(data: any) => { params.address = data.id }"></m-cascader>
			</m-form-item>
			<m-form-item>
				<m-button type="primary" @click="sumbit">提交</m-button>
				<m-button @click="clearValidate">取消</m-button>
			</m-form-item>
		</m-form>
	</div>
</template>

<script lang="ts">
import { defineComponent, reactive, toRefs, ref } from '@vue/runtime-core'
export default defineComponent({
	setup() {
		const params = ref({
			username: '',
			phone: '',
			email: '',
			age: 18,
			sex: '',
			hobby: '',
			address: ''
		})
		const list = ref([
			{
				id: '0',
				name: '保密'
			},
			{
				id: '1',
				name: '男'
			},
			{
				id: '2',
				name: '女'
			}
		])
		const validatePhone = (rule: any, value: any, callback: any) => {
			const regPhone = /^(13[0-9]|14[01456879]|15[0-35-9]|16[2567]|17[0-8]|18[0-9]|19[0-35-9])\d{8}$/
			if (!regPhone.test(value)) {
				callback(new Error('请输入正确的手机号'))
			} else {
				callback()
			}
		}
		const rules = ref({
			username: [
				{ required: true, message: '请输入用户名', trigger: 'blur' },
				{ min: 3, max: 5, message: '长度3 ~ 5', trigger: ['blur', 'change'] }
			],
			age: { type: 'number', required: true, message: '请输入年龄', trigger: 'blur' },
			sex: { required: true, message: '请选择性别', trigger: 'change' },
			phone: [
				{ required: true, message: '请输入手机号', trigger: 'blur' },
				{ validator: validatePhone, trigger: ['blur'] }
			],
			email: [
				{ required: true, message: '请输入邮箱', trigger: 'blur' },
				{ type: 'email', message: '请输入正确的邮箱', trigger: 'blur' }
			],
			hobby: { required: true, message: '请选择爱好', trigger: 'change' },
			address: { required: true, message: '请选择地址', trigger: 'change' },
		})

		const Mform = ref<any>(null)
		const listAddress = ref([
			{
				id: '1',
				name: '四川',
				children: [
					{
						id: '1-1',
						name: '成都',
						children: [
							{
								id: '1-1-1',
								name: '四川大学'
							}
						]
					},
					{
						id: '1-2',
						name: '绵阳'
					},
					{
						id: '1-3',
						name: '乐山'
					}
				]
			},
			{
				id: '2',
				name: '上海',
				children: [
					{
						id: '2-1',
						name: '上海大学'
					},
					{
						id: '2-2',
						name: '上海交通大学'
					},
					{
						id: '2-3',
						name: '复旦大学'
					}
				]
			},
			{
				id: '3',
				name: '北京',
				children: [
					{
						id: '3-1',
						name: '北京大学',
					},
					{
						id: '3-2',
						name: '清华大学',
					},
					{
						id: '3-3',
						name: '家里蹲大学',
					}
				]
			},
		])
		const sumbit = () => {
			Mform.value.validate((valid: boolean, error: any) => {
				console.log(valid)
				console.log(error)
			})
		}
		return {
			params,
			list,
			listAddress,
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
