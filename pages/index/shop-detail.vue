<!-- 组合式 -->
<script setup>
	import {
		ref,
		reactive, // reactive() 将使对象本身具有响应性
		computed, // 计算属性
		watch, // 侦听器
		onUnmounted // 添加页面卸载钩子
	} from "vue";

	import {
		onLoad,
		onShareAppMessage,
		onShareTimeline
	} from "@dcloudio/uni-app";

	import {
		api,
		util,
		user,
		config,
		languages,
		language,
		userUpdateKey
	} from '@/utils/public.js'
	
	import shareUtils from '@/utils/shareUtils.js';

	import {
		F1,
		F2,
		F3,
		F4,
		F5,
		F6,
		F7,
		F8,
		F9,
		F10,
		F11,
		F12,
		F13,
		F14,
		F15,
		F16,
		F17,
		F18,
		F19,
		F20,
		F21,
		F22,
		F23,
		F24,
		F25,
		F26
	} from '@/hooks/language.js'

	import chartsCard from "./cards/charts-card.vue";
	import chartsCard2 from "./cards/charts-card2.vue";
	import calendarVue from "./cards/calendar.vue";

	import assessCardVue from "./cards/assess-card.vue";
	import visitingServiceVue from "./cards/visiting-service.vue";
	import credentialVue from "./cards/credential-simple.vue";
	import dataCardVue from "./cards/data-card.vue";
	import swiperCardVue from "./cards/swiper-card.vue";

	// 页面变量
	const languageRange = reactive(languages)
	const languageText = computed(() => {
		const id = language.value;
		const obj = languageRange.find(item => item.id == id);
		return obj?.name;
	})

	const id = ref('');
	const info = ref({
		user: {},
		push: [],
		secure: [],
		baby_num: [],
		examine: [],
		type: 1,
		coll: false,
	});

	// 月嫂姓名
	const name = computed(() => {
		if (language.value == 'en') return info.value.user.name2 || '--';
		else if (language.value == 'ja') return info.value.user.name3 || '--';
		return info.value.user.name || '--';
	})
	// 经历
	const experience = computed(() => {
		if (language.value == 'en') return `${info.value.user.jy_num || '-'}Yr`;
		else if (language.value == 'ja') return `${info.value.user.jy_num || '-'}年経験`;
		return `${info.value.user.jy_num || '-'}年经验`;
	})
	// 标签
	const label = computed(() => {
		if (language.value == 'en') {
			// 英文只使用||分隔
			return info.value.user.label2 ? info.value.user.label2.split('||').filter(item => item.trim()) : [];
		} else if (language.value == 'ja') {
			// 日文只使用||分隔
			return info.value.user.label3 ? info.value.user.label3.split('||').filter(item => item.trim()) : [];
		}
		// 中文只使用||分隔
		return info.value.user.label ? info.value.user.label.split('||').filter(item => item.trim()) : [];
	})
	// 自我介绍
	const introduce = computed(() => {
		if (language.value == 'en') return info.value.user.introduce2 || '--';
		else if (language.value == 'ja') return info.value.user.introduce3 || '--';
		return info.value.user.introduce || '--';
	})
	// 自我介绍ai
	const introduce_ai = computed(() => {
		if (language.value == 'en') return info.value.user.introduce_ai2 || '--';
		else if (language.value == 'ja') return info.value.user.introduce_ai3 || '--';
		return info.value.user.introduce_ai || '--';
	})
	const timer = ref(null)
	const textContent = ref('')
	const currentIndex = ref(0)
	watch(() => introduce_ai.value, () => {
		timerFun()
	})

	function timerFun() {
		// 清除之前的定时器，防止重复创建
		if (timer.value) {
			clearInterval(timer.value);
			timer.value = null;
		}
		
		textContent.value = '';
		currentIndex.value = 0; // 重置索引
		
		if (!introduce_ai.value || !introduce_ai.value.length) return;

		// 4. 定时器：每秒执行一次
		timer.value = setInterval(() => {
			// 向容器添加当前索引对应的字符
			textContent.value += introduce_ai.value[currentIndex.value];
			// 索引递增
			currentIndex.value++;

			// 5. 当所有字符显示完毕，清除定时器
			if (currentIndex.value >= introduce_ai.value.length) {
				clearInterval(timer.value);
				timer.value = null; // 重置为null
			}
		}, 150);
	}


	// 说明
	const bbsm = computed(() => {
		if (language.value == 'en') return config.value.bbsm2 || '--';
		else if (language.value == 'ja') return config.value.bbsm3 || '--';
		return config.value.bbsm1 || '--';
	})

	// 配置
	const information = reactive([

		{
			name: '年龄：',
			en_name: 'Ag：',
			ja_name: '年齢：',

			unit: '岁',
			en_unit: '',
			ja_unit: '歳',

			key: 'age',
			en_key: 'age',
			ja_key: 'age',
		},
		{
			name: '身高：',
			unit: 'cm',
			key: 'height',

			en_name: 'Ht：',
			ja_name: '身長：',

			en_unit: 'cm',
			ja_unit: 'cm',

			en_key: 'height',
			ja_key: 'height',
		},
		{
			name: '体重：',
			unit: 'kg',
			key: 'weight',

			en_name: 'Wt：',
			ja_name: '体重：',

			en_unit: 'kg',
			ja_unit: 'kg',

			en_key: 'weight',
			ja_key: 'weight',
		},
		{
			name: '籍贯：',
			en_name: 'Or：',
			ja_name: '出身：',

			unit: '',
			en_unit: '',
			ja_unit: '',

			key: 'jiguan',
			en_key: 'jiguan2',
			ja_key: 'jiguan3',
		},
		{
			name: '星座：',
			en_name: 'Sg：',
			ja_name: '星座：',

			unit: '',
			en_unit: '',
			ja_unit: '',

			key: 'xingzuo',
			en_key: 'xingzuo2',
			ja_key: 'xingzuo3',
		},
		{
			name: '文化：',
			en_name: 'Ed：',
			ja_name: '学歴：',

			unit: '',
			en_unit: '',
			ja_unit: '',

			key: 'xueli',
			en_key: 'xueli2',
			ja_key: 'xueli3',
		},
		{
			name: '婚姻：',
			en_name: 'Mr：',
			ja_name: '婚状：',

			unit: '',
			en_unit: '',
			ja_unit: '',

			key: 'hunyin',
			en_key: 'hunyin2',
			ja_key: 'hunyin3',
		},
		{
			name: '语言：',
			en_name: 'Lg：',
			ja_name: '言語：',

			unit: '',
			en_unit: '',
			ja_unit: '',

			key: 'yuyan',
			en_key: 'yuyan2',
			ja_key: 'yuyan3',
		},
		{
			name: '驾照：',
			en_name: 'DL：',
			ja_name: '免許：',

			unit: '',
			en_unit: '',
			ja_unit: '',

			key: 'jiazhao',
			en_key: 'jiazhao2',
			ja_key: 'jiazhao3',
		},
	])
	const information_name = computed(() => {
		if (language.value == 'en') return `en_name`;
		else if (language.value == 'ja') return `ja_name`;
		return `name`;
	})
	const information_key = computed(() => {
		if (language.value == 'en') return `en_key`;
		else if (language.value == 'ja') return `ja_key`;
		return `key`;
	})
	const information_unit = computed(() => {
		if (language.value == 'en') return `en_unit`;
		else if (language.value == 'ja') return `ja_unit`;
		return `unit`;
	})

	// 月子餐标签
	const eat = computed(() => {
		if (language.value == 'en') {
			// 英文只使用||分隔
			return info.value.user.eat2 ? info.value.user.eat2.split('||').filter(item => item.trim()) : [];
		} else if (language.value == 'ja') {
			// 日文只使用||分隔
			return info.value.user.eat3 ? info.value.user.eat3.split('||').filter(item => item.trim()) : [];
		}
		// 中文只使用||分隔
		return info.value.user.eat ? info.value.user.eat.split('||').filter(item => item.trim()) : [];
	})
	// 累计照顾宝宝数量
	const number = computed(() => {
		const arr = info.value.baby_num || []
		return arr.reduce((total, item) => total + item.num, 0);
	})

	// 加载完毕
	onLoad(async (e) => {
		id.value = e.id;
		if (e.mine) {
			uni.setNavigationBarTitle({
				title: '我的简历'
			})
		}
		init();
	})

	// 分享给好友
	onShareAppMessage((res) => {
		const shareConfig = shareUtils.getYuesaoShareConfig(info.value.user);
		return shareUtils.onShareAppMessage(shareConfig);
	});

	// 分享朋友圈
	onShareTimeline((res) => {
		const shareConfig = shareUtils.getYuesaoShareConfig(info.value.user);
		return shareUtils.onShareTimeline(shareConfig);
	});

	// 页面卸载时清理定时器
	onUnmounted(() => {
		if (timer.value) {
			clearInterval(timer.value);
			timer.value = null;
		}
		// 清理工具提示定时器
		if (tooltipTimeout) {
			clearTimeout(tooltipTimeout);
			tooltipTimeout = null;
		}
	})

	// 初始化
	async function init() {
		let res = await api.index.yuesao_detail(id.value)
		
		res.secure1 = res.secure.filter(item => item.type == 1)
		res.secure2 = res.secure.filter(item => item.type == 2)
		res.secure3 = res.secure.filter(item => item.type == 3)

		// 视频/图片处理
		let arr = [];
		if (res.user.video_url?.length) {
			res.user.video_url.forEach(file => {
				arr.push({
					type: 2,
					file,
				})
			})
		}
		if (res.user.images_url?.length) {
			res.user.images_url.forEach(file => {
				arr.push({
					type: 1,
					file,
				})
			})
		}
		res.banner = arr;
		info.value = res;
	}

	// 选择语言回调
	function onLanguage(e) {
		const index = e.detail.value;
		userUpdateKey('language', languageRange[index].id);
	}

	// 收藏
	async function onColl() {
		const login = await util.GoLogin()
		if (!login) return;

		// 收藏
		await api.user.coll(id.value);
		init();
	}

	// 查看电话
	async function onView() {
		const login = await util.GoLogin()
		if (!login) return;

		const {
			phone,
			pay_phone
		} = info.value.user;

		// 1 已购买 1 未购买
		if (pay_phone == 1) {
			// 拨打电话
			util.makePhoneCall(phone)
			return;
		}

		// 下单
		const res = await api.user.add_order2(id.value);

		// 支付
		await api.pay.order_pay(res.order_no, () => {
			init();
			util.to('/pages/shopping/paySuccess', {
				phone,
			})
		})
	}

	// 工具提示相关响应式数据
	const tooltip = reactive({
		show: false,
		text: '',
		x: 0,
		y: 0
	});
	
	let tooltipTimeout = null;

	// 判断是否需要显示工具提示
	function needTooltip(text) {
		if (!text) return false;
		const hasAsian = /[\u4e00-\u9fff\u3040-\u309f\u30a0-\u30ff]/.test(text);
		const threshold = hasAsian ? 4 : 8;
		return text.length > threshold;
	}

	// 显示工具提示
	function showTooltip(event, text) {
		if (!needTooltip(text)) return;
		
		if (tooltipTimeout) {
			clearTimeout(tooltipTimeout);
		}
		
		tooltipTimeout = setTimeout(() => {
			tooltip.text = text;
			tooltip.show = true;
		}, 500);
	}

	// 隐藏工具提示
	function hideTooltip() {
		if (tooltipTimeout) {
			clearTimeout(tooltipTimeout);
			tooltipTimeout = null;
		}
		tooltip.show = false;
	}

	// 移动端触摸事件
	function onTagTouchStart(event, text) {
		if (!needTooltip(text)) return;
		
		tooltipTimeout = setTimeout(() => {
			tooltip.text = text;
			tooltip.show = true;
		}, 800);
	}

	function onTagTouchEnd() {
		if (tooltipTimeout) {
			clearTimeout(tooltipTimeout);
			tooltipTimeout = null;
		}
	}

	function onTagTap(event, text) {
		if (!needTooltip(text)) return;
		
		if (tooltip.show) {
			tooltip.show = false;
		} else {
			tooltip.text = text;
			tooltip.show = true;
			setTimeout(() => {
				tooltip.show = false;
			}, 3000);
		}
	}
</script>

<template>
	<!-- 状态栏 -->
	<view class="top">
		<l-banner :muted="false" :list="info.banner" height="422rpx" borderRadius="0" backgroundColor="#eee"
			v-if="info.banner" />
		<picker class="language" mode="selector" :range="languageRange" range-key="name" @change="onLanguage">
			<view>{{languageText}}</view>
		</picker>
		<view class="recommend-top" :class="{'theme2' : info.user.template == 2, 'english-spacing': language == 'en'}">
			<view class="left-img">
				<image src="/static/recommend-back1.png" v-if="info.user.template == 2" />
				<image src="/static/recommend-back2.png" v-else />
			</view>

			<view class="left-li">
				<image src="/static/recommend-icon1.png" class="recommend-icon" v-if="info.user.template == 2" />
				<image src="/static/recommend-icon.png" class="recommend-icon" v-else />
				<view>{{ F1 }}</view>
			</view>

			<!-- 认证标签统一显示在头部区域 -->
			<view class="li">
				<uni-icons type="checkbox-filled" :color=" info.user.tijian == 1 ? '#FE76A2' : '#CECECE' "
					size="16" />
				<view>{{ F2 }}</view>
			</view>
			<view class="li">
				<uni-icons type="checkbox-filled" :color=" info.user.beidiao == 1 ? '#FE76A2' : '#CECECE' "
					size="16" />
				<view>{{ F3 }}</view>
			</view>
			<view class="li">
				<uni-icons type="checkbox-filled" :color=" info.user.baoxian == 1 ? '#FE76A2' : '#CECECE' "
					size="16" />
				<view>{{ F4 }}</view>
			</view>
			<view class="li">
				<uni-icons type="checkbox-filled" :color=" info.user.kaohe == 1 ? '#FE76A2' : '#CECECE' "
					size="16" />
				<view>{{ F5 }}</view>
			</view>
		</view>
	</view>

	<!-- 头部 -->
	<view class="app-main">
		<view class="app-card-list">

			<!-- 月嫂信息 -->
			<view class="info" :class="{'theme2' : info.user.template == 2}">
				<view class="title-box">
					<view class="name-box">
						<view class="name"> {{ name }} </view>
						<image src="/static/sex1.png" class="sex" v-if="info.user.gender == 1" />
						<image src="/static/sex0.png" class="sex" v-else />
						<view class="experience"> {{ experience }} </view>
					</view>
					<!-- info.coll = !info.coll -->
					<view class="coll-box" @click="onColl">
						<uni-icons type="star-filled" :color=" info.user.is_coll == 1 ? '#FFC84A' : '#DBDBDB' "
							size="16" />
						{{info.user.is_coll == 1 ? '' : ''}}{{F26}}
					</view>
				</view>

				<!-- :class="{'grid-2': language != 'cn'}" -->
				<view class="information">
					<view class="information-item thd" v-for="(item,index) in information" :key="index">
						{{item[information_name]}}{{info.user[item[information_key]] || '--' }}{{item[information_unit] || ''}}
					</view>
				</view>

			</view>

			<!-- 技能标签 -->
			<view class="tags-box" :class="{'theme2' : info.user.template == 2}" v-if="label.length">
				<l-title type="second" size="big" :title="F11" />
				<view class="tags" :class="{'theme2' : info.user.template == 2}">
					<view 
						class="tag" 
						v-for="(tag,index) in label.slice(0, 8)" 
						:key="index"
						@mouseenter="showTooltip($event, tag)"
						@mouseleave="hideTooltip"
						@touchstart="onTagTouchStart($event, tag)"
						@touchend="onTagTouchEnd"
						@tap="onTagTap($event, tag)"
					>
						{{tag}}
					</view>
				</view>
			</view>

		</view>
	</view>

	<!-- 考核过程 -->
	<template v-if="info.examine.length">
		<view class="card" :class="{'theme2 back2' : info.user.template == 2}">
			<l-title type="second" size="big" :title="F7" more :more-text="F19" rightIcon
				@more="util.to('/pages/index/shop-data', {id, tabi: 1})" />
			<view class="no_data" v-if="!info.examine.length">暂无考核过程</view>
			<assess-card-vue one two :list="info.examine" />
		</view>
	</template>

	<!-- 自我介绍/AI综合印象 -->
	<view class="interval"></view>
	<view class="card" v-if="info.user.template != 2">
		<l-title type="second" size="big" :title="F6" />
		<view class="introduce">
			{{ introduce }}
			<!-- {{ introduce_ai }} -->
		</view>
	</view>
	<view class="card" :class="{'theme2 back' : info.user.template == 2}" v-else>
		<l-title type="second" size="big" :title="F24" more :more-text="F25" />
		<view class="introduce">
			<!-- {{ introduce_ai }} -->
			{{ textContent || '--' }}
		</view>
	</view>

	<!-- 月子餐擅长种类 -->
	<view class="interval"></view>
	<view class="card" :class="{'theme2' : info.user.template == 2}">
		<l-title type="second" size="big" :title="F8" />
		<template v-if="eat.length">
			<charts-card :list="eat" />
		</template>
		<view v-else class="no_data">暂无月子餐数据</view>
	</view>

	<!-- 照顾宝宝数量，累计58个 -->
	<view class="interval"></view>
	<view class="card" :class="{'theme2' : info.user.template == 2}">
		<!-- ${number}`-->
		<l-title type="second" size="big" :title="`${F9}： ${info.user.baby_num}`" />
		<charts-card2 :list="info.baby_num" v-if="info.baby_num.length" />
		<view class="shuoming">
			{{F10}}:<br />
			{{ bbsm }}
		</view>
	</view>

	<!-- 上门实拍 -->
	<view class="interval"></view>
	<view class="card" :class="{'theme2 back3' : info.user.template == 2}">
		<l-title type="second" size="big" :title="F12" more :more-text="F19" rightIcon
			@more="util.to('/pages/index/shop-data', {id, tabi: 2})" />
		<visiting-service-vue :list="info.image" />
	</view>

	<!-- 安全资料 -->
	<view class="interval"></view>
	<view class="card" :class="{'theme2' : info.user.template == 2}">
		<l-title type="second" size="big" :title="F13" />
		<view class="data-card">
			<view class="data-card-li">
				<data-card-vue :title="F22" :list="info.secure2" :time="info.user.time2" />
			</view>
			<view class="data-card-li">
				<data-card-vue :title="F20" :list="info.secure1" :time="info.user.time1" />
			</view>
			<view class="data-card-li">
				<data-card-vue :title="F21" :list="info.secure3" :time="info.user.time3" />
			</view>
		</view>
	</view>

	<!-- 资质证书 -->
	<view class="interval"></view>
	<view class="card" :class="{'theme2' : info.user.template == 2}">
		<l-title type="second" size="big" :title="F14" more :more-text="F19" rightIcon
			@more="util.to('/pages/index/shop-data', {id, navi: 3})" />
		<credential-vue :list="info.certificate" />
	</view>

	<!-- 服务档期 -->
	<view class="interval"></view>
	<view class="card" :class="{'theme2' : info.user.template == 2}">
		<l-title type="second" size="big" :title="F15" />
		<calendar-vue :list="info.service" />
	</view>

	<!-- 客户推荐 -->
	<view class="interval"></view>
	<view class="card" :class="{'theme2' : info.user.template == 2}">
		<l-title type="second" size="big" :title="F16" more :more-text="F19" rightIcon
			@more="util.to('/pages/index/shop-data', {id, navi: 1, tabi: 3, })" />
		<swiper-card-vue :list="info.push" />
	</view>

	<!-- 联系方式 -->
	<template v-if="info.user.phone">
		<view class="interval"></view>
		<view class="card" :class="{'theme2' : info.user.template == 2}">
			<l-title type="second" size="big" :title="F17" />
			<l-button size="normal-85" :value="info.user.phone" @change="onView" v-if="info.user.pay_phone == 1" />
			<l-button size="normal-85" :value="F18(config.yuesao_price)" @change="onView" v-else />
		</view>
	</template>

	<!-- 底部 -->
	<view class="bottom"></view>

	<!-- 工具提示 -->
	<view v-if="tooltip.show" class="skill-tag-tooltip">
		<view class="tooltip-content">{{ tooltip.text }}</view>
		<view class="tooltip-arrow"></view>
	</view>
</template>

<style lang="scss">
	page {
		// background-color: white;
		background-color: #F6F6F6;
	}

	.recommend {
		margin-top: 20rpx;
		display: flex;
		align-items: center;
		flex-wrap: wrap;
		gap: 30rpx;

		.li {
			display: flex;
			align-items: center;
			font-size: 30rpx;
			color: #2D2D2D;
			gap: 10rpx;
		}
	}

	.top {
		position: relative;

		.language {
			position: absolute;
			top: 30rpx;
			right: 30rpx;
			z-index: 10;

			padding: 0 31rpx;
			height: 60rpx;
			line-height: 60rpx;
			background: white;
			border-radius: 10rpx;

			font-size: 28rpx;
			color: #BCBCBC;
		}

		.recommend-top {
			position: absolute;
			bottom: 0;
			height: 85rpx;
			background: #F5E5E7;
			border-radius: 0rpx 20rpx 0rpx 0rpx;
			position: relative;
			padding-right: 14rpx;
			display: flex;
			align-items: center;
			justify-content: flex-end;
			gap: 40rpx;

			&.theme2 {
				margin: 30rpx;
				margin-top: 50rpx;
				margin-bottom: 0;
				gap: 25rpx;

				.left-li {
					color: white;
					gap: 8rpx;
				}
			}

			&.english-spacing {
				gap: 60rpx !important; /* 调整英文模式间距，让标签更紧凑 */
				padding-right: 30rpx; /* 调整右边距让整体更靠左 */
			}

			.left-img {
				width: 324rpx;
				height: 105.35rpx;
				bottom: 0;
				left: 0;
				position: absolute;
				z-index: 2;
			}

			.left-li {
				height: 87.59rpx;
				bottom: 0;
				left: 0;
				position: absolute;
				z-index: 3;
				display: flex;
				align-items: center;
				gap: 11rpx;
				padding-left: 30rpx;
				color: #2D2D2D;
				font-size: 36rpx;

				.recommend-icon {
					width: 36.2rpx;
					height: 35.9rpx;
				}
			}

			.li {
				display: flex;
				align-items: center;
				font-size: 26rpx;
				color: #2D2D2D;
				gap: 5rpx;
			}
		}
	}

	.app-main {
		margin: 0;

		.app-card-list {
			margin-top: 0;
			padding-bottom: 30rpx;

			.info {
				background-color: white;
				padding: 27rpx 30rpx;

				&.theme2 {
					margin: 0 30rpx;
					padding: 27rpx 20rpx;
					padding-bottom: 30rpx;
					border-radius: 0rpx 0rpx 20rpx 20rpx;
					box-shadow: 0rpx 0rpx 6rpx 1rpx rgba(0, 0, 0, 0.16);
				}
			}

			.title-box {
				display: flex;
				align-items: center;
				justify-content: space-between;
				padding-bottom: 25rpx;

				.name-box {
					display: flex;
					align-items: center;
					gap: 25rpx;

					.name {
						font-weight: bold;
						font-size: 40rpx;
						color: #222222;
					}

					.sex {
						width: 20.19rpx;
						height: 34.49rpx;
					}

					.experience {
						margin-left: 5rpx;
						line-height: 40rpx;
						padding: 0 10rpx;
						background: #FE75A2;
						border-radius: 6rpx;
						font-size: 22rpx;
						color: #FFFFFF;
					}
				}

				.coll-box {
					width: 128rpx;
					height: 50rpx;
					background: #FEFADC;
					border-radius: 26rpx 26rpx 26rpx 26rpx;
					display: flex;
					align-items: center;
					justify-content: center;
					gap: 5rpx;

					font-size: 24rpx;
					color: #EEB21B;
				}
			}

			.information {
				display: grid;
				gap: 20rpx;
				grid-template-columns: repeat(3, 1fr);

				&.grid-2 {
					grid-template-columns: repeat(2, 1fr);
				}

				.information-item {
					font-size: 30rpx;
					color: #222222;
					// line-height: 60rpx;
				}
			}

			.tags-box {
				background-color: white;
				padding: 0 30rpx 30rpx 30rpx;

				&.theme2 {
					margin: 0 30rpx;
					border-radius: 20rpx;
					box-shadow: 0rpx 0rpx 6rpx 1rpx rgba(0, 0, 0, 0.16);

					.tag:nth-child(4n + 1) {
						color: #759F19;
						background: #C8E87E;
						border-color: #C8E87E;
					}

					.tag:nth-child(4n + 2) {
						color: #1F7972;
						background: #81C7C2;
						border-color: #81C7C2;
					}

					.tag:nth-child(4n + 3) {
						color: #CB7926;
						background: #FEBE81;
						border-color: #FEBE81;
					}

					.tag:nth-child(4n + 4) {
						color: #FE76A2;
						background: #FED8E1;
						border-color: #FED8E1;
					}
				}

				.tags {
					// margin-top: 10rpx;
					// display: flex;
					// align-items: center;
					// flex-wrap: wrap;
					display: grid;
					gap: 20rpx 15rpx;
					grid-template-columns: repeat(4, 1fr);
					color: #FE76A2;
					line-height: 50rpx;
					font-size: 26rpx;

					.tag {
						// padding: 0 30rpx;
						border-radius: 30rpx;
						border: 1rpx solid #FE76A2;
						text-align: center;
						word-break: break-all;
						overflow: hidden;
						text-overflow: ellipsis;
						white-space: nowrap;
						padding: 0 5rpx;
					}
				}
			}

		}
	}

	.interval {
		height: 26rpx;
		background: #F6F6F6;
	}

	.card {
		background-color: white;
		padding: 0 30rpx 30rpx 30rpx;

		&.theme2 {
			margin: 0 30rpx;
			padding: 0 20rpx;
			padding-bottom: 32rpx;
			border-radius: 20rpx;
			box-shadow: 0rpx 0rpx 6rpx 1rpx rgba(0, 0, 0, 0.16);
		}

		&.back {
			background: linear-gradient(180deg, #FFEFF5 0%, #FFFBFC 43%, #FFFFFF 100%);
		}

		&.back2 {
			background: linear-gradient(180deg, #FFF9EF 0%, #FFFBFC 43%, #FFFFFF 100%);
		}

		&.back3 {
			background: linear-gradient(180deg, #EFFDFF 0%, #FFFBFC 43%, #FFFFFF 100%);
		}

		.data-card {

			.data-card-li:nth-child(1) {
				.theme2 {
					background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(254, 255, 238, 0.85) 100%);
					border: 1rpx solid rgba(249, 224, 98, 0.3);
					box-shadow: 
						0rpx 8rpx 32rpx rgba(249, 224, 98, 0.08),
						0rpx 2rpx 8rpx rgba(0, 0, 0, 0.05),
						inset 0rpx 1rpx 0rpx rgba(255, 255, 255, 0.6);
				}
			}

			.data-card-li:nth-child(2) {
				.theme2 {
					background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(238, 248, 255, 0.85) 100%);
					border: 1rpx solid rgba(162, 225, 246, 0.3);
					box-shadow: 
						0rpx 8rpx 32rpx rgba(162, 225, 246, 0.08),
						0rpx 2rpx 8rpx rgba(0, 0, 0, 0.05),
						inset 0rpx 1rpx 0rpx rgba(255, 255, 255, 0.6);
				}
			}

			.data-card-li:nth-child(3) {
				.ziliao-box {
					margin-bottom: 0;
				}

				.theme2 {
					background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 243, 247, 0.85) 100%);
					border: 1rpx solid rgba(246, 162, 182, 0.3);
					box-shadow: 
						0rpx 8rpx 32rpx rgba(246, 162, 182, 0.08),
						0rpx 2rpx 8rpx rgba(0, 0, 0, 0.05),
						inset 0rpx 1rpx 0rpx rgba(255, 255, 255, 0.6);
				}
			}
		}

		.introduce {
			font-size: 28rpx;
			color: #222222;
			line-height: 55rpx;
		}

		.shuoming {
			/* 关键样式：让换行符生效 */
			white-space: pre-line;
			margin: 0 100rpx;
			font-size: 22rpx;
			color: #ACACAC;
			line-height: 31rpx;
		}

		.no_data {
			text-align: center;
			padding: 40rpx 0;
			font-size: 28rpx;
			color: #999999;
		}

		.b {
			border-bottom: 1px solid #F4F4F4;
		}
	}


	.bottom {
		height: 50rpx;
	}

	// 工具提示样式
	.skill-tag-tooltip {
		position: fixed;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		z-index: 10000;
		transition: all 0.3s ease;
		pointer-events: none;

		.tooltip-content {
			background: rgba(0, 0, 0, 0.85);
			color: white;
			padding: 16rpx 24rpx;
			border-radius: 12rpx;
			font-size: 24rpx;
			line-height: 1.5;
			max-width: 500rpx;
			min-width: 120rpx;
			text-align: center;
			box-shadow: 0 6rpx 20rpx rgba(0, 0, 0, 0.3);
			white-space: normal;
			word-wrap: break-word;
			word-break: break-word;
			overflow-wrap: break-word;
		}

		.tooltip-arrow {
			position: absolute;
			top: 100%;
			left: 50%;
			transform: translateX(-50%);
			width: 0;
			height: 0;
			border-left: 10rpx solid transparent;
			border-right: 10rpx solid transparent;
			border-top: 10rpx solid rgba(0, 0, 0, 0.85);
		}
	}
</style>