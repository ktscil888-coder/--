<script setup>
	import {
		onMounted
	} from 'vue'

	import {
		util,
		tools,
		user,
		language,
	} from '@/utils/public.js'

	// 参数接收
	const props = defineProps({
		title: {
			type: String,
			default: '体检报告',
		},
		list: {
			type: Array,
			default: () => {
				return []
			},
		},
		time: {
			type: String,
			default: '',
		},
	})

	// onMounted(() => {})

	// 获取语言
	function getName(row) {
		if (!row) return '--'
		
		if (language.value == 'cn') return row.name || '--'
		else if (language.value == 'en') return row.name2 || row.name || '--'
		else if (language.value == 'ja') return row.name3 || row.name || '--'
		
		return row.name || '--'  // 默认返回中文
	}

	// 点击图片
	function onView(item) {
		if (!item.image) return;
		tools.previewImage(item.image)
	}
</script>


<template>
	<view class="ziliao-box" :class="{'theme2' : user.template == 2}">

		<image src="/static/back_.png" mode="aspectFill" class="back_" />

		<view class="ziliao-title">
			<view class="title-main">{{title || '--'}}</view>
			<view class="title-time" v-if="time">背调时间:{{time}}</view>
		</view>

		<!-- ziliao-list2 -->
		<view class="ziliao-list">
			<view class="ziliao-item" :class="{'no': item.yw == 2}" v-for="(item,index) in list" :key="index"
				@click="onView(item)">
				<uni-icons type="checkbox-filled" :color=" item.yw == 2 ? '#CECECE' : '#FE76A2'" size="18" />
				<view class="thd ">
					{{getName(item)}}
				</view>
			</view>
		</view>
	</view>
</template>


<style lang="scss">
	.ziliao-box {
		margin-bottom: 30rpx;
		background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 248, 250, 0.85) 100%);
		backdrop-filter: blur(10rpx); // 减少blur值从20rpx到10rpx
		-webkit-backdrop-filter: blur(10rpx);
		border: 1rpx solid rgba(254, 118, 162, 0.15);
		box-shadow: 
			0rpx 4rpx 16rpx rgba(254, 118, 162, 0.06), // 简化阴影层
			0rpx 1rpx 4rpx rgba(0, 0, 0, 0.03);
		border-radius: 20rpx;
		padding: 24rpx;
		position: relative;
		min-height: 250rpx;
		overflow: hidden;
		transition: all 0.3s ease; // 简化transition
		
		&::before {
			content: '';
			position: absolute;
			top: 0;
			left: 0;
			right: 0;
			height: 1rpx;
			background: linear-gradient(90deg, transparent 0%, rgba(254, 118, 162, 0.3) 50%, transparent 100%);
		}

		&.theme2 {
			// 进一步优化毛玻璃效果
			backdrop-filter: blur(12rpx); // 主题2稍微增强但仍然优化
			-webkit-backdrop-filter: blur(12rpx);
			box-shadow: 
				0rpx 6rpx 20rpx rgba(254, 118, 162, 0.08), // 减少阴影复杂度
				0rpx 2rpx 6rpx rgba(0, 0, 0, 0.05);
		}

		.back_ {
			position: absolute;
			top: 80rpx;
			right: 20rpx;
			width: 137.22rpx;
			height: 165.82rpx;
			opacity: 0.6;
			filter: drop-shadow(0rpx 2rpx 8rpx rgba(254, 118, 162, 0.1));
		}

		.ziliao-title {
			display: flex;
			align-items: center;
			justify-content: space-between;
			margin-bottom: 6rpx;
			padding-bottom: 12rpx;
			border-bottom: 1rpx solid rgba(254, 118, 162, 0.1);
			position: relative;
			
			&::after {
				content: '';
				position: absolute;
				bottom: 0;
				left: 0;
				width: 60rpx;
				height: 2rpx;
				background: linear-gradient(90deg, #FE75A2 0%, rgba(254, 118, 162, 0.3) 100%);
				border-radius: 1rpx;
			}

			.title-main {
				font-size: 32rpx;
				color: #FE75A2;
				font-weight: 600;
				text-shadow: 0rpx 1rpx 2rpx rgba(0, 0, 0, 0.02);
			}

			.title-time {
				font-size: 22rpx;
				color: rgba(254, 118, 162, 0.6);
				font-weight: 400;
				background: rgba(254, 118, 162, 0.08);
				padding: 6rpx 12rpx;
				border-radius: 12rpx;
				border: 1rpx solid rgba(254, 118, 162, 0.15);
				backdrop-filter: blur(10rpx);
			}
		}

		.ziliao-list {
			margin-top: 16rpx;
			display: grid;
			gap: 24rpx;
			grid-template-columns: repeat(2, 1fr);

			.ziliao-item {
				display: flex;
				align-items: center;
				gap: 16rpx;
				font-size: 28rpx;
				color: #2D2D2D;
				padding: 8rpx 12rpx;
				border-radius: 12rpx;
				background: rgba(255, 255, 255, 0.6); // 增加透明度减少blur依赖
				backdrop-filter: blur(5rpx); // 减少blur值
				border: 1rpx solid rgba(254, 118, 162, 0.08);
				transition: transform 0.2s ease; // 只保留必要的transition
				position: relative;
				
				&::before {
					content: '';
					position: absolute;
					top: 0;
					left: 0;
					right: 0;
					height: 1rpx;
					background: linear-gradient(90deg, transparent 0%, rgba(254, 118, 162, 0.2) 50%, transparent 100%);
				}

				&:active {
					transform: scale(0.98); // 简化active效果
					background: rgba(255, 255, 255, 0.8);
				}

				.thd {
					max-width: 200rpx;
					font-weight: 500;
				}

				&.no {
					color: #CECECE;
					background: rgba(255, 255, 255, 0.4); // 简化no状态
					border-color: rgba(206, 206, 206, 0.2);
					
					&::before {
						background: linear-gradient(90deg, transparent 0%, rgba(206, 206, 206, 0.2) 50%, transparent 100%);
					}
				}
			}

			&.ziliao-list2 {
				grid-template-columns: repeat(1, 1fr);
			}
		}
	}
</style>