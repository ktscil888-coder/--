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

	import lCardShop from '@/components/l-card/components/l-card-shop.vue';

	// 页面变量
	const title = ref('');
	const pages = reactive({
		api_data: {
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
	onLoad(async (e) => {
		if (e.title) {
			title.value = e.title;
			uni.setNavigationBarTitle({
				title: e.title,
			})
		}
		init();
	})

	// 底部
	onReachBottom(() => {
		init('bottom')
	})

	// 初始化
	async function init(type = 'init') {
		const Fun = title.value == '我的收藏' ? api.user.coll_list : api.user.pay_list
		getCard({
			type,
			params: pages,
			Fun,
		})
	}
</script>

<template>
	<!-- 状态栏 -->
	<view class="top"> </view>

	<!-- 头部 -->
	<view class="app-main">
		<view class="app-card-list">
			<view class="no_data" v-if="!pages.list.length">暂无收藏数据</view>
			<l-card-shop :id="item.ys_user_id" :info="item.user || item.yuesao" v-for="(item,index) in pages.list"
				:key="index" />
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
		height: 30rpx;
	}

	.app-main {
		.app-card-list {
			margin-top: 0;
		}
	}

	.bottom {
		height: 50rpx;
	}
</style>