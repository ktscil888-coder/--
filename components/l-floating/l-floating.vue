<!-- l-floating 悬浮窗 -->
<script setup name="l-floating">
	import {
		reactive, // reactive() 将使对象本身具有响应性
	} from 'vue';

	import util from '@/utils/util.js'

	const props = defineProps({

		tab: {
			type: Boolean,
			default: false,
		},

		modelValue: {
			type: String,
			default: '/static/logo.png',
		},
		src: {
			type: String,
			default: '',
		},
		go: {
			type: String,
			default: '',
		},
		width: {
			type: String,
			default: '100rpx',
		},
		height: {
			type: String,
			default: '100rpx',
		},
		bottom: {
			type: String,
			default: '160rpx',
		},
		right: {
			type: String,
			default: '55rpx',
		},
		service: {
			type: Boolean,
			default: false,
		},
	})
	
	function changeTo() {
		emit('change');
		if (!props.go) return;
		util.to(props.go);
	}

	const data = reactive({
		open: false,
		content: [{
				iconPath: '/static/tabBar/1-a.png',
				selectedIconPath: '/static/image-active.png',
				"pagePath": "/pages/index/index",
				// text: '相册',
				// active: false
			},
			{
				iconPath: '/static/tabBar/3-a.png',
				selectedIconPath: '/static/home-active.png',
				"pagePath": "/pages/cart/cart",
				// text: '首页',
				// active: false
			},
			{
				iconPath: '/static/tabBar/4-a.png',
				selectedIconPath: '/static/star-active.png',
				"pagePath": "/pages/mine/mine",
				// text: '收藏',
				// active: false
			}
		]
	})

	// 点击浮窗选项
	function onTrigger(e) {
		uni.switchTab({
			url: e.pagePath,
		})
	}

	const emit = defineEmits(['change'])
</script>

<!-- 悬浮框 -->
<template>

	<template v-if="tab">
		<!-- <uni-fab ref="fab" :pattern="{
			backgroundColor: '#FF4444',
			buttonColor: '#FF4444',
			icon: 'more-filled'
		}" :content="data.content" horizontal="right" @trigger="onTrigger" /> -->
		<view class="l-floating-tab" :style="{ bottom, right }" @click="data.open = !data.open ">
			<uni-icons type="more-filled" color="#fff" size="24" />
		</view>
		<view class="l-floating-tab-list" :class="{'active': data.open }" :style="{ bottom }">
			<view class="tab-list-li" v-for="(item,index) in data.content" :key="index" @click="onTrigger(item)">
				<image :src="item.iconPath" mode="heightFix" />
			</view>
		</view>
	</template>

	<template v-else>
		<view class="l-floating" :style="{ width, height, bottom, right }">
			<view class="image-view">
				<image :src="src || modelValue" v-if="service" />
				<image :src=" src || modelValue " @click="changeTo" v-else />
				<button class="service" open-type="contact" v-if="service" />
			</view>
		</view>
	</template>
</template>

<style lang="scss" scoped>
	.l-floating-tab {
		position: fixed;
		z-index: 9;
		border-radius: 100rpx;

		width: 65rpx;
		height: 65rpx;

		display: flex;
		flex-direction: column;
		justify-content: center;
		background: #FF4444;
		box-shadow: 0rpx 3rpx 6rpx 1rpx rgba(0, 0, 0, 0.16);
		text-align: center;
	}

	.l-floating-tab-list {
		position: fixed;
		z-index: 9;
		border-radius: 100rpx;
		width: 0;
		padding: 0;
		height: 65rpx;
		overflow: hidden;

		display: flex;
		align-items: center;
		justify-content: space-between;
		background: #FF4444;
		right: 140rpx;
		transition: .1s;

		&.active {
			width: 160rpx;
			padding: 0 30rpx;
			box-shadow: 0rpx 3rpx 6rpx 1rpx rgba(0, 0, 0, 0.16);
		}

		.tab-list-li {
			image {
				height: 30.73rpx;
			}
		}
	}

	.l-floating {
		position: fixed;
		z-index: 9;
		border-radius: 100rpx;

		.image-view {
			width: 100%;
			height: 100%;
			position: relative;
			overflow: hidden;

			image {
				width: 100%;
				height: 100%;
			}

			.service {
				opacity: 0;
				position: absolute;
				top: 0;
				left: 0;
				right: 0;
				bottom: 0;
			}
		}

		.content {
			// margin-top: 10rpx;
			font-size: 24rpx;
			color: #333;
			text-align: center;
		}
	}
</style>