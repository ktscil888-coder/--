import App from './App'

import {
	createSSRApp
} from 'vue'

import {
	createPinia
} from 'pinia'

import util from '@/utils/util'
import tools from '@/utils/tools'
import api from '@/api/api'

export function createApp() {
	const app = createSSRApp(App)

	app.use(createPinia());

	app.config.globalProperties.$util = util;
	app.config.globalProperties.alert = util.alert;
	app.config.globalProperties.$tools = tools;
	app.config.globalProperties.$api = api;

	return {
		app
	}
}