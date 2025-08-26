<!-- 组合式 -->
<script setup>
	import {
		reactive, // reactive() 将使对象本身具有响应性
	} from "vue";

	import {
		onShow,
		onShareAppMessage,
		onShareTimeline
	} from "@dcloudio/uni-app";

	import {
		api,
		util,
		user,
	} from '@/utils/public.js'
	
	import shareUtils from '@/utils/shareUtils.js';

	// 组件
	import mineUserVue from "./components/mine-user.vue";
	import mineAccountVue from "./components/mine-account.vue";
	import mineOrderVue from "./components/mine-order.vue";
	import mineListVue from "./components/mine-list.vue";

	// 显示后
	onShow(() => {
		// 用户信息
		api.getUser();
	});

	// 分享给好友
	onShareAppMessage((res) => {
		const shareConfig = shareUtils.getMineShareConfig();
		return shareUtils.onShareAppMessage(shareConfig);
	});

	// 分享朋友圈
	onShareTimeline((res) => {
		const shareConfig = shareUtils.getMineShareConfig();
		return shareUtils.onShareTimeline(shareConfig);
	});
</script>

<template>

	<!-- 背景 -->
	<view class="back"></view>

	<!-- 标题栏 -->
	<l-nav-bar-title onPageScroll scrollTopBackground="#FE94B6" fill>
		<template #main>
			<view class="app-title">
				<view class="app-title-text">个人中心</view>
			</view>
		</template>
	</l-nav-bar-title>

	<!-- app-main -->
	<view class="app-main">
		<view class="app-card-list">

			<!-- 用户卡片 -->
			<mine-user-vue />

			<!-- 账户余额 -->
			<template v-if="user.identity == 2">
				<mine-account-vue />
			</template>

			<!-- 我的订单 -->
			<!-- <template v-if="user.identity == 1"> -->
			<mine-order-vue />
			<!-- </template> -->

			<!-- 列表 -->
			<mine-list-vue />
		</view>
	</view>

	<!-- 底部 -->
	<view class="bottom"></view>
</template>

<style lang="scss">
	page {
		background-color: #F6F6F6;
	}

	.app-title {
		.app-title-text {
			color: white;
		}
	}

	.back {
		position: absolute;
		// position: fixed;
		top: 0;
		left: 0;
		right: 0;
		background: linear-gradient(180deg, #FE75A2 0%, #F6F6F6 100%);
		height: 400rpx;
	}

	.app-main {
		position: relative;
		z-index: 2;

		.app-card-list {
			margin-top: 10rpx;
			gap: 30rpx;
		}
	}

	.bottom {
		height: 50rpx;
	}
</style>