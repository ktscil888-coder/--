<!-- 组合式 -->
<script setup>
	import {
		ref,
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
	const phone = ref('');
	const info = ref({});

	// 加载完毕
	onLoad(async (e) => {
		id.value = e.id || '';
		phone.value = e.phone || '';
		init();
	})

	// 初始化
	async function init() {
		// info.value = await api.
		// info.value = res;
	}
</script>

<template>

	<!-- 状态栏 -->
	<view class="top"> </view>

	<!-- 头部 -->
	<view class="app-main">
		<view class="app-card-list">
			<uni-icons type="checkbox-filled" color="#FE75A2" size="50" />
			<view class="text">支付成功</view>

			<view class="phone" v-if="phone">
				联系方式：<text>{{phone}}</text>
			</view>
		</view>


		<view class="button-box">
			<l-button value="查看订单" @change="util.to('/pages/mine/order/order')" v-if="!phone" />
			<l-button type="primary-plain" value="返回首页" @change="util.toIndex()" />
		</view>
	</view>

	<!-- 底部 -->
	<view class="bottom"></view>
</template>

<style lang="scss">
	page {
		background-color: white;
	}

	.app-main {
		height: calc(100vh - 50rpx);
		display: flex;
		flex-direction: column;
		justify-content: space-between;

		.app-card-list {
			display: flex;
			flex-direction: column;
			align-items: center;

			.text {
				font-size: 60rpx;
				color: #1F1F1F;
				line-height: 84rpx;
			}

			.phone {
				margin-top: 50rpx;
				font-size: 34rpx;
				color: #000000;

				text {
					color: #FE75A2;
				}
			}
		}

		.button-box {
			padding-bottom: 50rpx;
			display: flex;
			flex-direction: column;
			gap: 45rpx;
		}
	}

	.bottom {
		height: 50rpx;
	}
</style>