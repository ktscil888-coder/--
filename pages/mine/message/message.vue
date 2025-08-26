<!-- 组合式 -->
<script setup>
	import {
		ref,
		reactive, // reactive() 将使对象本身具有响应性
		computed, // 计算属性
		watch, // 侦听器
	} from 'vue';

	import {
		onLoad,
		onShow,
		onUnload,
		onReachBottom
	} from '@dcloudio/uni-app'

	import api from '@/api/api';
	import util from '@/utils/util';

	import lCardMessageVue from '@/components/l-card/components/l-card-message.vue';
	import lCardServiceVue from '@/components/l-card/components/l-card-service.vue';

	// 页面变量
	const pages = reactive({
		navs: [{
				// name: '系统（11）',
				name: '系统',
				id: 1
			},
			{
				// name: '客服（23）',
				name: '客服',
				id: 2
			},
		],
		navi: 1,

		api_name: 'system',
		api_data: {
			page: 1,
			count: 10,
		},

		list: [],
		total: 0,
	})

	// 聊天 列表
	const chat_list = ref([]);

	// 监听系统还是客服
	watch(() => pages.navi, (n) => {
		if (n == 1) init();
	})

	// 分页
	import paging from '@/hooks/paging.js'

	// 加载完毕
	onLoad(() => {

		// 接收消息
		uni.$on('list_onTextMessage', (message) => {
			get_chat_list();
		})
	})

	// 展示
	onShow(() => {

		// 获取聊天列表
		get_chat_list();

		// 系统消息
		init();
	})

	// 底部
	onReachBottom(() => {
		init('bottom')
	})

	// 卸载
	onUnload(() => {
		uni.$off('list_onTextMessage')
	})

	// 初始化
	async function init(type = 'init') {
		paging.getCard(type, pages)
	}

	// 获取聊天列表
	async function get_chat_list() {
		chat_list.value = await api.chat.send_menu();
	}

	// 全部已读
	async function onAll() {
		// 设为已读
		await api.user.news_see();
		// 获取聊天列表
		get_chat_list();
		// 系统消息
		init();
	}
</script>


<template>

	<!-- 导航 -->
	<view class="top">
		<l-nav jcsa activeColor="#333333" :navs="pages.navs" v-model="pages.navi" />

		<view class="all" @click="onAll">全部已读</view>
	</view>

	<!-- 主体 -->
	<view class="main">
		<template v-if="pages.navi == 1">
			<l-card-message-vue :info="item" v-for="(item,index) in pages.list" :key="index" />

			<!-- 暂无消息数据 -->
			<view class="no_data" v-if="!pages.list.length">暂无消息数据</view>
		</template>
		<template v-else>
			<l-card-service-vue :info="item" v-for="(item,index) in chat_list" :key="index" />
			<!-- 暂无消息数据 -->
			<view class="no_data" v-if="!chat_list.length">暂无消息数据</view>
		</template>


	</view>

	<!-- 底部 -->
	<view class="bottom"></view>
</template>


<style lang="scss">
	page {
		background-color: $page-background;
	}

	.top {
		position: sticky;
		top: 0;
		z-index: 3;
		background-color: white;
		padding: 0 170rpx;
		box-shadow: 0rpx 3rpx 6rpx 1rpx rgba(0, 0, 0, 0.16);

		.l-nav {
			font-size: 30rpx;
		}

		.all {
			position: absolute;
			top: 0;
			right: 30rpx;
			bottom: 0;
			display: flex;
			align-items: center;
			font-size: 24rpx;
			color: #666666;
		}
	}


	.main {
		margin: 30rpx;
	}

	.bottom {
		height: 50rpx;
	}
</style>