<!-- 组合式 -->
<script setup>
	import {
		ref,
		computed,
		toRefs,
		onMounted,
		watch, // 侦听器
		getCurrentInstance, // 
		defineExpose // 组件暴露
	} from 'vue';

	// 获取实例
	const {
		proxy
	} = getCurrentInstance();

	// 参数接收
	const props = defineProps({
		backgroundColor: {
			type: String,
			default: '#fff',
		},
		borderRadius: {
			type: String,
			default: '10rpx',
		},
		modelValue: {
			type: String,
			default: '',
		},
		placeholder: { // 
			type: String,
			default: '',
		},
	})

	// Vue3.4 版本之后，我们将使用 defineModel 替代子组件中的 props 和 emit。
	// 组件中可以支持定义多个 defineModel，可以满足绑定多个双向绑定的属性
	const modelValue = defineModel();

	// 初始化
	onMounted(() => {})

	// 确定
	function changeConfirm(e) {
		const arr = e.detail.value;
		// console.log(arr);
		// return;
		modelValue.value = arr.join('-');
	}

	// 回调
	const emit = defineEmits(['change', 'update:modelValue'])

	// 组件暴露
	defineExpose({})
</script>


<template>
	<view class="l-form-chose-region" :style="{backgroundColor, borderRadius}">
		<picker mode="region" @change="changeConfirm">
			<view class="picker-view" :class="modelValue && 'checked'">
				{{ modelValue || placeholder }}
				<uni-icons type="bottom" color="#666" size="14" />
			</view>
		</picker>
	</view>
</template>


<style lang="scss">
	.l-form-chose-region {
		padding: 0 30rpx;
		line-height: 80rpx;

		.picker-view {
			display: flex;
			justify-content: space-between;
			align-items: center;

			color: #999;
			font-size: 28rpx;

			&.checked {
				color: #333;
			}
		}
	}
</style>