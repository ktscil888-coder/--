// 引入公共请求函数 request
import {
	request,
	upload
} from './request.js'

// 挂载工具包
import util from '@/utils/util.js';

// pinia
import {
	useConfigStore,
	useAgreement,
	useUserStore,
	useTypes,
	useSites,
} from '@/stores';

// 返回所有数据 获取分页列表
async function getRequest(url, data = {}, type = 'post', load = false) {
	return await request({
		type,
		url,
		data,
		load
	})
}

// 获取对象
async function getInfo(url, data = {}, type = 'post', load = true) {
	const res = await request({
		type,
		url,
		data,
		load,
	})
	return res.data || {};
}

// 操作不需要返回参数的接口处理
async function handle(url, data = {}, type = 'post', load = true) {
	const res = await request({
		type,
		url,
		load,
		data,
	})

	// util.alert('操作成功！');
	return true;
}

// 获取对象
async function api_return(url, data = {}, type = 'post', load = true) {
	return await request({
		type,
		url,
		data,
		load,
		return: true,
	})
}

// 抛出 对象
export default {

	// 获取个人资料
	async getUser() {
		// 未登录不需要获取
		if (!uni.getStorageSync('token')) return '';
		const userinfo = await getInfo('/api/my/getuserinfo', {}, 'post', false);
		useUserStore().update(userinfo)
		return userinfo;
	},

	// 系统设置
	async getConfig() {
		const res = await getInfo('/api/index/news', {}, 'post', false);
		useConfigStore().update(res)
	},

	// 上传
	async upload(file, data = {}) {
		return await upload({
			file,
			data
		})
	},

	// 首页
	index: {

		// 首页轮播、推荐
		getIndex() {
			return getInfo('/api/index/index')
		},

		// 月嫂列表
		yuesao_list(data) {
			return getRequest('/api/index/yuesao_list', data)
		},

		// 月嫂详情
		yuesao_detail(id) {
			return getInfo('/api/index/yuesao_detail', {
				id
			})
		},

		// 月嫂考核
		examine(data) {
			return getRequest('/api/index/examine', data)
		},

		// 上门实拍
		image(data) {
			return getRequest('/api/index/image', data)
		},

		// 资质证书
		certificate(data) {
			return getRequest('/api/index/certificate', data)
		},

		// 服务档期
		service(data) {
			return getRequest('/api/index/service', data)
		},

		// 客户推荐
		push(data) {
			return getRequest('/api/index/push', data)
		},

		// 公告列表
		notice_list(data) {
			return getRequest('/api/index/notice_list', data)
		},

		// 公告详情
		notice_detail(id) {
			return getInfo('/api/index/notice_detail', {
				id
			})
		},

		// 考核详情
		examine_detail(id) {
			return getInfo('/api/index/examine_detail', {
				id
			}, 'post', false)
		},

		// 客户推荐详情
		push_detail(id) {
			return getInfo('/api/index/push_detail', {
				id
			}, 'post', false)
		},

	},

	// 商品
	goods: {

		// 商品分类
		goodscate() {
			return getInfo('/api/goods/goodscate')
		},

		// 商品列表
		goods_list(data) {
			return getRequest('/api/goods/goods_list', data)
		},

		// 商品详情
		goods_detail(id) {
			return getInfo('/api/goods/goods_detail', {
				id
			})
		},

		// 商品下单
		add_order(data) {
			return getInfo('/api/goods/add_order', data)
		},

		// 订单列表
		order_list(data) {
			return getRequest('/api/goods/order_list', data)
		},

		// 订单详情
		order_detail(order_id) {
			return getInfo('/api/goods/order_detail', {
				order_id
			})
		},

	},

	// 用户
	user: {

		// 获取手机号
		mobile_auth(code) {
			return getInfo('/api/user/mobile_auth', {
				code
			})
		},

		// 手机号登录
		mobilelogin(data) {
			return getInfo('/api/user/mobilelogin', data)
		},

		// 修改资料
		modify_userinfo(data) {
			return getInfo('/api/my/modify_userinfo', data)
		},

		// 意见反馈
		opinion(data) {
			return getInfo('/api/my/opinion', data)
		},

		// 获取邀请二维码
		invitcode(data) {
			return getInfo('/api/my/invitcode', data)
		},

		// 查看联系方式
		add_order2(ys_user_id) {
			return getInfo('/api/my/add_order2', {
				ys_user_id
			})
		},

		// 收藏列表
		coll_list(data) {
			return getRequest('/api/my/coll_list', data)
		},

		// 收藏、取消月嫂
		coll(ys_user_id) {
			return handle('/api/my/coll', {
				ys_user_id
			})
		},

		// 付费记录
		pay_list(data) {
			return getRequest('/api/my/pay_list', data)
		},

		// 内存购买列表
		size_list(data) {
			return getInfo('/api/my/size_list', data)
		},

		// 系统消息
		system_log(data) {
			return getRequest('/api/my/system_log', data)
		},
	},

	// 月嫂端
	yuesao: {

		// 月嫂入驻
		add_order3(data) {
			return getInfo('/api/yuesao/add_order3', data)
		},

		// 资金记录
		money_log(data) {
			return getRequest('/api/yuesao/money_log', data)
		},

		// 我的上下级
		invite(data) {
			return getRequest('/api/yuesao/invite', data)
		},

		// 购买内存
		add_order4(data) {
			return getInfo('/api/yuesao/add_order4', data)
		},

		// 购买简历模板
		add_order5(data) {
			return getInfo('/api/yuesao/add_order5', data)
		},

		// 发布实拍
		add_image(data) {
			return api_return('/api/yuesao/add_image', data)
		},

		// 发布推荐
		add_push(data) {
			return api_return('/api/yuesao/add_push', data)
		},

		// 推荐详情
		push_detail(id) {
			return getInfo('/api/yuesao/push_detail', {
				id
			})
		},

		// 发布档期
		add_service(data) {
			return handle('/api/yuesao/add_service', data)
		},

		// 删除发布
		del_fabu(data) {
			return handle('/api/yuesao/del_fabu', data)
		},

		// 提现
		tixian(data) {
			return handle('/api/yuesao/tixian', data)
		}

	},

	pay: {

		// 支付
		order_pay(order_no, fun = null) {
			uni.login({
				provider: 'weixin', //使用微信登录
				success: async rs => {
					const res = await getInfo('/api/pay/order_pay', {
						order_no,
						code: rs.code,
					})
					// console.log(res);
					util.payment({
						data: res,
						success: () => {
							if (fun) fun();
							else {
								util.alert({
									value: '支付成功！',
									cancel: false,
									confirmText: '我知道了',
								})
							}
						}
					});

				}
			})
		},

	},

};