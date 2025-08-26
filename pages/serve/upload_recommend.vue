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
	const info = ref({
		id: '',

		title: '',
		detail: '',

		type: '',
		type2: '',

		name: '',
		day: '',

		video_file: '',
		size: 0,
	});

	// 表单数据参数
	const form = computed(() => {
		let arr = [{
			required: true,
			name: '标题',
			type: "input",
			key: 'title',
			placeholder: "请输入标题",
		}, {
			required: true,
			name: '详细',
			type: "input",
			key: "detail",
			placeholder: "请输入详细描述",
		}, {
			required: true,
			name: '宝宝分类',
			type: "chose-api",
			range: [{
				name: '正常婴儿',
				id: 1
			}, {
				name: '特除婴儿',
				id: 2
			}],
			rangeKey: 'name',
			key: "type",
			placeholder: "请选择宝宝分类",
		}, {
			required: true,
			name: '雇主',
			type: "input",
			key: 'name',
			placeholder: "请输入雇主",
		}, {
			required: true,
			name: '服务天数',
			type: "input",
			inputType: 'number',
			rightText: '天',
			key: 'day',
			placeholder: "请输入服务天数",
		}]

		if (info.value.type == 2) {
			arr.splice(3, 0, {
				required: true,
				name: '特殊分类',
				type: "chose-api",
				range: [{
					name: '巨大婴儿',
					id: 2
				}, {
					name: '双胞胎婴儿',
					id: 3
				}, {
					name: '早产婴儿',
					id: 4
				}],
				rangeKey: 'name',
				key: "type2",
				placeholder: "请选择特殊分类",
			})
		} else {
			info.value.type2 = '';
		}
		return arr;
	})

	// 加载完毕
	onLoad(async (e) => {
		// info.id = e.id || '';
		if (e.id) info.value = await api.yuesao.push_detail(e.id);
	})

	// 确定
	async function onConfirm() {
		let data = await util.formVerify(form.value, info.value);
		if (!data) return;
		if (!data.video_file) return util.alert('请上传视频')

		delete data.createtime;
		delete data.type_text;
		delete data.type2_text;
		delete data.video_file_url;

		// 发布
		const res = await api.yuesao.add_push(data);
		if (res.code == 2) {
			const alert = await util.alert({
				value: '您的内存已不足，请购买内存！',
				confirmText: "去购买",
			})
			if (alert.cancel) return;
			util.to('./buy');
		} else if (res.code == 1) {
			await util.alert({
				value: data.id ? '修改成功' : '发布成功',
				cancel: false,
			})
			util.return_page();
		}
	}
</script>

<template>

	<!-- 状态栏 -->
	<view class="top"> </view>

	<!-- 表单 -->
	<view class="app-main">
		<l-form :form="form" :model="info" gap="0" height="120rpx" />
		<view class="title">上传视频
			<text class="required">*</text>
		</view>
		<view class="upload_img">
			<l-upload-video v-model="info.video_file" v-model:size="info.size" />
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

			.required {
				color: #FF0059;
			}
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