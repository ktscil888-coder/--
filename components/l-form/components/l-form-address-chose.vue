<!-- 组合式 -->
<script setup>
	import tools from '@/utils/tools';

	// 参数接收
	const props = defineProps({
		backgroundColor: {
			type: String,
			default: '',
		},
		borderRadius: {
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

	// 地图选点
	async function onCilck() {
		const res = await tools.getaddressinfo({
			type: 'mp'
		})
		modelValue.value = res.address;
		emit('unDetail', res)
	}

	// 回调
	const emit = defineEmits(['unDetail'])

	// 组件暴露
	defineExpose({})
</script>


<template>
	<view class="l-form-modelValue" :style="{backgroundColor, borderRadius}" :class="modelValue && 'checked'"
		@click="onCilck">
		<view class="modelValue thd" :class="{'active' : modelValue}">
			{{ modelValue || placeholder }}
		</view>
		<uni-icons type="right" color="#666" size="14" />
	</view>
</template>


<style lang="scss">
	.modelValue {
		text-align: right;
		width: 350rpx;
		// max-width: 80%;

		&.active {
			color: #000;
		}
	}
</style>