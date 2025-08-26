<script setup>
	import {
		computed,
		ref
	} from 'vue';
	
	import api from '@/api/api';
	import util from '@/utils/util';

	import {
		onUnload,
	} from '@dcloudio/uni-app'

	// 获取验证码
	const s = ref(60); // 秒
	const text = computed(() => {
		return s.value == 60 ? '获取验证码' : `${s.value} s`
	});
	const timer = ref(); // 计时器

	// 卸载
	onUnload(() => {
		// 清空定时器并还原初始值
		init();
	})
	
	
	// mobilelogin=登录，register=注册
	// Vue3.4 版本之后，我们将使用 defineModel 替代子组件中的 props 和 emit。
	// 组件中可以支持定义多个 defineModel，可以满足绑定多个双向绑定的属性
	const mobile = defineModel('mobile'); // 
	const event = defineModel('event'); // 

	// 清空定时器并还原初始值
	function init() {
		if (timer.value) clearInterval(timer.value);
		s.value = 60;
	}

	// 获取验证码
	async function getCode() {
		if(!mobile.value) return util.alert('请输入手机号')
		if (text.value != '获取验证码') return;
		
		// 发送验证码
		await api.user.send({
			mobile: mobile.value,
			event: event.value,
		})
	
		// 	启动定时器
		timer.value = setInterval(() => {
			// 递减
			if (s.value > 0) s.value--;

			// 清空定时器并还原初始值
			else init();
		}, 1000);
	}
</script>

<template>
	<view class="text" @click="getCode">{{text}}</view>
</template>

<style lang="scss">
	.text {
		color: $color;
		width: 200rpx;
		line-height: 70rpx;
		text-align: center;
		font-size: 28rpx;
	}
</style>