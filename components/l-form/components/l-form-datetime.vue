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

		start: {
			type: String,
			default: '',
		},
	})

	// Vue3.4 版本之后，我们将使用 defineModel 替代子组件中的 props 和 emit。
	// 组件中可以支持定义多个 defineModel，可以满足绑定多个双向绑定的属性
	const modelValue = defineModel();

	// 限制最初
	const start = computed(() => {
		if (props.start) return props.start;


		let date = new Date();
		// console.log(date.toISOString().substring(0, 19).replace('T', ' '));
		// 格式化年份
		let year = date.getFullYear();
		// 格式化月份，注意 getMonth() 得到的是 0-11 的值，所以需要加 1
		let month = ('0' + (date.getMonth() + 1)).slice(-2);
		// 格式化日期
		let day = ('0' + date.getDate()).slice(-2);
		// 格式化小时
		let hour = ('0' + date.getHours()).slice(-2);
		// 格式化分钟
		let minutes = ('0' + date.getMinutes()).slice(-2);
		// 构建新的格式化的日期字符串
		let formattedDate = `${year}-${month}-${day} ${hour}:${minutes}`;
		// console.log(formattedDate);
		return formattedDate
	})

	// 限制最后
	const end = computed(() => {
		if (!props.start) return '';
		let date = new Date(props.start);
		date.setDate(date.getDate() + 2);

		// 格式化年份
		let year = date.getFullYear();
		// 格式化月份，注意 getMonth() 得到的是 0-11 的值，所以需要加 1
		let month = ('0' + (date.getMonth() + 1)).slice(-2);
		// 格式化日期
		let day = ('0' + date.getDate()).slice(-2);
		// 格式化小时
		let hour = ('0' + date.getHours()).slice(-2);
		// 格式化分钟
		let minutes = ('0' + date.getMinutes()).slice(-2);

		// 构建新的格式化的日期字符串
		let formattedDate = `${year}-${month}-${day} ${hour}:${minutes}`;
		// console.log(formattedDate);
		return formattedDate
	})

	// 选择日期
	function changeDatetimePicker(n) {
		modelValue.value = n
	}

	// 组件暴露
	defineExpose({})

	// 回调
	const emit = defineEmits(['change', 'update:modelValue'])
</script>


<template>
	<!-- :value="single" end="2021-6-20" start="2021-3-20" -->
	<uni-datetime-picker type="datetime" :start="start" :end="end" :border="false" hide-second
		@change="changeDatetimePicker">
		<view class="l-form-modelValue" :class="{'active' : modelValue} ">
			{{ modelValue || placeholder }}
			<uni-icons type="right" color="#666" size="14" />
		</view>
	</uni-datetime-picker>
</template>


<style lang="scss">
</style>