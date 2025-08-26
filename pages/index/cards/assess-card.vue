<script setup>
	import {
		ref,
		reactive,
		onMounted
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
		list: {
			type: Array,
			default: () => {
				return []
			},
		}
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
				type: 1,
			});
			return
		}

		// 预览图片
		tools.previewImage(row.image)
	}
</script>


<template>

	<!-- <view class=""></view> -->

	<view class="box-1" v-if="list.length">

		<!-- autoplay loop muted -->
		<!-- :show-center-play-btn="false" -->
		<video class="box-1-1" muted :controls="false" :src="util.getHttpImageUrl(list[0].video_file)"
			@click="changeTo(list[0])" v-if="list[0].type == 1" />
		<image mode="aspectFill" class="box-1-1" :src="util.getHttpImageUrl(list[0].image)" @click="changeTo(list[0])"
			v-else />

		<view class="box-1-2">
			<template v-for="(item,index) in list" :key="index">
				<template v-if="[1,2].includes(index)">
					<!-- :show-center-play-btn="false" -->
					<video muted :controls="false" :src="util.getHttpImageUrl(item.video_file)" @click="changeTo(item)"
						v-if="item.type == 1" />
					<image mode="aspectFill" :src="util.getHttpImageUrl(item.image)" @click="changeTo(item)" v-else />
				</template>
			</template>
		</view>
	</view>

	<!-- v-if="two && 0" -->
	<view class="box-2" v-if="list.length > 3">
		<template v-for="(item,index) in list" :key="index">
			<template v-if="[3,4].includes(index)">
				<!-- :show-center-play-btn="false" -->
				<video muted class="box-1-1" :controls="false" :src="util.getHttpImageUrl(item.video_file)"
					@click="changeTo(item)" v-if="item.type == 1" />
				<image mode="aspectFill" class="box-1-1" :src="util.getHttpImageUrl(item.image)" @click="changeTo(item)"
					v-else />
			</template>
		</template>
	</view>
</template>


<style lang="scss" scoped>
	.box-list {}

	.box-1 {
		display: flex;
		justify-content: space-between;
		gap: 26rpx;

		.box-1-1 {
			flex: 1;
			height: 420rpx;
			border-radius: 10px;
			overflow: hidden;
		}

		.box-1-2 {
			flex: 1;
			display: flex;
			flex-direction: column;
			gap: 20rpx;

			video,
			image {
				width: 100%;
				height: 200rpx;
				border-radius: 10px;
			}
		}
	}

	.box-2 {
		margin-top: 30rpx;
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 26rpx;

		video,
		image {
			height: 200rpx;
			border-radius: 10px;
		}
	}
</style>