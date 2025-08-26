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
	const id = ref(0)
	const list = ref([]);

	// 加载完毕
	onLoad(async () => {
		init();
	})

	// 初始化
	async function init() {
		list.value = await api.user.size_list()
	}

	// 购买
	async function onBuy(item) {
		const res = await api.yuesao.add_order4({
			id: item.id
		});

		// 支付
		await api.pay.order_pay(res.order_no, () => {})
	}
</script>

<template>

	<!-- 状态栏 -->
	<view class="top"> </view>

	<!-- 头部 -->
	<view class="app-main">
		<view class="title">选择购买类型</view>
		<view class="no_data" v-if="!list.length">暂无可购买类型</view>
		<view class="list">
			<view class="li" :class="{'active': id == item.id}" @click="id = item.id" v-for="(item,index) in list"
				:key="index">

				<view>{{item.title}}</view>
				<view class="price">￥{{item.price}}</view>
				<view class="button-box">
					<l-button :type="id == item.id ? 'primary' : 'third' " size="minimality" borderRadius="40rpx"
						value="立即购买" @change="onBuy(item)" />
				</view>

				<image src="/static/serve/ing.png" class="biao" v-if="id == item.id" />
				<image src="/static/serve/no.png" class="biao" v-else />
			</view>
		</view>
	</view>

	<!-- 底部 -->
	<view class="bottom"></view>
</template>

<style lang="scss">
	page {
		background-color: #F6F6F6;
	}

	.top {
		height: 30rpx;
	}

	.app-main {
		background: #FFFFFF;
		box-shadow: 0rpx 3rpx 6rpx 1rpx rgba(0, 0, 0, 0.16);
		border-radius: 20rpx;

		.title {
			background: #FE75A2;
			line-height: 80rpx;
			border-radius: 20rpx 20rpx 0rpx 0rpx;
			font-size: 32rpx;
			color: #FFFFFF;
			text-align: center;
		}

		.list {
			padding: 36rpx 20rpx;
			padding-bottom: 32rpx;
			display: grid;
			grid-template-columns: repeat(3, 1fr);
			gap: 47rpx 28rpx;

			.li {
				border-radius: 20rpx;
				height: 232rpx;
				box-shadow: 0rpx 3rpx 6rpx 1rpx rgba(0, 0, 0, 0.2);
				background-color: #F6F6F6;
				border: 3px solid #F6F6F6;
				display: flex;
				flex-direction: column;
				align-items: center;
				justify-content: center;
				gap: 20rpx;
				transition: .3s;

				font-size: 28rpx;
				color: #3D3D3D;
				line-height: 40rpx;
				position: relative;

				.biao {
					position: absolute;
					z-index: 2;
					bottom: -3px;
					right: -3px;
					width: 48rpx;
					height: 49rpx;
				}

				.price {
					color: #3D3D3D;
					transition: .3s;
				}

				.button-box {
					width: 117rpx;
				}

				&.active {
					background-color: #FFFEFE;
					border-color: #FE75A2;

					.price {
						color: #FF8DA3;
					}
				}
			}
		}
	}

	.bottom {
		height: 50rpx;
	}
</style>