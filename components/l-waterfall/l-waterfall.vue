<!-- 组合式 -->
<script setup>
	import {
		ref,
		watch,
		toRefs,
		reactive,
		withDefaults,
	} from 'vue';

	// import cardList from './components/card-list.vue'
	import lCardShopVue from '@/components/l-card/components/l-card-shop.vue'

	const props = defineProps({
		// 背景颜色
		backgroundColor: {
			type: String,
			default: 'transparent',
		},
		borderRadius: {
			type: String,
			default: '',
		},
		type: {
			type: String,
			default: 'shop',
		},
		list: {
			type: Array,
			default: () => {
				return [];
			}
		},
	})

	const {
		list
	} = toRefs(props);
	watch(() => props.list, (n) => {
		if (!n.length) {
			pages.list1 = [];
			pages.list2 = [];
		}
	}, {
		deep: true
	})

	// 参数
	const pages = reactive({
		list1: [],
		list2: [],
	})

	function changeList(e) {
		// console.log(123, e);
		// 这点非常重要：e.name在这里返回是list1或list2，要手动将数据追加到相应列
		pages[e.name].push(e.value);
	}

	const emit = defineEmits(['change'])
</script>

<template>
	<uv-waterfall ref="waterfall" v-model="list" :columnGap="15" :left-gap="0" :right-gap="0" @changeList="changeList"
		v-if="list.length">
		<template v-slot:list1>
			<!-- 为了磨平部分平台的BUG，必须套一层view -->
			<view>
				<l-card-shop-vue skip :info="item" :index="index" v-for="(item, index) in pages.list1" :key="index" />
			</view>
		</template>
		<template v-slot:list2>
			<!-- 为了磨平部分平台的BUG，必须套一层view -->
			<view>
				<l-card-shop-vue skip :info="item" :index="index" v-for="(item, index) in pages.list2" :key="index" />
			</view>
		</template>
	</uv-waterfall>

	<!-- 暂无数据 -->
	<view class="no_data pt60" v-if="!list.length">暂无数据</view>
</template>


<style lang="scss" scoped>
</style>