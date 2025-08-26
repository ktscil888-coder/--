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
		onPageScroll,
		onReachBottom,
		onShareAppMessage,
		onShareTimeline
	} from "@dcloudio/uni-app";

	// import api from "@/api/api";
	// import util from "@/utils/util";
	import {
		api,
		util,
		user,
	} from '@/utils/public.js'
	
	import shareUtils from '@/utils/shareUtils.js';

	// 组件
	import mineAccountVue from "@/pages/mine/components/mine-account.vue";
	import lCodeVue from "@/pages/serve/components/l-code.vue";

	// 页面变量
	const pages = reactive({
		api_data: {
			page: 1,
			count: 10,
			type: 1,
		},
		list: [],
		total: 0,
	})
	
	// 分销统计数据
	const commissionStats = reactive({
		level1_total: 0,
		level2_total: 0,
		level1_team_count: 0,
		level2_team_count: 0,
		this_month_level1: 0,
		this_month_level2: 0,
	})
	const navs = reactive([
		{
			name: '一级下级',
			id: 1
		},
		{
			name: '我的上级',
			id: 2
		},
		{
			name: '二级下级',
			id: 3
		},
	])
	const code = ref('');

	// 分页
	import {
		getCard
	} from '@/hooks/usePaging.js'

	// 加载完毕
	onLoad(async () => {
		init();
		loadCommissionStats();

		const res = await api.user.invitcode({
			type: 1,
		});
		code.value = res.url
	})

	// 分享给好友 - 带邀请链接
	onShareAppMessage((res) => {
		const shareConfig = shareUtils.getDistributionShareConfig(user.value);
		return shareUtils.onShareAppMessage(shareConfig);
	});

	// 分享朋友圈 - 带邀请链接
	onShareTimeline((res) => {
		const shareConfig = shareUtils.getDistributionShareConfig(user.value);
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
			Fun: api.yuesao.invite,
		})
	}
	
	// 加载分销统计数据
	async function loadCommissionStats() {
		try {
			// 这里可以调用API获取分销统计数据
			// 暂时使用模拟数据，后续需要实现对应的API
			
			// 模拟数据
			commissionStats.level1_total = 1580.50;
			commissionStats.level2_total = 320.80;
			commissionStats.level1_team_count = 12;
			commissionStats.level2_team_count = 35;
			commissionStats.this_month_level1 = 280.00;
			commissionStats.this_month_level2 = 95.50;
		} catch (error) {
			console.error('加载分销统计失败:', error);
		}
	}
</script>

<template>
	<!-- 背景 -->
	<view class="back"></view>

	<!-- 标题栏 -->
	<l-nav-bar-title onPageScroll scrollTopBackground="#FE94B6" fill>
		<template #main>
			<view class="app-title">
				<uni-icons type="left" color="#fff" size="26" @click="util.return_page()" />
				<view class="app-title-text">
					我的分销
				</view>
			</view>
		</template>
	</l-nav-bar-title>

	<!-- 头部 -->
	<view class="app-main">
		<view class="app-card-list">

			<!-- 我的专属分销码 -->
			<view class="code-view">
				<l-code-vue title="我的专属分销码" :src=" code " />
			</view>

			<!-- 分销收益统计卡片 -->
			<view class="commission-stats-card">
				<view class="stats-title">分销收益统计</view>
				<view class="stats-content">
					<view class="stats-row">
						<view class="stat-item">
							<view class="stat-label">一级佣金</view>
							<view class="stat-amount">¥{{ commissionStats.level1_total.toFixed(2) }}</view>
							<view class="stat-desc">本月: ¥{{ commissionStats.this_month_level1.toFixed(2) }}</view>
						</view>
						<view class="stat-item">
							<view class="stat-label">二级佣金</view>
							<view class="stat-amount">¥{{ commissionStats.level2_total.toFixed(2) }}</view>
							<view class="stat-desc">本月: ¥{{ commissionStats.this_month_level2.toFixed(2) }}</view>
						</view>
					</view>
					<view class="stats-row">
						<view class="stat-item">
							<view class="stat-label">一级团队</view>
							<view class="stat-count">{{ commissionStats.level1_team_count }}人</view>
						</view>
						<view class="stat-item">
							<view class="stat-label">二级团队</view>
							<view class="stat-count">{{ commissionStats.level2_team_count }}人</view>
						</view>
					</view>
				</view>
			</view>

			<!-- 账户卡片 -->
			<mine-account-vue />
		</view>
	</view>

	<!-- 人员记录 -->
	<view class="user-box">
		<view class="nav-box">
			<l-nav :navs="navs" v-model="pages.api_data.type" color="#BFA0A5" activeColor="#D9496B" lineHeight="98rpx"
				@change="init()" />
		</view>
		<view class="nav-list">
			<view class="no_data" v-if="!pages.list.length">暂无用户数据</view>
			<view class="li" v-for="(item,index) in pages.list" :key="index">
				<view class="app-df" style="gap: 20rpx;">
					<image :src="util.getHttpImageUrl(item.avatar)" mode="aspectFill" class="avatar" />
					<view class="user-info">
						<view class="name thd">{{item.nickname}}</view>
						<!-- 显示二级团队的上级信息 -->
						<view class="level1-parent" v-if="pages.api_data.type === 3 && item.level1_parent">
							来自: {{ item.level1_parent.nickname }}
						</view>
					</view>
				</view>
				<view class="time">{{item.jointime}}</view>
				<!-- <view class="price">+20￥</view> -->
			</view>
		</view>
	</view>

</template>

<style lang="scss">
	page {
		background-color: #F6F6F6;
	}

	.app-title {
		.app-title-text {
			color: white;
		}
	}

	.back {
		position: absolute;
		// position: fixed;
		top: 0;
		left: 0;
		right: 0;
		background: linear-gradient(180deg, #FE75A2 0%, #F6F6F6 100%);
		height: 400rpx;
	}

	.app-main {
		position: relative;
		z-index: 2;

		.app-card-list {
			margin-top: 10rpx;

			.code-view {
				padding-top: 27rpx;
				padding-bottom: 44rpx;
				background: linear-gradient(180deg, #FFFFFF 0%, #FFF2F5 100%);
				border-radius: 10rpx 10rpx 10rpx 10rpx;
				border: 4rpx solid #FFB2CC;
			}
			
			.commission-stats-card {
				margin-top: 20rpx;
				background: linear-gradient(135deg, #FFF2F5 0%, #FFFFFF 100%);
				border-radius: 20rpx;
				padding: 30rpx;
				border: 2rpx solid #FFE0E8;
				
				.stats-title {
					font-size: 36rpx;
					font-weight: 600;
					color: #D9496B;
					text-align: center;
					margin-bottom: 30rpx;
				}
				
				.stats-content {
					.stats-row {
						display: flex;
						justify-content: space-between;
						margin-bottom: 25rpx;
						
						&:last-child {
							margin-bottom: 0;
						}
						
						.stat-item {
							flex: 1;
							text-align: center;
							padding: 20rpx 10rpx;
							background: rgba(255, 255, 255, 0.8);
							border-radius: 15rpx;
							margin: 0 10rpx;
							
							.stat-label {
								font-size: 28rpx;
								color: #666;
								margin-bottom: 10rpx;
							}
							
							.stat-amount {
								font-size: 36rpx;
								font-weight: 600;
								color: #FE76A2;
								margin-bottom: 8rpx;
							}
							
							.stat-count {
								font-size: 32rpx;
								font-weight: 600;
								color: #D9496B;
							}
							
							.stat-desc {
								font-size: 24rpx;
								color: #999;
							}
						}
					}
				}
			}
		}
	}

	.user-box {
		margin-top: 26rpx;
		background: #F6EDEF;
		border-radius: 30rpx 30rpx 0rpx 0rpx;
		padding: 0 30rpx;
		padding-bottom: 50rpx;

		.nav-box {
			width: 50%;
			margin: 0 auto;
		}

		.nav-list {
			display: flex;
			flex-direction: column;
			gap: 20rpx;
			min-height: 40vh;

			.li {
				background: #FFFFFF;
				border-radius: 10rpx;
				display: flex;
				align-items: center;
				justify-content: space-between;
				gap: 25rpx;
				padding: 30rpx 16rpx;

				.avatar {
					width: 90rpx;
					height: 90rpx;
				}

				.user-info {
					flex: 1;
					
					.name {
						max-width: 300rpx;
						font-size: 32rpx;
						color: #3A3A3A;
					}
					
					.level1-parent {
						font-size: 24rpx;
						color: #999;
						margin-top: 8rpx;
						padding: 4rpx 12rpx;
						background: #F0F0F0;
						border-radius: 12rpx;
						display: inline-block;
					}
				}

				.time {
					font-size: 26rpx;
					color: #878787;
					line-height: 37rpx;
					padding: 0 13rpx;
					background: #EFEFEF;
					border-radius: 19rpx 19rpx 19rpx 19rpx;
				}

				.price {
					flex: 1;
					font-weight: 500;
					font-size: 32rpx;
					color: #FE76A2;
					text-align: right;
				}
			}
		}
	}
</style>