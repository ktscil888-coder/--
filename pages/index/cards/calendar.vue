<!-- 组合式 -->
<script setup>
	import {
		ref,
		watch,
		computed,
		onMounted,
	} from 'vue';

	import {
		api,
		util,
		tools,
	} from '@/utils/public.js'

	// 参数接收
	const props = defineProps({
		list: {
			type: Array,
			default: () => {
				return []
			},
		}
	})

	// 获取的
	const info = ref({});
	const date = ref([]);

	// 监听
	watch(() => props.list, (n) => {
		date.value = [];
		if (!n) return;
		n.forEach(item => {
			// 定义起始日期和结束日期
			const startDate = new Date(item.start_time_text);
			const endDate = new Date(item.end_time_text);

			// 复制起始日期，避免修改原对象
			let currentDate = new Date(startDate);

			// 循环获取范围内的所有日期
			while (currentDate <= endDate) {
				const year = currentDate.getFullYear();
				const month = String(currentDate.getMonth() + 1).padStart(2, '0'); // 月份从0开始，需+1，不足2位补0
				const day = String(currentDate.getDate()).padStart(2, '0'); // 日期不足2位补0
				date.value.push(`${year}-${month}-${day}`);
				// 日期加1天
				currentDate.setDate(currentDate.getDate() + 1);
			}
			date.value = [...new Set(date.value)]
		})
	})

	// 月份
	// const month = computed(() => {
	// 	const arr = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '十一', '十二']
	// 	const num = tools.getMYD('month');
	// 	return arr[num - 1]
	// })

	// 渲染
	onMounted(async () => {
		getMonthInfo();
	})

	// 获取当前月份多少天，并且第一天是周几
	function getMonthInfo(type = '') {
		const now = new Date();

		let year = info.value.year || 0;
		let month = info.value.month || 0

		// 减
		if (type == '-') {
			if (month - 1 < 0) {
				year--;
				month = 12;
			} else {
				month--;
			}
		}

		// 加
		else if (type == '+') {
			if (month + 1 > 11) {
				year++;
				month = 0;
			} else {
				month++
			}
		}

		// 获取当前
		else {
			month = now.getMonth(); // 注意：JavaScript的月份是从0开始的（0-11）
			year = now.getFullYear();
		}

		info.value = {
			year,
			month,
			day: new Date(year, month + 1, 0).getDate(), // 获取当前月份的总天数（通过获取下一个月的第0天来实现）
			week: new Date(year, month, 1).getDay(), // 获取当前月份第一天是星期几（0-6，0表示星期日）
		};
	}

	// 是否展示
	function onView(day) {
		day = day < 10 ? `0${day}` : day;
		const month = info.value.month < 9 ? `0${info.value.month+1}` : info.value.month + 1;
		const time = `${info.value.year}-${month}-${day}`
		return date.value.includes(time);
	}

	// 回调
	const emit = defineEmits(['change'])
</script>


<template>
	<view class="l-card-course" v-if="info.day">
		<view class="title-box">
			<uni-icons type="left" color="#fff" @click="getMonthInfo('-')" />
			{{info.year||'--'}}年{{info.month+1||'--'}}月
			<uni-icons type="right" color="#fff" @click="getMonthInfo('+')" />
		</view>
		<view class="week-box">
			<text>日</text>
			<text>一</text>
			<text>二</text>
			<text>三</text>
			<text>四</text>
			<text>五</text>
			<text>六</text>
		</view>
		<view class="day-box">
			<view class="day-item" v-for="(item,index) in info.week" :key="index"></view>
			<view class="day-item" v-for="(day,index) in info.day" :key="index">
				<view class="item" :class="{'available': onView(day), 'busy': !onView(day)}">
					<image src="/static/kong.png" v-if="onView(day)" />
					<image src="/static/man.png" v-else />
					<view class="day">{{index+1}}</view>
				</view>
			</view>
		</view>
	</view>
	<view class="no_data" v-else>暂无服务档期</view>
</template>


<style lang="scss" scoped>
	.l-card-course {
		background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 248, 250, 0.85) 100%);
		backdrop-filter: blur(20rpx);
		-webkit-backdrop-filter: blur(20rpx);
		border: 1rpx solid rgba(254, 118, 162, 0.15);
		box-shadow: 
			0rpx 8rpx 32rpx rgba(254, 118, 162, 0.08),
			0rpx 2rpx 8rpx rgba(0, 0, 0, 0.05),
			inset 0rpx 1rpx 0rpx rgba(255, 255, 255, 0.6);
		border-radius: 20rpx;
		padding: 24rpx;
		position: relative;
		overflow: hidden;
		
		&::before {
			content: '';
			position: absolute;
			top: 0;
			left: 0;
			right: 0;
			height: 1rpx;
			background: linear-gradient(90deg, transparent 0%, rgba(254, 118, 162, 0.3) 50%, transparent 100%);
		}

		.title-box {
			margin: 0 auto;
			width: 296rpx;
			height: 59rpx;
			background: linear-gradient(135deg, rgba(254, 118, 162, 0.95) 0%, rgba(255, 154, 193, 0.9) 100%);
			backdrop-filter: blur(15rpx);
			-webkit-backdrop-filter: blur(15rpx);
			border: 1rpx solid rgba(255, 255, 255, 0.2);
			box-shadow: 
				0rpx 6rpx 24rpx rgba(254, 118, 162, 0.15),
				0rpx 2rpx 6rpx rgba(0, 0, 0, 0.08),
				inset 0rpx 1rpx 0rpx rgba(255, 255, 255, 0.3);
			border-radius: 16rpx;
			padding: 0 20rpx;
			position: relative;
			transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);

			display: flex;
			align-items: center;
			justify-content: space-between;

			font-weight: 600;
			font-size: 30rpx;
			color: #FFFFFF;
			text-shadow: 0rpx 1rpx 2rpx rgba(0, 0, 0, 0.1);
			
			&::before {
				content: '';
				position: absolute;
				top: 0;
				left: 0;
				right: 0;
				height: 1rpx;
				background: linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.4) 50%, transparent 100%);
			}
			
			&:active {
				transform: translateY(-1rpx) scale(0.98);
				box-shadow: 
					0rpx 8rpx 28rpx rgba(254, 118, 162, 0.2),
					0rpx 3rpx 8rpx rgba(0, 0, 0, 0.1),
					inset 0rpx 1rpx 0rpx rgba(255, 255, 255, 0.4);
			}
		}

		.week-box {
			padding: 0 10rpx;
			margin-top: 28rpx;
			line-height: 53rpx;
			background: linear-gradient(135deg, rgba(255, 255, 255, 0.6) 0%, rgba(255, 248, 250, 0.4) 100%);
			backdrop-filter: blur(10rpx);
			-webkit-backdrop-filter: blur(10rpx);
			border: 1rpx solid rgba(254, 118, 162, 0.08);
			border-radius: 16rpx;
			font-size: 28rpx;
			color: rgba(96, 98, 102, 0.8);
			font-weight: 500;
			text-align: center;
			display: grid;
			grid-template-columns: repeat(7, 1fr);
			position: relative;
			
			&::before {
				content: '';
				position: absolute;
				top: 0;
				left: 0;
				right: 0;
				height: 1rpx;
				background: linear-gradient(90deg, transparent 0%, rgba(254, 118, 162, 0.15) 50%, transparent 100%);
			}

			text {
				text-shadow: 0rpx 1rpx 2rpx rgba(0, 0, 0, 0.02);
			}
		}

		.day-box {
			margin: 0 10rpx;
			margin-top: 20rpx;
			display: grid;
			gap: 8rpx;
			grid-template-columns: repeat(7, 1fr);

			.day-item {
				overflow: hidden;
				font-size: 28rpx;
				color: rgba(96, 98, 102, 0.8);
				display: flex;
				flex-direction: column;
				align-items: center;
				justify-content: center;

				.item {
					text-align: center;
					width: 88rpx;
					height: 88rpx;
					line-height: 88rpx;
					border-radius: 12rpx;
					position: relative;
					background: linear-gradient(135deg, rgba(255, 255, 255, 0.7) 0%, rgba(255, 248, 250, 0.5) 100%);
					backdrop-filter: blur(8rpx);
					-webkit-backdrop-filter: blur(8rpx);
					border: 1rpx solid rgba(254, 118, 162, 0.1);
					transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
					
					&::before {
						content: '';
						position: absolute;
						top: 0;
						left: 0;
						right: 0;
						height: 1rpx;
						background: linear-gradient(90deg, transparent 0%, rgba(254, 118, 162, 0.15) 50%, transparent 100%);
						border-radius: 12rpx 12rpx 0 0;
					}

					image {
						width: 100%;
						height: 100%;
						object-fit: cover;
						border-radius: 11rpx;
						opacity: 0.8;
						transition: all 0.3s ease;
					}

					.day {
						position: absolute;
						inset: 0;
						z-index: 2;
						color: #2D2D2D;
						font-weight: 500;
						text-shadow: 0rpx 1rpx 2rpx rgba(255, 255, 255, 0.8);
						line-height: 88rpx;
					}
					
					&:active {
						transform: translateY(-1rpx) scale(0.95);
						background: linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(255, 248, 250, 0.7) 100%);
						box-shadow: 0rpx 4rpx 12rpx rgba(254, 118, 162, 0.08);
					}
					
					&.available {
						background: linear-gradient(135deg, rgba(255, 255, 255, 0.85) 0%, rgba(240, 253, 244, 0.7) 100%);
						border-color: rgba(72, 187, 120, 0.2);
						
						&::before {
							background: linear-gradient(90deg, transparent 0%, rgba(72, 187, 120, 0.15) 50%, transparent 100%);
						}
						
						.day {
							color: rgba(22, 101, 52, 0.8);
							font-weight: 500;
						}
					}
					
					&.busy {
						background: linear-gradient(135deg, rgba(255, 255, 255, 0.75) 0%, rgba(255, 248, 250, 0.6) 100%);
						border-color: rgba(254, 118, 162, 0.2);
						
						&::before {
							background: linear-gradient(90deg, transparent 0%, rgba(254, 118, 162, 0.15) 50%, transparent 100%);
						}
						
						.day {
							color: #2D2D2D;
							font-weight: 500;
						}
					}
				}
			}
		}
	}

	.no_data {
		text-align: center;
		padding: 60rpx 0;
		font-size: 28rpx;
		color: rgba(154, 154, 154, 0.8);
		background: linear-gradient(135deg, rgba(255, 255, 255, 0.6) 0%, rgba(255, 248, 250, 0.4) 100%);
		backdrop-filter: blur(10rpx);
		-webkit-backdrop-filter: blur(10rpx);
		border: 1rpx solid rgba(254, 118, 162, 0.1);
		border-radius: 16rpx;
		position: relative;
		
		&::before {
			content: '';
			position: absolute;
			top: 0;
			left: 0;
			right: 0;
			height: 1rpx;
			background: linear-gradient(90deg, transparent 0%, rgba(254, 118, 162, 0.15) 50%, transparent 100%);
		}
	}
</style>