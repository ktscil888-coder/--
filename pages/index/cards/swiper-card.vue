<!-- 组合式 -->
<script setup>
	import {
		ref,
		onMounted,
		onUnmounted // 添加卸载钩子
	} from 'vue';

	import api from '@/api/api';
	import util from '@/utils/util';

	// 参数接收
	const props = defineProps({
		dot: {
			type: Boolean,
			default: true,
		}, // 指示点是否显示
		list: {
			type: Array,
			default: () => {
				return [];
			},
		},
	});

	// 加载完毕
	onMounted(async () => {})

	const i = ref(0);
	const isUserScrolling = ref(false); // 检测用户是否在滑动
	let scrollTimeout = null;
	
	// swiper 切换触发
	function changeSwiper(e) {
		i.value = e.detail.current;
	}

	// 点击对应的轮播
	function changeImage(item) {
		util.to('/pages/serve/videoPlay', {
			id: item.id || '',
			user_id: item.user_id,
			type: 2,
		})
	}

	// 检测页面滑动，暂停轮播自动播放
	function handlePageScroll() {
		isUserScrolling.value = true;
		
		// 清除之前的timeout
		if (scrollTimeout) {
			clearTimeout(scrollTimeout);
		}
		
		// 1秒后恢复自动播放
		scrollTimeout = setTimeout(() => {
			isUserScrolling.value = false;
		}, 1000);
	}

	// 页面卸载时清理定时器
	onUnmounted(() => {
		if (scrollTimeout) {
			clearTimeout(scrollTimeout);
			scrollTimeout = null;
		}
	});

	// 回调
	const emit = defineEmits(['change'])

	// 组件暴露
	defineExpose({})
</script>


<template>
	<view class="swiper-card">

		<swiper class="swiper" :indicator-dots="false" :autoplay="!isUserScrolling" :interval="3000" :duration="1000"
			@change="changeSwiper" @touchstart="handlePageScroll" @touchmove="handlePageScroll">
			<swiper-item class="swiper-item" v-for="(item,index) in list" :key="index" @click="changeImage(item)">
				<view class="title">来自{{item.name}}宝妈的推荐视频</view>
				<!-- 优化视频加载 muted autoplay loop -->
				<video muted :enable-progress-gesture="false" :controls="false" :show-center-play-btn="false"
					:src="util.getHttpImageUrl(item.video_file)" />
				<view class="text">已完成{{item.day}}天服务</view>
			</swiper-item>
		</swiper>

		<!-- 指示点 -->
		<view class="indicator-dots-view" v-if="list.length && dot">
			<view class="indicator-dots">
				<view class="li" :class="{'active' : i == index }" v-for="(item,index) in list.length" :key="index">
				</view>
			</view>
		</view>

	</view>
</template>


<style lang="scss" scoped>
	.swiper-card {
		position: relative;
		overflow: hidden;

		.swiper {
			height: 500rpx;

			.swiper-item {
				display: flex;
				flex-direction: column;
				align-items: center;
				justify-content: center;
				height: 100%;

				.title {
					padding: 0 37rpx;
					height: 60rpx;
					line-height: 60rpx;
					background: #FE76A2;
					border-radius: 32rpx;
					font-size: 30rpx;
					color: white;
				}

				image,
				video {
					margin-top: 38rpx;
					width: 504rpx;
					height: 304rpx;
					border-radius: 30rpx;
					background-color: #eee;
				}

				.text {
					margin-top: 18rpx;
					font-size: 28rpx;
					color: #2D2D2D;
				}
			}
		}

		.indicator-dots-view {
			display: flex;
			justify-content: center;

			.indicator-dots {
				display: flex;
				align-items: center;
				gap: 20rpx;

				.li {
					transition: .5s;
					border-radius: 100rpx;
					width: 23rpx;
					height: 23rpx;
					background: #E6E5E5;

					&.active {
						background-color: #FE76A2;
					}
				}
			}
		}
	}
</style>