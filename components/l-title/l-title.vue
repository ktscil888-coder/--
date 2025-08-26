<!-- 组合式 -->
<script setup>
	import {
		onMounted,
	} from 'vue'

	// 接收参数
	const props = defineProps({

		// 背景颜色
		backgroundColor: {
			type: String,
			default: 'transparent',
		},
		borderRadius: {
			type: String,
			default: '0rpx',
		},
		icon: {
			type: String,
			default: '',
		},

		leftBiao: {
			type: Boolean,
			default: false,
		},
		modelValue: {
			type: String,
			default: '',
		},
		title: {
			type: String,
			default: '',
		},
		text: {
			type: String,
			default: '',
		},

		more: {
			type: Boolean,
			default: false,
		},
		moreText: {
			type: String,
			default: '更多',
		},
		rightIcon: {
			type: Boolean,
			default: false,
		},
		rightColor: {
			type: String,
			default: '#999',
		},
		type: {
			type: String,
			default: 'primary',
		},
		size: {
			type: String,
			default: 'normal',
		},
		rightFontSize: {
			type: String,
			default: '26rpx',
		},

	})

	// 回调
	const emit = defineEmits(['change', 'more'])
</script>


<template>
	<view class="l-title" :class="[type, size]" :style="{backgroundColor, borderRadius}">

		<image :src="icon" class="icon" v-if="icon" />

		<view class="l-title-view">
			<view class="l-title-leftBiao" v-if="leftBiao"></view>
			<view class="l-title-text">{{modelValue || title}}</view>
			<view class="l-title-content-text" v-if="text">{{text}}</view>
		</view>

		<slot name="more">
			<view class="l-title-more" v-if="more" :style="{color: rightColor,fontSize: rightFontSize}"
				@click="emit('more')">
				<view class="l-title-more-text">{{moreText}}</view>
				<uni-icons type="right" :color="rightColor" v-if="rightIcon" />
			</view>
		</slot>

		<!--  -->
		<slot name="introduce"></slot>
	</view>
</template>


<style lang="scss" scoped>
	.l-title {
		display: flex;
		justify-content: space-between;
		align-items: center;

		.icon {
			display: flex;
			flex-direction: column;
			justify-content: center;
			margin: 0 10rpx;
		}

		.l-title-view {
			flex: 1;
			display: flex;
			align-items: center;

			.l-title-leftBiao {
				width: 8rpx;
				height: 32rpx;
				background: $color;
				margin-right: 15rpx;
			}

			.l-title-text {
				font-weight: bold;
			}

			.l-title-content-text {
				// margin-left: 15rpx;
				font-size: 22rpx;
				color: #FE75A2;
			}
		}

		.l-title-more {
			display: flex;
			align-items: center;
			// font-size: 28rpx;

			.l-title-more-text {
				margin-right: 11rpx;
			}
		}
	}

	// type
	.primary {
		line-height: 88rpx;
		color: #333333;
	}

	.second {
		line-height: 100rpx;
		color: #333333;
	}

	// size
	.big {
		font-size: 36rpx;
	}

	.normal {
		font-size: 32rpx;
	}
</style>