<!-- 组合式 -->
<script setup>
	import {
		util,
		tools,
		config
	} from '@/utils/public.js'

	// 接收参数
	const props = defineProps({
		title: {
			type: String,
			default: '扫描二维码添加工作人员微信',
		},
		src: {
			type: String,
			default: '',
		}
	})

	// 暴露给父组件
	defineExpose({
		// open,
	})

	// 回调
	const emit = defineEmits(['change'])
</script>

<template>
	<view class="l-code">
		<view class="saomiao">
			<view class="b"></view>
			<view class="text">{{title}}</view>
		</view>
		<image src="/static/serve/pay.png" class="pay" />
		<view class="code-box">
			<image :src="util.getHttpImageUrl(src || config.kefu_image)" class="code"
				@click="tools.previewImage(src || config.kefu_image)" />
		</view>
		<view class="win"></view>
	</view>
</template>


<style lang="scss" scoped>
	.l-code {
		gap: 19rpx;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: space-between;
		position: relative;

		.saomiao {
			line-height: 60rpx;
			position: relative;

			.text {
				position: relative;
				z-index: 2;
				font-size: 32rpx;
				color: #505050;
			}

			.b {
				position: absolute;
				left: 0;
				bottom: 0;
				right: 0;
				height: 35rpx;
				background: linear-gradient(180deg, #FFFFFF 0%, #FCDBE2 100%);
			}
		}

		.pay {
			width: 73.82rpx;
			height: 52.09rpx;
		}

		.code-box {
			position: relative;
			z-index: 2;
			background: #FFFFFF;
			border-radius: 20rpx;
			border: 3rpx solid #FFD1DA;
			overflow: hidden;
			// padding: 19rpx;

			.code {
				width: 340rpx;
				height: 360rpx;
			}
		}

		.win {
			position: absolute;
			width: 577rpx;
			height: 231rpx;
			background: linear-gradient(180deg, rgba(209, 233, 255, 0) 0%, #FFD1D9 43%, rgba(208, 233, 255, 0) 100%);
			border-radius: 0rpx 0rpx 0rpx 0rpx;
			filter: blur(37px);
			left: 0;
			right: 0;
			bottom: 81rpx;
		}
	}
</style>