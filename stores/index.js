import {
	ref,
	reactive,
	watch,
	computed,
} from 'vue'

import {
	defineStore
} from 'pinia'

import api from '@/api/api';
import util from '@/utils/util.js'
// import tools from '@/utils/tools.js'

// 定义模块 后台系统配置参数
export const useConfigStore = defineStore('config', () => {

	// 系统配置
	const config = ref({});
	const gameConfig = ref({});

	// 更新
	function update(NewValue) {
		config.value = NewValue;
	}

	// 更新
	function updateGameConfig(NewValue) {
		gameConfig.value = NewValue;
	}

	return {
		config,
		update,
		gameConfig,
		updateGameConfig
	}
})

// 定义模块  用户
export const useUserStore = defineStore('user', () => {

	const originalUser = {
		id: '',
		token: '',

		avatar: '/static/avatar.png',
		nickname: '未登录',
		mobile: '',

		money: '0.00',

		identity: 1,
		language: 'cn',
	};

	// 预览列表
	const languages = reactive([{
			name: '中文',
			id: 'cn'
		},
		{
			name: 'English',
			id: 'en'
		},
		{
			name: 'しろうと',
			id: 'ja'
		},
	])

	// 整体参数
	const user = ref({
		...originalUser
	});

	const avatar = computed(() => user.value.avatar);
	const nickname = computed(() => user.value.nickname);
	const userId = computed(() => user.value.id || '');

	const mobile = computed(() => user.value.mobile || '');
	const language = computed(() => user.value.language || '');
	// const token = computed(() => user.value.token);

	// 监听token
	watch(userId, (n) => {
		console.log('watch userId', n);
	})

	// 登录
	async function login(token) {
		uni.setStorageSync('token', token)

		// 获取用户信息
		await api.getUser();

		// 登录环信
		// uni.$emit('im-open');

		// 进入首页
		util.toIndex();
	}

	// 修改参数
	function update(NewValue) {
		NewValue.identity = user.value.identity;
		NewValue.language = user.value.language;
		// NewValue.template = 2;
		user.value = NewValue
	}

	// 修改单个参数
	function updateKey(key, NewValue) {
		if (!key) return console.log('缺少key');
		user.value[key] = NewValue
	}

	// 退出登录 还原数据
	function logout() {
		user.value = originalUser;
		uni.clearStorageSync('token')

		// 进入登录页
		uni.reLaunch({
			url: '/pages/login/login'
		})
	}

	return {

		// 参数
		user,
		avatar,
		nickname,
		userId,
		mobile,
		// token,
		languages,
		language,

		// function
		login,
		update,
		updateKey,
		logout,
	}
})

// 定义模块 搜索历史记录
export const useHistory = defineStore('history', () => {

	// 列表
	const historys = ref(uni.getStorageSync('historys') || []);

	// 追加
	function unshift(NewValue) {
		if (historys.value.includes(NewValue)) return;
		historys.value.unshift(NewValue);
		uni.setStorageSync('historys', historys.value)
	}

	// 清空
	function clear() {
		historys.value = [];
		uni.removeStorageSync('historys')
	}

	return {
		historys,
		unshift,
		clear,
	}
})