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
		historys,
		historys_unshift,
		historys_clear
	} from '@/utils/public.js'

	import lCardShop from '@/components/l-card/components/l-card-shop.vue';

	// 页面变量
	const pages = reactive({
		api_data: {
			page: 1,
			count: 10,
			name: '',
		},
		list: [],
		total: 0,
	})

	// 分页
	import {
		getCard
	} from '@/hooks/usePaging.js'

	// 加载完毕
	onLoad(() => {})

	// 底部
	onReachBottom(() => {
		init('bottom')
	})

	// 初始化
	async function init(type = 'init') {
		if (!pages.api_data.name) return;
		getCard({
			type,
			params: pages,
			Fun: api.index.yuesao_list,
		})
		historys_unshift(pages.api_data.name);
	}

	// 清除历史记录
	async function onEliminate() {
		const res = await util.alert({
			value: '是否清除历史记录'
		})
		if (res.cancel) return;
		historys_clear();
	}

	// 点击历史记录
	function onClick(name) {
		pages.api_data.name = name;
		init();
	}
</script>

<template>

	<!-- 状态栏 -->
	<view class="top"> </view>
	<view class="app-main">

		<!-- 搜索框 -->
		<l-search class="f1" v-model="pages.api_data.name" placeholder="请输入搜索关键字" height="72rpx"
			backgroundColor="#F5F5F5" prefixColor="#C9C9C9" border-radius="16rpx" @confirm="init()" />

		<!-- 搜索结果 -->
		<template v-if="pages.list.length">
			<view class="app-card-list">
				<l-card-shop :info="item" v-for="(item,index) in pages.list" :key="index" />
			</view>
		</template>

		<!-- 历史记录 -->
		<template v-else>
			<l-title title="历史搜索">
				<template #more v-if="historys.length">
					<uni-icons type="trash" color="#40455E" size="20" @click="onEliminate" />
				</template>
			</l-title>

			<!-- 记录 -->
			<view class="record-list" v-if="historys.length">
				<view class="record-list-item" v-for="(name,index) in historys" :key="index" @click="onClick(name)">
					{{name}}
				</view>
			</view>
			<view class="no_data" v-else>暂无历史记录</view>
		</template>
	</view>

	<!-- 底部 -->
	<view class="bottom"></view>
</template>

<style lang="scss">
	page {
		background-color: white;
	}

	.top {
		border-top: 1px solid #F5F5F5;
		height: 30rpx;
	}

	.app-main {
		.record-list {
			margin-top: 10rpx;
			display: flex;
			flex-flow: wrap;
			gap: 20rpx;

			.record-list-item {
				line-height: 60rpx;
				font-size: 30rpx;
				color: #666666;
				border-radius: 100rpx;
				border: 1rpx solid #CCCCCC;
				padding: 0 40rpx;
			}
		}
	}

	.bottom {
		height: 50rpx;
	}
</style>