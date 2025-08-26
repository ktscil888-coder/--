<!-- 组合式 -->
<script setup>
	import {
		ref,
		computed
	} from 'vue';

	import util from '@/utils/util';

	// 参数接收
	const props = defineProps({

		// 背景颜色
		backgroundColor: {
			type: String,
			default: 'transparent',
		},
		borderRadius: {
			type: String,
			default: '',
		},
		info: {
			type: Object,
			default: () => {
				return {};
			}
		},
	})

	// 详情
	function changeTo() {
		util.to(`/pages/message/detail`, {
			id: props.info.id
		});
	}

	// 回调
	const emit = defineEmits(['change'])
</script>


<template>
	<view class="l-card-message" @click="changeTo">
		<view class="title-view">
			<image src="/static/gg.png" class="icon" />
			<!-- <view class="thd title">{{info.title}}</view> -->
			<view class="thd title">通知公告</view>
		</view>

		<view class="text t2hd">
			{{info.title}}
			<!-- {{info.content}} -->
		</view>

		<view class="view-box">
			<view class="time">{{info.create_time_text}}</view>

			<view class="view">
				<text>查看详情</text>
				<uni-icons type="right" color="#999999" size="16" />
			</view>
		</view>
	</view>
</template>


<style lang="scss" scoped>
	.l-card-message {
		background: #FFFFFF;
		padding: 0 20rpx;
		border-radius: 20rpx;

		.title-view {
			padding-top: 35rpx;
			font-size: 32rpx;
			color: #333333;
			display: flex;
			align-items: center;
			gap: 16rpx;
			// border-bottom: 1px solid #EEEEEE;

			image {
				width: 46rpx;
				height: 46rpx;
				border-radius: 100rpx;
			}

			.title {
				max-width: 500rpx;
			}
		}

		.text {
			padding-top: 24rpx;
			font-size: 28rpx;
			color: #666666;
			line-height: 48rpx;
		}

		.view-box {
			margin-top: 24rpx;
			display: flex;
			align-items: center;
			justify-content: space-between;
			border-top: 1px solid #EEEEEE;
			line-height: 80rpx;

			.time {
				font-size: 28rpx;
				color: #222222;
			}

			.view {
				font-size: 28rpx;
				color: #333333;
				display: flex;
				align-items: center;
				gap: 16rpx;
			}
		}
	}
</style>