<template>
	<div class="form-box">
		<m-form ref="Mform" labelWidth="100px" :rules="rules" :model="params" require-asterisk-position="right" scroll-to-error>
			<m-form-item label="用户名11111111111111111111111" prop="username">
				<m-input v-model="params.username"></m-input>
			</m-form-item>
			<m-form-item label="年龄" prop="age">
				<m-input-number
					v-model="params.age"
					textAlign="left"
					placeholder="输入数字"
					controls="rightButton"
					:step="6"
					:min="0.1"
					:max="9999.9"
					:precision="1"
					title=""
				>
					<template #suffix> 元 </template>
				</m-input-number>
				<!-- <m-input-number v-model="params.age" style="width: 200px"></m-input-number> -->
			</m-form-item>
			<m-form-item label="性别" prop="sex">
				<m-select v-model="params.sex" :options="list" :size="200" @change="changeSex"> </m-select>
			</m-form-item>
			<m-form-item label="电话" prop="phone">
				<m-input v-model="params.phone"></m-input>
			</m-form-item>
			<m-form-item label="邮箱" prop="email">
				<m-input v-model="params.email"></m-input>
			</m-form-item>
			<m-form-item label="爱好" prop="hobby">
				<m-checkbox-group v-model="params.hobby">
					<m-checkbox :label="'羽毛球'">羽毛球</m-checkbox>
					<m-checkbox :label="'乒乓球'">乒乓球</m-checkbox>
					<m-checkbox :label="'踢毽子'">踢毽子</m-checkbox>
					<m-checkbox :label="'玩泥巴'">玩泥巴</m-checkbox>
				</m-checkbox-group>
			</m-form-item>
			<m-form-item label="地址" prop="address">
				<m-cascader
					v-model="params.address"
					:options="listAddress"
					clearable
					@change="(data: any) => { params.address = data.id }"
				></m-cascader>
			</m-form-item>
			<m-form-item label="生日" prop="birthday">
				<m-date-picker v-model="params.birthday" clearable></m-date-picker>
			</m-form-item>
			<m-form-item label="开关" prop="switch">
				<m-switch v-model="params.switch"></m-switch>
			</m-form-item>
			<m-form-item label="树选择" prop="treeSelect">
				<m-tree-select :data="treeData" v-model="params.treeSelect" clearable @change="onChange" />
			</m-form-item>
			<m-form-item>
				<m-button type="primary" @click="sumbit">提交</m-button>
				<m-button @click="clearValidate">取消</m-button>
			</m-form-item>
		</m-form>
		<br>
		<p>可单独使用<b>m-form-item</b>组件</p>
		<p></p>
		<m-form-item
			label="邮箱"
			:item-model="params.email"
			:rules="{ required: true, message: '请输入邮箱', trigger: ['blur', 'change'] }"
			ref="item"
			prop="email"
			errorUsePopover
			requireAsteriskPosition="right"
		>
			<m-input v-model="params.email"></m-input>
		</m-form-item>
		<m-button @click="checkForm">单独校验</m-button>
		<m-button @click="clearForm">单独清空</m-button>
	</div>
</template>

<script lang="ts">
import { defineComponent, reactive, toRefs, ref } from 'vue'
export default defineComponent({
	setup() {
		const params = ref({
			username: '',
			phone: '',
			email: '',
			age: null,
			sex: '',
			hobby: [],
			address: '',
			birthday: '',
			switch: '',
			treeSelect: []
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
		const validateEmail = (rule: any, value: any, callback: any) => {
			if (value.length == 0) {
				callback(new Error('请选择'))
			} else {
				callback()
			}
		}
		const rules = ref({
			username: [
				{ required: true, message: '请输入用户名', trigger: 'blur' },
				{ min: 3, max: 5, message: '长度3 ~ 5', trigger: ['blur', 'change'] }
			],
			age: [
				{ type: 'number', required: true, message: '请输入年龄', trigger: ['blur'] },
				{ type: 'number', min: 10, max: 50, message: '10-50', trigger: ['blur', 'change'] }
			],
			sex: { required: true, message: '请选择性别', trigger: 'change' },
			phone: [
				{ required: true, message: '请输入手机号', trigger: 'blur' },
				{ validator: validatePhone, trigger: ['blur'] }
			],
			email: [
				{ required: true, message: '请输入邮箱', trigger: 'blur' },
				{ type: 'email', message: '请输入正确的邮箱', trigger: 'blur' }
			],
			hobby: { type: 'array', required: true, message: '请选择爱好', trigger: 'change' },
			address: { required: true, message: '请选择地址', trigger: 'change' },
			birthday: { required: true, message: '请选择生日', trigger: 'change' },
			switch: { required: true, message: '请选择开关', trigger: 'change' },
			treeSelect: { type: 'array', required: true, validator: validateEmail, trigger: 'change' }
		})
		const changeSex = () => {
			params.value.treeSelect = []
			Mform.value.clearValidate('treeSelect')
		}
		const Mform = ref<any>(null)
		const item = ref<any>(null)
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
						name: '北京大学'
					},
					{
						id: '3-2',
						name: '清华大学'
					},
					{
						id: '3-3',
						name: '家里蹲大学'
					}
				]
			}
		])
		const treeData = ref([
			{
				id: 'SE',
				name: '强电专业',
				children: [
					{
						id: 'SESD',
						name: '强电人防系统',
						children: [
							{
								id: 'SDCU',
								obj_code: 'SDCU',
								name: '强电人防控制模块'
							}
						]
					},
					{
						id: 'SELT',
						name: '照明系统',
						children: [
							{
								id: 'LTCU',
								obj_code: 'LTCU',
								name: '照明控制模块'
							},
							{
								id: 'LTLT',
								obj_code: 'LTLT',
								name: '照明灯具'
							},
							{
								id: 'LTCC',
								obj_code: 'LTCC',
								name: '照明回路'
							},
							{
								id: 'LTLG',
								obj_code: 'LTLG',
								name: '照明灯组'
							}
						]
					}
				]
			},
			{
				id: 'LT',
				name: '照明专业',
				children: []
			},
			{
				id: 'FG',
				name: '燃气专业',
				children: []
			},

			{
				id: 'SP',
				name: '安防专业',
				children: [
					{
						id: 'SPNP',
						name: '巡更系统',
						children: [
							{
								id: 'NPCU',
								obj_code: 'NPCU',
								name: '巡更控制模块'
							},
							{
								id: 'NPPS',
								obj_code: 'NPPS',
								name: '巡更棒'
							},
							{
								id: 'NPCP',
								obj_code: 'NPCP',
								name: '巡更通讯座'
							}
						]
					},
					{
						id: 'SPVS',
						name: '视频监控系统',
						children: [
							{
								id: 'VSCM',
								obj_code: 'VSCM',
								name: '监控摄像头'
							},
							{
								id: 'VSSD',
								obj_code: 'VSSD',
								name: '监控视频存储设备 '
							},
							{
								id: 'VSCU',
								obj_code: 'VSCU',
								name: '监控控制模块'
							},
							{
								id: 'VSVM',
								obj_code: 'VSVM',
								name: '监视器'
							},
							{
								id: 'VSHT',
								obj_code: 'VSHT',
								name: '监控主机'
							}
						]
					},
					{
						id: 'SPEG',
						name: '门禁系统',
						children: [
							{
								id: 'EGCR',
								obj_code: 'EGCR',
								name: '门禁读卡器'
							},
							{
								id: 'EGWT',
								obj_code: 'EGWT',
								name: '门禁对讲机'
							},
							{
								id: 'EGHT',
								obj_code: 'EGHT',
								name: '门禁主机'
							},
							{
								id: 'EGCP',
								obj_code: 'EGCP',
								name: '门禁控制面板'
							}
						]
					}
				]
			},
			{
				id: 'OT',
				name: '其他',
				children: [
					{
						id: 'OTAA',
						name: '气体管道及附件',
						children: [
							{
								id: 'AAPS',
								obj_code: 'AAPS',
								name: '气体管道支吊架'
							},
							{
								id: 'AAPL',
								obj_code: 'AAPL',
								name: '气体管道'
							}
						]
					},
					{
						id: 'OTAE',
						name: '执行器',
						children: [
							{
								id: 'AERL',
								obj_code: 'AERL',
								name: '继电器'
							},
							{
								id: 'AEIL',
								obj_code: 'AEIL',
								name: '提示灯'
							},
							{
								id: 'AEAL',
								obj_code: 'AEAL',
								name: '声光报警器'
							},
							{
								id: 'AEFC',
								obj_code: 'AEFC',
								name: '变频器'
							}
						]
					},
					{
						id: 'OTXX',
						name: '其他系统',
						children: [
							{
								id: 'XXCD',
								obj_code: 'XXCD',
								name: '打码机'
							},
							{
								id: 'XXCR',
								obj_code: 'XXCR',
								name: '扫地机器人'
							},
							{
								id: 'XXUA',
								obj_code: 'XXUA',
								name: '无人机'
							}
						]
					}
				]
			},
			{
				id: 'EL',
				name: '电梯专业',
				children: []
			}
		])
		const sumbit = () => {
			Mform.value.validate((valid: boolean, error: any) => {
				console.log(valid)
				console.log(error)
			})
		}
		const checkForm = () => {
			item.value
				.validate()
				.then((res: any) => {
					console.log(res)
				})
				.catch((error: any) => {
					console.log(error.fields)
				})
		}
		const clearForm = () => {
			item.value.clearValidate()
		}
		return {
			params,
			list,
			listAddress,
			treeData,
			rules,
			Mform,
			item,
			sumbit,
			clearValidate() {
				Mform.value.clearValidate('')
			},
			onChange(data: any) {
				console.log(data)
				console.log(params.value.treeSelect)
			},
			checkForm,
			clearForm,
			changeSex
		}
	}
})
</script>
<style scoped lang="less">
.form-box {
	width: 100%;
}
</style>
