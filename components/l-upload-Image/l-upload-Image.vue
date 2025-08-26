<!-- 组合式 -->
<script setup>
	import {
		api,
		util,
		tools,
		config,
	} from '@/utils/public.js'

	// 参数接收
	const props = defineProps({
		cols: { // 图片列数
			type: Number,
			default: 3
		},
		max: { // 最大数量
			type: Number,
			default: 9,
		},
	})

	// 组件中可以支持定义多个 defineModel，可以满足绑定多个双向绑定的属性
	const modelValue = defineModel(); // 
	const modelIds = defineModel('ids'); // 

	// 上传
	async function changeUpload() {

		uni.chooseImage({ // 选择
			count: props.max - modelValue.value.length,
			sourceType: ['album', 'camera'],
			success: rs => {
				const {
					tempFiles,
					tempFilePaths,
				} = rs;

				tempFiles.forEach(async item => {
					if (modelValue.value.length < props.max) {
						// const _size = props.size;
						// if (size / 1024 / 1024 > _size) {
						// 	util.alert(`上传图片不允许超过${_size}M`);
						// 	return
						// }
						const res = await api.upload(item.path)
						modelValue.value.push(res.url);

						// 保留一位
						const size = (item.size / 1024 / 1024).toFixed(1)
						if (modelIds.value) modelIds.value.push(size);
					}
				})
			},
			fail: err => {
				console.log(err);
			}
		})
	}

	// 删除
	function onDel(index) {
		modelValue.value.splice(index, 1)
		modelIds.value.splice(index, 1)
	}

	// 回调
	const emit = defineEmits(['change'])
</script>

<template>
	<view class="l-upload-Image" :style="`display: grid;grid-template-columns: repeat(${cols}, 1fr)`">

		<view class="item" v-for="(image,index) in modelValue" :key="index">
			<uni-icons class="closeempty" type="closeempty" color="#fff" size="20" @click="onDel(index)" />
			<image :src="util.getHttpImageUrl(image)" mode="aspectFill"
				@click="tools.previewImage(modelValue,{index})" />
		</view>

		<view class="item upload-box" @click="changeUpload" v-if="max - modelValue.length">
			<uni-icons type="plusempty" size="36" color="#939393" />
		</view>

	</view>
</template>

<style lang="scss">
	.l-upload-Image {
		gap: 20rpx;

		.item {
			border-radius: 16rpx;
			overflow: hidden;
			aspect-ratio: 1;
			background: #F5F5F5;
			position: relative;

			.closeempty {
				position: absolute;
				z-index: 3;
				top: 10rpx;
				right: 10rpx;
			}
		}

		.upload-box {
			width: 100%;
			height: 100%;
			display: flex;
			flex-direction: column;
			justify-content: center;
			align-items: center;
		}
	}
</style>