<!-- 组合式 -->
<script setup>
	import {
		ref,
		reactive, // reactive() 将使对象本身具有响应性
	} from "vue";

	import {
		onLoad,
	} from "@dcloudio/uni-app";

	import {
		api,
		util,
		tools,
		config,
		user
	} from '@/utils/public.js'

	// 页面变量
	const id = ref(1);
	const list = ref([

		{
			id: 1,
			image: config.value.template1,
		},
		{
			id: 2,
			image: config.value.template2,
		}
	]);

	// 加载完毕
	onLoad(async () => {
		id.value = user.value.template || 1;
		init();
	})

	// 初始化
	async function init() {
		// info.value = await api.
		// info.value = res;
	}

	// 确认
	async function onPay() {
		const res = await api.yuesao.add_order5();

		// 支付
		await api.pay.order_pay(res.order_no, () => {
			api.getUser();
			util.to('./paySuccess')
		})
	}
</script>

<template>

	<!-- 头部 -->
	<view class="app-main">
		<l-title title="展示效果" />
		<view class="list">
			<view class="li" :class="{'active': id == item.id}" @click="id = item.id" v-for="(item,index) in list"
				:key="index">
				<view class="xg" :class="{'active': id == item.id}">效果{{index+1}}</view>
				<image :src="item.image" mode="aspectFill" @click="tools.previewImage(item.image)" />
			</view>
		</view>

		<template v-if="id == 2 && user.pay_template == 2">
			<view style="height: 30rpx;"></view>
			<l-title title="简历费用" />
			<view class="price">
				￥{{ config.notes_price }}
			</view>
		</template>
	</view>

	<view class="bottom-button-view" v-if="id == 2 && user.pay_template == 2">
		<l-button value="确认支付" @change="onPay" />
	</view>

	<!-- 底部 -->
	<view class="bottom"></view>
</template>

<style lang="scss">
	page {
		background-color: white;
	}

	.app-main {

		.list {
			display: grid;
			gap: 20rpx;
			grid-template-columns: repeat(2, 1fr);

			.li {
				border-radius: 10rpx;
				height: 529rpx;
				border: 3px solid #FFFFFF;
				transition: .3s;
				position: relative;

				.xg {
					position: absolute;
					left: -1rpx;
					top: -1rpx;
					z-index: 2;
					padding: 0 22rpx;
					line-height: 44rpx;
					border-radius: 10rpx 0rpx 10rpx 0rpx;
					font-size: 26rpx;
					color: #FFFFFF;
					transition: .3s;
					background-color: #ABABAB;

					&.active {
						background-color: #FE76A2;
					}
				}

				&.active {
					border-color: #FE76A2;
				}
			}
		}

		.price {
			font-size: 40rpx;
			color: #FE75A2;
			line-height: 56rpx;
		}
	}

	.bottom {
		height: 50rpx;
	}
</style>