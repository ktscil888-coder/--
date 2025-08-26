<script setup>
	// import WebIM from "@/WebIM";

	import {
		onLaunch,
		onShow,
		onShareAppMessage,
		onShareTimeline
	} from "@dcloudio/uni-app";

	import api from "@/api/api";
	import shareUtils from "@/utils/shareUtils.js";

	// 启动
	onLaunch((options) => {
		// console.log('App onLaunch', options.query);
		const query = options.query || {
			parent_id: '',
		};
		if (query.type == 1) { // 上级id
			uni.setStorageSync('parent_id', query.parent_id)
		}

		init();
	});

	// 进入前台就执行
	onShow((options = {}) => {
		return;
		console.log('App onShow', options.query);
		const query = options.query;
		if (query.type == 1) {
			console.log(query.parent_id);
		}
	});

	// 初始化逻辑
	function init() {
		// 查询所有的字典
		api.getConfig();

		// 用户信息
		api.getUser();
	}

	// 全局分享给好友
	onShareAppMessage((res) => {
		console.log('全局分享给好友:', res);
		return shareUtils.onShareAppMessage(shareUtils.getIndexShareConfig());
	});

	// 全局分享朋友圈
	onShareTimeline((res) => {
		console.log('全局分享朋友圈:', res);
		return shareUtils.onShareTimeline(shareUtils.getIndexShareConfig());
	});
</script>

<style lang="scss">
	/*每个页面公共css */
	/* #ifndef APP-NVUE */
	@import "@/common/css/css.scss";
	@import "@/common/css/app.scss";
	/* #endif */
</style>