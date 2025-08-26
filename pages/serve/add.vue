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
	} from '@/utils/public.js'

	// 页面变量
	const id = ref('');
	const info = reactive({
		images: [],
		m: [],
	});
	const submit = ref(false)

	// 加载完毕
	onLoad(async (e) => {
		id.value = e.id || '';
		if (e.id) {
			uni.setNavigationBarTitle({
				title: '编辑'
			})
		}
		init();
	})

	// 初始化
	async function init() {
		// info.value = await api.
		// info.value = res;
	}

	// 确定
	async function onConfirm() {
		let data = JSON.parse(JSON.stringify(info));
		if (!data.images.length) return util.alert('请上传图片')
		data.images = data.images.join(',');
		data.m = data.m.reduce((total, num) => total + Number(num), 0);

		// 发布
		const res = await api.yuesao.add_image(data);

		if (res.code == 2) {
			const alert = await util.alert({
				value: '您的内存已不足，请购买内存！',
				confirmText: "去购买",
			})
			if (alert.cancel) return;
			util.to('./buy');
		} else if (res.code == 1) {
			uni.$emit('add')
			await util.alert({
				value: '发布成功',
				cancel: false,
			})
			util.return_page();
			// submit.value = true;
		}
	}
</script>

<template>

	<!-- 状态栏 -->
	<view class="top"> </view>

	<!-- 提交后 -->
	<template v-if="submit">
		<view class="app-audit">
			<image src="/static/mine/enter.png" />
			<view>
				提交成功平台在加紧<br />
				审核中请耐心等待~
			</view>
		</view>
	</template>

	<!-- 表单 -->
	<template v-else>
		<view class="app-main">
			<!-- <l-form :form="form" :model="info" gap="0" height="120rpx" /> -->
			<view class="title">图片</view>
			<view class="upload_img">
				<l-upload-Image v-model="info.images" v-model:ids="info.m" />
				<!-- <shmily-drag-image api v-model="info.images" :borderRadius="16" :number="6" /> -->
			</view>
		</view>
		<view class="bottom-button-view">
			<l-button value="保存信息" @change="onConfirm" />
		</view>
	</template>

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
		padding: 0 27rpx;

		.l-form-item {
			padding: 0 !important;
			border-bottom: 1px solid #eee;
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