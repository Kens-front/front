import { defineStore } from "pinia";
import { reactive, ref } from "vue";
import type { IMentorPayout } from "../types";
import { mentorPayoutApi } from "../api";



export const useMentorPayoutStore = defineStore('mentor-payout', () => {
    const mentorPayouts = ref<IMentorPayout []>([])
    const mentorPayoutFilter = reactive({
        mentorId: null,
        start_date: null,
        end_date: null
    })


    async function onChange(filter: {mentorId: number | null, start_date: string, end_date: string}) {
        const {data} = await mentorPayoutApi.get(filter)
        mentorPayouts.value = data
    }

    return {
        mentorPayouts,
        mentorPayoutFilter,
        onChange
    }
})