<template>
    <div class="grid">
        <StatisticCard 
            v-if="analytics.data?.allLessonCount !== undefined"
            title="Все занятия"     
            :value="analytics.data.allLessonCount" 
        />

        <StatisticCard 
            v-if="analytics.data?.allCompletedLessonCount !== undefined"
            title="Все завершенные занятия"     
            :value="analytics.data.allCompletedLessonCount" 
        />

        <StatisticCard 
            v-if="analytics.data?.allCloserLessons !== undefined"
            title="Все ближайшие занятия"     
            :value="analytics.data.allCloserLessons" 
        />

        
        <StatisticCard 
            v-if="analytics.data?.allCancelledLessonCount !== undefined"
            title="Все отменные занятия"     
            :value="analytics.data.allCancelledLessonCount" 
        />

        <StatisticCard 
            v-if="analytics.data?.allPaidLessonCount !== undefined"
            title="Все оплаченные занятия"     
            :value="analytics.data.allPaidLessonCount" 
        />

        <StatisticCard 
            v-if="analytics.data?.allSalaryCount?.finalamount !== undefined"
            title="Все оплаченные занятия"     
            :value="Number(analytics.data.allSalaryCount.finalamount)" 
        />
    </div>
</template>

<script setup lang="ts">
import StatisticCard from '@/entities/common/StatisticCard.vue';
import { analyticApi, type IAnalytic } from '@/features/analytics/api';
import { onMounted, reactive } from 'vue';


const analytics = reactive({}) as IAnalytic;
async function getAnalytics() {
    try {
        const {data} = await analyticApi.get();

        Object.assign(analytics, data)
    } catch {

    }
}

onMounted(() => getAnalytics())
</script>

<style lang="scss" scoped>
.grid {
  display: grid;
  grid-template-columns: 1fr 2.5fr 1.5fr 2fr;
  gap: 1.2rem;
}
</style>