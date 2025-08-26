import {
	ref,
	reactive,
	computed,
	watch
} from 'vue'

import {
	language,
} from '@/utils/public.js'

// console.log(language.value);

export const F1 = computed(() => {
	if (language.value == 'en') return `YS info`;
	else if (language.value == 'ja') return `護婦情報`;
	return '月嫂信息';
})

export const F2 = computed(() => {
	if (language.value == 'en') return `Ph`;
	else if (language.value == 'ja') return `健診`;
	return `体检`;
})

export const F3 = computed(() => {
	if (language.value == 'en') return `BV`;
	else if (language.value == 'ja') return `背査`;
	return `背调`;
})

export const F4 = computed(() => {
	if (language.value == 'en') return `In`;
	else if (language.value == 'ja') return `保険`;
	return `保险`;
})

export const F5 = computed(() => {
	if (language.value == 'en') return `As`;
	else if (language.value == 'ja') return `考課`;
	return `考核`;
})

export const F6 = computed(() => {
	if (language.value == 'en') return `S Intro`;
	else if (language.value == 'ja') return `自己紹介`;
	return `自我介绍`;
})

export const F7 = computed(() => {
	if (language.value == 'en') return `Assess Proc`;
	else if (language.value == 'ja') return `考核過程`;
	return `考核过程`;
})

export const F8 = computed(() => {
	if (language.value == 'en') return `ConM`;
	else if (language.value == 'ja') return `産後食`;
	return `月子餐`;
})

export const F9 = computed(() => {
	if (language.value == 'en') return `Baby`;
	else if (language.value == 'ja') return `赤ちゃん数`;
	// return `照顾宝宝数量 累计（个）`;
	return `宝宝数量`;
})

export const F10 = computed(() => {
	if (language.value == 'en') return `explain`;
	else if (language.value == 'ja') return `説明する`;
	return `说明`;
})

export const F11 = computed(() => {
	if (language.value == 'en') return `Skil`;
	else if (language.value == 'ja') return `技能タグ`;
	return `技能标签`;
})

export const F12 = computed(() => {
	if (language.value == 'en') return `HmSho`;
	else if (language.value == 'ja') return `上戸実拍`;
	return `上户实拍`;
})

export const F13 = computed(() => {
	if (language.value == 'en') return `SafeInfo`;
	else if (language.value == 'ja') return `安全資料`;
	return `安全资料`;
})

export const F14 = computed(() => {
	if (language.value == 'en') return `QlfCert`;
	else if (language.value == 'ja') return `資格証書`;
	return `资质证书`;
})

export const F15 = computed(() => {
	if (language.value == 'en') return `SvcTiming`;
	else if (language.value == 'ja') return `サービ期`;
	return `服务档期`;
})

export const F16 = computed(() => {
	if (language.value == 'en') return `CustRec`;
	else if (language.value == 'ja') return `顧客推薦`;
	return `客户推荐`;
})

export const F17 = computed(() => {
	if (language.value == 'en') return `ContInfo`;
	else if (language.value == 'ja') return `連絡方`;
	return `联系方式`;
})

export function F18(price = 0) {
	if (language.value == 'en') return `Phone: Please pay ${price} yuan`;
	else if (language.value == 'ja') return `電話：${price}元をお支払いください`;
	return `为避免骚扰，请支付${price}查看电话`;
}

export const F19 = computed(() => {
	if (language.value == 'en') return `More`;
	else if (language.value == 'ja') return `さらに`;
	return `更多`;
})

export const F20 = computed(() => {
	if (language.value == 'en') return `MedRpt`;
	else if (language.value == 'ja') return `検査報告`;
	return `体检报告`;
})

export const F21 = computed(() => {
	if (language.value == 'en') return `InsSts`;
	else if (language.value == 'ja') return `保険状況`;
	return `保险情况`;
})

export const F22 = computed(() => {
	if (language.value == 'en') return `BgChk`;
	else if (language.value == 'ja') return `背景調査`;
	return `背景调查`;
})

export const F23 = computed(() => {
	if (language.value == 'en') return `Back tuning time`;
	else if (language.value == 'ja') return `背景調査の期間`;
	return `背调时间`;
})

export const F24 = computed(() => {
	if (language.value == 'en') return `AI Intro`;
	else if (language.value == 'ja') return `AI 解説`;
	return `Ai 介绍`;
})

export const F25 = computed(() => {
	if (language.value == 'en') return `AI-generated`;
	else if (language.value == 'ja') return `以下はAIが自動生成します`;
	return `以下内容由AI自动生成`;
})

export const F26 = computed(() => {
	if (language.value == 'en') return `Cl`;
	else if (language.value == 'ja') return `収蔵`;
	return `收藏`;
})