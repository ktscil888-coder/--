<!-- 组合式 -->
<script setup>
	// 参数接收
	const props = defineProps({
		info: {
			type: Object,
			default: () => {
				return {};
			}
		},
	})
</script>


<template>
	<view class="l-card-wallet">
		<view class="di1">
			<view class="card-title">{{info.memo || '分销'}}</view>
			<!-- {{ info.type == 2 ? '- ' : '+'}} -->
			<view class="price">{{info.money}}￥</view>
		</view>
		<view class="time">
			<!-- :ss -->
			<uni-dateformat :date="info.createtime*1000" format="yyyy-MM-dd hh:mm" />
		</view>
	</view>
</template>


<style lang="scss">
	.l-card-wallet {
		padding-top: 30rpx;
		padding-bottom: 30rpx;

		.di1 {
			display: flex;
			align-items: center;
			justify-content: space-between;
			font-size: 32rpx;

			.card-title {
				color: #333333;
			}

			.price {
				color: #FE75A2;
			}
		}

		.time {
			margin-top: 18rpx;
			font-size: 28rpx;
			color: #666666;
		}
	}
</style>