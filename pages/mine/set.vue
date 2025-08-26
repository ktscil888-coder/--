<!-- 组合式 -->
<script setup>
	import {
		ref,
		reactive, // reactive() 将使对象本身具有响应性
		computed, // 计算属性
	} from "vue";

	import {
		onLoad,
	} from "@dcloudio/uni-app";

	import {
		util,
		userLogout,
	} from '@/utils/public.js'

	// 加载完毕
	onLoad(async () => {});

	// 退出
	async function onQuit() {
		const res = await util.alert({
			title: '提示',
			value: '您确定要退出小程序吗？',
		})
		if (res.cancel) return;
		userLogout();
	}
</script>

<template>
	<!-- 状态栏 -->
	<view class="top"> </view>

	<!-- 头部 -->
	<view class="app-main">
		<view class="app-card-list">
			<view class="list-box">
				<view class="li" @click="util.to('/pages/agreement', {title: '用户协议'})">
					用户协议
					<uni-icons type="right" color="#666666" size="16" />
				</view>
				<view class="li" @click="util.to('/pages/agreement', {title: '隐私政策'})">
					隐私政策
					<uni-icons type="right" color="#666666" size="16" />
				</view>
			</view>

			<l-button type="primary-plain" value="退出登录" @change="onQuit" />
		</view>
	</view>

	<!-- 底部 -->
	<view class="bottom"></view>
</template>

<style lang="scss">
	page {
		background-color: #F6F7F8;
	}

	.top {
		height: 30rpx;
	}

	.app-main {
		.app-card-list {
			margin-top: 0;
			gap: 47rpx;

			.list-box {
				padding: 0 30rpx;
				background: white;
				border-radius: 20rpx;
				line-height: 115rpx;
				font-size: 28rpx;
				color: #222222;

				.li {
					border-bottom: 1px solid #eee;
					display: flex;
					align-items: center;
					justify-content: space-between;

					&:last-child {
						border-bottom: none;
					}
				}
			}
		}
	}

	.bottom {
		height: 50rpx;
	}
</style>