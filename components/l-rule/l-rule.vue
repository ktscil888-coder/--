<!-- 组合式 -->
<script setup>
	import {
		ref, // 推荐使用 ref() 函数来声明响应式状态,接收参数，并将其包裹在一个带有 .value 属性的 ref 对象中返回：
		computed, // 计算属性
		onMounted, // 生命周期 在组件挂载完成后执行。
		watch, // 侦听器
		getCurrentInstance,
	} from 'vue';

	// 获取实例
	// const {
	// 	proxy
	// } = getCurrentInstance();

	// 参数接收
	const props = defineProps({
		title: { // 
			type: String,
			default: '--',
		},
	})

	// Vue3.4 版本之后，我们将使用 defineModel 替代子组件中的 props 和 emit。
	// 组件中可以支持定义多个 defineModel，可以满足绑定多个双向绑定的属性
	const modelValue = defineModel(); // 

	// 挂载
	onMounted(() => {})

	// 组件暴露
	defineExpose({})

	// 回调
	const emit = defineEmits(['change'])
</script>


<template>
	<view class="l-rule">
		<view class="l-title-view">
			<l-title :title="title" />
		</view>
		<view class="content">
			{{modelValue || `--`}}
		</view>
	</view>
</template>


<style lang="scss">
	.l-rule {
		margin: 30rpx;
		background: #FFFFFF;
		box-shadow: 0rpx 5rpx 6rpx 1rpx rgba(0, 0, 0, 0.16);
		border-radius: 10rpx;
		padding: 0 30rpx;

		.l-title-view {
			border-bottom: 1rpx solid #EEEEEE;
		}

		.content {
			font-size: 28rpx;
			color: #666666;
			line-height: 60rpx;
			padding: 20rpx 0;
		}
	}
</style>