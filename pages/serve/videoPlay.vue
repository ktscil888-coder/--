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

	import lCardShot from "@/components/l-card/components/l-card-shot.vue";

	// 页面变量
	const id = ref('');
	const type = ref('1') // 1 考核 2 用户推荐 
	const pages = reactive({
		api_data: {
			user_id: '',
			type: 1, // 1 视频 2 图片
			page: 1,
			count: 10,
		},
		list: [],
		total: 0,
	})
	const info = ref({});

	// 分页
	import {
		getCard
	} from '@/hooks/usePaging.js'

	// 加载完毕
	onLoad(async (e) => {
		type.value = e.type || '1';

		pages.api_data.user_id = e.user_id || '';

		init();
		getInfo(e.id);
	})

	// 底部
	onReachBottom(() => {
		init('bottom')
	})

	// 初始化
	async function init() {
		if (!pages.api_data.user_id) return;
		const Fun = (type.value == '1') ? api.index.examine : api.index.push;
		getCard({
			type,
			params: pages,
			Fun,
		})
	}

	// 获取详情
	async function getInfo(nid = '') {
		id.value = nid || '';
		const fun = (type.value == '1') ? api.index.examine_detail : api.index.push_detail;
		info.value = await fun(id.value);
		uni.setNavigationBarTitle({
			title: info.value.title,
		})
	}
</script>

<template>

	<!-- top -->
	<view class="top">
		<video :src="util.getHttpImageUrl(info.video_file)" />
		<view class="pages_back">
			<view class="title">
				{{info.title || '-'}}
			</view>
			<view class="content" v-if="info.detail ">
				{{info.detail || ''}}
			</view>
		</view>
	</view>

	<!-- app-main -->
	<view class="app-main">
		<l-title type="second" :title=" type == 1 ? '考核过程' : '客户推荐' " />
		<view class="app-card-list">
			<view class="no_data" v-if="!pages.list.length">暂无{{type == 1 ? '考核过程' : '客户推荐'}}</view>
			<l-card-shot detail :info="item" @init="getInfo" v-for="(item,index) in pages.list" :key="index" />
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
		video {
			height: 422rpx;
		}

		.pages_back {
			background-color: white;
			padding: 30rpx 30rpx;
			padding-bottom: 24rpx;

			.title {
				font-size: 30rpx;
				color: #333333;
			}

			.content {
				margin-top: 15rpx;
				font-size: 28rpx;
				color: #757575;
				line-height: 40rpx;
			}
		}
	}

	.app-main {
		margin: 0;
		margin-top: 30rpx;
		padding: 0 30rpx;
		padding-bottom: 30rpx;
		background-color: white;

		.app-card-list {
			margin-top: 0;
			gap: 20rpx;
		}
	}

	.bottom {
		height: 50rpx;
	}
</style>