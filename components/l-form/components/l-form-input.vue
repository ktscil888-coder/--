<!-- 组合式 -->
<script setup>
	import {
		ref,
	} from 'vue';

	// 参数接收
	const props = defineProps({

		backgroundColor: {
			type: String,
			default: '',
		},
		borderRadius: {
			type: String,
			default: '10rpx',
		},
		type: {
			type: String,
			default: 'input',
		},
		inputType: {
			type: String,
			default: 'text',
		},
		modelValue: {
			type: String,
			default: '',
		},
		placeholder: { // 
			type: String,
			default: '',
		},
		password: { // 密码
			type: Number,
			default: false,
		},
		maxlength: { // 长度
			type: Number,
			default: -1,
		},
		placeholderStyle: { // 
			type: String,
			default: `color: #999; font-size:14px !important;`,
		},

		info: {
			type: Object,
			default: () => {
				return {}
			},
		},
	})

	// Vue3.4 版本之后，我们将使用 defineModel 替代子组件中的 props 和 emit。
	// 组件中可以支持定义多个 defineModel，可以满足绑定多个双向绑定的属性
	const modelValue = defineModel();

	// 获取验证码 文本
	const getCode = ref('获取验证码')

	// 获取验证码
	function changeGetCode() {
		proxy.alert('获取验证码');
	}

	// 
	function onClick() {
		const {
			info
		} = props;
		if (info.rightIcon) {
			if (info.goUrl) info.goUrl(info);
			emit('go', info);
		}
	}

	// 组件暴露
	defineExpose({})

	// 回调
	const emit = defineEmits(['change', 'go'])
</script>


<template>
	<view class="l-form-modelValue" :style="{backgroundColor, borderRadius}" @click="onClick">

		<template v-if="type !='view'">
			<uni-easyinput :type="inputType" :input-border="false" v-model="modelValue" :placeholder="placeholder"
				:styles="{
				backgroundColor: 'none',
			}" :maxlength="maxlength" primaryColor="#FE75A2" :placeholderStyle="placeholderStyle" />
		</template>

		<template v-else>
			<view class="modelValue thd" :class="{'active' : modelValue}">
				{{modelValue || placeholder}}
			</view>
			<uni-icons type="right" color="#666" size="14" v-if="info.rightIcon" />
		</template>

		<view class="getCode" v-if="type == 'getCode'" @click.stop="changeGetCode">{{getCode}}</view>
	</view>
</template>


<style lang="scss">
	input {
		text-align: right;
	}

	.modelValue {
		text-align: right;
		width: 350rpx;

		&.active {
			color: #000;
		}
	}

	.getCode {
		font-size: 28rpx;
		color: $color;
		margin-right: 20rpx;
	}
</style>