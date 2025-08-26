<!-- 组合式 -->
<script setup>
	
	import lCardWalletVue from './components/l-card-wallet.vue';

	// 接收参数
	// const props = 
	defineProps({

		// 背景颜色
		backgroundColor: {
			type: String,
			default: 'transparent',
		},
		borderRadius: {
			type: String,
			default: '20rpx',
		},
		type: {
			type: String,
			default: 'course',
		},
		detailPage: {
			type: Boolean,
			default: false,
		},
		buttonValue: {
			type: String,
			default: '--',
		},
		item: {
			type: Object,
			default: () => {
				return {};
			}
		},
	})

	// 回调
	function change(e) {
		emit('change', e);
	}

	// 回调
	const emit = defineEmits(['change'])
</script>

<template>

	<!-- :detailPage="detailPage" :backgroundColor="backgroundColor" :borderRadius="borderRadius" -->

	<template v-if="['wallet'].includes(type)">
		<l-card-wallet-vue :info="item" />
	</template>
	
	<template v-else-if="[''].includes(type)">
		<!-- <l-card-merchant-vue :info="item" /> -->
	</template>

</template>