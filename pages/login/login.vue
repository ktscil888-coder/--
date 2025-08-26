<!-- 组合式 -->
<script setup>
	import {
		reactive,
		ref, // reactive() 将使对象本身具有响应性
	} from "vue";

	import {
		onLoad,
	} from "@dcloudio/uni-app";

	import {
		useUserStore,
	} from "@/stores/index.js";

	import {
		api,
		util,
	} from '@/utils/public.js'

	// 页面变量
	const pages = reactive({
		chose: false,
	});

	// 加载完毕
	onLoad(async () => {
		init();
	});

	// 初始化
	async function init() {}

	// 未选择
	function noChose() {
		if (!pages.chose) return util.alert('请阅读并勾选《用户服务协议》《隐私政策》');
	}

	// 回到
	async function onNumber(e) {
		if (!e.detail.code) return;
		const res = await api.user.mobile_auth(e.detail.code);
		const login = await api.user.mobilelogin({
			mobile: res.phone_info.phoneNumber,
			parent_id: uni.getStorageSync('parent_id') || '',
		})
		success(login.userinfo.token);
	}

	// 登录成功
	function success(token) {
		useUserStore().login(token);
	}
</script>

<template>

	<!-- 标题栏 -->
	<l-nav-bar-title title="登录" fill>
		<template #main>
			<view class="app-title">
				<uni-icons type="left" size="28" color="#000000" @click="util.return_page()" />
			</view>
		</template>
	</l-nav-bar-title>

	<!-- 背景 -->
	<view class="app_back">
		<image src="/static/login/index_back.png" mode="widthFix" />
	</view>

	<view style="height: 10vh;"></view>
	<view class="app-main">

		<image src="/static/login/login-text.png" class="login-text" />
		<!-- <image src="/static/login/wx.png" class="wx" /> -->
		<image src="/static/login/logo.jpg" class="wx" />

		<view class="button-box">
			<l-button value="手机号快捷登录" borderRadius="100rpx" />
			<button class="button" open-type="getPhoneNumber" @getphonenumber="onNumber" />
			<view class="button" style="z-index: 3;" @click="noChose" v-if="!pages.chose"></view>
		</view>

		<view class="chose-box" @click="pages.chose = !pages.chose">
			<uni-icons :type="pages.chose ? 'checkbox-filled' : 'circle' " :color="pages.chose ? '#FE77A4' : '#999' "
				size="20" />
			<view class="">
				我已阅读并接受
				<text @click.stop="util.to('/pages/agreement', {title: '用户服务协议'})">《用户服务协议》</text>
				<text @click.stop="util.to('/pages/agreement', {title: '隐私政策'})">《隐私政策》</text>
			</view>
		</view>

	</view>

	<!-- 底部 -->
	<view class="bottom"></view>
</template>

<style lang="scss">
	page {
		background-color: #fff;
	}

	.app_back {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		background: linear-gradient(180deg, #FE75A2 0%, #FFFFFF 100%);
	}

	.app-main {
		position: relative;
		z-index: 2;
		margin: 0 50rpx;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: space-between;

		.login-text {
			width: 256rpx;
			height: 40rpx;
		}

		.wx {
			margin-top: 98rpx;
			width: 134rpx;
			height: 134rpx;
		}

		.button-box {
			margin-top: 115rpx;
			width: 100%;
			position: relative;

			.button {
				position: absolute;
				z-index: 2;
				top: 0;
				left: 0;
				right: 0;
				bottom: 0;
				opacity: 0;
			}

			.normal {
				font-size: 34rpx;
			}
		}

		.chose-box {
			margin-top: 75rpx;
			display: flex;
			align-items: center;
			gap: 10rpx;
			font-size: 24rpx;
			color: #333333;

			text {
				color: #FE77A4;
			}
		}
	}

	.bottom {
		height: 50rpx;
	}
</style>