<!-- 组合式 -->
<script setup>
	import {
		ref,
		reactive, // reactive() 将使对象本身具有响应性
		computed, // 计算属性
		watch, // 侦听器
	} from 'vue';

	import api from '@/api/api';
	import util from '@/utils/util';

	import lCardShop from '@/components/l-card/components/l-card-shop.vue'
	import lCardMineJoin from '@/components/l-card/components/l-card-mineJoin.vue'

	// 参数接收
	const props = defineProps({
		list: {
			type: Array,
			default: () => {
				return []
			}
		},
		type: {
			type: String,
			default: '',
		},
	});
</script>


<template>

	<!-- 我的出价、围观 -->
	<template v-if="['mineJoin', 'circusee'].includes(type)">
		<l-card-mineJoin :info="item" :type="type" v-for="(item,index) in list" :key="item.id" />
	</template>

	<template v-else-if="[''].includes(type)">

	</template>

	<template v-else>
		<l-card-shop :info="item" :type="type" v-for="(item,index) in list" :key="item.id" />
	</template>

</template>


<style lang="scss">
	.top {}

	.main {}

	.bottom {}
</style>