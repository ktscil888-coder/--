<!-- 组合式 -->
<script setup>
	import {
		ref,
		reactive, // reactive() 将使对象本身具有响应性
		computed, // 计算属性
		watch, // 侦听器
	} from "vue";

	import {
		onLoad,
	} from "@dcloudio/uni-app";

	import {
		api,
		util,
		user,
	} from '@/utils/public.js'

	import assessCardVue from "./cards/assess-card.vue";
	import visitingServiceVue from "./cards/visiting-service.vue";
	import credentialVue from "./cards/credential.vue";
	import dataCardVue from "./cards/data-card.vue";

	// 页面变量
	const id = ref('');
	const info = ref({});

	const examine = ref([]); // 考核
	const image = ref([]); // 上门实拍
	const push = ref([]); // 推荐
	const certificate = ref([]); // 证书

	const adi_data = reactive({
		navi: 2,
		tabi: 1,
	})
	const navs = reactive([

		{
			name: '图片',
			id: 2
		},
		{
			name: '视频',
			id: 1
		},
		{
			name: '证书',
			id: 3
		},
	])
	const tabs = computed(() => {
		if (adi_data.navi == 2) return [{
			name: '考核过程',
			id: 1
		}, {
			name: '上门实拍',
			id: 2
		}];
		else if (adi_data.navi == 1) return [{
			name: '考核过程',
			id: 1
		}, {
			name: '用户推荐',
			id: 3
		}]
		return [];
	})

	// 自动滑动节点
	const scrollIntoViewId = ref(`li${adi_data.tabi}`);
	// 监听
	watch(() => adi_data.tabi, (n) => {
		scrollIntoViewId.value = `li${adi_data.tabi}`;
	})

	// 加载完毕
	onLoad(async (e) => {
		id.value = e.id || '';
		adi_data.tabi = e.tabi || 1;
		adi_data.navi = e.navi || 2;
		init();
	})

	// 初始化
	async function init() {

		const params = {
			user_id: id.value,
			page: 1,
			count: 100,
		}

		// 月嫂考核
		getExamine();
		// 上门实拍
		const imageRes = await api.index.image(params)
		image.value = imageRes.data.data;
		// 推荐
		const pushRes = await api.index.push(params)
		push.value = pushRes.data.data;
		// 资质证书
		const certificateRes = await api.index.certificate(params)
		certificate.value = certificateRes.data.data;
	}

	// 获取考核
	async function getExamine() {
		const examineRes = await api.index.examine({
			user_id: id.value,
			page: 1,
			count: 100,
			type: adi_data.navi,
		})
		examine.value = examineRes.data.data;
	}
</script>

<template>
	<!-- h100 -->
	<view class="pages">

		<!-- 状态栏 -->
		<view class="top">
			<view class="l-nav-view">
				<l-nav :navs="navs" v-model="adi_data.navi" fontSize="36rpx" activeFontSize="36rpx" color="#666666"
					activeColor="#FE75A2" lineHeight="100rpx" @change="getExamine" />
			</view>
			<view class="l-tab-view" v-if="adi_data.navi != 3">
				<l-tab :tabs="tabs" v-model="adi_data.tabi" />
			</view>
		</view>

		<!-- 区域滚动盒子 -->
		<scroll-view class="scroll-view" scroll-y :scroll-into-view="scrollIntoViewId" scroll-with-animation>
			<view class="app-main">
				<view class="app-card-list">

					<!-- 证书 -->
					<template v-if="adi_data.navi == 3">
						<view class="li theme1 border-none" :class="{'theme2' : user.template == 2}">
							<l-title type="second" size="big" title="资质证书" />
							<credential-vue :list="certificate" />
						</view>
					</template>

					<!-- 图片 / 视频  -->
					<template v-else>

						<!-- 考核过程 -->
						<view class="li theme1" :class="{'theme2' : user.template == 2}" id="li1">
							<l-title type="second" size="big" title="考核过程" />
							<assess-card-vue one :list="examine" />
						</view>

						<!-- 上门实拍 -->
						<view class="li theme1" :class="{'theme2' : user.template == 2}" id="li2"
							v-if="adi_data.navi == 2">
							<l-title type="second" size="big" title="上门实拍" />
							<visiting-service-vue :list="image" />
						</view>

						<!-- 用户推荐 -->
						<view class="li theme1" :class="{'theme2' : user.template == 2}" id="li3"
							v-if="adi_data.navi == 1">
							<l-title type="second" size="big" title="用户推荐" />
							<visiting-service-vue if_info :list="push" />
						</view>

					</template>
				</view>
			</view>

			<!-- 底部 -->
			<view class="bottom"></view>
		</scroll-view>

	</view>
</template>

<style lang="scss">
	page {
		background-color: white;
	}

	.pages {
		height: 100vh;
		overflow: hidden;
		display: flex;
		flex-direction: column;

		.top {
			position: sticky;
			z-index: 2;
			top: 0;
			background-color: white;
			padding: 0 25rpx;
			border-top: 1px solid #eee;

			.l-nav-view {
				width: 50%;
			}

			.l-tab-view {
				padding-bottom: 20rpx;
			}
		}

		.scroll-view {
			width: 100%;
			flex: 1;
			overflow: hidden;

			.app-main {
				.app-card-list {
					margin-top: 0;
					margin-top: -15rpx;
					gap: 0;

					.li {
						// background-color: white;
						// position: sticky;
						// top: 90px;

						&.theme1 {
							padding-bottom: 40rpx;
							border-bottom: 1px solid #eee;

							&:last-child {
								border-bottom: none;
							}
						}

						&.theme2 {
							margin-top: 30rpx;
							padding: 5rpx 20rpx 24rpx 20rpx;
							box-shadow: 0rpx 0rpx 6rpx 1rpx rgba(0, 0, 0, 0.16);
							border-radius: 20rpx;

							&:nth-child(1) {
								background: linear-gradient(180deg, #FFF9EF 0%, #FFFBFC 43%, #FFFFFF 100%);
							}

							&:nth-child(2) {
								background: linear-gradient(180deg, #EFFDFF 0%, #FFFBFC 43%, #FFFFFF 100%);
							}

							&:nth-child(3) {
								background: linear-gradient(180deg, #FEFFEF 0%, #FFFBFC 43%, #FFFFFF 100%);
							}
						}

						&.border-none {
							background: white !important;
							border: none;
						}
					}
				}
			}

			.bottom {
				height: 50rpx;
			}
		}
	}
</style>