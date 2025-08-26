<!-- 组合式 -->
<script setup>
	import {
		ref,
		reactive, // reactive() 将使对象本身具有响应性
		computed, // 计算属性
	} from "vue";

	import {
		onLoad,
	} from "@dcloudio/uni-app";

	import {
		api,
		util,
		user,
		userLogout,
	} from '@/utils/public.js'

	// 页面变量
	const _userinfo = reactive({
		avatar: user.value.avatar,
		nickname: user.value.nickname,
		// birthDate: user.value.birthDate,
	})

	const upload = ref(null)

	// 加载完毕
	onLoad(async () => {});

	// 确定
	async function onConfrim() {
		await api.user.modify_userinfo(_userinfo);
		api.getUser();

		await util.alert({
			value: "修改成功",
			cancel: false,
		})
		// uni.navigateBack()
	}

	// 退出
	async function onQuit() {
		const res = await util.alert({
			title: '提示',
			value: '您确定要退出体培小程序吗？',
		})
		if (res.cancel) return;
		userLogout();
	}
</script>

<template>
	<!-- 状态栏 -->
	<view class="top"> </view>

	<!-- 头部 -->
	<view class="app-main">
		<view class="app-card-list">
			<view class="list-box">
				<view class="li">
					头像
					<view class="avatar-box">
						<text @click="upload.changeUpload()">修改头像</text>
						<l-upload-avatar v-model="_userinfo.avatar" ref="upload" width="65rpx" height="65rpx" />
					</view>
				</view>

				<view class="li">
					昵称
					<uni-easyinput :input-border="false" v-model="_userinfo.nickname" placeholder="请输入昵称" />
					<!-- <view class="value">{{ user.nickname }}</view> -->
				</view>
			</view>
		</view>
	</view>

	<!-- 底部按钮 -->
	<view class="bottom-button-view">
		<l-button value="保存信息" @change="onConfrim" />
	</view>

	<!-- 底部 -->
	<view class="bottom"></view>
</template>

<style lang="scss">
	page {
		background-color: #F6F7F8;
	}

	.top {
		height: 30rpx;
	}

	.app-main {
		.app-card-list {
			margin-top: 0;
			gap: 30rpx;
		}

		.list-box {
			padding: 0 30rpx;
			background: white;
			border-radius: 20rpx;

			font-size: 28rpx;
			color: #999999;
			line-height: 110rpx;

			.li {
				border-bottom: 1px solid #eee;
				display: flex;
				align-items: center;
				justify-content: space-between;

				input {
					text-align: right;
					height: 40rpx;
				}

				.avatar-box {
					display: flex;
					align-items: center;
					gap: 18rpx;
					font-size: 22rpx;
					color: #5EC7A6;
				}

				.pl {
					text-align: right;
					color: #999;
				}

				.value {
					color: #222222;
				}

				&:last-child {
					border-bottom: none;
				}
			}
		}
	}

	.bottom {
		height: 50rpx;
	}
</style>