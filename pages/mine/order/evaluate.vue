<!-- 组合式 -->
<script setup>
	import {
		ref,
		reactive, // reactive() 将使对象本身具有响应性
		computed, // 计算属性
		watch, // 侦听器
	} from 'vue';

	import {
		onLoad,
	} from '@dcloudio/uni-app'

	import api from '@/api/api';
	import config from '@/api/config';
	import util from '@/utils/util';

	// 页面变量
	const pages = reactive({

		eva: [{
				name: '服务态度',
				value: 'fraction'
			},
			{
				name: '商品质量',
				value: 'fraction2'
			},
			{
				name: '物流速度',
				value: 'fraction3'
			},
			{
				name: '总的评价',
				value: 'fraction4'
			},
		],

		api_data: {
			fraction: 0,
			fraction2: 0,
			fraction3: 0,
			fraction4: 0,
			comment: '',
			images: [],
		},

	})

	// 加载完毕
	onLoad((e) => {
		pages.api_data.id = e.id;
		init();
	})

	// 初始化
	async function init() {}

	// 评价
	async function onEvaluate() {

		// 参数获取
		let data = JSON.parse(JSON.stringify(pages.api_data))
		
		// 去除域名
		data.images.forEach((img,index) => data.images[index] = img.replace(config.host, ''))
		// 转换
		data.images = data.images.join(',');

		try {
			pages.eva.forEach(item => {
				// 判断 显示 && 必填 && 不能为空
				if (!data[item.value]) {
					throw new Error(`请打星“${item.name}”`);
				}
			})
		} catch (e) {
			return util.alert(`${e.message}`);
		}

		// 评价
		await api.operation.comment_order(data);
		uni.$emit('emit_comment_order');
		uni.navigateBack();
	}
</script>


<template>

	<!--  -->
	<view class="top"></view>

	<!--  -->
	<view class="xx-view">
		<view class="df aic" v-for="(item,index) in pages.eva" :key="index">
			<view class="name">{{item.name}}</view>
			<uni-rate v-model="pages.api_data[item.value]" class="mlr25" activeColor="#FFA024" color="#CCCCCC"
				@change="onChange" />
		</view>
	</view>

	<!-- 请输入评价 -->
	<view class="main">
		<textarea cols="30" rows="10" v-model="pages.api_data.comment" placeholder="请输入评价~" maxlength="9999" />
		<!-- 是否上传 api -->
		<shmily-drag-image v-model="pages.api_data.images" api upload_src="/static/upImg.png" :borderRadius="8"
			:number="9" />
	</view>

	<!-- 评价 -->
	<view class="button-view">
		<l-button value="评价" @change="onEvaluate" />
	</view>

	<!-- 底部 -->
	<view class="bottom"></view>
</template>


<style lang="scss">
	page {
		background-color: $page-background;
	}

	.top {
		height: 5rpx;
	}

	.xx-view {
		margin: 30rpx;
		padding: 20rpx;
		background: #FFFFFF;
		border-radius: 10rpx;

		font-size: 30rpx;
		color: #40455E;
		line-height: 70rpx;

		.name {
			margin-right: 40rpx;
		}
	}

	.main {
		margin: 30rpx;
		padding: 30rpx;
		background: #FFFFFF;
		border-radius: 10rpx;

		textarea {
			width: 100%;
			font-size: 30rpx;
			line-height: 50rpx;
		}

		.add-wrap {
			background-color: #F5F6F8 !important;
		}
	}

	.button-view {
		margin: 30rpx;
	}

	.bottom {
		height: 50rpx;
	}
</style>