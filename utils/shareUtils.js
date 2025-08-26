/**
 * 微信小程序分享功能工具类
 * 支持转发给好友和分享朋友圈
 */

import config from '@/api/config.js';

export default {
	/**
	 * 获取默认分享配置
	 * @param {Object} options - 自定义分享参数
	 * @returns {Object} 分享配置对象
	 */
	getShareConfig(options = {}) {
		const defaultConfig = {
			title: options.title || '月嫂小程序 - 专业月嫂服务平台',
			path: options.path || '/pages/index/index',
			imageUrl: options.imageUrl || '/static/login/logo.jpg', // 分享图片
			query: options.query || ''
		};

		// 如果有query参数，添加到path中
		if (defaultConfig.query) {
			const separator = defaultConfig.path.includes('?') ? '&' : '?';
			defaultConfig.path = `${defaultConfig.path}${separator}${defaultConfig.query}`;
		}

		return defaultConfig;
	},

	/**
	 * 转发给好友的配置
	 * @param {Object} options - 分享参数
	 * @returns {Object} onShareAppMessage返回值
	 */
	onShareAppMessage(options = {}) {
		const shareConfig = this.getShareConfig(options);
		
		console.log('分享给好友配置:', shareConfig);
		
		return {
			title: shareConfig.title,
			path: shareConfig.path,
			imageUrl: shareConfig.imageUrl
		};
	},

	/**
	 * 分享朋友圈的配置
	 * @param {Object} options - 分享参数
	 * @returns {Object} onShareTimeline返回值
	 */
	onShareTimeline(options = {}) {
		const shareConfig = this.getShareConfig(options);
		
		console.log('分享朋友圈配置:', shareConfig);
		
		return {
			title: shareConfig.title,
			query: shareConfig.query,
			imageUrl: shareConfig.imageUrl
		};
	},

	/**
	 * 月嫂详情页分享配置
	 * @param {Object} yuesaoInfo - 月嫂信息
	 * @returns {Object} 分享配置
	 */
	getYuesaoShareConfig(yuesaoInfo = {}) {
		const title = yuesaoInfo.name ? 
			`${yuesaoInfo.name} - ${yuesaoInfo.jy_num || 0}年经验月嫂` : 
			'专业月嫂推荐';
		
		return {
			title,
			path: `/pages/index/shop-detail?id=${yuesaoInfo.id || ''}`,
			imageUrl: yuesaoInfo.avatar || '/static/login/logo.jpg',
			query: `id=${yuesaoInfo.id || ''}`
		};
	},

	/**
	 * 商品详情页分享配置
	 * @param {Object} goodsInfo - 商品信息
	 * @returns {Object} 分享配置
	 */
	getGoodsShareConfig(goodsInfo = {}) {
		const title = goodsInfo.title || '月嫂服务商品推荐';
		
		return {
			title,
			path: `/pages/shopping/detail?id=${goodsInfo.id || ''}`,
			imageUrl: goodsInfo.image_url?.[0] || '/static/login/logo.jpg',
			query: `id=${goodsInfo.id || ''}`
		};
	},

	/**
	 * 首页分享配置
	 * @returns {Object} 分享配置
	 */
	getIndexShareConfig() {
		return {
			title: '月嫂小程序 - 专业月嫂服务平台',
			path: '/pages/index/index',
			imageUrl: '/static/login/logo.jpg'
		};
	},

	/**
	 * "我的"页面分享配置
	 * @returns {Object} 分享配置
	 */
	getMineShareConfig() {
		return {
			title: '月嫂小程序 - 专业月嫂服务',
			path: '/pages/index/index', // 分享"我的"页面时跳转到首页
			imageUrl: '/static/login/logo.jpg'
		};
	},

	/**
	 * 分销页面分享配置
	 * @param {Object} userInfo - 用户信息
	 * @returns {Object} 分享配置
	 */
	getDistributionShareConfig(userInfo = {}) {
		const userName = userInfo.name || '月嫂';
		return {
			title: `${userName}邀请您加入月嫂平台`,
			path: `/pages/index/index?parent_id=${userInfo.id || ''}&type=1`,
			imageUrl: userInfo.avatar || '/static/login/logo.jpg',
			query: `parent_id=${userInfo.id || ''}&type=1`
		};
	},

	/**
	 * 二级分销专用分享配置
	 * @param {Object} userInfo - 用户信息
	 * @returns {Object} 分享配置
	 */
	getTwoLevelDistributionConfig(userInfo = {}) {
		const userName = userInfo.name || userInfo.nickname || '朋友';
		return {
			title: `${userName}邀请您加入，享受二级分销收益`,
			path: `/pages/index/index?parent_id=${userInfo.id || ''}&type=2`,
			imageUrl: userInfo.avatar || '/static/login/logo.jpg',
			query: `parent_id=${userInfo.id || ''}&type=2`,
			desc: '成为我的下级，一起赚取丰厚佣金！'
		};
	},

	/**
	 * 钱包页面分享配置
	 * @returns {Object} 分享配置
	 */
	getWalletShareConfig() {
		return {
			title: '月嫂小程序 - 加入我们开始赚钱',
			path: '/pages/index/index',
			imageUrl: '/static/login/logo.jpg'
		};
	},

	/**
	 * 月嫂入驻页面分享配置
	 * @param {Object} inviterInfo - 邀请人信息（可选）
	 * @returns {Object} 分享配置
	 */
	getEnterShareConfig(inviterInfo = {}) {
		const title = inviterInfo.name ? 
			`${inviterInfo.name}邀请您成为专业月嫂，高薪工作等您来！` : 
			'月嫂招募 - 高薪工作，专业培训，诚邀加入！';
		
		// 如果有邀请人信息，生成带邀请人ID的链接
		const path = inviterInfo.id ? 
			`/pages/mine/enter?parent_id=${inviterInfo.id}&type=1` : 
			'/pages/mine/enter';
		
		const query = inviterInfo.id ? 
			`parent_id=${inviterInfo.id}&type=1` : '';
		
		return {
			title,
			path,
			imageUrl: inviterInfo.avatar || '/static/login/logo.jpg',
			query
		};
	},

	/**
	 * 分享成功统计
	 * @param {String} shareType - 分享类型
	 * @param {Number} userId - 用户ID
	 * @param {String} platform - 分享平台 (app/timeline)
	 */
	onShareSuccess(shareType, userId, platform = 'app') {
		try {
			// 记录分享行为统计
			const shareData = {
				type: shareType,
				user_id: userId,
				platform: platform,
				timestamp: Date.now(),
				date: new Date().toISOString().split('T')[0]
			};
			
			console.log('分享成功统计:', shareData);
			
			// 这里可以调用API记录分享统计
			// api.post('/api/distribution/shareLog', shareData);
			
			// 本地存储分享记录（可选）
			const shareHistory = uni.getStorageSync('shareHistory') || [];
			shareHistory.push(shareData);
			
			// 只保留最近100条记录
			if (shareHistory.length > 100) {
				shareHistory.splice(0, shareHistory.length - 100);
			}
			
			uni.setStorageSync('shareHistory', shareHistory);
			
		} catch (error) {
			console.error('分享统计记录失败:', error);
		}
	},

	/**
	 * 获取商品分享配置（带分销参数）
	 * @param {Object} goodsInfo - 商品信息
	 * @param {Object} userInfo - 分销用户信息
	 * @returns {Object} 分享配置
	 */
	getGoodsDistributionShareConfig(goodsInfo = {}, userInfo = {}) {
		const title = goodsInfo.title || '优质商品推荐';
		const userName = userInfo.name || userInfo.nickname || '朋友';
		
		return {
			title: `${userName}推荐：${title}`,
			path: `/pages/shopping/detail?id=${goodsInfo.id || ''}&parent_id=${userInfo.id || ''}&type=1`,
			imageUrl: goodsInfo.image_url?.[0] || '/static/login/logo.jpg',
			query: `id=${goodsInfo.id || ''}&parent_id=${userInfo.id || ''}&type=1`,
			desc: '购买还能获得优惠，点击查看详情'
		};
	}
};
