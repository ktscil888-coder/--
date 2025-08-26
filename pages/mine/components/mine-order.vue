<!-- 组合式 -->
<script setup>
	import {
		util,
		user,
	} from '@/utils/public.js'

	// 接收参数
	const props = defineProps({
		list: {
			type: Array,
			default: () => {
				return [

					{
						name: "已付款",
						icon: "/static/order1.png",
						url: "./order/order?i=1",
						status: 1,
					},
					{
						name: "已完成",
						icon: "/static/order2.png",
						url: "./order/order?i=2",
						status: 2,
					},
					{
						name: "全部",
						icon: "/static/orderall.png",
						url: "./order/order?i=0",
						status: 0,
					},
				]
			}
		},
		type: {
			type: String,
			default: 'primary',
		},
	})

	// 暴露给父组件
	defineExpose({
		// open,
	})

	// 点击
	async function onChose(item) {
		const login = await util.GoLogin();
		if (!login) return;

		util.to(item.url)
	}

	// 回调
	const emit = defineEmits(['change'])
</script>

<template>
	<view class="main-order">
		<view class="top">
			<view>我的订单</view>
			<view class="more" @click="onChose({
				url: '/pages/mine/order/order'
			})">
				查看全部
				<uni-icons type="right" color="#666666" size="16" />
			</view>
		</view>
		<view class="list">
			<view class="li" v-for="(item, index) in list" :key="index" @click="onChose(item)">
				<image :src="item.icon" mode="heightFix" />
				<view class="name">{{ item.name }}</view>
			</view>
		</view>
	</view>
</template>


<style lang="scss" scoped>
	.main-order {
		background: #FFFFFF;
		border-radius: 10rpx 10rpx 10rpx 10rpx;
		padding: 0 20rpx;

		.top {
			display: flex;
			align-items: center;
			justify-content: space-between;
			line-height: 95rpx;
			border-bottom: 1px solid #eee;
			font-size: 28rpx;
			color: #333333;

			.more {
				font-size: 24rpx;
				color: #666666;
				display: flex;
				align-items: center;
				gap: 8rpx;
			}
		}

		.list {
			display: flex;
			gap: 76rpx;
			padding: 30rpx 20rpx;

			.li {
				display: flex;
				flex-direction: column;
				align-items: center;
				gap: 17rpx;
				font-size: 26rpx;
				color: #333333;

				image {
					height: 45rpx;
				}
			}
		}
	}
</style>