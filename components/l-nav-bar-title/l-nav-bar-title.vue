<!-- 顶部导航栏栏标题 -->
<script setup lang="uts">
	import {
		ref,
		toRefs,
		// withDefaults,
	} from 'vue'

	// uniapp
	import {
		onPageScroll,
	} from '@dcloudio/uni-app'

	import util from '@/utils/util';

	const props = withDefaults(defineProps<{
		onPageScroll ?: boolean, // 是否可以变换颜色
		background ?: string,
		scrollTopBackground ?: string,
		color ?: string,
		modelValue ?: string,
		title ?: string,
		index ?: boolean, // 是否是首页

		// searchShow ?: boolean, // 是否显示搜索
		// returnShow ?: boolean, // 是否显示返回按钮

		fill ?: boolean, // 填充
	}>(), {
		onPageScroll: false,
		background: () => 'transparent',
		scrollTopBackground: () => 'transparent',
		color: () => '#1A1A1A',
		modelValue: () => '',
		title: () => '',

		// searchShow: () => false,
		// returnShow: () => false,

		fill: false,
	})

	// 顶部背景颜色
	const backgroundColor = ref(props.background);
	onPageScroll((e) => {
		if (!props.onPageScroll) return;
		// e.scrollTop 是页面在垂直方向已滚动的距离（单位px）
		backgroundColor.value = e.scrollTop > 50 ? props.scrollTopBackground : 'transparent';
	})

	// 返回上一个
	function changeReturn() {
		util.return_page();
	}

	// 回调
	const emit = defineEmits(['change', 'update:modelValue'])
</script>


<template>
	<!-- 状态栏 -->
	<view class="l-nav-bar-title" :style="{backgroundColor, color}">
		<view class="l-uni-nav-bar">
			<uni-nav-bar statusBar :border="false" backgroundColor="transparent" />

			<view class="title-view">
				<slot name="main">
				</slot>
			</view>
		</view>
	</view>

	<uni-nav-bar statusBar :border="false" backgroundColor="transparent" v-if="fill" />
</template>


<style lang="scss">
	.l-nav-bar-title {
		position: fixed;
		z-index: 10;
		top: 0;
		left: 0;
		right: 0;
		transition: .3s;

		.l-uni-nav-bar {
			position: relative;
			// height: 44px;

			.title-view {
				position: absolute;
				overflow: hidden;

				// left: 25rpx;
				// right: 25rpx;
				left: 0;
				right: 0;
				bottom: 0;

				height: 44px;
				// color: white;

				display: flex;
				align-items: center;
				justify-content: space-between;
			}
		}
	}
</style>