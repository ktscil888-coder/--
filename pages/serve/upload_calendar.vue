<!-- 组合式 -->
<script setup>
	import {
		ref,
		reactive
	} from "vue";

	import {
		onLoad,
		onReachBottom,
	} from "@dcloudio/uni-app";

	import {
		api,
		util,
		user,
	} from '@/utils/public.js'

	// 页面变量
	const list = ref([{
		value: [],
	}])
	const time = ref([])
	// 页面变量
	const pages = reactive({
		api_data: {
			user_id: '',
			page: 1,
			count: 10,
		},
		list: [],
		total: 0,
	})

	// 分页
	import {
		getCard
	} from '@/hooks/usePaging.js'

	// 加载完毕
	onLoad(async (e) => {
		pages.api_data.user_id = user.value.id || '';
		if (!pages.api_data.user_id) return;
		init();
	})

	// 底部
	onReachBottom(() => {
		init('bottom')
	})

	// 初始化
	async function init(type = 'init') {
		getCard({
			type,
			params: pages,
			Fun: api.index.service,
		})
	}

	// 选中回调
	async function change(e) {
		if (!e.length) return;

		// 发布
		await api.yuesao.add_service({
			start_time: e[0],
			end_time: e[1],
		})
		init();
	}

	// 获取
	function getValue(item) {
		const start_time = item.start_time_text.split(' ')[0];
		const end_time = item.end_time_text.split(' ')[0];
		return `${start_time} - ${end_time}`
	}

	// 添加空闲档期
	async function onAdd() {
		pages.list.push({
			value: [],
		});
	}
	// 删除指定档期
	async function onDel(id = '', index) {
		if (!id) pages.list.splice(index, 1)
		else {
			const alert = await util.alert({
				value: '确定删除此服务档期？',
			})
			if (alert.cancel) return;
			await api.yuesao.del_fabu({
				id,
				type: 3,
			})
			init();
		}
	}
</script>

<template>

	<!-- 状态栏 -->
	<view class="top"> </view>

	<!-- 表单 -->
	<view class="app-main">
		<view class="app-card-list">
			<view class="no_data" v-if="!pages.list.length">暂无服务档期</view>
			<view class="li-box" v-for="(item,index) in pages.list" :key="index">
				<template v-if="item.id">
					<view class="li">
						空闲档期({{index+1}})
						<view class="value">
							{{getValue(item)}}
						</view>
					</view>
				</template>

				<uni-datetime-picker v-model="item.value" type="daterange" @change="change" v-else>
					<view class="li">
						空闲档期({{index+1}})
						<view class="value">
							{{'选择日期'}}
						</view>
					</view>
				</uni-datetime-picker>
				<uni-icons type="clear" color="#D9D9D9" size="26" @click.stop="onDel(item.id, index)" />

				<!-- <uni-icons type="right" color="#999999" size="20" v-else /> -->
			</view>

		</view>
	</view>

	<view class="bottom-button-view">
		<l-button value="添加空闲档期" @change="onAdd" />
	</view>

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
		.app-card-list {
			margin-top: 0;
			gap: 20rpx;

			.li-box {
				height: 135rpx;
				background: #FFFFFF;
				border-radius: 12rpx;
				display: flex;
				align-items: center;
				justify-content: space-between;
				padding: 0 20rpx;
				gap: 20rpx;

				.li {
					flex: 1;
					display: flex;
					align-items: center;
					justify-content: space-between;

					font-size: 30rpx;
					color: #464646;

					.value {
						text-align: right;
						flex: 1;
						color: #FE76A2;
					}
				}
			}
		}
	}

	.bottom {
		height: 200rpx;
	}
</style>