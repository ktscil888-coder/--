<!-- 组合式 -->
<script setup name="l-search">
	import {
		ref,
		computed,
		onMounted,
	} from 'vue'

	import api from '@/api/api';

	// 参数接收
	const props = defineProps({
		// 背景颜色
		backgroundColor: {
			type: String,
			default: '#fff',
		},
		borderRadius: {
			type: String,
			default: '10rpx',
		},
		clearable: {
			type: Boolean,
			default: true,
		},
		// modelValue: {
		// 	type: String,
		// 	default: '',
		// },
		type: { // 类型
			type: String,
			default: 'primary',
		},
		size: { //  大小
			type: String,
			default: 'normal',
		},
		height: {
			type: String,
			default: '70rpx',
		},
		color: {
			type: String,
			default: '#7D7D7B',
		},
		placeholder: {
			type: String,
			default: '请输入关键字',
		}
	})

	// Vue3.4 版本之后，我们将使用 defineModel 替代子组件中的 props 和 emit。
	// 组件中可以支持定义多个 defineModel，可以满足绑定多个双向绑定的属性
	const modelValue = defineModel(); //

	// 挂载
	onMounted(async () => {})

	// 回调
	const emit = defineEmits(['confirm'])
</script>


<template>
	<view class="l-search" :style="{backgroundColor, borderRadius, height, color}">
		<uni-easyinput class="f1" :clearable="clearable" :inputBorder="false" prefixIcon="search" :prefix-color="color"
			v-model="modelValue" :placeholder="placeholder" :primaryColor="color" :styles="{backgroundColor, color}"
			confirm-type="search" :placeholderStyle="`color:${color};font-size: 26rpx;`" @confirm="emit('confirm')" />

		<view class="button-box" @click="emit('confirm')">
			搜索
			<!-- <l-button borderRadius="100rpx" type="gradual" size="small-55" value="搜索" @change="emit('confirm')" /> -->
		</view>
	</view>
</template>


<style lang="scss" scoped>
	.l-search {
		overflow: hidden;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding-left: 10rpx;

		.button-box {
			border-left: 1px solid #E5E5E5;
			height: 35rpx;
			text-align: center;
			width: 100rpx;
			font-size: 24rpx;
			color: #F5709D;
		}
	}
</style>