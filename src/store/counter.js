import { defineStore} from 'pinia'
import { computed, ref } from 'vue'

// 定义并导出一个 store
export const useCounterStore = defineStore('counter', () =>{
    // 使用 组合 API 定义 store
    const count = ref(0)

    // 定义同步 action
    const increment = () => {
        count.value++
    }

    // 定义 getter
    const doubleCount = computed(() => count.value * 2) 

    // 定义异步 action


    return { count, doubleCount, increment }
})