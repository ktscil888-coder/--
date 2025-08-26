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
		util.to(`/pages/index/shop-detail`, {
			id: props.info.id,
		});
	}

	// 回调
	const emit = defineEmits(['change'])

	// 获取头像URL
	function getAvatarUrl() {
		// 检查是否有真实的上传头像（排除默认头像和SVG生成头像）
		if (props.info.avatar && 
			!props.info.avatar.includes('/assets/img/avatar.png') && 
			!props.info.avatar.startsWith('data:image/svg+xml')) {
			return util.getHttpImageUrl(props.info.avatar, true);
		} 
		// 如果没有真实头像，使用形象照片作为备选
		else if (props.info.image_url && props.info.image_url.length > 0) {
			return util.getHttpImageUrl(props.info.image_url[0], true);
		} 
		// 最后使用默认头像
		else {
			return util.getHttpImageUrl(props.info.avatar || '/static/avatar.png', true);
		}
	}
</script>


<template>
	<view class="l-card-shop1" @click="changeTo">
		<image class="image" :src="getAvatarUrl()" mode="aspectFill" />
		<!-- <image class="image" src="/static/tem-shop.png" mode="aspectFill" /> -->
		<view class="info-box">
			<view class="title">
				<view class="name">
					{{info.name || '--'}}
				</view>
				<view class="years">
					{{info.age}}岁
				</view>
			</view>

			<view class="app-tags min" style="margin-top: 7rpx;" v-if="info.label">
				<template v-for="(tag,index) in (info.label.includes('||') ? info.label.split('||') : info.label.split(','))" :key="index">
					<view class="app-tag min" v-if="index < 2">{{tag.trim()}}</view>
				</template>
			</view>

			<view class="location">
				<uni-icons type="location-filled" color="#FE76A2" size="16" />
				<view class="thd">{{info.province}}{{info.city}}{{info.area}}</view>
			</view>

		</view>
	</view>
</template>


<style lang="scss" scoped>
	.l-card-shop1 {
		background: linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(255, 248, 250, 0.8) 100%);
		backdrop-filter: blur(20rpx);
		-webkit-backdrop-filter: blur(20rpx);
		border: 1rpx solid rgba(254, 118, 162, 0.15);
		box-shadow: 
			0rpx 8rpx 32rpx rgba(254, 118, 162, 0.08),
			0rpx 2rpx 8rpx rgba(0, 0, 0, 0.05),
			inset 0rpx 1rpx 0rpx rgba(255, 255, 255, 0.6);
		border-radius: 16rpx;
		display: flex;
		flex-direction: column;
		width: 260rpx;
		position: relative;
		overflow: hidden;
		transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
		
		&::before {
			content: '';
			position: absolute;
			top: 0;
			left: 0;
			right: 0;
			height: 1rpx;
			background: linear-gradient(90deg, transparent 0%, rgba(254, 118, 162, 0.3) 50%, transparent 100%);
		}
		
		&:active {
			transform: translateY(-2rpx) scale(0.98);
			box-shadow: 
				0rpx 12rpx 40rpx rgba(254, 118, 162, 0.12),
				0rpx 4rpx 12rpx rgba(0, 0, 0, 0.08),
				inset 0rpx 1rpx 0rpx rgba(255, 255, 255, 0.8);
		}

		.image {
			width: 100%;
			height: 173rpx;
			border-radius: 12rpx 12rpx 0 0;
			object-fit: cover;
			position: relative;
			
			&::after {
				content: '';
				position: absolute;
				bottom: 0;
				left: 0;
				right: 0;
				height: 40rpx;
				background: linear-gradient(to top, rgba(0, 0, 0, 0.1), transparent);
				border-radius: 0 0 0 0;
			}
		}

		.info-box {
			padding: 15rpx 15rpx;
			padding-bottom: 19rpx;
			position: relative;

			.title {
				display: flex;
				align-items: center;
				justify-content: space-between;

				.name {
					font-size: 26rpx;
					color: #333333;
					font-weight: 600;
					text-shadow: 0rpx 1rpx 2rpx rgba(0, 0, 0, 0.02);
				}

				.years {
					font-size: 24rpx;
					color: #666666;
					font-weight: 500;
				}
			}

			.app-tags {
				margin: 8rpx 0;
				
				.app-tag {
					background: linear-gradient(135deg, rgba(254, 118, 162, 0.1) 0%, rgba(255, 154, 193, 0.08) 100%);
					color: #FE76A2;
					border: 1rpx solid rgba(254, 118, 162, 0.2);
					border-radius: 12rpx;
					padding: 2rpx 8rpx;
					font-size: 20rpx;
					font-weight: 500;
					box-shadow: 0rpx 1rpx 2rpx rgba(254, 118, 162, 0.1);
				}
			}

			.location {
				margin-top: 8rpx;
				display: flex;
				align-items: center;
				gap: 6rpx;
				font-size: 22rpx;
				color: #555555;

				// .thd {}
			}

		}

	}
</style>