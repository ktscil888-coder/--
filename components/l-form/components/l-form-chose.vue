<!-- 组合式 -->
<script setup>
	import {
		ref, // 推荐使用 ref() 函数来声明响应式状态,接收参数，并将其包裹在一个带有 .value 属性的 ref 对象中返回：
		computed, // 计算属性
		toRefs,
		onMounted, // 生命周期 在组件挂载完成后执行。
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
		range: {
			type: Array,
			default: () => {
				return []
			}
		},
		rangeKey: {
			type: String,
			default: 'name',
		},
		value: {
			type: String,
			default: 'id',
		},
	})

	// Vue3.4 版本之后，我们将使用 defineModel 替代子组件中的 props 和 emit。
	// 组件中可以支持定义多个 defineModel，可以满足绑定多个双向绑定的属性
	const modelValue = defineModel();

	// 初始化
	onMounted(() => {})

	// 确定
	function changeConfirm(e) {
		const index = e.detail.value;
		const obj = props.range[index];
		modelValue.value = obj[props.value];
	}

	// 显示的字
	const modelValueText = computed(() => {
		const obj = props.range.find(item => item[props.value] == modelValue.value);
		if (!obj) return '';
		return obj[props.rangeKey] || '';
	})

	// 回调
	const emit = defineEmits(['change', 'update:modelValue'])

	// 组件暴露
	defineExpose({})
</script>


<template>
	<picker mode="selector" :range="range" :range-key="rangeKey" @change="changeConfirm">
		<view class="l-form-modelValue" :class="{'active' : modelValue} ">
			{{ modelValueText || placeholder }}
			<uni-icons type="right" color="#666" size="14" />
		</view>
	</picker>
</template>


<style lang="scss">
	.l-form-chose {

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