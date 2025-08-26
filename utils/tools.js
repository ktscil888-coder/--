// 用来处理页面数据的工具库
// import api from '@/api/api.js';

// util
import util from '@/utils/util.js';

import {
	useUserStore,
} from '@/stores/index.js';

// 抛出 对象
export default {

	// 获取手机号
	getPhonenumber(phonenumber = '--') {
		if (phonenumber == '--') {
			return phonenumber;
		}
		return phonenumber.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2');
	},

	// 获取当前地址位置信息
	getaddressinfo(obj = {}) {
		obj.type = obj.type ? obj.type : '';

		return new Promise(async (resolve, reject) => {
			// #ifdef APP || H5
			if (obj.type == 'mp') {
				// 打开地图 选择位置
				uni.chooseLocation({
					success: res => {
						obj.success ? obj.success(res) : function() {};
						resolve(res);
					},
					fail: rs => {
						console.log('获取位置报错', rs.errMsg);
						reject(rs);
					}
				});
			} else {
				// #ifdef APP
				const gogo = await tools.checkPermission('getLocation');
				if (!gogo) return;
				// #endif
				// 获取当前经纬度
				uni.getLocation({
					type: 'wgs84',
					success: res => {
						resolve(res);
						obj.success ? obj.success(res) : function() {};
					},
					fail: rs => {
						resolve('');
						// reject(rs);
						console.log('获取位置报错', rs.errMsg);
					},
					complete() {}
				});
			}
			// #endif

			// #ifdef MP-WEIXIN
			// 提前向用户发起授权请求。调用后会立刻弹窗询问用户是否同意授权小程序使用某项功能或获取用户的某些数据，但不会实际调用对应接口。如果用户之前已经同意授权，则不会出现弹窗，直接返回成功。如果用户之前拒绝了授权，此接口会直接进入失败回调，一般搭配uni.getSetting和uni.openSetting使用。
			uni.authorize({
				scope: 'scope.userLocation',
				success: () => {

					switch (obj.type) {
						case 'mp':

							// 打开地图 选择位置
							uni.chooseLocation({
								success: res => {
									obj.success ? obj.success(res) :
										function() {};
									resolve(res);
								},
								fail: rs => {
									console.log('获取位置报错', rs.errMsg);
									reject(rs);
								}
							});
							break;

						default:
							// 获取当前经纬度
							uni.getLocation({
								type: 'wgs84',
								success: res => {
									obj.success ? obj.success(res) :
										function() {};
									resolve(res);
								},
								fail: rs => {
									console.log('获取位置报错', rs.errMsg);
									reject(rs);
								}
							});
							break;
					}

				},
				fail() {
					uni.getSetting({
						success: async res => {
							if (!res.authSetting['userLocation']) {
								console.log('定位权限未授权');
								// 尝试拉起权限
								const rs = await util.alert({
									value: '是否授权定位信息？',
								})

								if (!rs.confirm) return;

								// 调起客户端小程序设置界面，返回用户设置的操作结果。
								uni.openSetting({
									success(rs) {
										console.log('', rs);
									},
									fail(err) {
										console.log('err', err);
									}
								});
							}
						}
					})
				}
			})
			// #endif
		})
	},

	// 打开地图
	openMap(longitude, latitude) {

		if (!latitude || !longitude) {
			console.log('缺少经纬度');
			util.alert('暂无导航数据')
			return
		}
		latitude = Number(latitude)
		longitude = Number(longitude)
		uni.openLocation({
			latitude,
			longitude,
			success: function() {
				console.log('success');
			},
			fail(re) {
				console.log(re);
			}
		});
	},

	// App 访问权限
	checkPermission(name) {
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
					resolve(true)
					break
				case 'android':
					console.log('checkPermission')
					plus.android.checkPermission(arr[index]?.Id, granted => {
							// console.log(granted.checkResult);
							if (granted.checkResult == -1) {
								util.alert({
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
							reject(error)
							console.error('Error checking permission:', error.message);
						})
					break;
			}
		})
	},

	// 预览图片
	previewImage(res, param) {
		// console.log(res);
		if (!res) {
			console.log('预览缺少res', res);
			return
		}

		if (!param) {
			param = {}
		}

		// 配置参数
		param.index ? param.index : 0; // 下标
		// param.http ? param.http : ''; // 域名

		param.loop ? param.loop : false;
		param.type ? param.type : 'default';

		// 必须为 数组
		if (Array.isArray(res)) {
			var urls = res;
		} else {
			var urls = res.split(',')
		}

		// 加域名
		urls.forEach((item, index) => {
			urls[index] = util.getHttpImageUrl(item);
		});

		// 预览图片
		uni.previewImage({
			current: param.index, // 为当前显示图片的链接/索引值，不填或填写的值无效则为 urls 的第一张。App，current为必填。不填会报错
			urls,
			indicator: param.type, // 图片指示器样式，可取值："default" - 底部圆点指示器； "number" - 顶部数字指示器； "none" - 不显示指示器。
			loop: param.loop, // 是否可循环预览，默认值为 false
			// longPressActions: { //长按图片显示操作菜单，如不填默认为保存相册
			// 	itemList: ['发送给朋友', '保存图片', '收藏'],
			// }
		});
	},

	/**
	 * 添加图片 oss_host
	 * @param {String} url 路由
	 * @return {String} 返回的路径
	 */
	get_oss_image(url) {
		if (!url) {
			console.log('函数get_oss_image 缺少参数 url ');
			return;
		}

		if (url.indexOf(util.config.oss_host) > -1) { // 存在
			return url
		}

		return util.config.oss_host + url;
	},

	// 获取时间
	getTime(timestamp) {
		if (!timestamp) {
			return '--'
		}
		timestamp = Number(timestamp);

		// timestamp 时间戳

		// const timestamp1 = new Date().getTime();
		// const timestamp2 = new Date().valueOf();

		const time = this.getMYD('formattedDate'); // 获取当前时间 YYYY-MM-DD
		const time_ = new Date(time); // 构造一个日期型数据，值为传入的字符串
		const D_timestamp = time_.getTime(); // 转换为时间戳
		// console.log(D_timestamp, timestamp);

		let value = '';
		if (D_timestamp > timestamp) {
			value = this.getMYD('formattedDate', timestamp)
		} else { // 因为数据只有今天的 所以不用考虑今天之外的数据
			value = this.getMYD('formattedTime2', timestamp)
		}
		return value;
	},

	// 获取直播时间
	get_liveTime(time) {
		const timestamp = new Date(time).getTime();
		return this.getTime(timestamp)
	},

	// 获取指定格式日期
	getMYD(name = "formattedDateTime", timestamp = 0) {

		let currentTime = timestamp ? new Date(timestamp) : new Date(); // 获取当前时间

		let year = currentTime.getFullYear(); // 获取年份
		let month = currentTime.getMonth() + 1; // 获取月份（注意月份是从0开始计数的，所以需要加1）
		let day = currentTime.getDate(); // 获取日期
		let hours = currentTime.getHours(); // 获取小时
		let minutes = currentTime.getMinutes(); // 获取分钟
		let seconds = currentTime.getSeconds(); // 获取秒数
		let milliseconds = currentTime.getMilliseconds(); // 获取毫秒数
		let formattedDate =
			`${year}-${month.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`; // 格式化时间为 YYYY-MM-DD
		let formattedTime =
			`${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`; // 格式化时间为 HH:MM:SS

		let formattedTime2 = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
		let formattedDateTime = `${formattedDate} ${formattedTime}`; // 格式化时间为 YYYY-MM-DD HH:MM:SS
		let formattedDateUS =
			`${month.toString().padStart(2, '0')}/${day.toString().padStart(2, '0')}/${year}`; // 格式化时间为 MM/DD/YYYY
		let formattedTime12Hour =
			`${hours % 12 || 12}:${minutes.toString().padStart(2, '0')} ${hours < 12 ? 'AM' : 'PM'}`; // 格式化时间为 HH:MM AM/PM

		const data = {
			year,
			month,
			day,
			hours,
			minutes,
			seconds,
			milliseconds,
			formattedDate,
			formattedTime,
			formattedTime2,
			formattedDateTime,
			formattedDateUS,
			formattedTime12Hour,
		}
		return data[name];
	},

	// 示例：假设你想在2025年2月20日14点整触发一个事件
	triggerAtSpecificTime(targetTime, fun, fun2) {
		// targetTime 参数应该是一个表示目标时间的字符串，格式为 "YYYY-MM-DD HH:MM:SS"
		var targetDate = new Date(targetTime);

		// 获取当前时间
		var now = new Date();

		// 计算目标时间和现在的时间差（以毫秒为单位）
		var delay = targetDate.getTime() - now.getTime();

		// 如果目标时间已经过去，则立即执行回调
		if (delay < 0) {
			// console.log("指定的时间已过");
			fun2();
			return;
		}

		// 使用 setTimeout 来设置一个定时器，在延迟毫秒后触发回调
		setTimeout(function() {
			fun();
		}, delay);
	},

	// 跳转 whatasapp
	openWhatsApp(obj, type = 'H5') {

		const {
			phoneNumber,
			message,
		} = obj;

		// 构建WhatsApp URL
		let whatsappURL = `whatsapp://send?phone=${phoneNumber}&text=${encodeURIComponent(message)}`;

		if (type == 'H5') {
			whatsappURL = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodeURIComponent(message)}`;
		}

		// console.log(whatsappURL);

		// android
		var isAndroid = plus.os.name.toLowerCase() === "android";

		if (isAndroid || type == 'H5') {

			// 使用plus.runtime.openURL打开链接
			plus.runtime.openURL(whatsappURL, function(error) {
				console.error('打开WhatsApp失败:', error);
				// 处理错误，比如提示用户下载WhatsApp或者尝试使用其他方式联系
			});

		} else {

			// 在iOS设备上，需要先判断微信是否安装
			plus.runtime.isApplicationExist({
				pname: "com.tencent.mm", // 微信的App ID
				action: whatsappURL
			}, function(exist) {
				if (exist) {
					// 如果已安装微信，直接打开
					plus.runtime.openURL(whatsappURL, function(error) {
						console.log("打开微信失败: " + error.message);
					});
				} else {
					// 如果未安装微信，提示用户下载或打开网页版
					console.log("未安装微信，请下载微信应用或访问微信网页版。");
				}
			});

		}
	},

	// 打开小程序
	navigateToMiniProgram() {

		const {
			userId
		} = useUserStore();

		const extraData = {
			userId
		};

		uni.navigateToMiniProgram({
			shortLink: '#小程序://齐力测试two/GNpdqwdvKLhgYDk',
			// develop（开发版）、trial（体验版）、release（正式版），仅在当前小程序为开发版或体验版时此参数有效；如果当前小程序是正式版，则打开的小程序必定是正式版
			envVersion: 'trial',
			extraData,
			success(res) {
				console.log('打开成功');
			}
		})
	}

};