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
	const typei = ref(1);
	const types = ref([{
		name: '客户推荐',
		id: 1,
	}, {
		name: '上户实拍',
		id: 2,
	}])

	// 分页
	import {
		getCard
	} from '@/hooks/usePaging.js'

	// 加载完毕
	onLoad(async (e) => {
		pages.api_data.user_id = user.value.id || '';
		if (!pages.api_data.user_id) return;
		init();
	})

	// 底部
	onReachBottom(() => {
		init('bottom')
	})

	// 初始化
	async function init(type = 'init') {
		const Fun = typei.value == 1 ? api.index.push : api.index.image
		getCard({
			type,
			params: pages,
			Fun,
		})
	}

	// 删除
	async function onDel(id, type) {
		const res = await util.alert({
			value: "您确定要删除吗?",
		})
		if (res.cancel) return;
		await api.yuesao.del_fabu({
			id,
			type,
		});
		init();
	}
</script>

<template>

	<!-- 状态栏 -->
	<view class="top">
		<view style="width: 50%;">
			<l-nav biao :navs="types" v-model="typei" activeColor="#000" gap="40rpx" lineHeight="90rpx"
				@change="init()" />
		</view>
	</view>

	<view class="app-main">
		<view class="shop-box">
			<view class="app-card-list" :class="{'list2' : typei == 2}">
				<template v-if="typei == 1">
					<l-card-shot my :info="item" @init="init()" v-for="(item,index) in pages.list" :key="index" />
				</template>
				<template v-else>
					<view v-for="(item,index) in pages.list" :key="index">
						<image :src="util.getHttpImageUrl(item.image)" mode="aspectFill"
							@click="tools.previewImage(item.image)" />
						<view class="button-view">
							<view class="button" @click="onDel(item.id, 2)"> 删除 </view>
						</view>
					</view>
				</template>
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

	.top {
		background-color: white;
		border-top: 1px solid #eee;
		padding-left: 30rpx;
		position: sticky;
		top: 0;
		z-index: 2;

		display: flex;
		justify-content: center;
	}

	.app-main {
		.shop-box {
			margin-top: 30rpx;
			background: #FFFFFF;
			border-radius: 20rpx 20rpx 20rpx 20rpx;
			padding: 33rpx 16rpx;

			.app-card-list {
				margin-top: 0;
				gap: 20rpx;

				&.list2 {
					display: grid;
					grid-template-columns: repeat(2, 1fr);
					gap: 20rpx 25rpx;

					image {
						border-radius: 20rpx;
						height: 200rpx;
					}

					.button-view {
						margin-top: 20rpx;
						display: flex;
						justify-content: flex-end;

						.button {
							text-align: center;
							width: 124rpx;
							line-height: 50rpx;
							background: #FE75A2;
							box-shadow: 0rpx 3rpx 6rpx 1rpx #FFC8C8;
							border-radius: 4rpx;
							font-size: 26rpx;
							color: #FFFFFF;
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