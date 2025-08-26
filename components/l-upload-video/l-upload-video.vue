<!-- 组合式 -->
<script setup>
	import {
		api,
		util,
		config,
	} from '@/utils/public.js'

	// 参数接收
	const props = defineProps({
		width: {
			type: String,
			default: '200rpx',
		},
		height: {
			type: String,
			default: '200rpx',
		},
	})

	// 组件中可以支持定义多个 defineModel，可以满足绑定多个双向绑定的属性
	const modelValue = defineModel(); // 
	const modelSize = defineModel('size'); // 

	// 上传
	async function changeUpload() {

		uni.chooseVideo({ // 选择
			count: 1,
			success: async rs => {
				const {
					size,
					tempFilePath,
					thumbTempFilePath
				} = rs;

				// if (size / 1024 / 1024 > 25) {
				// 	util.alert(`上传图片不允许超过${25}M`);
				// 	return
				// }

				// modelValue.value = tempFilePath;
				// return;

				const res = await api.upload(tempFilePath)
				modelValue.value = res.url;
				modelSize.value = (size / 1024 / 1024).toFixed(1)
			},
			fail: err => {
				console.log(err);
			}
		})
	}

	// 回调
	const emit = defineEmits(['change'])
</script>

<template>
	<view class="l-upload" :style="{width, height}">

		<template v-if="modelValue">
			<uni-icons class="closeempty" type="closeempty" color="#fff" size="20" @click="modelValue = ''" />
			<video class="upload-video-player" :src="util.getHttpImageUrl(modelValue)" />
		</template>

		<view class="upload-box" @click="changeUpload" v-else>
			<uni-icons type="plusempty" size="36" color="#939393" />
		</view>

	</view>
</template>

<style lang="scss">
	.l-upload {
		border-radius: 24rpx;
		overflow: hidden;
		background: #F5F5F5;
		position: relative;

		.closeempty {
			position: absolute;
			z-index: 3;
			top: 10rpx;
			right: 10rpx;
		}

		.upload-box {
			width: 100%;
			height: 100%;
			display: flex;
			flex-direction: column;
			justify-content: center;
			align-items: center;
		}

		.upload-video-player {
			width: 100%;
			height: 100%;
		}
	}
</style>