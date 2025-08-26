<!-- 组合式 -->
<script setup>
	import {
		computed, // 计算属性
	} from 'vue';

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

	// // 限制最初
	// const start = computed(() => {
	// 	const timestamp = new Date().getTime();
	// 	return proxy.$tools.getMYD('formattedDate', timestamp);
	// })

	// // 限制最后
	// const end = computed(() => {
	// 	const timestamp = new Date().getTime();
	// 	const times = timestamp + 1000 * 60 * 60 * 24 * 2;
	// 	return proxy.$tools.getMYD('formattedDate', times);
	// })

	// 选择日期
	function changeDatetimePicker(n) {
		modelValue.value = n
	}

	// 组件暴露
	defineExpose({})

	// 回调
	const emit = defineEmits([])
</script>


<template>
	<uni-datetime-picker type="date" :border="false" hide-second @change="changeDatetimePicker">
		<view class="l-form-modelValue" :class="{'active' : modelValue} ">
			{{ modelValue || placeholder }}
			<uni-icons type="right" color="#666" size="14" />
		</view>
	</uni-datetime-picker>
</template>


<style lang="scss">
</style>