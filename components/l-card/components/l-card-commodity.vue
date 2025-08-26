<!-- 组合式 -->
<script setup>
	import {
		ref,
		computed
	} from 'vue';

	import {
		util,
		user,
	} from '@/utils/public.js'

	// 参数接收
	const props = defineProps({
		info: {
			type: Object,
			default: () => {
				return {};
			}
		},
	})

	// 详情
	function changeTo() {
		util.to(`/pages/shopping/detail`, {
			id: props.info.id || '',
		});
	}

	// 回调
	const emit = defineEmits(['change'])
</script>


<template>
	<view class="l-card-commodity" @click="changeTo">
		<!-- info.image_url ? info.image_url[0] : info.image -->
		<image :src="util.getHttpImageUrl(info.image_url[0])" mode="aspectFill" class="image" v-if="info.image_url" />
		<view class="info-view">
			<view class="title-box thd">{{info.title}}</view>
			<view class="content t2hd">
				{{info.describe}}
			</view>
			<view class="price-box">
				<view class="price">
					￥{{info.price}}
					<view class="fenxi" v-if="user.identity == 2">￥{{info.commission}}分销</view>
				</view>

				<view class="button"> 立即购买 </view>
			</view>
		</view>

	</view>
</template>


<style lang="scss" scoped>
	.l-card-commodity {
		display: flex;
		gap: 17rpx;

		.image {
			width: 180rpx;
			height: 180rpx;
			border-radius: 10rpx;
		}

		.info-view {
			flex: 1;
			display: flex;
			flex-direction: column;
			justify-content: space-between;
			font-size: 22rpx;
			color: #8F8F8F;

			.title-box {
				font-size: 28rpx;
				color: #333333;
			}

			.content {
				font-size: 22rpx;
				color: #8F8F8F;
				line-height: 38rpx;
				height: 76rpx;
			}

			.price-box {
				display: flex;
				align-items: center;
				justify-content: space-between;
				font-weight: 500;
				font-size: 40rpx;
				color: #FE75A2;

				.price {
					display: flex;
					align-items: center;
					gap: 23rpx;

					.fenxi {
						font-size: 20rpx;
						color: #F99129;
						height: 40rpx;
						line-height: 40rpx;
						background: #FFF6E6;
						padding: 0 10rpx;
						border-radius: 5rpx;
					}
				}


				.button {
					text-align: center;
					width: 124rpx;
					line-height: 50rpx;
					background: #FE75A2;
					box-shadow: 0rpx 3rpx 6rpx 1rpx #FFC8C8;
					border-radius: 4rpx;
					font-size: 26rpx;
					color: #FFFFFF;
				}
			}

		}
	}
</style>