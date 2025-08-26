<!-- 组合式 -->
<script setup>
	import {
		ref,
		computed
	} from 'vue';

	import util from '@/utils/util';
	import {
		useUserStore
	} from '@/stores/index.js'
	const {
		user
	} = useUserStore();

	// 参数接收
	const props = defineProps({
		info: {
			type: Object,
			default: () => {
				return {};
			}
		},
	})

	// Vue3.4 版本之后，我们将使用 defineModel 替代子组件中的 props 和 emit。
	// 组件中可以支持定义多个 defineModel，可以满足绑定多个双向绑定的属性
	const modelValue = defineModel();

	// 对方信息
	const other = computed(() => {

		const {
			from,
			from_avatar,
			from_name,
			to,
			to_avatar,
			to_name
		} = props.info;

		return {
			avatar: user.id == to ? from_avatar : to_avatar,
			name: user.id == to ? from_name : to_name,
			id: user.id == to ? from : to,
		}
	})

	// 详情
	function changeTo() {

		const {
			id,
			name
		} = other.value;

		util.to('/pages/chat/chat', {
			to: id,
			title: name,
		});
	}

	// 回调
	const emit = defineEmits(['change'])
</script>


<template>
	<view class="l-card-service" :style="{backgroundColor}" @click="changeTo">

		<view class="title-view">
			<image :src="other.avatar" mode="aspectFill" />
			<view class="f1 df aic">
				<view>{{other.name}}</view>
				<text v-if="info.num"></text>
			</view>
			<view class="time">{{info.createtime_text}}</view>
		</view>

		<view class="content">
			{{info.type == 'image' ? '[图片]' : info.data}}
		</view>

	</view>
</template>


<style lang="scss" scoped>
	.l-card-service {
		background: #FFFFFF;
		padding: 30rpx 20rpx 25rpx 20rpx;
		border-radius: 4rpx 4rpx 4rpx 4rpx;
		margin-bottom: 30rpx;

		.title-view {
			font-size: 32rpx;
			color: #333333;
			display: flex;
			align-items: center;
			justify-content: space-between;

			image {
				width: 68rpx;
				height: 68rpx;
				border-radius: 100rpx;
				margin-right: 20rpx;
			}

			.text {
				font-size: 30rpx;
				color: #333333;
			}

			text {
				width: 10rpx;
				height: 10rpx;
				background: #FF4444;
				border-radius: 100rpx;
				margin-left: 15rpx;
				margin-bottom: 20rpx;
			}

			.time {
				font-size: 28rpx;
				color: #999999;
			}
		}

		.content {
			margin-top: 20rpx;
			font-size: 28rpx;
			color: #666666;
			line-height: 48rpx;
		}
	}
</style>