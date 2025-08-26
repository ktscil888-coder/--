<!-- 组合式 -->
<script setup>
	import {
		ref,
		computed
	} from 'vue';

	import {
		api,
		util,
	} from '@/utils/public.js'

	// 参数接收
	const props = defineProps({
		info: {
			type: Object,
			default: () => {
				return {};
			}
		},
		detail: {
			type: Boolean,
			default: false,
		},
		my: { // 我发布的
			type: Boolean,
			default: false,
		}
	})

	// 详情
	function changeTo() {
		// 我的发布
		if (props.my) return;

		// 已在详情页
		if (props.detail) return emit('init', props.info.id)

		// 跳转详情
		util.to(`/pages/serve/videoPlay`, {
			id: props.info.id || '',
		});
	}

	// 删除
	async function onDel() {
		const res = await util.alert({
			value: "您确定要删除吗?",
		})
		if (res.cancel) return;
		await api.yuesao.del_fabu({
			id: props.info.id,
			type: 1,
		});
		emit('init');
	}

	// 点击视频
	function onClick() {
		init('init', props.info.id)
	}

	// 回调
	const emit = defineEmits(['change', 'init'])
</script>


<template>
	<view class="l-card-shot" @click="changeTo">
		<!-- info.image_url ? info.image_url[0] : info.image -->
		<video class="image" :src="util.getHttpImageUrl(info.video_file)" muted :enable-progress-gesture="false"
			:show-center-play-btn="false" :controls="false" v-if="info.video_file" />
		<!-- <image src="/static/tem-shop.png" mode="aspectFill" class="image" /> -->
		<view class="info-view">
			<view class="title-box thd">{{ info.title }}</view>
			<view class="content t2hd">
				{{info.detail || ''}}
			</view>
			<view class="button-box">
				<template v-if="my">
					<view class="button del" @click.stop="onDel"> 删除 </view>
					<view class="button" @click.stop="util.to('/pages/serve/upload_recommend', {id: info.id || ''})">
						编辑
					</view>
				</template>

				<template v-else>
					<view class="button" @click="onClick"> 点击查看 </view>
				</template>
			</view>
		</view>

	</view>
</template>


<style lang="scss" scoped>
	.l-card-shot {
		display: flex;
		gap: 17rpx;

		.image {
			width: 180rpx;
			height: 180rpx;
			border-radius: 10rpx;
		}

		.info-view {
			flex: 1;
			display: flex;
			flex-direction: column;
			justify-content: space-between;
			font-size: 22rpx;
			color: #8F8F8F;

			.title-box {
				font-size: 28rpx;
				color: #333333;
			}

			.content {
				font-size: 22rpx;
				color: #8F8F8F;
				line-height: 38rpx;
			}

			.button-box {
				display: flex;
				align-items: center;
				justify-content: flex-end;
				gap: 20rpx;

				.button {
					text-align: center;
					width: 124rpx;
					line-height: 50rpx;
					background: #FE75A2;
					box-shadow: 0rpx 3rpx 6rpx 1rpx #FFC8C8;
					border-radius: 4rpx;
					font-size: 26rpx;
					color: #FFFFFF;

					&.del {
						background: #FF983E;
					}
				}
			}

		}
	}
</style>