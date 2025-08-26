<!-- 组合式 -->
<script setup lang="ts">
	import {
		withDefaults,
	} from 'vue';

	// 接收参数 const props = 
	withDefaults(defineProps<{
		backgroundColor ?: string,
		borderRadius ?: string,

		icon ?: string,
		iconColor ?: string,
		iconSize ?: string,
		value : string,

		type ?: string,
		size ?: string,
	}>(), {
		backgroundColor: () => '',
		borderRadius: () => '10rpx',

		icon: () => '',
		iconColor: '#fff',
		iconSize: '20',
		value: () => '',

		type: () => 'primary',
		size: () => 'normal',
	})

	const emit = defineEmits(['change'])
</script>

<template>
	<!-- size -->
	<view class="l-button" :class="[type, size]" :style="{borderRadius, backgroundColor}" @click="emit('change')">
		<uni-icons :type="icon" :size="iconSize" :color="iconColor" class="icon" v-if="icon" />
		<view class="jg" v-if="icon && value"></view>
		<view class="value" v-if="value"> {{value}} </view>
	</view>
</template>


<style lang="scss" scoped>
	.l-button {
		display: flex;
		align-items: center;
		justify-content: center;
		text-align: center;
		border: 1px solid;

		.jg {
			margin-left: 15rpx;
		}
	}

	// 类型 type
	.primary {
		flex: 1;
		color: white;
		border-color: $color;
		background: $color;
	}

	.primary-plain {
		flex: 1;
		border-color: $color;
		color: $color;
		// background-color: white;
	}

	// 渐变
	.gradual {
		// flex: 1;
		color: white;
		background: linear-gradient(131deg, #FFD3D3 0%, #FF4444 100%);
		border: none;
	}


	// 
	.second {
		flex: 1;
		color: white;
		background-color: #FF983E;
		border: 1px solid #FF983E;
	}

	// 
	.third {
		flex: 1;
		color: #707070;
		background: #E2E6EA;
		border-color: #E2E6EA;
	}

	// 镂空
	.fourthly {
		flex: 1;
		color: white;
		border-color: white;
		// background: white;
	}

	// size

	// 大
	.big {
		font-size: 34rpx;
		height: 100rpx;
		line-height: 100rpx;
	}

	// 偏大
	.normal-85 {
		font-size: 36rpx;
		font-weight: bold;
		height: 85rpx;
		line-height: 85rpx;
	}

	// 正常
	.normal {
		font-size: 32rpx;
		height: 80rpx;
		line-height: 80rpx;
	}

	// 小
	.small-80 {
		font-size: 30rpx;
		height: 80rpx;
		line-height: 80rpx;
	}

	.small {
		font-size: 26rpx;
		height: 60rpx;
		line-height: 60rpx;
	}

	// 相对再小
	.minimality {
		font-size: 18rpx;
		height: 35rpx;
		line-height: 35rpx;
	}
</style>