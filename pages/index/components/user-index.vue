<!-- 组合式 -->
<script setup>
	import {
		ref,
		reactive, // reactive() 将使对象本身具有响应性
		computed, // 计算属性
		watch, // 侦听器
		onMounted
	} from "vue";

	import {
		// onLoad,
		onReachBottom,
	} from "@dcloudio/uni-app";

	import {
		api,
		util,
	} from '@/utils/public.js'

	// 组件
	import lCardShop from '@/components/l-card/components/l-card-shop.vue';
	import lCardShop1 from '@/components/l-card/components/l-card-shop1.vue';

	// 页面变量
	const banner = ref([]); // 轮播
	const push = ref([]); // 推荐
	const refreshSeed = ref(0); // 刷新种子，用于千人千面
	const pages = reactive({
		api_data: {
			page: 1,
			count: 10,

			province: '',
			city: '',
			area: '',
			age: '',

			min: 1,
			max: 100,
			refresh_seed: 0, // 添加刷新种子参数
		},
		list: [],
		total: 0,
	})
	const address = computed(() => {
		const {
			province,
			city,
			area
		} = pages.api_data
		if (province && province !== '不限') return province;
		return '地区'
	})
	const age = computed(() => {
		const {
			min,
			max
		} = pages.api_data
		// 如果是初始状态或选择了"不限"(min=1, max=100)，显示"年龄"
		if (min === 1 && max === 100) return '年龄';
		// 如果有具体的年龄范围
		if (min && max != 100) return `${min}-${max}`;
		else if (min && min !== 1) return `${min}以上`;
		return '年龄'
	})

	// 分页
	import {
		getCard
	} from '@/hooks/usePaging.js'

	// 加载完毕
	onMounted(async () => {
		// 首页轮播、推荐
		const res = await api.index.getIndex();
		banner.value = res.banner || [];
		push.value = res.push || [];
		init();
	})

	// 底部
	onReachBottom(() => {
		init('bottom')
	})

	// 初始化
	async function init(type = 'init') {
		// 更新刷新种子到API参数中
		pages.api_data.refresh_seed = refreshSeed.value;
		
		getCard({
			type,
			params: pages,
			Fun: api.index.yuesao_list,
		})
	}
	
	// 换一批（重新排序）
	function refreshList() {
		refreshSeed.value = Date.now(); // 使用当前时间戳作为新种子
		pages.api_data.page = 1; // 重置到第一页
		pages.list = []; // 清空现有列表
		init(); // 重新加载
	}

	// 搜索
	function onSearch() {
		util.to('/pages/class/shop-list', {
			title: pages.api_data.title,
		});
	}

	// 选择地区回调
	function onChange(e) {
		const index = e.detail.value;
		const selectedRegion = regionOptions[index];
		
		console.log('选择的地区:', selectedRegion);
		
		// 如果选择"不限"，重置地区条件
		if (selectedRegion === '不限') {
			pages.api_data.province = '';
			pages.api_data.city = '';
			pages.api_data.area = '';
		} else {
			pages.api_data.province = selectedRegion;
			pages.api_data.city = '';
			pages.api_data.area = '';
		}
		
		console.log('发送的参数:', {
			province: pages.api_data.province,
			city: pages.api_data.city,
			area: pages.api_data.area
		});
		
		init();
	}
	
	// 地区选项数组
	const regionOptions = reactive([
		'不限',
		// 直辖市
		'北京',
		'上海',
		'天津',
		'重庆',
		// 省会城市和重要城市
		'广州',
		'深圳',
		'杭州',
		'南京',
		'武汉',
		'成都',
		'西安',
		'苏州',
		'长沙',
		'郑州',
		'青岛',
		'大连',
		'宁波',
		'厦门',
		'济南',
		'沈阳',
		'长春',
		'哈尔滨',
		'福州',
		'石家庄',
		'太原',
		'合肥',
		'南昌',
		'昆明',
		'贵阳',
		'兰州',
		'银川',
		'西宁',
		'乌鲁木齐',
		'拉萨',
		'呼和浩特',
		'南宁',
		'海口',
		// 省份
		'河北省',
		'山西省',
		'辽宁省',
		'吉林省',
		'黑龙江省',
		'江苏省',
		'浙江省',
		'安徽省',
		'福建省',
		'江西省',
		'山东省',
		'河南省',
		'湖北省',
		'湖南省',
		'广东省',
		'海南省',
		'四川省',
		'贵州省',
		'云南省',
		'陕西省',
		'甘肃省',
		'青海省',
		// 自治区
		'内蒙古自治区',
		'广西壮族自治区',
		'西藏自治区',
		'宁夏回族自治区',
		'新疆维吾尔自治区',
		// 特别行政区
		'香港特别行政区',
		'澳门特别行政区',
		// 台湾
		'台湾省',
		// 其他重要城市
		'无锡',
		'常州',
		'扬州',
		'徐州',
		'温州',
		'嘉兴',
		'绍兴',
		'台州',
		'金华',
		'湖州',
		'丽水',
		'衢州',
		'舟山',
		'芜湖',
		'蚌埠',
		'马鞍山',
		'安庆',
		'黄山',
		'滁州',
		'阜阳',
		'宿州',
		'六安',
		'亳州',
		'池州',
		'宣城',
		'泉州',
		'漳州',
		'莆田',
		'三明',
		'南平',
		'龙岩',
		'宁德',
		'九江',
		'景德镇',
		'萍乡',
		'新余',
		'鹰潭',
		'赣州',
		'宜春',
		'上饶',
		'吉安',
		'抚州',
		'淄博',
		'枣庄',
		'东营',
		'烟台',
		'潍坊',
		'济宁',
		'泰安',
		'威海',
		'日照',
		'莱芜',
		'临沂',
		'德州',
		'聊城',
		'滨州',
		'菏泽',
		'洛阳',
		'开封',
		'平顶山',
		'安阳',
		'鹤壁',
		'新乡',
		'焦作',
		'濮阳',
		'许昌',
		'漯河',
		'三门峡',
		'南阳',
		'商丘',
		'信阳',
		'周口',
		'驻马店',
		'宜昌',
		'襄阳',
		'鄂州',
		'荆门',
		'孝感',
		'荆州',
		'黄冈',
		'咸宁',
		'随州',
		'恩施',
		'株洲',
		'湘潭',
		'衡阳',
		'邵阳',
		'岳阳',
		'常德',
		'张家界',
		'益阳',
		'郴州',
		'永州',
		'怀化',
		'娄底',
		'湘西',
		'佛山',
		'珠海',
		'汕头',
		'韶关',
		'河源',
		'梅州',
		'惠州',
		'汕尾',
		'东莞',
		'中山',
		'江门',
		'阳江',
		'湛江',
		'茂名',
		'肇庆',
		'清远',
		'潮州',
		'揭阳',
		'云浮',
		'三亚',
		'三沙',
		'儋州',
		'绵阳',
		'自贡',
		'攀枝花',
		'泸州',
		'德阳',
		'广元',
		'遂宁',
		'内江',
		'乐山',
		'南充',
		'眉山',
		'宜宾',
		'广安',
		'达州',
		'雅安',
		'巴中',
		'资阳',
		'阿坝',
		'甘孜',
		'凉山',
		'遵义',
		'六盘水',
		'安顺',
		'铜仁',
		'毕节',
		'黔西南',
		'黔东南',
		'黔南',
		'曲靖',
		'玉溪',
		'保山',
		'昭通',
		'丽江',
		'普洱',
		'临沧',
		'楚雄',
		'红河',
		'文山',
		'西双版纳',
		'大理',
		'德宏',
		'怒江',
		'迪庆',
		'宝鸡',
		'咸阳',
		'铜川',
		'渭南',
		'延安',
		'榆林',
		'汉中',
		'安康',
		'商洛',
		'嘉峪关',
		'金昌',
		'白银',
		'天水',
		'武威',
		'张掖',
		'平凉',
		'酒泉',
		'庆阳',
		'定西',
		'陇南',
		'临夏',
		'甘南',
		'海东',
		'海北',
		'黄南',
		'海南',
		'果洛',
		'玉树',
		'海西',
		'石嘴山',
		'吴忠',
		'固原',
		'中卫',
		'克拉玛依',
		'吐鲁番',
		'哈密',
		'昌吉',
		'博尔塔拉',
		'巴音郭楞',
		'阿克苏',
		'克孜勒苏',
		'喀什',
		'和田',
		'伊犁',
		'塔城',
		'阿勒泰',
		'包头',
		'乌海',
		'赤峰',
		'通辽',
		'鄂尔多斯',
		'呼伦贝尔',
		'巴彦淖尔',
		'乌兰察布',
		'兴安',
		'锡林郭勒',
		'阿拉善',
		'柳州',
		'桂林',
		'梧州',
		'北海',
		'防城港',
		'钦州',
		'贵港',
		'玉林',
		'百色',
		'贺州',
		'河池',
		'来宾',
		'崇左',
		'林芝',
		'山南',
		'昌都',
		'那曲',
		'阿里',
		'日喀则',
		'大同',
		'阳泉',
		'长治',
		'晋城',
		'朔州',
		'晋中',
		'运城',
		'忻州',
		'临汾',
		'吕梁',
		'鞍山',
		'抚顺',
		'本溪',
		'丹东',
		'锦州',
		'营口',
		'阜新',
		'辽阳',
		'盘锦',
		'铁岭',
		'朝阳',
		'葫芦岛',
		'四平',
		'辽源',
		'通化',
		'白山',
		'松原',
		'白城',
		'延边',
		'齐齐哈尔',
		'鸡西',
		'鹤岗',
		'双鸭山',
		'大庆',
		'伊春',
		'佳木斯',
		'七台河',
		'牡丹江',
		'黑河',
		'绥化',
		'大兴安岭',
		'其他'
	])
	
	const NLRange = reactive(['不限', '30-40', '40-50', '50-60', '60以上'])
	
	// 选择年龄回调
	function onChangeNL(e) {
		const index = e.detail.value;
		const id = NLRange[index];
		
		console.log('选择的年龄:', id);
		
		// 如果选择"不限"，设置为全范围
		if (id === '不限') {
			pages.api_data.min = 1;
			pages.api_data.max = 100;
			console.log('重置年龄范围:', { min: 1, max: 100 });
			init();
			return;
		}
		
		let arr = id.split('-');
		// console.log(arr);
		if (arr.length == 2) {
			pages.api_data.min = arr[0];
			pages.api_data.max = arr[1];
		} else {
			arr = id.split('以上');
			pages.api_data.min = arr[0];
			pages.api_data.max = 100;
		}
		
		console.log('设置年龄范围:', { 
			min: pages.api_data.min, 
			max: pages.api_data.max 
		});
		
		init();
	}
</script>

<template>
	<view class="app-main">
		<view class="l-search-view" @click="util.to('/pages/index/search')">
			<l-search v-model="pages.api_data.title" placeholder="搜索月嫂名字" backgroundColor="#FFFFFF"
				@confirm="onSearch" />
		</view>
		<!-- <l-banner :list="['/static/tem001.png']" /> -->
		<l-banner :list="banner" />

		<view class="recommend-box">
			<view class="recommend-top">
				<view class="left-li">
					<image src="/static/recommend-icon.png" class="recommend-icon" />
					<view>推荐月嫂</view>
				</view>

				<view class="features">
					<view class="li">
						<uni-icons type="checkbox-filled" color="#FE76A2" size="14" />
						<view>官方自营</view>
					</view>
					<view class="li">
						<uni-icons type="checkbox-filled" color="#FE76A2" size="14" />
						<view>随叫随到</view>
					</view>
					<view class="li">
						<uni-icons type="checkbox-filled" color="#FE76A2" size="14" />
						<view>优质服务</view>
					</view>
				</view>
			</view>
			<view class="recommend-list">
				<l-card-shop1 :info="item" v-for="(item,index) in push" :key="index" />
			</view>
		</view>
	</view>

	<view class="card-list">
		<view class="app-main">
			<view class="chose-box">

				<view class="chose">

					<picker mode="selector" :range="regionOptions" @change="onChange" class="filter-button">
						<view class="filter-content">
							<text class="filter-text">{{ address }}</text>
							<uni-icons type="bottom" color="#FE76A2" size="14" />
						</view>
					</picker>

					<picker mode="selector" :range="NLRange" @change="onChangeNL" class="filter-button">
						<view class="filter-content">
							<text class="filter-text">{{ age }}</text>
							<uni-icons type="bottom" color="#FE76A2" size="14" />
						</view>
					</picker>
				</view>

				<view class="refresh-btn" @click="refreshList">
					<uni-icons type="refresh" color="#FE76A2" size="16" />
					<text class="refresh-text">换一批</text>
				</view>
			</view>

			<view class="app-card-list">
				<view class="no_data" v-if="!pages.list.length">暂无月嫂数据</view>
				<l-card-shop :info="item" v-for="(item,index) in pages.list" :key="index" />
			</view>
		</view>
	</view>
</template>

<style lang="scss">
			.app-main {
			position: relative;
			z-index: 2;

			.l-search-view {
				padding: 24rpx 0;
			}

		.recommend-box {
			margin: 0 2rpx;
			margin-top: 43rpx;
			background: linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(255, 248, 250, 0.8) 100%);
			backdrop-filter: blur(20rpx);
			-webkit-backdrop-filter: blur(20rpx);
			border: 1rpx solid rgba(254, 118, 162, 0.15);
			box-shadow: 
				0rpx 8rpx 32rpx rgba(254, 118, 162, 0.08),
				0rpx 2rpx 8rpx rgba(0, 0, 0, 0.05),
				inset 0rpx 1rpx 0rpx rgba(255, 255, 255, 0.6);
			border-radius: 20rpx;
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

			.recommend-top {
				height: 80rpx;
				background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 245, 247, 0.85) 100%);
				backdrop-filter: blur(15rpx);
				-webkit-backdrop-filter: blur(15rpx);
				border-radius: 20rpx 20rpx 0rpx 0rpx;
				position: relative;
				padding: 0 16rpx;
				display: flex;
				align-items: center;
				justify-content: space-between;
				border-bottom: 1rpx solid rgba(254, 118, 162, 0.1);

				.left-li {
					display: flex;
					align-items: center;
					gap: 12rpx;
					color: #FE76A2;
					font-size: 32rpx;
					font-weight: 600;
					text-shadow: 0rpx 1rpx 2rpx rgba(0, 0, 0, 0.02);

					.recommend-icon {
						width: 32rpx;
						height: 32rpx;
					}
				}

				.features {
					display: flex;
					align-items: center;
					gap: 16rpx;

					.li {
						display: flex;
						align-items: center;
						font-size: 20rpx;
						color: #FE76A2;
						gap: 6rpx;
						background: rgba(254, 118, 162, 0.08);
						padding: 4rpx 8rpx;
						border-radius: 12rpx;
						border: 1rpx solid rgba(254, 118, 162, 0.15);
					}
				}
			}

			.recommend-list {
				margin-top: 0;
				overflow-x: scroll;
				padding: 20rpx 16rpx;
				box-sizing: border-box;
				display: flex;
				gap: 16rpx;
			}

		}
	}

	.card-list {
		margin: 0 30rpx;
		margin-top: 20rpx;

		.app-main {
			margin: 0 -16rpx;
		}

		.chose-box {
			display: flex;
			align-items: center;
			justify-content: space-between;
			padding: 24rpx 16rpx;
			position: relative;

			.chose {
				display: flex;
				align-items: center;
				gap: 24rpx;

				.filter-button {
					background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 250, 252, 0.85) 100%);
					backdrop-filter: blur(15rpx);
					-webkit-backdrop-filter: blur(15rpx);
					border: 1rpx solid rgba(254, 118, 162, 0.12);
					box-shadow: 
						0rpx 4rpx 16rpx rgba(254, 118, 162, 0.06),
						0rpx 1rpx 4rpx rgba(0, 0, 0, 0.04),
						inset 0rpx 1rpx 0rpx rgba(255, 255, 255, 0.5);
					border-radius: 16rpx;
					padding: 12rpx 20rpx;
					position: relative;
					overflow: hidden;
					transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
					
					&::before {
						content: '';
						position: absolute;
						top: 0;
						left: 0;
						right: 0;
						height: 1rpx;
						background: linear-gradient(90deg, transparent 0%, rgba(254, 118, 162, 0.2) 50%, transparent 100%);
					}
					
					&:active {
						transform: translateY(-1rpx) scale(0.98);
						box-shadow: 
							0rpx 6rpx 20rpx rgba(254, 118, 162, 0.08),
							0rpx 2rpx 6rpx rgba(0, 0, 0, 0.06),
							inset 0rpx 1rpx 0rpx rgba(255, 255, 255, 0.7);
					}

					.filter-content {
						display: flex;
						align-items: center;
						gap: 8rpx;

						.filter-text {
							font-size: 28rpx;
							color: #333333;
							font-weight: 500;
							text-shadow: 0rpx 1rpx 2rpx rgba(0, 0, 0, 0.02);
						}
					}
				}
			}

			&::after {
				content: '';
				position: absolute;
				bottom: 0;
				left: 16rpx;
				right: 16rpx;
				height: 1rpx;
				background: linear-gradient(90deg, transparent 0%, rgba(204, 204, 204, 0.3) 20%, rgba(204, 204, 204, 0.6) 50%, rgba(204, 204, 204, 0.3) 80%, transparent 100%);
			}

			.view {
				display: flex;
				align-items: center;
				gap: 5rpx;
				font-size: 26rpx;
				color: #A9A9A9;
			}
			
			.refresh-btn {
				display: flex;
				align-items: center;
				gap: 6rpx;
				font-size: 26rpx;
				color: #FE76A2;
				padding: 8rpx 12rpx;
				border-radius: 12rpx;
				background: linear-gradient(135deg, rgba(254, 118, 162, 0.1) 0%, rgba(254, 118, 162, 0.05) 100%);
				border: 1rpx solid rgba(254, 118, 162, 0.2);
				transition: all 0.3s ease;
				
				&:active {
					transform: scale(0.95);
					background: linear-gradient(135deg, rgba(254, 118, 162, 0.15) 0%, rgba(254, 118, 162, 0.08) 100%);
				}
				
				.refresh-text {
					font-weight: 500;
				}
			}
		}

		.app-card-list {
			padding: 0 16rpx;
		}
	}
</style>