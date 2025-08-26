<!-- 组合式 -->
<script setup>
	import {
		reactive,
		ref, // reactive() 将使对象本身具有响应性
	} from "vue";

	import {
		onLoad,
	} from "@dcloudio/uni-app";

	import {
		api,
		util,
		user,
		config,
	} from '@/utils/public.js'

	// 页面变量
	const operation = ref(false)
	const placeholderStyle = ref(`color: #999; font-size:14px !important;`);
	const info = reactive({
		money: '',
		bank_name: '',
		bank_id: '',
	});

	// 加载完毕
	onLoad(() => {})

	// 提现
	async function onConfrim() {
		if (!info.money) return util.alert('请输入提现金额');
		if (Number(info.money) < Number(config.value.man_money)) return util.alert(`满${config.value.man_money}才可提现`)

		if (!info.bank_name) return util.alert('请输入开户行');
		if (!info.bank_id) return util.alert('请输入银行卡账号');
		// 提现
		await api.yuesao.tixian(info);
		operation.value = true;
		uni.setNavigationBarTitle({
			title: '审核'
		})
	}
</script>

<template>

	<!-- 状态栏 -->
	<view class="top"> </view>

	<!-- 提交后 -->
	<template v-if="operation">
		<view class="app-audit">
			<image src="/static/mine/enter.png" />
			<view>
				提现申请提交成功，后台在加紧<br />
				审核中请耐心等待~
			</view>
		</view>
	</template>

	<!-- 未提现 -->
	<template v-else>
		<view class="app-main">
			<view class="app-card-list">
				<view class="pages_card">
					<l-title title="提现金额" :text="`（我的余额￥${user.money}）`" />
					<uni-easyinput type="digit" v-model="info.money" placeholder="请输入" :input-border="false"
						primaryColor="#FE75A2" />
				</view>

				<view class="pages_card">
					<l-title title="提现账户" />
					<view class="title-">开户行</view>
					<uni-easyinput v-model="info.bank_name" placeholder="请输入" :input-border="false"
						primaryColor="#FE75A2" :placeholderStyle="placeholderStyle" />
					<view class="title- border-top">银行卡账号</view>
					<uni-easyinput type="number" v-model="info.bank_id" placeholder="请输入" :input-border="false"
						primaryColor="#FE75A2" :placeholderStyle="placeholderStyle" />
				</view>

				<view class="guize">提现规则：满{{config.man_money}}元才可提现</view>
			</view>
		</view>

		<!-- 立即提现 -->
		<view class="bottom-button-view" v-if="user.money > config.man_money">
			<l-button value="立即提现" @change="onConfrim" />
		</view>
	</template>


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

			.pages_card {
				background: #FFFFFF;
				padding: 0 20rpx;
				padding-bottom: 20rpx;
				border-radius: 10rpx 10rpx 10rpx 10rpx;
				font-size: 30rpx;

				.title- {
					padding-bottom: 20rpx;
				}

				.border-top {
					margin-top: 20rpx;
					padding-top: 30rpx;
					border-top: 1rpx solid #eee;
				}
			}

			.guize {
				font-size: 28rpx;
				color: #757575;
				line-height: 40rpx;
			}
		}
	}

	.bottom {
		height: 50rpx;
	}
</style>