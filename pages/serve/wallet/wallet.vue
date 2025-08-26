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
		onShareAppMessage,
		onShareTimeline
	} from "@dcloudio/uni-app";

	import {
		api,
		util,
		user
	} from '@/utils/public.js'
	
	import shareUtils from '@/utils/shareUtils.js';

	// 组件
	import mineAccountVue from "@/pages/mine/components/mine-account.vue";
	import lCardWallet from "@/components/l-card/components/l-card-wallet.vue";

	// 页面变量
	const pages = reactive({
		api_data: {
			page: 1,
			count: 10,
			sz: 1,
		},
		list: [],
		total: 0,
	})
	const navs = reactive([

		{
			name: '收入明细',
			id: 1
		},
		{
			name: '支出明细',
			id: 2
		},
	])

	// 分页
	import {
		getCard
	} from '@/hooks/usePaging.js'

	// 加载完毕
	onLoad(async () => {
		init();
	})

	// 分享给好友
	onShareAppMessage((res) => {
		const shareConfig = shareUtils.getWalletShareConfig();
		return shareUtils.onShareAppMessage(shareConfig);
	});

	// 分享朋友圈
	onShareTimeline((res) => {
		const shareConfig = shareUtils.getWalletShareConfig();
		return shareUtils.onShareTimeline(shareConfig);
	});

	// 底部
	onReachBottom(() => {
		init('bottom')
	})

	// 初始化
	async function init(type = 'init') {
		getCard({
			type,
			params: pages,
			Fun: api.yuesao.money_log,
		})
	}
</script>

<template>
	<view class="app-main">
		<view class="app-card-list">

			<!-- 账户卡片 -->
			<mine-account-vue wallet />

			<!-- 账户记录 -->
			<view class="wallet-box">
				<view class="nav-box">
					<l-nav biao :navs="navs" v-model="pages.api_data.sz" gap="60rpx" color="#999999"
						activeColor="#333333" lineHeight="98rpx" @change="init()" />
				</view>

				<view class="list">
					<view class="no_data" v-if="!pages.list.length">暂无明细记录</view>
					<view class="li" v-for="(item,index) in pages.list" :key="index">
						<l-card-wallet :info="item" />
					</view>
				</view>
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

	.app-main {
		.app-card-list {
			margin-top: 30rpx;

			.wallet-box {
				background: #FFFFFF;
				border-radius: 10rpx;
				padding: 0 30rpx;

				.nav-box {
					width: 60%;
					margin: 0 auto;
				}

				.list {
					.li {
						border-bottom: 1px solid #eee;

						&:last-child {
							border: none;
						}
					}
				}
			}
		}
	}

	.bottom {
		height: 50rpx;
	}
</style>