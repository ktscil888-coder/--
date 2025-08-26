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
	} from "@dcloudio/uni-app";

	import {
		api,
		util,
		user
	} from '@/utils/public.js'

	// 页面变量
	// const id = ref('');
	const pages = reactive({
		api_data: {
			type: '', // 1用户端2月嫂端

			title: '', // 
			detail: '',

			image: [],
			video: '',
		},
	})

	// 表单数据参数
	const form = reactive([

		{
			required: true,
			name: '意见标题',
			type: "input",
			key: 'title',
			placeholder: "请输入标题",
		},
		{
			required: true,
			name: '详细内容',
			type: "input",
			key: 'detail',
			placeholder: "请输入详细内容",
		},
		// {
		// 	required: true,
		// 	name: '图片',
		// 	type: "upload-image",
		// 	key: "images",
		// 	placeholder: "请上传图片",
		// },
		// {
		// 	// required: true,
		// 	name: '视频',
		// 	type: "upload-video",
		// 	key: "video",
		// 	placeholder: "请上传视频",
		// },
	])

	// 加载完毕
	onLoad(async (e) => {
		// id.value = e.id || '';
		pages.api_data.type = user.value.identity;
		init();
	})

	// 初始化
	async function init() {
		// info.value = await api.
		// info.value = res;
	}

	// 确定
	async function onConfirm() {
		let data = await util.formVerify(form, pages.api_data);
		if (!data) return;

		// 意见反馈
		await api.user.opinion(data);

		const res = await util.alert({
			value: '提交信息成功',
			cancel: false,
		})
		util.return_page();
	}
</script>

<template>

	<!-- 状态栏 -->
	<view class="top"> </view>

	<!-- 头部 -->
	<view class="app-main">
		<l-form :form="form" :model="pages.api_data" gap="0" height="120rpx" />

		<view class="title">图片</view>
		<view class="upload_img m-10">
			<shmily-drag-image api v-model="pages.api_data.image" :borderRadius="16" :number="6" />
		</view>

		<view class="title">视频</view>
		<view class="upload_img">
			<l-upload-video v-model="pages.api_data.video" />
		</view>

	</view>

	<view class="bottom-button-view">
		<l-button value="提交信息" @change="onConfirm" />
	</view>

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
		background: white;
		border-radius: 10rpx;
		padding: 0 24rpx;

		.l-form-item {
			padding: 0 !important;
			border-bottom: 1px solid #eee;

			&:last-child {
				// border: none !important;
			}
		}

		.title {
			line-height: 120rpx;
			font-size: 28rpx;
			font-weight: 400;
			color: #000;
		}


		.upload_img {
			&.m-10 {
				margin-top: -10rpx;
				margin-left: -10rpx;
			}

			padding-bottom: 20rpx;
			border-bottom: 1px solid #eee;

			.add-wrap {
				background-color: #F5F5F5 !important;
			}

			&:last-child {
				border: none;
			}
		}
	}

	.bottom {
		height: 200rpx;
	}
</style>