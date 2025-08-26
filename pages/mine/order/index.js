import {
	ref,
	reactive,
	computed,
	watch
} from 'vue'

import api from '@/api/api'
import util from '@/utils/util'
// import tools from '@/utils/tools'

// 订单状态:1=待付款,2=待发货,3=待收货,4=已收货,5=已完成,6=售后,7=已取消
export const navs = reactive([

	{
		name: '全部',
		id: 0
	}, {
		name: '已付款',
		id: 1
	}, {
		name: '已完成',
		id: 2
	}
])

// 获取navs
export function getNavs(statuss, all = true) {
	if (!statuss) return;

	// 转换数组并取数字格式
	const statuslist = statuss.split(',').map(v => +v);
	let navlist = JSON.parse(JSON.stringify(navs))

	// 是否获取全部
	if (all) {
		const index = navlist.findIndex(item => !item.id);
		// 修改全部id
		navlist[index].id = statuss;

		// 顶部插入数据
		statuslist.unshift(statuss);
	}

	// 返回数据
	return navlist.filter(item => statuslist.includes(item.id));
}

// 获取状态汉字
export function getStatusText(status) {
	const obj = navs.find(item => item.id == status)
	return obj?.name || '--';
}

// 获取按钮 status 状态 
// is_shop 查询店铺订单,不传则为查询当前用户的订单
export function getButton(obj, is_shop = false) {

	const {
		status, //订单状态:-1=已取消,1=待付款,2=待发货,3=待收货,4=待评价,5=已完成,6=已退款
		is_sale // 售后状态:1=正常,2=售后中,3=已退款,4=已驳回
	} = obj;

	let buttonList = [];

	// 订单状态:1=待付款,2=待发货,3=待收货,4=待评价,5=已完成,6=售后,7=已取消
	switch (+status) {

		case 1:
			if (is_shop) {} else {
				buttonList.push('取消订单')
				buttonList.push('立即支付')
			}
			break;

		case 2:
			if (is_shop) {} else {
				if (is_sale == 1) {
					buttonList.push('申请退款')
				} else if (is_sale == 2) {
					buttonList.push('退款中')
				}
			}
			break;

		case 3:
			if (is_shop) {} else {
				if (is_sale == 1) {
					buttonList.push('申请退款')
					buttonList.push('确认收货')
				} else if (is_sale == 2) {
					buttonList.push('退款中')
				}
			}
			break;

		case 4:
			if (is_shop) {} else {
				if (is_sale == 1) {
					buttonList.push('申请退款')
				} else if (is_sale == 2) {
					buttonList.push('退款中')
				}
				buttonList.push('去评价')
			}
			break;

		case 5:
			if (is_shop) {} else {}
			break;

		case 6:
			if (is_shop) {} else {}
			break;
	}

	return buttonList;
};

// 公共操作函数
export async function changeOperation(operation, row = {}) {
	const {
		id,
	} = row;

	if (!id) return;

	switch (operation) {

		case '立即支付':

			let api_data = {
				id,
				user_name: row.user_name,
				user_mobile: row.user_mobile,
				user_address: row.user_address,
				type: 'wechat',
				method: 'miniapp',
			}
			const data = await api.order.pay(api_data);
			util.payment({
				data,
				success: async e => {
					const alert = await util.alert({
						value: '支付成功',
						cancel: false,
						confirmText: '我知道了',
					})
					return true;
				}
			})
			break;

		case '取消订单':
			const alert = await util.alert({
				value: '确定取消订单？',
			})

			// 返回回调
			if (alert.cancel) return false;

			// 取消订单接口
			return await api.operation.cancel_order({
				id,
				type: 1,
			});
			break;

		case '确认收货':
			const alertResTake = await util.alert({
				value: '确认收到货了吗？',
			})
			if (alertResTake.cancel) return false;

			// 买家确认收货
			return await api.operation.confirm_order({
				id,
			})
			break;

		case '申请退款':
			const alert2 = await util.alert({
				value: '确定申请退款？',
			})

			// 返回回调
			if (alert2.cancel) return false;

			// 取消订单接口
			await api.operation.cancel_order({
				id,
				type: 2,
			});

			await util.alert({
				value: '申请退款成功',
				cancel: false,
			})
			return true;
			break;

		case '去评价':
			util.to('/pages/mine/order/evaluate', {
				id,
			})
			break;

		case '售后详情':
			util.to('/pages/details/afterSale', {
				id,
			})
			break;

		default:
			break;
	}
}