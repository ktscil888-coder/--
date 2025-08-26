<!-- 组合式 -->
<script setup>
	import lFormInput from './components/l-form-input.vue'
	import lFormChose from './components/l-form-chose.vue'
	import lFormChoseRegion from './components/l-form-chose-region.vue'
	import lFormAddressChose from './components/l-form-address-chose.vue'
	import lFormDatetime from './components/l-form-datetime.vue'
	import lFormDate from './components/l-form-date.vue'

	// 参数接收
	const props = defineProps({
		form: {
			type: Array,
			default: () => {
				return []
			},
		},
		backgroundColor: {
			type: String,
			default: '#fff',
		},
		borderRadius: {
			type: String,
			default: '',
		},
		gap: {
			type: String,
			default: '',
		},
		fontSize: {
			type: String,
			default: '28rpx',
		},
		height: {
			type: String,
			default: '100rpx',
		},
		color: {
			type: String,
			default: '#999',
		},
		valueColor: {
			type: String,
			default: '#000',
		},
	})

	// Vue3.4 版本之后，我们将使用 defineModel 替代子组件中的 props 和 emit。
	// 组件中可以支持定义多个 defineModel，可以满足绑定多个双向绑定的属性
	const model = defineModel('model');

	// 反馈详情地址
	function unDetail(e) {
		emit('onAddress', e)
	}

	// 反馈
	function onGo(e) {
		emit('onGo', e)
	}

	// 回调
	const emit = defineEmits(['change', 'update:id', 'onAddress', 'onGo'])

	// 组件暴露
	defineExpose({})
</script>

<template>
	<view class="l-form" :style="{gap}">
		<view class="l-form-item" :style="{backgroundColor, borderRadius}" v-for="(item,index) in form" :key="index">

			<view class="l-form-item-main" :style="{height, fontSize}">
				<view class="name" v-if="item.name">
					<text> {{item.name}}</text>
					<text class="required" v-if="item.required">*</text>
				</view>
				<view class="l-form-item-right" :style="{fontSize, color}">
					<!-- 输入框 -->
					<template v-if="['input', 'getCode', 'view'].includes(item.type)">
						<l-form-input :type="item.type" :info="item" :inputType="item.inputType || 'text' "
							v-model="model[item.key]" :placeholder="item.placeholder"
							:maxlength="item.maxlength || 140 " @go="onGo" />
					</template>

					<!-- 选择 -->
					<template v-else-if="item.type == 'chose-api'">
						<l-form-chose v-model="model[item.key]" :range="item.range" :range-key="item.rangeKey || 'name'"
							:value="item.value || 'id'" :placeholder="item.placeholder" />
					</template>

					<!-- 二级选择 -->
					<!-- <template v-else-if="item.type == 'chose-second'">
					<l-form-chose-second v-model="model[item.key]" :range="item.range" :placeholder="item.placeholder" />
				</template> -->

					<!-- 选择地区 -->
					<template v-else-if="item.type == 'chose-region'">
						<l-form-chose-region v-model="model[item.key]" :placeholder="item.placeholder" />
					</template>

					<!-- 地图选点 -->
					<template v-else-if="item.type == 'address-chose'">
						<l-form-address-chose v-model="model[item.key]" :placeholder="item.placeholder"
							@unDetail="unDetail" />
					</template>

					<!-- 时间 年月日 时分秒 -->
					<template v-else-if="item.type == 'datetime'">
						<l-form-datetime v-model="model[item.key]" :start="item.start"
							:placeholder="item.placeholder" />
					</template>

					<!-- 时间 年月日 -->
					<template v-else-if="item.type == 'date'">
						<l-form-date v-model="model[item.key]" :placeholder="item.placeholder" />
					</template>

					<!-- 上传图片 -->
					<template v-else-if="item.type == 'upload-image'">
						<!-- 是否上传 api -->
						<shmily-drag-image api v-model="model[item.key]" :borderRadius="20" :number="item.number" />
					</template>

					<!-- 上传视频 -->
					<template v-else-if="item.type == 'upload-video'">
						<!-- 是否上传 api -->
						<shmily-drag-image video api v-model="model[item.key]" :borderRadius="20" :number="1" />
					</template>

					<!-- 评分 -->
					<template v-else-if="item.type == 'rate'">
						<view class="l-form-modelValue">
							<uni-rate size="20" v-model="model[item.key]" :margin="8" color="#ddd" />
						</view>
					</template>

					<slot name="l-form-item" v-else></slot>
				</view>
				<view v-if="item.rightText">{{item.rightText}}</view>
			</view>

			<!-- 提示 -->
			<slot name="hint"></slot>
		</view>
	</view>

	<!-- <view class="l-button" :class="[type, size]" @click="emit('change')">{{value}}</view> -->
</template>

<style lang="scss">
	.l-form {
		display: flex;
		flex-direction: column;

		.l-form-item {
			padding: 0 24rpx;

			.l-form-item-main {
				// height: 100rpx;
				display: flex;
				align-items: center;
				gap: 20rpx;

				.required {
					color: #FF0059;
				}

				.name {
					font-weight: 400;
					color: #000;
				}

				.l-form-item-right {
					flex: 1;
				}
			}
		}
	}
</style>