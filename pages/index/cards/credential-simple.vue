<script setup>
	import {
		ref,
		onMounted
	} from 'vue'

	import {
		util,
		language
	} from '@/utils/public.js'

	// 参数接收
	const props = defineProps({
		list: {
			type: Array,
			default: () => []
		}
	})

	// 获取多语言字段
	function getTitle(item) {
		if (!item) return '--'
		
		if (language.value == 'cn') return item.title || '--'
		else if (language.value == 'en') return item.title_en || item.title || '--'
		else if (language.value == 'ja') return item.title_jp || item.title || '--'
		
		return item.title || '--'
	}

	function getSchool(item) {
		if (!item) return '--'
		
		// 英文和日文环境下不显示结业单位，避免字符过长
		if (language.value == 'en' || language.value == 'ja') return ''
		
		// 只有中文环境显示结业单位
		return item.school || '--'
	}

	// 获取图片URL
	function getImageUrl(item) {
		// 优先使用后端返回的缩略图URL
		if (item.thumb_url) {
			console.log('使用thumb_url:', item.thumb_url);
			return item.thumb_url;
		}
		
		// 使用原始图片URL
		const originalUrl = util.getHttpImageUrl(item.image);
		console.log('使用原始URL:', originalUrl);
		return originalUrl;
	}

	// 图片加载错误处理
	function onImageError(index, item) {
		console.error(`图片${index}加载失败:`, item);
		
		// 可以考虑使用默认占位图
		// item.image = '/static/certificate-placeholder.png';
	}

	// 预览原图
	function previewImage(item, index) {
		const urls = props.list.map(cert => util.getHttpImageUrl(cert.image));
		
		uni.previewImage({
			current: index,
			urls: urls,
			fail: (err) => {
				console.error('预览图片失败:', err);
				uni.showToast({
					title: '预览失败',
					icon: 'none'
				});
			}
		});
	}

	onMounted(() => {
		console.log('简化证书组件加载，证书数量:', props.list.length);
		props.list.forEach((item, index) => {
			console.log(`证书${index}:`, {
				title: item.title,
				image: item.image,
				thumb_url: item.thumb_url,
				computed_url: getImageUrl(item)
			});
		});
	});
</script>

<template>
	<template v-if="list.length">
		<view class="app-overflow-x">
			<view class="zhengshu-box">
				<view 
					class="zhengshu-item" 
					v-for="(item,index) in list" 
					:key="index"
					@tap="previewImage(item, index)"
				>
					<!-- 直接显示图片，不使用懒加载 -->
					<image 
						:src="getImageUrl(item)" 
						mode="aspectFill" 
						class="cert-image"
						@load="console.log('图片加载成功:', index)"
						@error="onImageError(index, item)"
					/>
					
					<view class="zhengshu-name">{{getTitle(item)}}</view>
					
					<!-- 预览提示 -->
					<view class="preview-hint">点击查看</view>
				</view>
			</view>
		</view>
		<view class="zhengshu-list">
			<view class="item" v-for="(item,index) in list" :key="index">
				<view class="title"> {{getTitle(item)}} </view>
				<view class="school" v-if="getSchool(item)"> {{getSchool(item)}} </view>
			</view>
		</view>
	</template>
	<view class="no_data" v-else>暂无资质证书</view>
</template>

<style lang="scss" scoped>
	.zhengshu-box {
		display: flex;
		gap: 16rpx;
		margin-bottom: 24rpx;

		.zhengshu-item {
			min-width: 241rpx;
			max-width: 241rpx;
			height: 152rpx;
			border-radius: 16rpx;
			overflow: hidden;
			position: relative;
			background: linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(255, 248, 250, 0.8) 100%);
			border: 1rpx solid rgba(254, 118, 162, 0.15);
			cursor: pointer;

			.cert-image {
				width: 100%;
				height: 100%;
				object-fit: cover;
				border-radius: 15rpx;
			}

			.zhengshu-name {
				text-align: center;
				position: absolute;
				bottom: 0;
				left: 0;
				right: 0;
				background: linear-gradient(135deg, rgba(254, 118, 162, 0.95) 0%, rgba(255, 154, 193, 0.9) 100%);
				height: 42rpx;
				font-size: 26rpx;
				color: #FFFFFF;
				line-height: 42rpx;
				font-weight: 500;
				border-radius: 0 0 15rpx 15rpx;
			}

			.preview-hint {
				position: absolute;
				top: 8rpx;
				right: 8rpx;
				background: rgba(0, 0, 0, 0.6);
				color: white;
				font-size: 20rpx;
				padding: 4rpx 8rpx;
				border-radius: 8rpx;
				opacity: 0;
				transition: opacity 0.3s ease;
			}

			&:hover .preview-hint {
				opacity: 1;
			}
		}
	}

	.zhengshu-list {
		margin-top: 8rpx;
		display: flex;
		flex-direction: column;
		gap: 16rpx;

		.item {
			min-height: 72rpx;
			background: linear-gradient(135deg, rgba(255, 255, 255, 0.8) 0%, rgba(255, 248, 250, 0.6) 100%);
			border: 1rpx solid rgba(254, 118, 162, 0.12);
			border-radius: 16rpx;
			display: flex;
			align-items: center;
			justify-content: space-between;
			padding: 16rpx 20rpx;
			font-size: 28rpx;
			color: #2D2D2D;

			.title {
				font-weight: 500;
			}

			.school {
				font-size: 26rpx;
				color: rgba(254, 118, 162, 0.7);
				background: rgba(254, 118, 162, 0.08);
				padding: 4rpx 12rpx;
				border-radius: 12rpx;
				border: 1rpx solid rgba(254, 118, 162, 0.15);
			}
		}
	}

	.no_data {
		text-align: center;
		padding: 60rpx 0;
		font-size: 28rpx;
		color: rgba(154, 154, 154, 0.8);
		background: linear-gradient(135deg, rgba(255, 255, 255, 0.6) 0%, rgba(255, 248, 250, 0.4) 100%);
		border: 1rpx solid rgba(254, 118, 162, 0.1);
		border-radius: 16rpx;
	}
</style> 