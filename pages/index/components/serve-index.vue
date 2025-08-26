<!-- 组合式 -->
<script setup>
	import {
		ref,
		reactive, // reactive() 将使对象本身具有响应性
		computed, // 计算属性
		watch, // 侦听器
		onMounted
	} from "vue";

	import {
		api,
		util,
		user
	} from '@/utils/public.js'

	// 组件
	// import assessCardVue from "@/pages/index/cards/assess-card.vue";
	import visitingServiceVue from "@/pages/index/cards/visiting-service.vue";
	import lCardShop from '@/components/l-card/components/l-card-shop.vue';
	import lCardShop1 from '@/components/l-card/components/l-card-shop1.vue';

	// 页面变量
	const banner = ref([]); // 轮播
	const info = ref({})
	const image = ref([]); // 实拍

	// 加载完毕
	onMounted(async () => {
		init();
	})

	// 初始化
	async function init() {
		// 首页轮播
		const res = await api.index.getIndex();
		banner.value = res.banner || [];

		// 月嫂信息
		info.value = await api.index.yuesao_detail(user.value.id);

		// 实拍
		const imageRes = await api.index.image({
			user_id: user.value.id,
			page: 1,
			count: 4,
		})
		image.value = imageRes.data.data;
	}
</script>

<template>
	<view class="app-main">
		<view class="app-card-list">

			<!-- banner -->
			<view class="l-banner-view">
				<l-banner :list="banner" />
			</view>

			<!-- 简历服务 -->
			<view class="fw-box">
				<view class="fw-li" @click="util.to('/pages/serve/resume')">
					<image class="fw1" src="/static/serve/fw1.png" style="width: 75rpx;height: 69.8rpx;" />
					<view class="fw-li-top">
						<image class="icon" src="/static/serve/fw-icon1.png"
							style="width: 34.85rpx;height: 36.89rpx;" />
						<view>简历服务</view>
					</view>
					<text>点击进入简历页面</text>
				</view>
				<view class="fw-li" @click="util.to('/pages/serve/shot')">
					<image class="fw2" src="/static/serve/fw2.png" style="width: 86.35rpx;height: 73.75rpx;" />
					<view class="fw-li-top">
						<image class="icon" src="/static/serve/fw-icon2.png" style="width: 36.19rpx;height: 29.78rpx" />
						<view>上户实拍</view>
					</view>
					<text>点击进入发布页面</text>
				</view>
			</view>

			<!-- 我的简历 -->
			<view class="jianli-box">
				<view class="jianli-top">
					<!-- more moreText="查看更多" rightIcon @more="util.to('')" -->
					<l-title title="我的简历" />
				</view>
				<l-card-shop mine :info="info.user" v-if="info.user" />
			</view>

			<view class="shangmen">
				<l-title title="上户实拍" :more="image.length" moreText="查看更多" rightIcon
					@more="util.to('/pages/serve/shot')" />
				<visiting-service-vue :list="image" />
				<!-- <assess-card-vue one :list="image" /> -->
			</view>

		</view>
	</view>
</template>

<style lang="scss">
	.app-main {
		position: relative;
		z-index: 2;

		.app-card-list {
			margin-top: 0;

			.l-banner-view {
				margin-top: 10rpx;
			}

			.fw-box {
				display: grid;
				gap: 20rpx;
				grid-template-columns: repeat(2, 1fr);

				.fw-li {
					background: linear-gradient(122deg, #FFFFFF 0%, #F3F5FF 100%);
					box-shadow: 0rpx 0rpx 6rpx 1rpx rgba(0, 0, 0, 0.16);
					border-radius: 10rpx;
					height: 159rpx;
					padding: 23rpx 16rpx;
					box-sizing: border-box;
					position: relative;

					&:last-child {
						background: linear-gradient(122deg, #FFFFFF 0%, #FFF3F7 100%);
					}

					.fw-li-top {
						display: flex;
						align-items: center;
						gap: 14rpx;
						font-size: 32rpx;
						line-height: 50rpx;
						color: #333333;
					}

					text {
						margin-top: 14rpx;
						font-weight: 500;
						font-size: 24rpx;
						color: #666666;
					}

					.fw1 {
						position: absolute;
						right: 16rpx;
						bottom: 15rpx;
					}

					.fw2 {
						position: absolute;
						right: 5rpx;
						bottom: 12rpx;
					}
				}
			}

			.jianli-box {
				background: #FFFFFF;
				box-shadow: 0rpx 0rpx 6rpx 1rpx rgba(119, 119, 119, 0.16);
				border-radius: 10rpx;

				.jianli-top {
					margin: 0 30rpx;
					border-bottom: 1px solid #eee;
				}

				.l-card-shop {
					box-shadow: none;
				}
			}

			.shangmen {
				padding: 0 20rpx;
				padding-bottom: 30rpx;
				background: linear-gradient(180deg, #FFEFF2 0%, #FFFBFC 43%, #FFFFFF 100%);
				box-shadow: 0rpx 0rpx 6rpx 1rpx rgba(0, 0, 0, 0.16);
				border-radius: 10rpx;
			}
		}
	}
</style>