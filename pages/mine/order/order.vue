<!-- 组合式 -->
<script setup>
	import {
		ref,
		reactive, // reactive() 将使对象本身具有响应性
		computed, // 计算属性
		watch, // 侦听器
	} from 'vue';

	import {
		onLoad,
		onReachBottom
	} from '@dcloudio/uni-app'

	import {
		api,
		util,
	} from '@/utils/public.js'

	import {
		navs
	} from './index.js'
	import lCardOrderVue from '@/components/l-card/components/l-card-order.vue';

	// 页面变量
	const pages = reactive({
		api_data: {
			page: 1,
			count: 10,
			status: 0,
		},
		list: [],
		total: 0,
	})

	// 分页
	import {
		getCard
	} from '@/hooks/usePaging.js'

	// 加载完毕
	onLoad((e) => {
		pages.api_data.status = e.i || 0;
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
			Fun: api.goods.order_list,
		})
	}
</script>


<template>

	<!-- 导航 -->
	<view class="l-nav-view">
		<view style="width: 55%;">
			<l-nav biao :navs="navs" v-model="pages.api_data.status" activeColor="#333333" lineHeight="91rpx"
				@change="init()" />
		</view>
	</view>

	<!-- 卡 -->
	<view class="main">
		<view class="l-card-li" v-for="(item,index) in pages.list" :key="index">
			<l-card-order-vue :info="item" @init="init()" />
		</view>
		<!-- 暂无订单数据 -->
		<view class="no_data" v-if="!pages.list.length">暂无订单数据</view>
	</view>

	<!-- 底部 -->
	<view class="bottom"></view>
</template>


<style lang="scss">
	page {
		background-color: #F6F6F6;
	}

	.l-nav-view {
		border-top: 1px solid #eee;
		position: sticky;
		// position: fixed;
		top: 0;
		left: 0;
		right: 0;
		z-index: 3;
		padding: 0 30rpx;
		background-color: white;

		.l-nav {
			font-size: 30rpx;
		}
	}

	.main {
		margin: 0 30rpx;
		// margin-top: 100rpx;
	}

	.bottom {
		height: 50rpx;
	}
</style>