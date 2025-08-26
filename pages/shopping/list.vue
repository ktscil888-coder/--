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
	} from '@/utils/public.js'

	import lCardCommodity from "@/components/l-card/components/l-card-commodity.vue";

	// 页面变量
	const pages = reactive({
		api_data: {
			page: 1,
			count: 10,
			cate_id: '',
		},
		list: [],
		total: 0,
	})
	const types = ref([])

	// 分页
	import {
		getCard
	} from '@/hooks/usePaging.js'

	// 加载完毕
	onLoad(async (e) => {
		pages.api_data.cate_id = e.id || '';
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

	<!-- 状态栏 -->
	<view class="top">
		<l-nav slide biao :navs="types" v-model="pages.api_data.cate_id" activeColor="#000" gap="40rpx"
			lineHeight="90rpx" @change="init()" />
	</view>

	<!-- 头部 -->
	<view class="app-main">
		<view class="shop-box">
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

	.top {
		background-color: white;
		border-top: 1px solid #eee;
		// padding-left: 30rpx;
		padding: 0 30rpx;
		position: sticky;
		top: 0;
		z-index: 2;
	}

	.app-main {
		.shop-box {
			margin-top: 30rpx;
			background: #FFFFFF;
			border-radius: 20rpx 20rpx 20rpx 20rpx;
			padding: 33rpx 16rpx;

			.app-card-list {
				margin-top: 0;
				gap: 18rpx;
			}
		}
	}

	.bottom {
		height: 50rpx;
	}
</style>