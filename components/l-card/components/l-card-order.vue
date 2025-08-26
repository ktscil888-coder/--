<!-- 组合式 -->
<script setup>
	import {
		ref,
	} from 'vue';

	import util from '@/utils/util';
	import api from '@/api/api';

	import {
		getNavs,
		getButton,
		changeOperation,
		getStatusText
	} from '@/pages/mine/order'

	// 参数接收
	const props = defineProps({
		info: {
			type: Object,
			default: () => {
				return {};
			}
		},
		detail: { // 是否详情
			type: Boolean,
			default: false,
		},
	})

	// Vue3.4 版本之后，我们将使用 defineModel 替代子组件中的 props 和 emit。
	// 组件中可以支持定义多个 defineModel，可以满足绑定多个双向绑定的属性
	const modelValue = defineModel();

	// 详情
	function changeTo() {
		util.to('/pages/mine/order/order-details', {
			id: props.info.id || '',
		});
	}

	// 按钮
	// async function onButton(button, info) {
	// 	const res = await changeOperation(button, info);
	// 	if (!res) return;
	// 	emit('init');
	// }

	// 回调
	const emit = defineEmits(['change', 'init'])
</script>


<template>
	<view class="l-card-order" :style="{backgroundColor}" @click="changeTo">

		<view class="order-title-view" v-if="!detail">
			<view>订单编号：{{info.order_no}}</view>
			<text>{{getStatusText(info.status)}}</text>
		</view>

		<view class="info-view" :class="{'detail': detail}" v-if="info.goods">
			<image :src="info.goods.image_url[0]" mode="aspectFill" class="image" />

			<view class="info">
				<view class="title thd">{{info.goods.title}}</view>
				<view class="content t2hd">
					{{info.goods.describe}}
				</view>
				<view class="text">
					共1件商品 实付:
					<text class="price">￥{{info.total_money}}</text>
				</view>
			</view>
		</view>

		<!-- 按钮 -->
		<view class="l-card-order-button-view" v-if="!detail">
			<!-- 下单时间：{{info.createtime_text}} -->
			<view>
				下单时间：
				<uni-dateformat :date="info.createtime*1000" format="yyyy-MM-dd" />
			</view>

			<!-- @change="util.to('/pages/mine/order/order-details',{id: info.id})" -->
			<view class="button-view">
				<l-button size="small" value="查看详情" />
			</view>
		</view>

	</view>
</template>


<style lang="scss">
	.l-card-order {
		margin-top: 30rpx;
		background: #FFFFFF;
		border-radius: 4rpx;
		padding: 0 25rpx;
		// box-shadow: 0rpx 5rpx 6rpx 1rpx rgba(0, 0, 0, 0.16);

		.order-title-view {
			display: flex;
			align-items: center;
			justify-content: space-between;
			font-size: 28rpx;
			color: #666666;
			line-height: 85rpx;
			border-bottom: 1px solid #EEE;

			text {
				font-size: 30rpx;
				color: #FE75A2;
			}
		}

		.info-view {
			padding: 25rpx 0;
			display: flex;
			justify-content: space-between;
			gap: 17rpx;

			&.detail {
				padding-top: 6rpx;
				padding-bottom: 30rpx;

				.image {
					width: 180rpx;
					height: 180rpx;
				}
			}

			.image {
				width: 150rpx;
				height: 150rpx;
				border-radius: 10rpx;
			}

			.info {
				flex: 1;
				font-size: 26rpx;
				color: #333333;
				display: flex;
				flex-direction: column;
				justify-content: space-between;

				.title {
					max-width: 400rpx;
					font-size: 28rpx;
					color: #333333;
				}

				.content {
					font-size: 22rpx;
					color: #8F8F8F;
					line-height: 31rpx;
					// height: 62rpx;
				}

				.text {
					font-size: 28rpx;
					color: #333333;

					.price {
						color: #FE75A2;
					}
				}

			}
		}

		.l-card-order-button-view {
			border-top: 1px solid #EEEEEE;
			padding: 20rpx 0;
			font-size: 26rpx;
			color: #8D8B8C;
			display: flex;
			align-items: center;
			justify-content: space-between;

			.button-view {
				width: 200rpx;
			}
		}
	}
</style>