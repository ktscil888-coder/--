<!-- 组合式 -->
<script setup>
	import {
		util,
		user,
	} from '@/utils/public.js'

	// 接收参数
	const props = defineProps({
		wallet: {
			type: Boolean,
			default: false,
		},
	})

	// 暴露给父组件
	defineExpose({
		// open,
	})

	// 回调
	const emit = defineEmits(['change'])
</script>

<template>
	<!-- size -->
	<view class="mine-account" @click="emit('change')">
		<image src="/static/serve/account-back.png" />
		<view class="info">
			<view class="top">
				<view>账户余额</view>
				<view class="text" @click="util.to('/pages/serve/wallet/wallet')" v-if="!wallet">钱包明细</view>
			</view>
			<view class="money">
				{{user.money}}
				<view class="button-box">
					<l-button type="fourthly" size="small" value="提现" borderRadius="100rpx"
						@change="util.to('/pages/serve/wallet/withdraw')" />
				</view>
			</view>

			<view class="leiji">
				<view class="leiji-li">
					累计收入
					<view class="value">{{user.total}}</view>
				</view>
				<view class="leiji-li">
					本月收入
					<view class="value">{{user.month_total}}</view>
				</view>
			</view>
		</view>
	</view>
</template>


<style lang="scss" scoped>
	.mine-account {
		position: relative;
		height: 277rpx;

		.info {
			position: absolute;
			inset: 0;
			padding: 26rpx 20rpx;
			padding-bottom: 20rpx;
			font-size: 28rpx;
			color: #FFFFFF;

			.top {
				display: flex;
				align-items: center;
				justify-content: space-between;

				.text {
					font-style: normal;
					text-decoration-line: underline;
				}
			}

			.money {
				margin-top: 16rpx;
				display: flex;
				align-items: center;
				gap: 56rpx;
				font-weight: 500;
				font-size: 38rpx;

				.button-box {
					width: 136rpx;
				}
			}

			.leiji {
				margin-top: 35rpx;
				display: grid;
				gap: 20rpx;
				grid-template-columns: repeat(2, 1fr);

				.value {
					margin-top: 10rpx;
				}
			}
		}
	}
</style>