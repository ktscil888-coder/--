<!-- 组合式 -->
<script setup>
	import {
		computed
	} from 'vue';

	import {
		util,
		user,
	} from '@/utils/public.js'

	import {
		useUserStore,
	} from "@/stores/index.js";

	// 接收参数
	const props = defineProps({})

	// 列表
	const list = computed(() => {

		if (user.value.identity == 1) {
			let arr = [{
				name: "我的收藏",
				icon: "/static/mine/list-1.png",
				url: "./coll/coll?title=我的收藏",
			}, {
				name: "付费记录",
				icon: "/static/mine/list-2.png",
				url: "./coll/coll?title=付费记录",
			}, {
				name: "建议反馈",
				icon: "/static/mine/list-4.png",
				url: "./feedback",
			}, {
				name: "设置",
				icon: "/static/mine/list-5.png",
				url: "./set",
			}]

			if (user.value.is_yuesao == 2) {
				arr.splice(2, 0, {
					name: "月嫂入驻",
					icon: "/static/mine/list-3.png",
					url: "./enter",
				})
			}
			return arr
		}

		return [{
			name: "我的发布",
			icon: "/static/mine/list-6.png",
			url: "/pages/serve/myRelease",
		}, {
			name: "上传信息",
			icon: "/static/mine/list-8.png",
			url: "/pages/serve/uploading",
		}, {
			name: "我的分销",
			icon: "/static/mine/list-7.png",
			url: "/pages/serve/wallet/distribution",
		}, {
			name: "建议反馈",
			icon: "/static/mine/list-4.png",
			url: "./feedback",
		}, {
			name: "设置",
			icon: "/static/mine/list-5.png",
			url: "./set",
		}]
	})

	// 暴露给父组件
	defineExpose({
		// open,
	})

	// 点击
	async function onChose(item) {
		const login = await util.GoLogin();
		if (!login) return;

		if (item.name == '月嫂入驻' && user.value.state == 1) return util.alert('正在审核中，请耐心等待！')
		util.to(item.url)
	}

	// 回调
	const emit = defineEmits(['change'])
</script>

<template>
	<view class="main-list">
		<view class="li" v-for="(item, index) in list" :key="index" @click="onChose(item)">
			<image :src="item.icon" />
			<view class="name">{{ item.name }}</view>
			<uni-icons type="right" color="#888888" size="16" />
		</view>
	</view>
</template>


<style lang="scss" scoped>
	.main-list {
		background: #FFFFFF;
		border-radius: 10rpx 10rpx 10rpx 10rpx;
		line-height: 120rpx;
		padding: 10rpx 25rpx;

		.li {
			display: flex;
			align-items: center;
			justify-content: space-between;
			gap: 23rpx;
			border-bottom: 1px solid #eee;

			image {
				width: 42.8rpx;
				height: 42.8rpx;
			}

			.name {
				flex: 1;
				font-size: 30rpx;
				color: #000000;
			}

			&:last-child {
				border: none;
			}
		}
	}
</style>