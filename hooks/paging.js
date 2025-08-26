import {
	ref,
	reactive,
	computed,
	watch
} from 'vue'

import api from '@/api/api'
import tools from '@/utils/tools'
import util from '@/utils/util'

// 获取收购列表的参数
const apiConfig = reactive({
	type: 'push',
})

// page
const pageKey = 'page'

// 获取列表 
async function getCard(type = 'init', param = {}) {

	if (!param.api_name) return;

	// 数据源判断是否存在
	if (!param.list || !(param.total >= 0)) return util.alert('缺少接口数据源list/total');

	// 初始化
	if (type == 'init') {
		param.api_data[pageKey] = 1;
		param.list.splice(0, param.list.length);
	}

	// 页数+
	if (type == 'bottom') {
		if (param.list.length === param.total) return;
		param.api_data[pageKey]++;
	}

	// 获取接口数据
	const res = await api.pagingApis[param.api_name](param.api_data);

	// 处理分页数据
	return setPagingData(res.data, param)
}

/**
 * @name setPagingData 处理分页数据
 * @param res: 获取后的数据
 * @param param: list数据源 页面调用传递 [] total 总数居;
 */
function setPagingData(res, param = {}) {

	// 数据
	let resData = res.rows || res.data;

	// 解构
	// const {
	// 	type,
	// } = apiConfig;
	const type = param.dataAddType || 'push';
	
	if(type == 'unshift') {
		resData = resData.reverse()
	}
	
	// type = push / unshift
	if (param.list) param.list[type](...resData);
	param.total = res.total;
	return true;
}

export default {
	getCard,
}