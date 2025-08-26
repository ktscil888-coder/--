<!-- 组合式 -->
<script setup>
	import {
		ref,
		reactive, // reactive() 将使对象本身具有响应性
		computed, // 计算属性
		watch, // 侦听器
	} from "vue";

	import {
		onLoad,
		onShareAppMessage,
		onShareTimeline
	} from "@dcloudio/uni-app";

	import {
		api,
		util,
		config,
		user,
	} from '@/utils/public.js'
	
	import shareUtils from '@/utils/shareUtils.js';

	// 页面变量
	const id = ref('');
	const pages = reactive({
		api_data: {
			name: '',
			age: '',
			gender: '',
			phone: '',
			year: '1',
			parent_id: '',
		},
	})
	const submit = ref(false)
	// 表单数据参数
	const form = reactive([

		{
			required: true,
			name: '姓名',
			type: "input",
			key: 'name',
			placeholder: "请填写姓名",
		},
		{
			required: true,
			name: '年龄',
			type: "input",
			key: 'age',
			placeholder: "请填写年龄",
		},
		{
			required: true,
			name: '性别',
			type: "chose-api",
			range: [

				{
					name: '男',
					id: 1
				},
				{
					name: '女',
					id: 2
				},
			],
			rangeKey: 'name',
			key: "gender",
			placeholder: "请选择性别",
		},
		{
			required: true,
			name: '联系方式',
			type: "input",
			inputType: 'number',
			key: "phone",
			placeholder: "请填写联系方式",
			mexlength: 11,
		},
		{
			required: true,
			name: '入驻时间（年）',
			type: "input",
			key: "year",
			placeholder: "请填写入驻时间",
		},
	])

	// 加载完毕
	onLoad(async (e) => {
		id.value = e.id || '';
		// 如果从分享链接进入，保存邀请人ID
		if (e.parent_id && e.type == 1) {
			pages.api_data.parent_id = e.parent_id;
			uni.setStorageSync('parent_id', e.parent_id);
		}
		init();
	})

	// 分享给好友 - 月嫂招募
	onShareAppMessage((res) => {
		// 如果当前用户是月嫂身份，可以作为邀请人分享
		const inviterInfo = user.value.identity === 2 ? user.value : {};
		const shareConfig = shareUtils.getEnterShareConfig(inviterInfo);
		return shareUtils.onShareAppMessage(shareConfig);
	});

	// 分享朋友圈 - 月嫂招募
	onShareTimeline((res) => {
		// 如果当前用户是月嫂身份，可以作为邀请人分享
		const inviterInfo = user.value.identity === 2 ? user.value : {};
		const shareConfig = shareUtils.getEnterShareConfig(inviterInfo);
		return shareUtils.onShareTimeline(shareConfig);
	});

	// 价格
	const price = computed(() => {
		return (Number(config.value.settled_price) * Number(pages.api_data.year || 0)).toFixed(2) || 0
	})

	// 初始化
	async function init() {
		if (!id.value) return;
	}

	// 确定
	async function onConfirm() {
		let data = await util.formVerify(form, pages.api_data);
		if (!data) return;

		// 
		if (data.year == '0') return util.alert('入驻时间最少填写1年')

		// 入驻
		const res = await api.yuesao.add_order3(data)

		// 支付
		await api.pay.order_pay(res.order_no, () => {
			submit.value = true;
		})
	}
</script>

<template>

	<!-- 状态栏 -->
	<view class="top"> </view>

	<!-- 提交后 -->
	<template v-if="submit">
		<view class="app-audit">
			<image src="/static/mine/enter.png" />
			<view>
				平台在加紧审核中<br />
				请耐心等待~
			</view>
		</view>
	</template>

	<!-- 表单 -->
	<template v-else>
		<view class="app-main">
			<l-form :form="form" :model="pages.api_data" gap="0" height="120rpx" />
			<view class="form-df">
				<view class="name">服务费（年）</view>
				<view class="price">￥{{ price }}</view>
			</view>
		</view>
		<view class="bottom-button-view">
			<l-button value="立即支付" @change="onConfirm" />
		</view>
	</template>

	<!-- 底部 -->
	<view class="bottom"></view>
</template>

<style lang="scss">
	page {
		background-color: #F6F6F6;
	}

	.top {
		height: 30rpx;
	}

	.app-main {
		background: white;
		border-radius: 10rpx;
		padding: 0 27rpx;

		.l-form-item {
			padding: 0 !important;
			border-bottom: 1px solid #eee;
		}

		.form-df {
			display: flex;
			align-items: center;
			line-height: 120rpx;
			font-size: 28rpx;
			font-weight: 400;
			color: #000;

			.price {
				font-size: 40rpx;
				color: #FE75A2;
			}
		}
	}

	.bottom {
		height: 200rpx;
	}
</style>