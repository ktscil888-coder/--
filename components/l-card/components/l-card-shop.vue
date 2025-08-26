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
		id: {
			type: Number,
			default: 0,
		},
		mine: {
			type: Boolean,
			default: false,
		},
	})

	// 详情
	function changeTo() {
		let params = {
			id: props.id || props.info.id,
		}
		if (props.mine) params.mine = true;
		util.to(`/pages/index/shop-detail`, params);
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
	<view class="l-card-shop" @click="changeTo">

		<view class="image">
			<image class="shop-avatar" :src="getAvatarUrl()" mode="aspectFill" />
			<!-- <image src="/static/tem-shop2.png" mode="aspectFill" /> -->
			<view class="experience">{{info.jy_num}}年经验</view>
		</view>

		<view class="info-box">
			<view class="title-box">
				{{info.name || '--'}}
				<text>{{info.gender == 1 ? '男' : '女' }} · {{info.age}}岁 · {{info.xueli}}</text>
			</view>

			<view class="app-tags" v-if="info.label">
				<template v-for="(tag,index) in (info.label.includes('||') ? info.label.split('||') : info.label.split(','))" :key="index">
					<view class="app-tag" v-if="index < 3">{{tag.trim()}}</view>
				</template>
			</view>

			<view class="location">
				<uni-icons type="location-filled" color="#FE76A2" size="20" />
				<view class="thd">{{info.province}}{{info.city}}{{info.area}}</view>
			</view>

			<view class="tags">
				<view class="tag">
					<uni-icons type="checkbox-filled" :color=" info.tijian == 1 ? '#FE76A2' : '#CECECE' " size="18" />
					<view>体检</view>
				</view>
				<view class="tag">
					<uni-icons type="checkbox-filled" :color=" info.beidiao == 1 ? '#FE76A2' : '#CECECE' " size="18" />
					<view>背调</view>
				</view>
				<view class="tag">
					<uni-icons type="checkbox-filled" :color=" info.baoxian == 1 ? '#FE76A2' : '#CECECE' " size="18" />
					<view>保险</view>
				</view>
				<view class="tag">
					<uni-icons type="checkbox-filled" :color=" info.kaohe == 1 ? '#FE76A2' : '#CECECE' " size="18" />
					<view>考核</view>
				</view>
			</view>

		</view>

	</view>
</template>


<style lang="scss" scoped>
	.l-card-shop {
		padding: 28rpx 25rpx;
		background: linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(255, 248, 250, 0.8) 100%);
		backdrop-filter: blur(20rpx);
		-webkit-backdrop-filter: blur(20rpx);
		border: 1rpx solid rgba(254, 118, 162, 0.15);
		box-shadow: 
			0rpx 8rpx 32rpx rgba(254, 118, 162, 0.08),
			0rpx 2rpx 8rpx rgba(0, 0, 0, 0.05),
			inset 0rpx 1rpx 0rpx rgba(255, 255, 255, 0.6);
		border-radius: 20rpx;
		display: flex;
		gap: 28rpx;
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
			width: 150rpx;
			height: 200rpx;
			position: relative;
			
			.shop-avatar {
				width: 100%;
				height: 100%;
				border-radius: 12rpx;
				object-fit: cover;
				box-shadow: 0rpx 4rpx 16rpx rgba(0, 0, 0, 0.1);
				transition: all 0.3s ease;
			}

			.experience {
				bottom: 8rpx;
				left: 50%;
				transform: translateX(-50%);
				position: absolute;
				font-weight: 600;
				font-size: 20rpx;
				color: #FFFFFF;
				padding: 6rpx 12rpx;
				line-height: 1.2;
				background: linear-gradient(135deg, #FE76A2 0%, #FF9AC1 100%);
				box-shadow: 0rpx 4rpx 12rpx rgba(254, 118, 162, 0.4);
				border-radius: 12rpx;
				backdrop-filter: blur(10rpx);
				border: 1rpx solid rgba(255, 255, 255, 0.2);
				white-space: nowrap;
				text-align: center;
				display: flex;
				align-items: center;
				justify-content: center;
			}
		}

		.info-box {
			display: flex;
			flex-direction: column;
			justify-content: space-between;
			flex: 1;

			.title-box {
				font-weight: 600;
				font-size: 32rpx;
				color: #333333;
				text-shadow: 0rpx 1rpx 2rpx rgba(0, 0, 0, 0.02);

				text {
					margin-left: 36rpx;
					font-size: 26rpx;
					color: #666666;
					font-weight: 400;
				}
			}

			.app-tags {
				margin: 12rpx 0;
				
				.app-tag {
					background: linear-gradient(135deg, rgba(254, 118, 162, 0.1) 0%, rgba(255, 154, 193, 0.08) 100%);
					color: #FE76A2;
					border: 1rpx solid rgba(254, 118, 162, 0.2);
					border-radius: 16rpx;
					padding: 4rpx 12rpx;
					font-size: 22rpx;
					font-weight: 500;
					box-shadow: 0rpx 2rpx 4rpx rgba(254, 118, 162, 0.1);
				}
			}

			.location {
				display: flex;
				align-items: center;
				gap: 8rpx;
				font-size: 26rpx;
				color: #555555;
				margin: 8rpx 0;
			}

			.tags {
				display: flex;
				align-items: center;
				gap: 16rpx;

				.tag {
					display: flex;
					align-items: center;
					gap: 6rpx;
					font-size: 24rpx;
					color: #666666;
					transition: all 0.2s ease;
					
					&:active {
						transform: scale(0.95);
					}
				}
			}

		}
	}
</style>