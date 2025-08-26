import {
	ref,
	reactive,
	computed,
	watch
} from 'vue'

import api from '@/api/api'
import util from '@/utils/util'

// 首页
export function useIndex() {

	// 配置列表
	const navConfig = reactive([])

	// 栏目框
	const columnConfig = reactive([])

	return {
		navConfig,
		columnConfig
	}
};