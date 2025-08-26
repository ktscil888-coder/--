<template>
	<view class="app">

		<uni-transition show>
			<view class="agreement">
				<rich-text :nodes="nodes || '--' " />
				<!-- <u-parse :content="nodes" /> -->
			</view>

			<!-- Copyright©2016-2023 备案 版权 -->
			<!-- <view class="c999 tac f24 mt50 pb60 lh45">{{config.beian || '--'}}<br /> {{config.company_name}} 版权所有</view> -->

			<!-- PDF -->
			<!-- <view class="mt30 lh120 plr35 df aic br10" style="background-color: #FFF1F2;" v-if="obj.pdf_file"
				@click="s_pdf">
				<image src="/static/pdf.png" style="width: 35rpx;" mode="widthFix" />
				<view class="ml20">平台规则学习.PDF</view>
			</view> -->

		</uni-transition>
	</view>
</template>

<script setup>
	import {
		ref,
		reactive, // reactive() 将使对象本身具有响应性
		computed, // 计算属性
	} from 'vue';

	import api from '@/api/api';
	import util from '@/utils/util';

	import {
		onLoad,
	} from '@dcloudio/uni-app'

	// 建立页面参数
	import {
		useConfigStore
	} from '@/stores/index.js';
	const {
		config,
	} = useConfigStore();

	const title = ref('');
	const config_list = reactive([

		{
			title: ['隐私政策'],
			key: 'yszc'
		},
		{
			title: ['用户协议', '用户服务协议'],
			key: 'yhxy'
		},
		// {
		// 	title: ['关于我们'],
		// 	key: 'About_us_content'
		// },

	]);

	// 获取后
	onLoad(async (e) => {
		title.value = e.title || '';
		uni.setNavigationBarTitle({
			title: e.title || '',
		})
	});

	// 展示
	const nodes = computed(() => {
		const obj = config_list.find(item => item.title.includes(title.value));
		if (obj?.key) return (config[obj.key] || '');
		else return '--';
	})

	// pdf
	function s_pdf() {
		// uni.downloadFile({
		// 	url: util.getImage(this.obj.pdf_file),
		// 	success: function(res) {
		// 		var filePath = res.tempFilePath;
		// 		uni.openDocument({
		// 			filePath: filePath,
		// 			showMenu: true,
		// 			success: function(res) {
		// 				console.log('打开文档成功');
		// 			}
		// 		});
		// 	}
		// });
	}
</script>

<style lang="scss">
	page {
		background-color: $page-background;
	}

	.agreement {
		word-wrap: break-word;
		white-space: pre-wrap;
		padding: 25rpx;
		margin: 30rpx 20rpx;
		background-color: white;
		border-radius: 20rpx;
		color: #000;
		font-size: 30rpx;
		line-height: 60rpx;
	}
</style>