<template>
	<view class="charts-box">
		<qiun-data-charts type="ring" :opts="opts" :chartData="chartData" />
	</view>
</template>

<script setup>
	import {
		ref,
		reactive,
		onMounted
	} from 'vue'

	// 参数接收
	const props = defineProps({
		list: {
			type: Array,
			default: () => {
				return [];
			},
		},
	})

	//您可以通过修改 config-ucharts.js 文件中下标为 ['word'] 的节点来配置全局默认参数，如都是默认参数，此处可以不传 opts 。实际应用过程中 opts 只需传入与全局默认参数中不一致的【某一个属性】即可实现同类型的图表显示不同的样式，达到页面简洁的需求。
	const opts = reactive({
		color: ['#7984EB', '#74D77F', '#FF6B3B', '#E5E7EB'],
		title: {
			name: '',
			color: '#000',
			fontSize: 32
		},
		subtitle: {
			name: 'Equipments',
			color: '#999',
			fontSize: 14
		},
		legend: {
			show: true,
			position: 'bottom', // 图例在底部
			itemWidth: 12,
			itemHeight: 12
		},
		ring: {
			innerRadius: 0.6, // 环形内径比例
			borderRadius: 100, // 环形扇区的圆角半径
		},
	})
	const chartData = ref({})

	onMounted(() => {
		getServerData();
	})

	function getServerData() {

		const categories = props.list.map(item => item.type);
		let data = [];
		props.list.forEach(item => {
			data.push({
				labelShow: false,
				name: item.type,
				value: item.num,
			})
		})

		//模拟从服务器获取数据时的延时
		setTimeout(() => {
			//模拟服务器返回数据，如果数据格式和标准格式不同，需自行按下面的格式拼接
			let res = {
				categories,
				series: [{
					data
				}]
			};
			chartData.value = JSON.parse(JSON.stringify(res));
		}, 500);
	}
</script>

<style scoped>
	/* 请根据实际需求修改父元素尺寸，组件自动识别宽高 */
	.charts-box {
		width: 100%;
		/* height: 518rpx; */
		height: 700rpx;
	}
</style>