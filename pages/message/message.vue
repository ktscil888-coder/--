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
		onShow,
		onReachBottom,
	} from "@dcloudio/uni-app";

	import {
		api,
		util,
		user
	} from '@/utils/public.js'

	import lCardMessage from "@/components/l-card/components/l-card-message.vue";
	import lCardMessage2 from "@/components/l-card/components/l-card-message2.vue";

	// 页面变量
	const pages = reactive({
		api_data: {
			page: 1,
			count: 10,
		},
		list: [],
		total: 0,
	})
	const navi = ref(1);
	const navs = computed(() => {
		return user.value.identity == 1 ? [{
				name: '系统消息',
				id: 1
			},
			{
				name: '通知公告',
				id: 2
			},
		] : [{
			name: '通知公告',
			id: 2
		}]
	})
	watch(() => user.value.identity, (n) => {
		if (n == 2) {
			navi.value = 2;
			init();
		}
	})

	// 分页
	import {
		getCard
	} from '@/hooks/usePaging.js'

	// 加载完毕
	onLoad(async () => {
		// init();
	})

	// 显示
	onShow(() => {
		init();
	})

	// 底部
	onReachBottom(() => {
		init('bottom')
	})

	// 初始化
	async function init(type = 'init') {
		const Fun = navi.value == 1 ? api.user.system_log : api.index.notice_list;
		getCard({
			type,
			params: pages,
			Fun,
		})
	}
</script>

<template>

	<!-- 消息 fill -->
	<l-nav-bar-title>
		<template #main>
			<view class="app-title">
				<view class="app-title-text">消息</view>
			</view>
		</template>
	</l-nav-bar-title>

	<!-- back -->
	<view class="back">
		<uni-nav-bar statusBar :border="false" backgroundColor="transparent" />
		<view class="app-main" :style="`width: ${user.identity == 1 ? '300rpx' : '150rpx'}`">
			<l-nav jcsb :navs="navs" v-model="navi" @change="init()" />
		</view>
	</view>

	<!-- 头部 -->
	<view class="app-main">
		<view class="app-card-list">
			<view class="no_data" v-if="!pages.list.length">暂无消息</view>
			<template v-if="navi == 1">
				<l-card-message :info="item" v-for="(item,index) in pages.list" :key="index" />
			</template>
			<template v-else>
				<l-card-message2 :info="item" v-for="(item,index) in pages.list" :key="index" />
			</template>
		</view>
	</view>

	<!-- 底部 -->
	<view class="bottom"></view>
</template>

<style lang="scss">
	page {
		background-color: #F6F6F6;
	}

	.back {
		// position: absolute;
		// position: fixed;
		position: sticky;
		z-index: 2;
		top: 0;
		left: 0;
		right: 0;
		background: linear-gradient(180deg, #FFA1C7 0%, #FEEDEA 100%);
		border-radius: 0rpx 0rpx 30rpx 30rpx;
	}

	.top {
		height: 30rpx;
	}

	.app-main {
		.app-card-list {}
	}

	.bottom {
		height: 50rpx;
	}
</style>