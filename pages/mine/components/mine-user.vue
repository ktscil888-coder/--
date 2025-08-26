<!-- 组合式 -->
<script setup>
	import {
		util,
		user,
	} from '@/utils/public.js'

	import {
		useUserStore,
	} from "@/stores/index.js";

	// 接收参数
	const props = defineProps({
		type: {
			type: String,
			default: 'primary',
		},
	})

	// 切换
	async function change_identity() {
		const {
			identity
		} = user.value
		const new_identity = identity == 1 ? 2 : 1
		// 切换身份
		useUserStore().updateKey('identity', new_identity);
		uni.$emit('identity', new_identity);
	}

	// 暴露给父组件
	defineExpose({
		// open,
	})

	// 回调
	const emit = defineEmits(['change'])
</script>

<template>
	<view class="mine-user" @click="util.GoLogin()">
		<image class="avatar" :src="util.getHttpImageUrl(user.avatar, true)" mode="aspectFill" />
		<view class="user-info">
			<view class="top">
				{{user.nickname}}
				<template v-if="user.id">
					<view class="tag">{{user.identity == 1 ? '用户端' : '月嫂端'}}</view>
					<image src="/static/mine/edit.png" class="edit" @click.stop="util.to('/pages/mine/userinfo')" />
				</template>
			</view>
			<view>手机号:{{user.mobile || '--'}}</view>
		</view>

		<view class="switchover" @click.stop="change_identity" v-if="user.id && user.is_yuesao == 1">
			<image src="/static/mine/switchover.png" class="icon" />
			<view>{{user.identity == 1 ? '月嫂端' : '用户端'}}</view>
		</view>
	</view>
</template>


<style lang="scss" scoped>
	.mine-user {
		background: #FFFFFF;
		border-radius: 10rpx 10rpx 10rpx 10rpx;
		display: flex;
		gap: 26rpx;
		justify-content: space-between;
		padding: 23rpx 16rpx;

		.avatar {
			width: 86rpx;
			height: 86rpx;
		}

		.user-info {
			flex: 1;
			font-size: 22rpx;
			color: #666666;
			height: 86rpx;
			display: flex;
			flex-direction: column;
			justify-content: space-between;

			.top {
				display: flex;
				align-items: center;
				gap: 20rpx;
				font-size: 32rpx;
				color: #333333;
				line-height: 50rpx;

				.tag {
					padding: 0 6rpx;
					background: #FE75A2;
					border-radius: 5rpx 5rpx 5rpx 5rpx;
					text-align: center;
					font-size: 20rpx;
					color: #FFFFFF;
					line-height: 30rpx;
				}

				.edit {
					width: 23.03rpx;
					height: 26.04rpx;
				}
			}
		}

		.switchover {
			display: flex;
			align-items: center;
			gap: 14rpx;
			font-size: 24rpx;
			color: #FE75A2;

			.icon {
				width: 31.83rpx;
				height: 25rpx;
			}
		}
	}
</style>