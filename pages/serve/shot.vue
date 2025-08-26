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
		onUnload,
		onReachBottom,
	} from "@dcloudio/uni-app";

	import {
		api,
		util,
		tools,
		user
	} from '@/utils/public.js'

	import lCardShot from "@/components/l-card/components/l-card-shot.vue";

	// 页面变量
	const pages = reactive({
		api_data: {
			user_id: '',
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
		pages.api_data.user_id = user.value.id;
		uni.$on('add', () => {
			init();
		})
		init();
	})

	// 卸载
	onUnload(() => {
		uni.$off('add')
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
			Fun: api.index.image,
		})
	}
</script>

<template>

	<view class="app-main">
		<view class="shop-box">
			<view class="no_data" v-if="!pages.list.length">暂未上传上门实拍</view>
			<view class="app-card-list">
				<image :src="util.getHttpImageUrl(item.image)" mode="aspectFill" @click="tools.previewImage(item.image)"
					v-for="(item,index) in pages.list" :key="index" />
			</view>
		</view>
	</view>

	<!-- 发布实拍 -->
	<view class="bottom-button-view">
		<l-button value="发布实拍" @change="util.to('./add')" />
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
		padding-left: 30rpx;
		position: sticky;
		top: 0;
		z-index: 2;
	}

	.app-main {
		.shop-box {
			margin-top: 30rpx;
			background: white;
			border-radius: 20rpx;
			padding: 25rpx 18rpx;

			.app-card-list {
				margin-top: 0;
				display: grid;
				grid-template-columns: repeat(2, 1fr);
				gap: 20rpx 25rpx;

				image {
					border-radius: 20rpx;
					height: 200rpx;
				}
			}
		}
	}

	.bottom {
		height: 200rpx;
	}
</style>