<!-- 组合式 -->
<script setup>
	import {
		ref,
		reactive, // reactive() 将使对象本身具有响应性
		computed, // 计算属性
		watch, // 侦听器
	} from "vue";

	import {
		onLoad,
		onReachBottom,
	} from "@dcloudio/uni-app";

	import {
		api,
		util,
		user,
	} from '@/utils/public.js'

	import lCardCommodity from "@/components/l-card/components/l-card-commodity.vue";

	// 页面变量
	const types = ref([]);
	const pages = reactive({
		api_data: {
			// cate_id: '',
			title: '',
			type: '', // 1 分销
			page: 1,
			count: 10,
		},
		list: [],
		total: 0,
	})

	// 分页
	import {
		getCard
	} from '@/hooks/usePaging.js'

	// 加载完毕
	onLoad(async () => {

		// 监听身份
		uni.$on('identity', (n) => {
			pages.api_data.type = (n == 2) ? 1 : '';
			init();
		})

		types.value = await api.goods.goodscate();
		init();
	})

	// 底部
	onReachBottom(() => {
		init('bottom')
	})

	// 初始化
	async function init(type = 'init') {
		getCard({
			type,
			params: pages,
			Fun: api.goods.goods_list,
		})
	}
</script>

<template>

	<!-- 商城 -->
	<l-nav-bar-title onPageScroll scrollTopBackground="#FE94B6" title="商城" fill>
		<template #main>
			<view class="app-title">
				<view class="app-title-text">商城</view>
			</view>
		</template>
	</l-nav-bar-title>

	<!-- 背景 -->
	<view class="back"></view>

	<!-- 头部 -->
	<view class="app-main">
		<view class="l-search-view">
			<l-search v-model="pages.api_data.title" placeholder="搜索商品名称" backgroundColor="#FFFFFF" @confirm="init()" />
		</view>

		<view class="navs">
			<template v-for="(item,index) in types" :key="index">
				<view class="item" v-if="index < 5" @click="util.to('./list', { id: item.id })">
					<view class="icon">
						<image :src="util.getHttpImageUrl(item.image)" mode="heightFix" />
					</view>
					<view class="name">{{item.name}}</view>
				</view>
			</template>
		</view>

		<view class="shop-box">
			<view class="title">—— 商品列表 ——</view>
			<view class="app-card-list">
				<view class="no_data" v-if="!pages.list.length">暂无商品</view>
				<l-card-commodity :info="item" v-for="(item,index) in pages.list" :key="index" />
			</view>
		</view>

	</view>

	<!-- 底部 -->
	<view class="bottom"></view>
</template>

<style lang="scss">
	page {
		background-color: #F6F6F6;
	}

	.app-title {
		.app-title-text {
			font-weight: 500;
			color: white;
		}
	}

	.back {
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		background: linear-gradient(180deg, #FE75A2 0%, #F6F6F6 100%);
		height: 400rpx;
	}

	.app-main {
		position: relative;
		z-index: 2;

		.l-search-view {
			padding: 30rpx 0;
			padding-top: 20rpx;
		}

		.navs {
			display: grid;
			gap: 36rpx;
			grid-template-columns: repeat(5, 1fr);
			padding: 44rpx 14rpx;
			padding-bottom: 40rpx;
			background: white;
			border-radius: 20rpx;

			.item {
				display: flex;
				flex-direction: column;
				gap: 16rpx;
				font-size: 24rpx;
				color: #333333;

				.icon {
					background: #FDE6EB;
					border-radius: 20rpx;
					width: 103rpx;
					height: 103rpx;
					display: flex;
					align-items: center;
					justify-content: center;

					image {
						height: 58rpx;
					}
				}
			}
		}

		.shop-box {
			margin-top: 30rpx;
			padding: 25rpx 16rpx;
			background: #FFFFFF;
			border-radius: 20rpx 20rpx 20rpx 20rpx;

			.title {
				text-align: center;
				font-weight: bold;
				font-size: 34rpx;
				color: #333333;
			}

			.app-card-list {
				margin-top: 38rpx;
				gap: 18rpx;
			}
		}

	}

	.bottom {
		height: 50rpx;
	}
</style>