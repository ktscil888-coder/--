// pinia
import {
	useUserStore,
	useConfigStore,
} from '@/stores/index.js';

import config from '@/api/config.js';

// 工具库
export default {

	config,

	// form规则
	formVerify(form = [], _data) {

		// 参数获取
		let data = JSON.parse(JSON.stringify(_data))

		// 转换
		if (data.image) data.image = data.image.join(',');

		try {
			form.forEach(item => {
				if (item.required && !data[item.key]) {
					throw new Error(item.placeholder || '--');
				}
			})
		} catch (e) {
			this.alert(`${e.message}`)
			return '';
		}

		// data.list_is_user_club = useUserStore().user.identity; // 发布身份 1用户 2俱乐部
		return data;
	},

	// 处理 content // 后台人员要求 前端处理
	disposeContent(content) {
		if (!content) {
			console.log('缺少content');
			return "";
		};
		content = content.replace(/\/dev-api/g, config.host)
		content = content.replace(/\/prod-api/g, config.host)
		// content = content.replace(/<img /g,'<img style="width: 100%;"')
		return content
	},

	// 获取网络图片
	getHttpImageUrl(url, avatar = false) {
		if (!url) return avatar ? '/static/avatar.png' : '';
		// if (url.indexOf("http") > -1 || url == '/static/avatar.png') return url;
		// if (url.indexOf("://") > -1 || url == '/static/avatar.png') return url;
		if (url.indexOf(":") > -1 || url == '/static/avatar.png') return url;
		return config.host + url;
	},

	// 跳转其他小程序
	navigateToMiniProgram(path) {
		return;

		uni.navigateToMiniProgram({
			appId: '',
			path,
			extraData: {
				BackMiniProgram: true,
			},
			envVersion: "trial",
			success(res) {
				// 打开成功
				console.log(res);
			}
		})
	},

	// 去登录
	GoLogin() {
		// 先默认登录
		// return true;
		const {
			userId
		} = useUserStore();
		const token = uni.getStorageSync('token') || '';

		try {
			if (!token) {
				throw Error('1')
			}
			return true;
		} catch (e) {
			this.alert('请先登录')
			// return false;
			uni.navigateTo({
				url: '/pages/login/login',
			})
			return false
		}
	},

	// 跳转
	to(url, param, type) {

		if (!url) {
			this.alert("该功能尚未开放")
			return
		}

		type = type ?? "navigateTo"
		param = param ?? '';
		switch (type) {
			case "switchTab":
				uni.switchTab({
					url: this.setUrl(url, param),
				})
				break;
			case "redirectTo":
				uni.redirectTo({
					url: this.setUrl(url, param),
				})
				break;
			case "navigateTo":
				uni.navigateTo({
					url: this.setUrl(url, param),
					fail(e) {
						console.log("路径打不开", e.errMsg);
						// this.alert("该功能尚未开放")
					}
				})
				break;
			case "reLaunch":
				uni.reLaunch({
					url: this.setUrl(url, param),
				})
				break;
		}
	},

	// 返回上一页
	return_page() {
		let routeList = getCurrentPages(); // 获取当前路由
		// let route = routeList[routeList.length-1].route;
		// console.log(routeList,route);
		if (routeList.length < 2) { // 返回首页
			this.toIndex();
		} else {
			uni.navigateBack();
		}
	},

	// 下载
	download(url) {
		if (!url) return console.log('download - 缺少参数url');;
		console.log(url);

		const arr = url.split('/');
		const imageName = arr[arr.length - 1];

		// 补全路由
		const File = url

		// 获取文件名称及后缀
		let filName = File.slice(File.lastIndexOf('/') + 1);

		// 
		fetch(File).then((res) => res.blob()).then((blob) => {

			// 创建document元素 并 点击
			const link = document.createElement('a');
			link.href = URL.createObjectURL(blob);
			link.download = filName;
			document.body.appendChild(link);
			link.click();

			// 下载完成后，清除占用的缓存资源
			window.URL.revokeObjectURL(link.href);
			document.body.removeChild(link);
		});
	},

	// 返回首页
	toIndex() {
		uni.switchTab({
			url: '/pages/index/index'
		})
	},

	// 弹窗
	alert(obj) {
		// 没值
		if (obj == null || obj == undefined) return

		//	这个地方说白了就是 如果只是想提示一句话一个文本的话 就只是弹个小tips
		if (typeof obj == "string" || typeof obj == "number") {
			uni.showToast({
				'title': "" + obj + "",
				'icon': 'none',
				duration: 3000,
			});
			return
		}

		//	标题
		obj.title = obj.title ? obj.title : "提示"

		//	提示内容
		obj.value = obj.value ? obj.value : ""

		//	跳转页面
		obj.url = obj.url ? obj.url : ""

		//	确定文本
		// obj.confirmText = obj.confirmText ? obj.confirmText : "confirm"
		obj.confirmText = obj.confirmText ? obj.confirmText : "确定"

		//	取消按钮
		obj.cancel = obj.cancel === false ? false : true

		//	是否关闭当前页面
		obj.close = obj.close ? obj.close : false

		//	取消文本
		// obj.cancelText = obj.cancelText ? obj.cancelText : "cancel"
		obj.cancelText = obj.cancelText ? obj.cancelText : "取消"

		// 返回 Promise 对象
		return new Promise((resolve, reject) => {
			//	调起
			uni.showModal({
				title: obj.title,
				content: obj.value,
				confirmText: obj.confirmText,
				showCancel: obj.cancel,
				cancelText: obj.cancelText,
				success: res => {
					obj.success ? obj.success(res) : () => {}
					resolve(res)
				},
				fail: err => {
					obj.fail ? obj.fail : () => {}
					reject(err)
				}
			})
		})
	},

	//	get参数拼接url
	setUrl(url, data) {
		let result = url += (url.indexOf('?') < 0 ? '?' : '&') + this.setParam(data)
		return result
	},

	//	get参数拼接
	setParam(data) {
		// 初始路径
		let url = ''

		// 格式化
		if (!data) data = []

		// 遍历
		for (let [key, value] of Object.entries(data)) {
			url += `${key}=${value}&`
		}

		return url ? url : url.substring(1)
	},

	// 复制
	copy(copy) {
		uni.setClipboardData({
			data: copy,
		});
	},

	// 拨打电话。
	async makePhoneCall(phoneNumber) {
		const res = await this.checkPermission('makePhoneCall');
		if (!res) return;

		uni.makePhoneCall({
			phoneNumber, //仅为示例
		});
	},

	//	吊起支付
	payment(obj) {
		// 参数必须是对象
		obj = obj ? obj : {};

		//	小程序支付
		// #ifdef MP

		// #ifdef MP-WEIXIN
		const data = {
			provider: "wxpay",
			timeStamp: obj.data.timeStamp,
			package: obj.data.package,
			nonceStr: obj.data.nonceStr,
			paySign: obj.data.paySign,
			signType: obj.data.signType,
		};
		// #endif

		// #ifdef MP-KUAISHOU
		const data = {
			provider: "kspay",
			orderInfo: obj.data.order_info,
		};
		// #endif

		// #ifdef MP-TOUTIAO
		const data = {
			provider: "ttpay",
			orderInfo: {
				order_id: obj.data.data.order_id,
				order_token: obj.data.data.order_token,
			},
			service: 5, // 固定值：5（拉起小程序收银台）开发者如果不希望使用抖音小程序收银台，service设置为3/4时，可以直接拉起微信/支付宝进行支付：service=3： 微信API支付，不拉起小程序收银台；service=4： 支付宝API支付，不拉起小程序收银台。其中service=3、4，仅在1.35.0.1+基础库(头条743+)支持
		};
		// #endif

		uni.requestPayment({
			...data,
			// 成功执行方法
			success(rs) {
				obj.success ? obj.success(rs) : (rs) => {};
			},
			// 失败执行方法
			fail(err) {
				obj.fail ? obj.fail(err) : (err) => {};
			},
			// 结束执行方法
			complete() {
				obj.complete ? obj.complete() : () => {};
				return obj;
			},
		})
		// #endif

		// #ifdef APP
		// console.log('obj', obj);
		uni.requestPayment({
			provider: obj.paytype == "wechat" ? "wxpay" : "alipay",
			orderInfo: obj.data,
			// 成功执行方法
			success(rs) {
				obj.success ? obj.success(rs) : (rs) => {};
			},
			// 失败执行方法
			fail(err) {
				console.log('支付 err', err);
				this.alert('支付失败')
				obj.fail ? obj.fail(err) : (err) => {};
			},
			// 结束执行方法
			complete(rs) {
				console.log('支付 complete', rs);
				obj.complete ? obj.complete(rs) : () => {};
			},
		})
		// #endif
	},

	/**
	 * 拉起授权请求: 微信小程序、app
	 */
	authorize(obj) {
		// 对象
		obj ? obj : obj = {}

		// 菜单
		const menu = {
			// 定位
			location: {
				scope: 'scope.userLocation',
				txt: '小程序需要获取您的地理位置',
			},
			// 相册
			photosAlbum: {
				scope: 'scope.userLocation',
				txt: '小程序需要获取您的地理位置',
			},
			// 相机
			camera: {
				// 
			},
		}

		// 判断是否有键值
		if (obj.key) {
			// 传参对象
			obj = {
				...obj,
				...menu[obj.key]
			}
		}

		// 返回promise对象
		return new Promise((resolve, reject) => {
			// #ifdef MP-WEIXIN
			// 微信小程序授权
			this.weChatAuthorize(obj)
				.then(rs => {
					// 成功
					obj.success ? obj.success(rs) : ''
					resolve(rs)
				})
				.catch(err => {
					// 失败
					obj.fail ? obj.fail(err) : ''
					reject(err)
				})
			// #endif
			// #ifdef APP-PLUS
			// app授权
			this.appAuthorize(obj)
				.then(rs => {
					// 成功
					obj.success ? obj.success(rs) : ''
					resolve(rs)
				})
				.catch(err => {
					// 失败
					obj.fail ? obj.fail(err) : ''
					reject(err)
				})

			// #endif
		})
	},

	// app授权
	appAuthorize(obj) {
		// 系统设置
		return new Promise((resolve, reject) => {
			// 手机设置
			const systemSetting = uni.getSystemSetting()

			// 没开
			if (systemSetting.locationEnabled === false) {
				this.alert('请打开手机定位弹窗')
				// 失败
				reject({
					msg: '请在手机设置里面打开定位服务',
				})
				return
			}

			// 用户是否开启定位权限
			const authorized = uni.getAppAuthorizeSetting().locationAuthorized

			// 表示已经获得授权，无需再次请求授权
			if (authorized === 'authorized') {
				// 成功
				resolve()
				return
			}

			// 开发者没有配置权限 https://uniapp.dcloud.net.cn/api/system/getappauthorizesetting.html
			if (authorized === 'config error') {
				// 失败
				reject({
					msg: '开发者未勾选定位服务模块',
				})
				return
			}

			// 判断平台
			const deviceInfo = uni.getDeviceInfo();
			if (deviceInfo.platform == "android") {
				// 请求权限配置
				plus.android.requestPermissions(
					// 对应权限
					['android.permission.ACCESS_FINE_LOCATION'],
					// 成功
					(resultObj) => {
						// 结果
						let result = 0

						for (let i = 0; i < resultObj.granted.length; i++) {
							let grantedPermission = resultObj.granted[i]
							console.log('已获取的权限：' + grantedPermission)
							result = 1
						}

						for (let i = 0; i < resultObj.deniedPresent.length; i++) {
							let deniedPresentPermission = resultObj.deniedPresent[i]
							console.log('拒绝本次申请的权限：' + deniedPresentPermission)
							result = 0
						}

						for (let i = 0; i < resultObj.deniedAlways.length; i++) {
							let deniedAlwaysPermission = resultObj.deniedAlways[i]
							console.log('永久拒绝申请的权限：' + deniedAlwaysPermission)
							result = -1
						}

						// 若所需权限被拒绝,则打开APP设置界面,可以在APP设置界面打开相应权限
						if (result != 1) {
							// 引导用户打开设置页面
							uni.openAppAuthorizeSetting({
								success: rs => {
									// 失败
									reject({
										msg: '引导用户打开设置页面',
										info: rs,
									})
								},
								fail: err => {
									// 失败
									reject({
										msg: '用户设置页面打开失败',
										info: err,
									})
								},
							})
						}
					},
					// 失败
					(error) => {
						console.log('申请权限错误：' + error.code + " = " + error.message)
						resolve({
							code: error.code,
							message: error.message
						})
					}
				)
			}
			const deviceInfo2 = uni.getDeviceInfo();
			if (deviceInfo2.platform == "ios") {
				this.alert('请在设置里允许打开定位信息')
				return
			}
		})
	},

	/**
	 * 微信公众号授权登录
	 * @param string scope(应用授权作用域:snsapi_base=静默获取openid,snsapi_userinfo=获取用户基本信息)
	 */
	wechatGroupLogin(scope) {
		//	获取当前打开过的页面路由数组
		let routes = getCurrentPages()

		// 
		if (routes.length > 0) {
			//	获取当前页面路由
			let curRoute = routes[routes.length - 1].route
			//	获取路由参数
			let curParam = routes[routes.length - 1].options
		} else {
			//
			let curRoute = "pages/home/home";
			//
			let curParam = ""
		}

		//	得到当前页面路径
		let thisUrl = this.config.host + "/h5/#/" + curRoute

		//	移除参数中的code值和state  这也就意味着开发微信公众号时,页面间传值参数不能包含state和code.
		delete(curParam.code);
		delete(curParam.state);

		let data = {
			"appid": this.config.wechatGroupAppid,
			"redirect_uri": encodeURIComponent(thisUrl),
			"scope": scope,
			"response_type": "code",
		}

		if (!data.appid) {
			console.log('wechatGroupLogin 缺少 appid');
			return
		}

		// 设置参数
		let url = this.setParam(data) + "#wechat_redirect"

		let apiUrl = "https://open.weixin.qq.com/connect/oauth2/authorize?" + url

		// 跳转
		window.location.href = apiUrl
	},

	uni_authorize(scope) { // uni_authorize

		return new Promise((resolve, reject) => {
			// 提前向用户发起授权请求。调用后会立刻弹窗询问用户是否同意授权小程序使用某项功能或获取用户的某些数据，但不会实际调用对应接口。如果用户之前已经同意授权，则不会出现弹窗，直接返回成功。如果用户之前拒绝了授权，此接口会直接进入失败回调，一般搭配uni.getSetting和uni.openSetting使用。

			// #ifdef MP-WEIXIN || MP-KUAISHOU
			uni.authorize({
				scope,
				success: () => {
					resolve(true);
				},
				fail(err) {
					console.log('fail', err);
					// 调起客户端小程序设置界面，返回用户设置的操作结果。
					uni.openSetting();
					resolve(false);
				}
			})
			// #endif

			// #ifdef MP-TOUTIAO
			//(tt.authorize)该能力即将下线，已不支持新接入
			resolve(true);
			// #endif
		})
	},

	// App 访问权限
	checkPermission(name) {

		// #ifndef APP
		return true;
		// #endif

		// #ifdef APP
		const arr = [{
			api: 'makePhoneCall',
			content: '在App内的拨打电话功能可用于联系客服、咨询服务等。用户可使用此功能与平台沟通、解决问题或进行交易。同时，务必遵守相关法律法规，不得滥用该功能进行骚扰电话等违法行为。',
			Id: 'android.permission.CALL_PHONE',
		}, {
			api: 'getLocation',
			content: '在App内的定位功能可用于获取您的位置信息，以便为您提供附近的服务和信息。',
			Id: 'android.permission.ACCESS_FINE_LOCATION',
		}, {
			api: 'chooseImage',
			content: '在App内的上传功能可用于应用访问您的相册或摄像头，以便上传或选择照片。',
			Id: 'android.permission.READ_EXTERNAL_STORAGE',
		}]

		const index = arr.findIndex(item => {
			return name == item.api;
		})

		const platform = uni.getSystemInfoSync().osName;
		return new Promise((resolve, reject) => {
			switch (platform) {
				case 'ios':
					// util[name];
					resolve(true);
					break;

				case 'android':
					plus.android.checkPermission(arr[index]?.Id, granted => {
							// console.log(granted.checkResult);
							if (granted.checkResult == -1) {
								this.alert({
									value: arr[index]?.content || '请完善文案',
									success: rs => {
										if (rs.confirm) {
											// util[name];
											resolve(true);
										}
									}
								})
							} else { // 执行你有权限后的方法
								// util[name];
								resolve(true);
							}
						},
						error => {
							console.error('Error checking permission:', error.message);
						});
					break;
			}
		})
		// #endif
	},

	// App 下载新版本
	downloadNewVersion() {

		const url = '';
		const filename = '';
		const platform = uni.getSystemInfoSync().osName;
		// const platform = uni.getStorageSync().platform;
		switch (platform) {

			case "android":
				// 创建下载任务
				var dtask = plus.downloader.createDownload(url, {
					filename,
				}, (d, status) => {

					if (status != 200) {
						console.log('下载失败');
						return;
					}

					// 下载完成
					plus.runtime.install(filename, {}, () => {
						uni.hideLoading(); // 
						plus.nativeUI.alert('应用资源更新完成！', () => {
							plus.runtime.restart(); // 重启当前应用
						})
					}, e => {
						uni.hideLoading(); //
						console.log('err', e);
					})
				});

				dtask.start(); //开始下载
				break;

			case "ios":
				this.alert('请前往App Store下载');
				break;

			default:
				break;
		}
	},

}