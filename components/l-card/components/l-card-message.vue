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

	// Vue3.4 版本之后，我们将使用 defineModel 替代子组件中的 props 和 emit。
	// 组件中可以支持定义多个 defineModel，可以满足绑定多个双向绑定的属性
	const modelValue = defineModel();

	// 是否
	// const apply = computed(() => {});

	// 详情
	function changeTo() {
		const {
			info,
		} = props

		// 详情
		let param = {
			id: props.info.param_id,
		};

		// 订单消息 "type" 1=付款,2=收藏,3=反馈,4=入驻提交,5=入驻成功
		// type2:1商品2查看3入驻4流量5模板
		switch (info.type) {

			case 1:
				if (info.type2 != 1) return;
				util.to(`/pages/mine/order/order-details`, param);
				break;

			case 2:
				util.to(`/pages/index/shop-detail`, param);
				break;

			default:
				break;
		}
	}

	// 回调
	const emit = defineEmits(['change'])
</script>


<template>
	<view class="l-card-message">
		<view class="title-view">
			<image src="/static/fk.png" class="icon" v-if="info.type == 1" />
			<image src="/static/sc.png" class="icon" v-else-if="info.type == 2" />
			<image src="/static/fkk.png" class="icon" v-else />
			<view v-if="info.type == 1">付款成功通知</view>
			<view v-else-if="info.type == 2">收藏成功通知</view>
			<view v-else-if="info.type == 3">反馈成功通知</view>
			<view v-else-if="info.type == 4">入驻提交通知</view>
			<view v-else-if="info.type == 5">入驻成功通知</view>
		</view>

		<view class="info-view">

			<view class="info">
				<view class="title" v-if="info.type == 1">您的订单已付款成功</view>
				<view class="title" v-else-if="info.type == 2">您已收藏成功</view>
				<view class="title" v-else-if="info.type == 3">您的反馈已提交成功</view>
				<view class="title" v-else-if="info.type == 4">您的入驻申请已提交成功</view>
				<view class="title" v-else-if="info.type == 5">您的入驻申请通过审核</view>

				<template v-if="info.type == 1">
					<view class="text">
						<text class="name">订单状态：</text>
						付款已成功
					</view>
					<view class="text">
						<text class="name">商品信息：</text>
						{{info.detail}}
					</view>
				</template>

				<template v-else-if="info.type == 2">
					<view class="text">
						<text class="name">列表状态：</text>
						已收藏
					</view>
					<view class="text">
						<text class="name">月嫂信息：</text>
						{{info.detail}}
					</view>
				</template>

				<template v-else-if="info.type == 3">
					<view class="text">
						<text class="name">反馈标题：</text>
						{{info.title}}
					</view>
					<view class="text">
						<text class="name">反馈内容：</text>
						{{info.detail}}
					</view>
				</template>

			</view>

			<image :src="util.getHttpImageUrl(info.image)" mode="aspectFill" class="image" v-if="info.image" />
		</view>

		<view class="view-box" @click="changeTo">
			<view class="time">{{info.create_time_text}}</view>

			<!-- type2:1商品2查看3入驻4流量5模板 -->
			<view class="view" v-if="[1,2].includes(info.type) && [0,1].includes(info.type2)">
				<text class="text">查看详情</text>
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
			font-size: 30rpx;
			color: #333333;
			display: flex;
			align-items: center;
			gap: 16rpx;
			border-bottom: 1px solid #EEEEEE;
			line-height: 93rpx;

			image {
				width: 62rpx;
				height: 62rpx;
				border-radius: 100rpx;
			}
		}

		.info-view {
			padding-top: 20rpx;
			padding-bottom: 30rpx;

			display: flex;
			align-items: center;
			justify-content: space-between;
			gap: 20rpx;

			.info {
				flex: 1;
				font-size: 26rpx;
				color: #333333;

				.title {
					font-size: 32rpx;
				}

				.text {
					margin-top: 15rpx;
					line-height: 40rpx;

					.name {
						color: #999999;
					}
				}
			}

			.image {
				width: 130rpx;
				height: 130rpx;
				border-radius: 10rpx;
			}
		}

		.view-box {
			display: flex;
			align-items: center;
			justify-content: space-between;
			border-top: 1px solid #EEEEEE;
			line-height: 85rpx;

			.time {
				font-size: 28rpx;
				color: #999999;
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