<template>
    <div class="page">
        <h1>Выплаты менторам</h1>
        
        <MentorPayoutFilter/>
        
        <MentorPayoutsTable/>
    </div>
</template>


<script setup lang="ts">
import MentorPayoutsTable from '@/widgets/MentorPayoutsTable.vue';
import MentorPayoutFilter from '@/widgets/payouts/MentorPayoutFilter.vue';

 
 
</script>

<style lang="scss" scoped></style>