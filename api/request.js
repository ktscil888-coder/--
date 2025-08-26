import {
	ref,
	watch
} from 'vue';

// 引入util
import util from '@/utils/util.js'
import config from './config.js';

// pinia useUserStore
import {
	useUserStore
} from '@/stores/index.js'

// 是否显示load
const _Loading = ref(false);

watch(_Loading, (n) => {
	// console.log('_Loading', n);
})

// 发送网络请求
export function request(params) {

	//	返回方法
	return new Promise((resolve, reject) => {

		// 必填阻攔
		if (!params.url) {
			util.alert('缺少url')
			return
		}

		//	请求地址
		const host = params.host || config.host;
		const url = host + params.url;

		//	是否打开加载效果
		if (params.load && !_Loading.value) {
			uni.showLoading({
				title: "加载中",
			})

			_Loading.value = true;
		}

		// application/json 请求数组配置
		let header = params.header || {
			'Content-Type': ['get', "GET"].includes(params.type) ?
				'application/x-www-form-urlencoded;charset=UTF-8' : "application/json;charset=UTF-8",
		}

		// 设置默认token
		const token = uni.getStorageSync('token') || '';
		header.token = token;
		header.Authorization = `Bearer ${token}`;

		let axios_data = {
			header, // header请求头
			method: params.type || "POST", // 请求方式 get/post
			url, // 请求地址
			dataType: 'json', // 数据类型
			data: params.data, // 请求参数
			sslVerify: false, // 是否开启SSL验证
		}
		if (params.url == '/webApi/downloadCertificate') {
			axios_data['responseType'] = 'blob'
			// console.log(axios_data)
			// return;
		};

		//	发起网络请求
		uni.request({
			...axios_data,

			// 请求成功返回
			success: res => {
				const rs = res.data;

				// 下载
				if (params.url == '/webApi/downloadCertificate') return resolve(res);

				// 未登录
				if (rs.code === config.API_LOGIN) {
					util.alert('请先登录')
					// 退出登录
					return useUserStore().logout();
				}

				// 请求出错
				else if (rs.code != config.API_SUCCESS) {

					if (!params.return) {
						util.alert(rs.msg);
						throw new Error(rs.msg);
					}
				}

				// 嵌套式回调
				params.success ? params.success(rs) : function() {};

				// 链式回调
				resolve(rs);
			},

			// 请求失败返回
			fail: err => {

				// 嵌套式回调
				params.fail ? params.fail(err) : function() {};

				//	链式回调
				reject(err)
			},

			// 結束
			complete(res) {

				// 关闭加载效果
				if (params.load && _Loading.value) {
					uni.hideLoading();
					_Loading.value = false;
				}

				//	嵌套式回调
				params.complete ? params.complete() : function() {};
			},
		})
	})
};

//	上传文件
export function upload(params) {

	//	使用promise写请求,一个函数两种回调
	return new Promise((resolve, reject) => {

		//	接口地址
		params.url = params.url || config.upload_file_api
		//	文件
		params.file = params.file || ""
		//	附加数据
		params.data = params.data || {
			// infoId: 0,
			// key: "list_back"
		}

		//	设置token
		// params.data.token = uni.getStorageSync('token')

		//	打开loading效果
		uni.showLoading({
			title: "正在上传",
		})

		// 设置默认token
		const token = uni.getStorageSync('token') || '';
		//	上传
		uni.uploadFile({
			header: {
				token,
				"Authorization": `Bearer ${token}`,
				'Content-Type': 'application/x-www-form-urlencoded',
				// "Content-Type": "application/json;charset=UTF-8",
			},
			url: config.host + params.url,
			filePath: params.file,
			name: 'file',
			formData: params.data,
			dataType: 'json',

			// 成功
			success: (res) => {
				const rs = JSON.parse(res.data);

				// 未登录
				if (rs.code === config.API_LOGIN) {
					util.alert('请先登录')
					// 退出登录
					return useUserStore().logout();
				}

				// 请求出错
				else if (rs.code != config.API_SUCCESS) {
					return util.alert(rs.msg);
				}

				// 嵌套式回调
				params.success ? params.success(rs) : function() {};
				resolve(rs.data);
			},
			// 失败
			fail: (res) => {

				//	错误
				params.fail ? params.fail(res.data) : ''
				//	
				reject(res)
			},

			// 結束
			complete: () => {

				//	关闭loading效果
				uni.hideLoading()

			},
		})
	})
};

// 获取对象
export async function getData(params = {}) {

	const {
		type = 'post',
			url,
			data = {},
			load = true
	} = params;
	const res = await request({
		type,
		url,
		data,
		load,
	})
	return res.data || {};
}

// 操作不需要返回参数的接口处理
export async function handle(params = {}) {
	const res = await request(params)
	// util.alert('操作成功！');
	return true;
}