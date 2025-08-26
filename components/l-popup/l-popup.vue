<!-- 组合式 -->
<script setup>
	import {
		ref,
		computed,
		reactive,
	} from 'vue'

	import screenli from './components/screen-li.vue'

	// 参数接收
	const props = defineProps({
		// modelValue: {
		// 	type: String,
		// 	default: '',
		// },
	})

	import {
		useConfigStore
	} from '@/stores/index.js';
	const {
		config,
	} = useConfigStore();

	// 弹窗Ref
	const popup = ref();

	// 获取种类
	const cates = computed(() => {
		return useConfigStore().cates
	})

	const cate_id = defineModel('cate_id');

	// 二级列表
	const cates_child = ref([]);
	const cate_son_id = defineModel('cate_son_id');

	// 获取年代
	const years = computed(() => {
		return useConfigStore().years
	})
	const years_id = defineModel('years_id');

	// 打开
	function open() {
		popup.value.open();
	}

	// 关闭弹窗
	function close() {
		popup.value.close();
	}

	// 点击种类
	function changeChose(list = []) {
		// 二级种类赋值
		cates_child.value = list;
		cate_son_id.value = '';
	}

	// 重置
	function changeReset() {
		cate_id.value = '';

		cates_child.value = [];
		cate_son_id.value = '';

		years_id.value = '';
		// close()
	}

	// 确定
	function changeConfirm() {
		emit('change', {
			cate_id: cate_id.value,
			cate_son_id: cate_son_id.value,
			years_id: years_id.value,
		})
		close()
	}

	// 暴露给父组件
	defineExpose({
		open,
	})

	// 回调
	const emit = defineEmits(['change'])
</script>


<template>
	<!-- 筛选框 -->
	<uni-popup ref="popup" type="bottom" background-color="#fff">
		<view class="screen-popup">

			<scroll-view scroll-y style="max-height: 50vh;">
				
			</scroll-view>

			<view class="button-view">
				<l-button type="fourthly" value="重置" borderRadius="20rpx" @change="changeReset" />
				<l-button value="确定" borderRadius="20rpx" @change="changeConfirm" />
			</view>

		</view>
	</uni-popup>
</template>


<style lang="scss" scoped>
	.screen-popup {
		padding: 20rpx 40rpx;
		background-color: white;
		// width: 1;

		.button-view {
			margin-top: 60rpx;
			display: grid;
			gap: 30rpx;
			grid-template-columns: repeat(2, 1fr);
		}
	}
</style>