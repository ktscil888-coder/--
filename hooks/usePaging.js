import {
	reactive,
} from 'vue'

import api from '@/api/api'
import util from '@/utils/util'

// config
const config = reactive({
	page: 'page',
	size: 'count',
})

// 获取列表 
export async function getCard({
	type = 'init',
	dataAddType = 'push',
	params = {},
	Fun,
}) {

	// 初始化
	if (type == 'init') {
		params.api_data[config.page] = 1;
		params.api_data[config.size] = params[config.size] || 10;

		params.list = [];
		// params.list.splice(0, param.list.length);
		params.total = 0;
	}

	// 触底
	if (type == 'bottom') {
		if (params.list.length === params.total) return;
		params.api_data[config.page]++;
	}

	// 获取接口数据
	const FunRes = await Fun(params.api_data);

	// 处理分页数据
	return setPagingData({
		FunRes: FunRes.data,
		dataAddType,
		params,
	})
}

/**
 * @name setPagingData 处理分页数据
 * @param FunRes: 获取后的数据
 * @param dataAddType: push / unshift
 * @param params: list数据源 页面调用传递 [] total 总数居;
 */
function setPagingData({
	FunRes,
	dataAddType = 'push',
	params = {}
}) {
	let list = FunRes.data || []; // 数据
	if (dataAddType == 'unshift') list = list.reverse() // 颠倒数据

	// 处理数据
	params.list[dataAddType](...list);
	params.total = FunRes.total || 0;
	return params.list || params.total;
}

// export getCard;