<!-- l-tabBar -->
<script setup>
	import {
		ref,
		reactive
	} from 'vue'

	// import util from '@/utils/util';
	// import lPopupIssue from '@/components/l-popup/components/l-popup-issue.vue'

	// 参数接收
	const props = defineProps({
		modelValue: {
			type: Number,
			default: 0,
		},
		i: {
			type: Number,
			default: 0,
		},
		tab: {
			type: Array,
			default: () => {
				return [

					{
						id: 0,
						"pagePath": "/pages/index/index",
						"iconPath": "/static/tabBar/1.png",
						"selectedIconPath": "/static/tabBar/1_i.png",
						"text": "首页"
					},
					{
						id: 1,
						"pagePath": "/pages/index2/shopping",
						// "pagePath": "/pages/index2/index2",
						"iconPath": "/static/tabBar/2.png",
						"selectedIconPath": "/static/tabBar/2_i.png",
						"text": "议价"
					},
					{
						id: 2,
						// "pagePath": "/pages/index2/index2",
						"iconPath": "/static/tabBar/release.png",
						"selectedIconPath": "/static/tabBar/release.png",
						"text": "发布"
					},
					{
						id: 3,
						"pagePath": "/pages/message/message",
						"iconPath": "/static/tabBar/3.png",
						"selectedIconPath": "/static/tabBar/3_i.png",
						"text": "消息"
					},
					{
						id: 4,
						"pagePath": "/pages/mine/mine",
						"iconPath": "/static/tabBar/4.png",
						"selectedIconPath": "/static/tabBar/4_i.png",
						"text": "我的"
					}
				]
			}
		},
	})

	// 发布弹窗
	const popup = ref();

	// 切换选项
	function changeValue(item) {

		if (item.text == '发布') {
			popup.value.open();
			return;
		}
		if (!item.pagePath) return
		if (props.i == item.id) return;

		uni.switchTab({
			url: item.pagePath,
		})
		// emit('update:modelValue', item.id);
	}

	// 发布
	function changeTo(item) {

		// 去登录
		// const login = util.GoLogin();
		// if (!login) return;

		uni.switchTab({
			url: item.url,
		})
	}

	// 回调
	const emit = defineEmits(['change', 'update:modelValue'])
</script>


<template>

	<view class="l-tabBar">
		<view class="backbw"></view>
		<image src="/static/tabBar/tabBarBack.png" class="tabBarBack" />

		<view class="l-tabBar-list">
			<view class="l-tabBar-li" :class="[(i == item.id && 'active')]" v-for="(item,index) in tab" :key="index"
				@click="changeValue(item)">
				<image :src="i == item.id ? item.selectedIconPath : item.iconPath"
					:class=" item.id == 2 ? 'release' : 'iconPath'" />
				<view>{{item.text}}</view>
			</view>

			<!-- 提示 -->
			<view class="hint" @click.stop="changeValue({
				id: 4,
				pagePath: '/pages/mine/mine',
			})" v-if="user.bargaining_count">{{user.bargaining_count || 0}}</view>
		</view>
	</view>

	<!-- 弹窗 border-radius="50rpx 50rpx 0rpx 0rpx" -->
	<!-- <l-popup-issue ref="popup" /> -->

	<!-- 填充高度 -->
	<view class="l-tabBar-view"></view>
</template>


<style lang="scss" scoped>
	$color: #13afc2;

	.l-tabBar {
		position: fixed;
		z-index: 3;
		bottom: 0;
		left: 0;
		right: 0;
		// background-color: white;

		.tabBarBack {
			width: 100%;
			height: 140rpx;
			margin-bottom: env(safe-area-inset-bottom);
		}

		.backbw {
			position: absolute;
			background-color: white;
			top: 50rpx;
			left: 0;
			right: 0;
			bottom: 0;
		}

		.l-tabBar-list {
			position: absolute;
			// background-color: white;
			inset: 0;
			margin-bottom: env(safe-area-inset-bottom);

			display: flex;
			justify-content: space-around;
			align-items: flex-end;

			font-size: 24rpx;
			color: #AAAAAA;
			line-height: 40rpx;

			.l-tabBar-li {
				flex: 1;
				// border: 1rpx solid;
				display: flex;
				flex-direction: column;
				align-items: center;

				.release {
					width: 80rpx;
					height: 80rpx;
					border-radius: 100rpx;
				}

				.iconPath {
					width: 50rpx;
					height: 50rpx;
				}

				&.active {
					color: $color;
				}
			}

			.hint {
				position: absolute;
				right: 30rpx;
				top: 50rpx;
				line-height: 30rpx;
				color: white;
				font-weight: 500rpx;
				padding: 0 10rpx;
				font-size: 22rpx;
				border-radius: 100rpx;
				background-color: #ed1c24;
			}
		}
	}

	.l-tabBar-view {
		height: 140rpx;
		padding-bottom: env(safe-area-inset-bottom);
	}
</style>