<!-- 组合式 -->
<script setup>
	import {
		ref,
		reactive,
		withDefaults,
		onMounted,
		computed
	} from 'vue'
	import api from '@/api/api';

	// 参数接收
	const props = defineProps({
		tabs: {
			type: Array,
			default: () => {
				return [];
			},
		},
		more: {
			type: Boolean,
			default: false,
		},
	})

	onMounted(async () => {})

	// Vue3.4 版本之后，我们将使用 defineModel 替代子组件中的 props 和 emit。
	// 组件中可以支持定义多个 defineModel，可以满足绑定多个双向绑定的属性
	const modelValue = defineModel(); // 

	// 切换选项
	function changeTabI(item) {
		modelValue.value = item.id
	}

	// 回调
	const emit = defineEmits(['change', 'open'])
</script>


<template>
	<view class="l-tab">

		<!-- one -->
		<scroll-view scroll-x>
			<view class="tabs">
				<view class="tab" :class="{'active': modelValue == item.id}" v-for="(item,index) in tabs" :key="index"
					@click="changeTabI(item)">{{item.name}}</view>
				<view class="tab-right" v-if="more"></view>
			</view>
		</scroll-view>

		<!-- 更多 -->
		<view class="right-b" @click="emit('open')" v-if="more">
			<uni-icons type="list" color="#509aa9" size="24" />
		</view>

	</view>
</template>


<style lang="scss" scoped>
	.l-tab {
		white-space: nowrap;
		position: relative;

		// 
		.tabs {
			display: flex;
			align-items: center;
			gap: 25rpx;
			// padding-right: 50rpx;

			.tab {
				padding: 0 28rpx;

				font-size: 26rpx;
				line-height: 60rpx;

				color: #FE9CBC;
				background-color: #FFFFFF;
				border-radius: 30rpx;
				border: 1px solid #FE9CBC;
				transition: .3s;

				&.active {
					color: white;
					border-color: #FE9CBC;
					background-color: #FE76A2;
				}
			}

			// 最后一个宽度支撑
			.tab-right {
				height: 55rpx;
				padding: 0 30rpx;
			}
		}

		.right-b {
			padding: 0 20rpx;
			background-color: #f6f6f6;
			line-height: 55rpx;
			position: absolute;
			top: 20rpx;
			right: 0;
		}
	}
</style>