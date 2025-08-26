<script setup>
	import {
		ref,
		reactive,
		onMounted,
		computed
	} from 'vue'

	import {
		util,
		tools
	} from '@/utils/public.js'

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
		if_info: {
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

	// 只显示最新的6张图片
	const displayList = computed(() => {
		if (!props.list || props.list.length === 0) return []
		// 按时间排序（假设有创建时间字段），如果没有时间字段则按数组顺序取最后6个
		const sortedList = [...props.list].reverse() // 反转数组，假设最新的在最后
		return sortedList.slice(0, 6)
	})

	onMounted(() => {})

	// 详情
	function changeTo(row) {

		// 视频
		if (row.video_file) {
			// 跳转详情
			util.to(`/pages/serve/videoPlay`, {
				id: row.id || '',
				user_id: row.user_id,
				type: 2, // 1 考核 2 用户推荐 
			});
			return
		}

		// 预览图片
		tools.previewImage(row.image)
	}
</script>


<template>
	<!-- <view class="app-overflow-x"> -->
	<view class="no_data" v-if="!displayList.length">暂未上传数据</view>
	<view class="shangmen-box" v-if="displayList.length">
		<view class="shangmen-item" v-for="(item,index) in displayList" :key="index" @click="changeTo(item)">
			<image class="shangmen-image" :src="util.getHttpImageUrl(item.image)" mode="aspectFill" v-if="item.image" />
			<video class="shangmen-video box-1-1" :show-center-play-btn="false" :controls="false"
				:src="util.getHttpImageUrl(item.video_file)" v-else />
			<view class="info" v-if="if_info">
				<view class="info-title">来自{{item.name}}宝妈的推荐视频</view>
				<view class="info-text">已完成{{item.day}}天服务</view>
			</view>
		</view>
	</view>
	<!-- </view> -->
</template>


<style lang="scss" scoped>
	.shangmen-box {
		display: grid;
		gap: 20rpx 26rpx;
		grid-template-columns: repeat(2, 1fr);

		.shangmen-item {
			overflow: hidden;

			.shangmen-video,
			.shangmen-image {
				width: 100%;
				height: 200rpx;
				border-radius: 10px;
			}

			.info {
				.info-title {
					margin-top: 16rpx;
					font-size: 26rpx;
					color: #2D2D2D;
				}

				.info-text {
					margin-top: 15rpx;
					padding-bottom: 10rpx;
					font-size: 24rpx;
					color: #717171;
				}
			}
		}
	}
</style>