<!-- 组合式 -->
<script setup>
	import {
		ref,
		onMounted,
		computed,
	} from 'vue';

	import api from '@/api/api';
	import util from '@/utils/util';

	// 参数接收
	const props = defineProps({
		// 背景颜色
		backgroundColor: {
			type: String,
			default: '#fff',
		},
		borderRadius: {
			type: String,
			default: '10rpx',
		},
		height: {
			type: String,
			default: '300rpx',
		},
		dot: {
			type: Boolean,
			default: false,
		}, // 指示点是否显示
		list: {
			type: Array,
			default: () => {
				return [];
			},
		},
		bannerBottom: {
			type: String,
			default: '',
		},
		muted: {
			type: Boolean,
			default: true,
		},
	});

	// 是否自动播放
	const autoplay = computed(() => {
		const obj = props.list.find(item => item.type == 2);
		return obj ? false : true;
	})

	// 加载完毕
	onMounted(async () => {})

	const i = ref(0);
	// swiper 切换触发
	function changeSwiper(e) {
		i.value = e.detail.current;
	}

	// 点击对应的轮播
	function changeImage(item) {
		// console.log(item);
		// util.to('/pages/index/lotteryDraw')
	}

	// 回调
	const emit = defineEmits(['change'])

	// 组件暴露
	defineExpose({})
</script>


<template>
	<!-- 轮播图 -->
	<view class="l-banner" :style="{borderRadius, backgroundColor,height}">

		<swiper class="swiper" :indicator-dots="false" :autoplay="autoplay" :interval="3000" :duration="1000"
			@change="changeSwiper">
			<swiper-item v-for="(item,index) in list" :key="index" @click="changeImage(item)">
				<!-- autoplay loop :controls="false" -->
				<video class="swiper-video" :muted="muted" :show-fullscreen-btn="false" :src="util.getHttpImageUrl(item.file)"
					v-if="item.type == 2 " />
				<image class="swiper-image" :src="util.getHttpImageUrl(item.image || item.file || item)" mode="aspectFill" v-else />
			</swiper-item>
		</swiper>

		<!-- xxx -->
		<image :src="bannerBottom" mode="widthFix" class="banner-bottom" v-if="bannerBottom" />

		<!-- 指示点 -->
		<view class="indicator-dots-view indicator-dots-view-main" v-if="list.length && dot">
			<view class="indicator-dots">
				<view class="li" v-for="(item,index) in list.length" :class="i == index ? 'chose-li' : 'no-li' "
					:key="index"></view>
			</view>
		</view>

	</view>
</template>


<style lang="scss" scoped>
	.l-banner {
		position: relative;
		overflow: hidden;

		.swiper {
			width: 100%;
			height: 100%;

			.swiper-image {
				width: 100%;
				height: 100%;
				background-color: #eee;
			}
			
			.swiper-video {
				width: 100%;
				height: 100%;
				object-fit: cover;
				background-color: #eee;
			}
		}

		.banner-bottom {
			position: absolute;
			// top: 0;
			bottom: 0;
			right: 0;
			left: 0;
		}

		.indicator-dots-view {

			position: absolute;
			z-index: 2;

			left: 20rpx;
			right: 20rpx;
			bottom: 75rpx;

			display: flex;

			.indicator-dots {
				display: flex;
				align-items: center;

				.li {
					transition: .5s;

					margin-left: 8rpx;
					border-radius: 100rpx;
					height: 14rpx;
				}

				.no-li {
					width: 14rpx;
					background-color: rgba(255, 255, 255, .5);
				}

				.chose-li {
					width: 50rpx;
					background-color: white;
				}
			}

			&.indicator-dots-view-main {
				bottom: 20rpx;
				justify-content: space-around;

				.li {
					margin-left: 20rpx;
					height: 17rpx;
					background: #FF4444;
				}

				.no-li {
					width: 17rpx;
					opacity: 0.3;
					// background-color: rgba(255, 255, 255, .3);
				}

				.chose-li {
					width: 17rpx;
					// background-color: white;
					opacity: 1;
				}
			}
		}
	}
</style>