<!-- 组合式 -->
<script setup lang="uts" name="l-upload-avatar">
	import api from '@/api/api';
	import util from '@/utils/util';

	// 接收参数
	const props = withDefaults(defineProps<{
		backgroundColor ?: string,
		borderRadius ?: string,

		modelValue ?: string,
		view ?: boolean,

		type ?: string,
		size ?: string,
		uploadUrl ?: string,
		width ?: string,
		height ?: string,

		avatar ?: boolean,
	}>(), {
		backgroundColor: () => '',
		borderRadius: () => '10rpx',

		modelValue: () => '',
		view: () => false,

		type: () => 'primary',
		size: () => 'normal',
		// 上传前显示图片
		uploadUrl: () => '/static/avatar.png',

		width: "100rpx",
		height: "100rpx",

		avatar: true,
	})

	// 上传
	async function changeUpload() {

		if (props.view) return;

		const chooseImage = await util.checkPermission('chooseImage');
		if (!chooseImage) return;

		uni.chooseImage({ // 选择
			count: 1,
			success: async rs => {

				const item = rs.tempFiles[0];
				// emit('update:modelValue', item.path)
				// return;

				// if (item.size / 1024 / 1024 > 10) {
				// 	util.alert('请选择低于10M');
				// 	return
				// }

				const res = await api.upload(item.path)
				emit('update:modelValue', res.url)
			},
			fail: err => {
				console.log(err);
			}
		})
	}

	// 暴露给父组件
	defineExpose({
		changeUpload,
	})

	// 回调
	const emit = defineEmits(['change', 'update:modelValue'])
</script>

<template>
	<view class="l-upload" :class="[type, size]" :style="{backgroundColor, borderRadius, width, height}"
		@click="changeUpload">
		<image :src="util.getHttpImageUrl(modelValue)" :class="{'l-upload-avatar' : avatar}" mode="aspectFill"
			v-if="modelValue" />
		<image :src="uploadUrl" :class="{'l-upload-avatar' : avatar}" mode="aspectFill" v-else />
	</view>
</template>

<style lang="scss">
	.l-upload {

		image {
			width: 100%;
			height: 100%;
			border-radius: 20rpx;
		}

		.l-upload-avatar {
			border-radius: 100%;
		}
	}

	// type
	.primary {}

	// size
	.normal {
		width: 110rpx;
		height: 110rpx;
	}

	.identity {
		// flex: 1;
		height: 100px;
	}
</style>