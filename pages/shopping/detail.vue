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
		onShareAppMessage,
		onShareTimeline
	} from "@dcloudio/uni-app";

	import {
		api,
		util,
		user,
	} from '@/utils/public.js'
	
	import shareUtils from '@/utils/shareUtils.js';

	import lCodeVue from "@/pages/serve/components/l-code.vue";

	// 页面变量
	const id = ref('');
	const parent_id = ref('');
	const info = ref({});
	const popup = ref(null);

	// 加载完毕
	onLoad(async (e) => {
		// <!-- type=2&parent_id=2&goods_id=1 -->
		id.value = e.id || e.goods_id || '';
		parent_id.value = e.parent_id || ''; // 若未登录，登录后则丢失id;需要重新扫码进入获取id
		init();
	})

	// 初始化
	async function init() {
		info.value = await api.goods.goods_detail(id.value)
	}

	// 分享二维码
	const code = ref('');
	async function onCode() {
		const res = await api.user.invitcode({
			type: 2,
			goods_id: id.value,
		});
		code.value = res.url
		popup.value.open()
	}

	// 购买
	async function onBuy() {

		const login = await util.GoLogin();
		if (!login) return;

		const res = await api.goods.add_order({
			goods_id: id.value,
			parent_id: parent_id.value, // 邀请人ID
		})

		// 支付
		await api.pay.order_pay(res.order_no, () => {
			util.to('./paySuccess')
		})
	}

	// 分享给好友
	onShareAppMessage((res) => {
		const shareConfig = shareUtils.getGoodsShareConfig(info.value);
		return shareUtils.onShareAppMessage(shareConfig);
	});

	// 分享朋友圈
	onShareTimeline((res) => {
		const shareConfig = shareUtils.getGoodsShareConfig(info.value);
		return shareUtils.onShareTimeline(shareConfig);
	});
</script>

<template>

	<!-- banner -->
	<view class="top">
		<l-banner :list="info.image_url" height="560rpx" borderRadius="0" />
	</view>

	<!-- title price -->
	<view class="pages_back">
		<view class="title">
			{{info.title}}
		</view>
		<view class="price">
			￥{{info.price}}
		</view>
	</view>

	<!-- 商品描述 -->
	<view class="pages_back miaoshu">
		<view class="">商品描述</view>
		<view class="value">
			{{info.describe}}
		</view>
	</view>

	<!-- 课程详情 -->
	<view class="pages_back detail">
		<view class="detail-title">课程详情</view>
		<rich-text :nodes="info.content" />
	</view>

	<!-- 底部按钮 -->
	<view class="bottom-button-view">
		<l-button type="second" value="生成分享码" @change="onCode" v-if="user.identity == 2" />
		<l-button value="立即购买" @change="onBuy" />
	</view>

	<!-- 弹窗 -->
	<uni-popup ref="popup" type="center">
		<view class="popup-box">
			<uni-icons type="clear" class="close" color="#ADADAD" size="30" @click="popup.close()" />
			<l-code-vue title="我的专属分享码" :src=" code " />
		</view>
	</uni-popup>

	<!-- 底部 -->
	<view class="bottom"></view>
</template>

<style lang="scss">
	page {
		background-color: #F6F6F6;
	}

	.top {}

	.pages_back {
		background-color: white;
		padding: 20rpx 30rpx;

		.title {
			font-size: 30rpx;
			color: #333333;
		}

		.price {
			margin-top: 20rpx;
			font-size: 40rpx;
			color: #FE75A2;
		}
	}

	.miaoshu {
		margin-top: 26rpx;
		display: flex;
		gap: 29rpx;
		color: #959595;
		font-size: 28rpx;
		line-height: 40rpx;

		.value {
			flex: 1;
			color: #333333;
		}
	}

	.detail {
		margin-top: 26rpx;

		.detail-title {
			text-align: center;
			font-size: 34rpx;
			color: #333333;
			line-height: 90rpx;
		}
	}

	.bottom-button-view {
		display: flex;
		gap: 26rpx;

		l-button {
			flex: 1;
		}
	}

	// 
	.popup-box {
		width: 590rpx;
		padding-top: 68rpx;
		padding-bottom: 77rpx;
		background: #FFFFFF;
		border-radius: 20rpx 20rpx 20rpx 20rpx;
		border: 1rpx solid #707070;
		position: relative;

		.close {
			position: absolute;
			top: 37rpx;
			right: 36rpx;
		}
	}

	.bottom {
		height: 200rpx;
	}
</style>