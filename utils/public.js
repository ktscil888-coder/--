import {
	computed
} from 'vue'

import _api from '@/api/api';
import _util from '@/utils/util';
import _tools from '@/utils/tools';

// pinia
import {
	storeToRefs
} from "pinia"; //pina里面定义值转成响应式

import {
	useUserStore,
	useConfigStore,
	useHistory,
} from "@/stores/index.js";

import {
	useIndex
} from '@/hooks/index.js'

// 接口对接
export const api = _api;
// 公共函数
export const util = _util;
export const tools = _tools;

// 用户信息
export const user = storeToRefs(useUserStore()).user;

export const languages = useUserStore().languages;
export const language = storeToRefs(useUserStore()).language;

// fun
export const userLogout = useUserStore().logout;
export const userUpdateKey = useUserStore().updateKey;


export const config = storeToRefs(useConfigStore()).config;

// 搜索记录
export const historys = storeToRefs(useHistory()).historys;
export const historys_unshift = useHistory().unshift;
export const historys_clear = useHistory().clear;