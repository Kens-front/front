<template>
    <div>
        <div>
            <h1>Выплаты менторам</h1>
        </div>
        
        <MentorPayoutFilter/>
        
        <MentorPayoutsTable/>
    </div>
</template>


<script setup lang="ts">
import MentorPayoutsTable from '@/widgets/MentorPayoutsTable.vue';
import MentorPayoutFilter from '@/widgets/payouts/MentorPayoutFilter.vue';

 
 
</script>

<style lang="scss" scoped></style>