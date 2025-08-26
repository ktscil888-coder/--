<!-- 组合式 -->
<script setup>
	import {
		ref,
		reactive, // reactive() 将使对象本身具有响应性
	} from 'vue';

	import {
		onLoad,
	} from '@dcloudio/uni-app'

	import {
		api,
		util,
	} from '@/utils/public.js'

	import {
		getStatusText
	} from '@/pages/mine/order'

	// 组件
	import lCardOrderVue from '@/components/l-card/components/l-card-order.vue';

	// 页面变量
	const id = ref('')
	const info = ref({})

	// 加载完毕
	onLoad((e) => {
		id.value = e.id || '';
		init();
	})

	// 初始化
	async function init() {
		info.value = await api.goods.order_detail(id.value);
	}
</script>


<template>

	<!-- 背景 -->
	<view class="back"></view>

	<!-- 标题栏 -->
	<l-nav-bar-title onPageScroll scrollTopBackground="#FE94B6" fill>
		<template #main>
			<view class="app-title">
				<uni-icons type="left" color="#000" size="26" @click="util.return_page()" />
				<view class="app-title-text" v-if="info.status">{{getStatusText(info.status)}}</view>
			</view>
		</template>
	</l-nav-bar-title>

	<!-- 主体 -->
	<view class="app-main" v-if="info.id">

		<l-card-order-vue detail :info="info" @init="init('init')" />
		<view class="list">
			<view class="item">
				<view>商品价格</view>
				<view class="price">￥{{info.price}}</view>
			</view>
			<view class="item">
				<view>合计</view>
				<view class="price">￥{{info.total_money}}</view>
			</view>
			<view class="item">
				<view>订单编号</view>
				<view>{{info.order_no}}</view>
			</view>
			<view class="item">
				<view>下单时间</view>
				<view>
					<uni-dateformat :date="info.createtime*1000" format="yyyy-MM-dd hh:mm" />
				</view>
			</view>
		</view>

	</view>

	<!-- 底部 -->
	<view class="bottom-button-view"></view>
</template>


<style lang="scss">
	page {
		background-color: #F3F5F9;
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
		margin-top: 30rpx;
		position: relative;
		z-index: 2;
		background: #FFFFFF;
		border-radius: 4rpx;
		overflow: hidden;

		.list {
			padding: 0 20rpx;
			padding-bottom: 20rpx;

			.item {
				display: flex;
				align-items: center;
				justify-content: space-between;
				font-weight: 400;
				font-size: 28rpx;
				color: #666666;
				line-height: 100rpx;
				border-bottom: 1px solid #F7F7F7;

				.price {
					color: #FE75A2;
				}
			}
		}

	}

	.bottom-button-view {}
</style>