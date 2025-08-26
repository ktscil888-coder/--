<!-- 组合式 -->
<script setup>
	import {
		onShareAppMessage,
		onShareTimeline
	} from "@dcloudio/uni-app";
	
	import {
		util,
		user,
	} from '@/utils/public.js'
	
	import shareUtils from '@/utils/shareUtils.js';

	// 组件
	import userIndex from './components/user-index.vue';
	import serveIndex from './components/serve-index.vue';

	// 分享给好友
	onShareAppMessage((res) => {
		const shareConfig = shareUtils.getIndexShareConfig();
		return shareUtils.onShareAppMessage(shareConfig);
	});

	// 分享朋友圈
	onShareTimeline((res) => {
		const shareConfig = shareUtils.getIndexShareConfig();
		return shareUtils.onShareTimeline(shareConfig);
	});
</script>


<template>

	<l-nav-bar-title onPageScroll scrollTopBackground="#FE94B6" title="首页" fill>
		<template #main>
			<view class="app-title">
				<view class="logo">华嫂家</view>
			</view>
		</template>
	</l-nav-bar-title>

	<!-- 背景 -->
	<view class="back"></view>

	<!-- 用户端 -->
	<user-index v-if="user.identity == 1" />

	<!-- 月嫂段 -->
	<serve-index v-if="user.identity == 2" />

	<!-- 底部 -->
	<view class="bottom"></view>
</template>


<style lang="scss">
	page {
		background-color: #F6F6F6;
	}

	.app-title {
		.logo {
			font-weight: bold;
			font-size: 34rpx;
			color: #FFFFFF;
			margin-left: 20rpx;
		}
	}

	.back {
		position: absolute;
		// position: fixed;
		top: 0;
		left: 0;
		right: 0;
		background: linear-gradient(180deg, #FE75A2 0%, #F6F6F6 100%);
		height: 500rpx;
	}

	.bottom {
		height: 50rpx;
	}
</style>