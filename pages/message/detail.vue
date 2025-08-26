<!-- 组合式 -->
<script setup>
	import {
		ref,
		reactive, // reactive() 将使对象本身具有响应性
		computed, // 计算属性
		watch, // 侦听器
	} from "vue";

	import {
		onLoad,
	} from "@dcloudio/uni-app";

	import {
		api,
		util,
	} from '@/utils/public.js'

	// 页面变量
	const id = ref('');
	const info = ref({});

	// 加载完毕
	onLoad(async (e) => {
		id.value = e.id || '';
		init();
	})

	// 初始化
	async function init() {
		info.value = await api.index.notice_detail(id.value);
	}
</script>

<template>

	<!-- 状态栏 -->
	<view class="top"> </view>

	<!-- 头部 -->
	<view class="app-main">
		<view class="app-card-list">

			<view class="title">{{info.title}}</view>
			<view class="time">{{info.create_time_text}}</view>

			<view class="content">
				<rich-text :nodes="info.content" />
			</view>
		</view>
	</view>

	<!-- 底部 -->
	<view class="bottom"></view>
</template>

<style lang="scss">
	page {
		background-color: white;
	}

	.top {
		border-top: 1px solid #EEE;
		height: 20rpx;
	}

	.app-main {

		.app-card-list {

			.title {
				text-align: center;
				font-size: 40rpx;
				font-weight: bold;
				color: #333333;
				line-height: 60rpx;
			}

			.time {
				text-align: center;
				font-weight: 400;
				font-size: 28rpx;
				color: #999;
				line-height: 40rpx;
			}

			.content {
				font-size: 28rpx;
				color: #333333;
				line-height: 45rpx;
			}

		}
	}

	.bottom {
		height: 50rpx;
	}
</style>