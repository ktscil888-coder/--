<script setup>
	import {
		ref,
		reactive,
		onMounted,
		onUnmounted,
		nextTick
	} from 'vue'

	import {
		util,
		language
	} from '@/utils/public.js'
	
	import imageOptimizer from '@/utils/imageOptimizer.js'

	// 参数接收
	const props = defineProps({
		one: {
			type: Boolean,
			default: true,
		},
		two: {
			type: Boolean,
			default: false,
		},
		list: {
			type: Array,
			default: () => {
				return []
			},
		}
	})

	// 加载状态
	const loadingStates = ref({});
	const errorStates = ref({});
	const imageStates = ref({}); // 图片加载状态：loading, loaded, error
	const visibleImages = ref(new Set()); // 已进入视口的图片

	// 获取多语言字段
	function getTitle(item) {
		if (!item) return '--'
		
		if (language.value == 'cn') return item.title || '--'
		else if (language.value == 'en') return item.title_en || item.title || '--'
		else if (language.value == 'ja') return item.title_jp || item.title || '--'
		
		return item.title || '--'  // 默认返回中文
	}

	function getSchool(item) {
		if (!item) return '--'
		
		// 英文和日文环境下不显示结业单位，避免字符过长
		if (language.value == 'en' || language.value == 'ja') return ''
		
		// 只有中文环境显示结业单位
		return item.school || '--'
	}

	// 获取缩略图URL - 使用优化工具
	function getThumbUrl(item) {
		// 优先使用后端返回的缩略图URL
		if (item.thumb_url) {
			return item.thumb_url;
		}
		
		const originalUrl = util.getHttpImageUrl(item.image);
		
		// 如果有图片优化工具，使用它
		if (imageOptimizer && imageOptimizer.getPresetUrl) {
			return imageOptimizer.getPresetUrl(originalUrl, 'certificateThumb');
		}
		
		// 降级处理：直接返回原始URL
		return originalUrl;
	}

	// 获取原图URL - 使用优化工具
	function getOriginalUrl(item) {
		const originalUrl = util.getHttpImageUrl(item.image);
		
		// 如果有图片优化工具，使用它
		if (imageOptimizer && imageOptimizer.getPresetUrl) {
			return imageOptimizer.getPresetUrl(originalUrl, 'certificatePreview');
		}
		
		// 降级处理：直接返回原始URL
		return originalUrl;
	}

	// 创建观察者实例
	let intersectionObserver = null;

	// 初始化图片懒加载
	function initLazyLoading() {
		// uni-app环境下直接加载所有图片，避免兼容性问题
		// #ifdef H5
		if (typeof IntersectionObserver !== 'undefined' && typeof document !== 'undefined') {
			intersectionObserver = new IntersectionObserver((entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						const index = parseInt(entry.target.dataset.index);
						if (!visibleImages.value.has(index)) {
							visibleImages.value.add(index);
							// 开始加载图片
							loadImage(index);
						}
						intersectionObserver.unobserve(entry.target);
					}
				});
			}, {
				rootMargin: '50px' // 提前50px开始加载
			});
			return;
		}
		// #endif
		
		// 如果不支持IntersectionObserver或不是H5环境，直接加载所有图片
		props.list.forEach((item, index) => {
			visibleImages.value.add(index);
			loadImage(index);
		});
	}

	// 加载单张图片
	function loadImage(index) {
		const item = props.list[index];
		if (!item) {
			console.warn(`图片${index}数据不存在`);
			return;
		}

		console.log(`开始加载图片${index}:`, item.title);
		imageStates.value[index] = 'loading';
		
		const thumbUrl = getThumbUrl(item);
		console.log(`图片${index}缩略图URL:`, thumbUrl);
		
		// 在uni-app环境中，直接标记为已加载，让image组件自己处理
		// #ifdef MP || APP-PLUS
		console.log(`小程序/APP环境，直接标记图片${index}为已加载`);
		imageStates.value[index] = 'loaded';
		onImageLoad(index);
		// #endif
		
		// #ifdef H5
		const img = new Image();
		
		img.onload = () => {
			console.log(`图片${index}加载成功`);
			imageStates.value[index] = 'loaded';
			onImageLoad(index);
		};
		
		img.onerror = () => {
			console.error(`图片${index}加载失败:`, thumbUrl);
			imageStates.value[index] = 'error';
			onImageError(index, item);
		};
		
		img.src = thumbUrl;
		// #endif
	}

	// 图片加载处理
	function onImageLoad(index) {
		loadingStates.value[index] = false;
		errorStates.value[index] = false;
	}

	function onImageError(index, item) {
		loadingStates.value[index] = false;
		errorStates.value[index] = true;
		console.warn('证书图片加载失败:', item.image);
	}

	function onImageLoadStart(index) {
		loadingStates.value[index] = true;
		errorStates.value[index] = false;
	}

	// 预览原图 - 支持图片压缩
	function previewImage(item, index) {
		const urls = props.list.map(cert => getOriginalUrl(cert));
		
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

	// 图片是否应该显示
	function shouldShowImage(index) {
		return visibleImages.value.has(index) && imageStates.value[index] === 'loaded';
	}

	// 图片是否正在加载
	function isImageLoading(index) {
		return visibleImages.value.has(index) && imageStates.value[index] === 'loading';
	}

	// 图片是否加载失败
	function isImageError(index) {
		return visibleImages.value.has(index) && imageStates.value[index] === 'error';
	}

	onMounted(async () => {
		console.log('证书组件加载，证书数量:', props.list.length);
		console.log('证书数据:', props.list);

		// 初始化加载状态
		props.list.forEach((item, index) => {
			loadingStates.value[index] = false;
			errorStates.value[index] = false;
			imageStates.value[index] = 'waiting';
			console.log(`证书${index}:`, item.title, '图片URL:', item.image);
		});

		// 检测WebP支持
		try {
			const supportsWebP = await imageOptimizer.checkWebPSupport();
			console.log('WebP支持:', supportsWebP);
		} catch (e) {
			console.warn('WebP检测失败:', e);
		}

		// 初始化懒加载
		await nextTick();
		initLazyLoading();

		// 观察所有图片容器（仅在H5环境下）
		// #ifdef H5
		if (intersectionObserver && typeof document !== 'undefined') {
			const imageContainers = document.querySelectorAll('.zhengshu-item[data-index]');
			imageContainers.forEach(container => {
				intersectionObserver.observe(container);
			});
		}
		// #endif
	});

	// 组件销毁时清理观察者
	onUnmounted(() => {
		if (intersectionObserver) {
			intersectionObserver.disconnect();
		}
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
					:data-index="index"
					@tap="previewImage(item, index)"
				>
					<!-- 占位符 - 未进入视口时显示 -->
					<view v-if="!visibleImages.has(index)" class="image-placeholder">
						<view class="placeholder-content">
							<view class="placeholder-icon">📄</view>
							<text class="placeholder-text">证书</text>
						</view>
					</view>
					
					<!-- 加载状态 -->
					<view v-else-if="isImageLoading(index)" class="loading-placeholder">
						<view class="loading-spinner"></view>
						<text class="loading-text">加载中...</text>
					</view>
					
					<!-- 错误状态 -->
					<view v-else-if="isImageError(index)" class="error-placeholder">
						<view class="error-icon">⚠️</view>
						<text class="error-text">加载失败</text>
						<text class="retry-text" @tap.stop="loadImage(index)">点击重试</text>
					</view>
					
					<!-- 正常图片 -->
					<image 
						v-else-if="shouldShowImage(index)"
						:src="getThumbUrl(item)" 
						mode="aspectFill" 
						class="cert-image"
						:style="{ opacity: shouldShowImage(index) ? 1 : 0 }"
						@load="onImageLoad(index)"
						@error="onImageError(index, item)"
					/>
					
					<view class="zhengshu-name thd">{{getTitle(item)}}</view>
					
					<!-- 预览提示 -->
					<view class="preview-hint">点击查看</view>
				</view>
			</view>
		</view>
		<view class="zhengshu-list">
			<view class="item" v-for="(item,index) in list" :key="index">
				<view class="thd"> {{getTitle(item)}} </view>
				<view class="value" v-if="getSchool(item)"> {{getSchool(item)}} </view>
			</view>
		</view>
	</template>
	<view class="no_data" v-else>暂无资质证书</view>
</template>


<style lang="scss" scoped>
	// 资质证书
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
			backdrop-filter: blur(15rpx);
			-webkit-backdrop-filter: blur(15rpx);
			border: 1rpx solid rgba(254, 118, 162, 0.15);
			box-shadow: 
				0rpx 6rpx 24rpx rgba(254, 118, 162, 0.08),
				0rpx 2rpx 6rpx rgba(0, 0, 0, 0.04),
				inset 0rpx 1rpx 0rpx rgba(255, 255, 255, 0.5);
			transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
			cursor: pointer;
			
			&::before {
				content: '';
				position: absolute;
				top: 0;
				left: 0;
				right: 0;
				height: 1rpx;
				background: linear-gradient(90deg, transparent 0%, rgba(254, 118, 162, 0.2) 50%, transparent 100%);
			}
			
			&:active {
				transform: translateY(-2rpx) scale(0.98);
				box-shadow: 
					0rpx 8rpx 28rpx rgba(254, 118, 162, 0.12),
					0rpx 3rpx 8rpx rgba(0, 0, 0, 0.06),
					inset 0rpx 1rpx 0rpx rgba(255, 255, 255, 0.7);
			}

			.cert-image {
				width: 100%;
				height: 100%;
				object-fit: cover;
				border-radius: 15rpx;
				transition: all 0.3s ease, opacity 0.5s ease;
			}

			// 占位符样式
			.image-placeholder {
				width: 100%;
				height: 100%;
				display: flex;
				align-items: center;
				justify-content: center;
				background: linear-gradient(135deg, rgba(240, 240, 240, 0.8) 0%, rgba(250, 250, 250, 0.6) 100%);
				
				.placeholder-content {
					display: flex;
					flex-direction: column;
					align-items: center;
					opacity: 0.6;
					
					.placeholder-icon {
						font-size: 36rpx;
						margin-bottom: 8rpx;
					}
					
					.placeholder-text {
						font-size: 20rpx;
						color: #999;
					}
				}
			}

			// 加载状态
			.loading-placeholder {
				width: 100%;
				height: 100%;
				display: flex;
				flex-direction: column;
				align-items: center;
				justify-content: center;
				background: rgba(248, 248, 248, 0.8);
				
				.loading-spinner {
					width: 32rpx;
					height: 32rpx;
					border: 3rpx solid rgba(254, 118, 162, 0.2);
					border-top: 3rpx solid rgba(254, 118, 162, 0.8);
					border-radius: 50%;
					animation: spin 1s linear infinite;
				}
				
				.loading-text {
					font-size: 22rpx;
					color: #999;
					margin-top: 8rpx;
				}
			}

			// 错误状态
			.error-placeholder {
				width: 100%;
				height: 100%;
				display: flex;
				flex-direction: column;
				align-items: center;
				justify-content: center;
				background: rgba(248, 248, 248, 0.8);
				
				.error-icon {
					font-size: 32rpx;
					margin-bottom: 8rpx;
				}
				
				.error-text {
					font-size: 22rpx;
					color: #999;
					margin-bottom: 4rpx;
				}
				
				.retry-text {
					font-size: 20rpx;
					color: rgba(254, 118, 162, 0.8);
					padding: 4rpx 8rpx;
					border: 1rpx solid rgba(254, 118, 162, 0.3);
					border-radius: 8rpx;
					background: rgba(254, 118, 162, 0.1);
				}
			}

			.zhengshu-name {
				text-align: center;
				position: absolute;
				bottom: 0;
				left: 0;
				right: 0;
				background: linear-gradient(135deg, rgba(254, 118, 162, 0.95) 0%, rgba(255, 154, 193, 0.9) 100%);
				backdrop-filter: blur(10rpx);
				-webkit-backdrop-filter: blur(10rpx);
				border: 1rpx solid rgba(255, 255, 255, 0.2);
				height: 42rpx;
				font-size: 26rpx;
				color: #FFFFFF;
				line-height: 42rpx;
				font-weight: 500;
				text-shadow: 0rpx 1rpx 2rpx rgba(0, 0, 0, 0.1);
				border-radius: 0 0 15rpx 15rpx;
				
				&::before {
					content: '';
					position: absolute;
					top: 0;
					left: 0;
					right: 0;
					height: 1rpx;
					background: linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.3) 50%, transparent 100%);
				}
			}

			// 预览提示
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
			backdrop-filter: blur(15rpx);
			-webkit-backdrop-filter: blur(15rpx);
			border: 1rpx solid rgba(254, 118, 162, 0.12);
			box-shadow: 
				0rpx 4rpx 16rpx rgba(254, 118, 162, 0.06),
				0rpx 1rpx 4rpx rgba(0, 0, 0, 0.04),
				inset 0rpx 1rpx 0rpx rgba(255, 255, 255, 0.5);
			border-radius: 16rpx;
			display: flex;
			align-items: center;
			justify-content: space-between;
			padding: 16rpx 20rpx;
			font-size: 28rpx;
			color: #2D2D2D;
			position: relative;
			overflow: hidden;
			transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
			
			&::before {
				content: '';
				position: absolute;
				top: 0;
				left: 0;
				right: 0;
				height: 1rpx;
				background: linear-gradient(90deg, transparent 0%, rgba(254, 118, 162, 0.2) 50%, transparent 100%);
			}
			
			&:active {
				transform: translateY(-1rpx) scale(0.98);
				background: linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(255, 248, 250, 0.8) 100%);
				box-shadow: 
					0rpx 6rpx 20rpx rgba(254, 118, 162, 0.08),
					0rpx 2rpx 6rpx rgba(0, 0, 0, 0.06),
					inset 0rpx 1rpx 0rpx rgba(255, 255, 255, 0.7);
			}

			.thd {
				font-weight: 500;
				text-shadow: 0rpx 1rpx 2rpx rgba(0, 0, 0, 0.02);
			}

			.value {
				font-size: 26rpx;
				color: rgba(254, 118, 162, 0.7);
				font-weight: 400;
				background: rgba(254, 118, 162, 0.08);
				padding: 4rpx 12rpx;
				border-radius: 12rpx;
				border: 1rpx solid rgba(254, 118, 162, 0.15);
				backdrop-filter: blur(8rpx);
			}
		}
	}

	.no_data {
		text-align: center;
		padding: 60rpx 0;
		font-size: 28rpx;
		color: rgba(154, 154, 154, 0.8);
		background: linear-gradient(135deg, rgba(255, 255, 255, 0.6) 0%, rgba(255, 248, 250, 0.4) 100%);
		backdrop-filter: blur(10rpx);
		-webkit-backdrop-filter: blur(10rpx);
		border: 1rpx solid rgba(254, 118, 162, 0.1);
		border-radius: 16rpx;
		position: relative;
		
		&::before {
			content: '';
			position: absolute;
			top: 0;
			left: 0;
			right: 0;
			height: 1rpx;
			background: linear-gradient(90deg, transparent 0%, rgba(254, 118, 162, 0.15) 50%, transparent 100%);
		}
	}

	// 加载动画
	@keyframes spin {
		0% { transform: rotate(0deg); }
		100% { transform: rotate(360deg); }
	}
</style>