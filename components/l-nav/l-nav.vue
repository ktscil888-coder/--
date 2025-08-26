<!-- 组合式 -->
<script setup>
	import {
		ref,
		reactive,
	} from 'vue'

	// 参数接收
	const props = defineProps({
		// 背景颜色
		backgroundColor: {
			type: String,
			default: 'transparent',
		},
		borderRadius: {
			type: String,
			default: '',
		},
		modelValue: {
			type: String,
			default: '',
		},
		slide: {
			type: Boolean,
			default: false,
		},
		jcsb: {
			type: Boolean,
			default: false,
		},
		jcsa: {
			type: Boolean,
			default: false,
		},
		navs: {
			type: Array,
			default: () => {
				return [];
			}
		},
		keyName: {
			type: String,
			default: 'name',
		},
		color: {
			type: String,
			default: '#63605E',
		},
		activeColor: {
			type: String,
			default: '#471922',
		},
		lineHeight: {
			type: String,
			default: '70rpx',
		},
		gap: {
			type: String,
			default: '30rpx',
		},
		fontSize: {
			type: String,
			default: '30rpx',
		},
		activeFontSize: {
			type: String,
			default: '30rpx',
		},

		biao: {
			type: Boolean,
			default: false,
		},
		biaoBackground: {
			type: String,
			default: '#FE75A2',
		},
	})

	// Vue3.4 版本之后，我们将使用 defineModel 替代子组件中的 props 和 emit。
	// 组件中可以支持定义多个 defineModel，可以满足绑定多个双向绑定的属性
	const modelValue = defineModel();

	// 切换选项
	function onClick(item) {
		modelValue.value = item.id;
		emit('change', item)
	}

	// 回调
	const emit = defineEmits(['change'])
</script>


<template>
	<view :class="{'slide': slide}" :style="{backgroundColor}">

		<view class="l-nav" :class="[ jcsb && 'jcsb' , jcsa && 'jcsa', '']" :style="{lineHeight, gap, fontSize}">
			<view class="l-nav-li" :class="{'active': modelValue == item.id}" :style="{
				color: modelValue == item.id ? activeColor : color,
				fontSize: modelValue == item.id ? activeFontSize : fontSize
				}" v-for="(item,index) in navs" :key="index" @click="onClick(item)">

				{{item[keyName]}} {{item.num || ''}}

				<view class="biao" :style="{background: biaoBackground}" :class="{'active':modelValue == item.id}"
					v-if="biao">
				</view>
			</view>
		</view>
	</view>
</template>


<style lang="scss" scoped>
	.slide {
		overflow: hidden;
		overflow-x: scroll;
		white-space: nowrap;

		/* 隐藏水平滚动条 */
		&::-webkit-scrollbar {
			height: 0;
		}
	}

	.l-nav {
		display: flex;
		align-items: center;

		&.jcsb {
			justify-content: space-between;
		}

		.l-nav-li {
			flex: 1;
			text-align: center;
			position: relative;
			transition: .3s;

			&.active {
				font-weight: bold;
			}

			.biao {
				position: absolute;
				bottom: 0;
				height: 9rpx;
				border-radius: 5rpx 5rpx 0rpx 0rpx;

				left: 50%;
				width: 0%;
				transition: .3s;

				&.active {
					left: 0;
					width: 100%;
				}
			}
		}
	}
</style>