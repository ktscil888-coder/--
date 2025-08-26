import { reactive } from 'vue'

export default function () {

	// 变量
	const list = reactive([])

	// 方法
	function getlist() {
		list.push('1')
	}

	// 返回
	return { list, getlist }
}