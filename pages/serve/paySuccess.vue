<!-- 组合式 -->
<script setup>
	import {
		ref,
	} from "vue";

	import {
		onLoad,
	} from "@dcloudio/uni-app";

	import {
		api,
		util,
	} from '@/utils/public.js'

	import lCodeVue from "./components/l-code.vue";

	// 页面变量
	const id = ref('');
	const info = ref({});

	// 加载完毕
	onLoad(async (e) => {
		id.value = e.id || '';
		init();
	})

	// 初始化
	async function init() {
		// info.value = await api.
		// info.value = res;
	}
</script>

<template>
	<view class="app-main">

		<view class="app-card-list main">
			<view class="app-card-list">
				<uni-icons type="checkbox-filled" color="#FE75A2" size="50" />
				<view class="text">支付成功</view>
			</view>

			<l-code-vue />
		</view>


		<view class="button-box">
			<l-button type="primary-plain" value="返回首页" @change="util.toIndex()" />
		</view>
	</view>

	<!-- 底部 -->
	<view class="bottom"></view>
</template>

<style lang="scss">
	page {
		background-color: white;
	}

	.app-main {
		height: calc(100vh - 50rpx);
		padding-top: 30rpx;
		box-sizing: border-box;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: space-between;

		.main {
			gap: 70rpx;
		}

		.app-card-list {
			margin-top: 0;
			display: flex;
			flex-direction: column;
			align-items: center;

			.text {
				font-size: 60rpx;
				color: #1F1F1F;
				line-height: 84rpx;
			}
		}

		.button-box {
			width: 100%;
			padding-bottom: 50rpx;
			display: flex;
			flex-direction: column;
			gap: 45rpx;
		}
	}

	.bottom {
		height: 50rpx;
	}
</style>