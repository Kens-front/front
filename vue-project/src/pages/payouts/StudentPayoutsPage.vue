<template>
    <div class="page">
        <h1>Оплаты студентов</h1>
        
        <EntitiesFilter
            :filter="filter"
            :users="[]"
            :total="10"
        >
            <el-scrollbar height>
                <StudentPayments/>
            </el-scrollbar>
        </EntitiesFilter>
        <!-- <MentorPayoutFilter>
            <el-scrollbar height>
                <MentorPayoutsTable/>
            </el-scrollbar>
        </MentorPayoutFilter> -->
    </div>
</template>


<script setup lang="ts">
import { useFilter } from '@/features/common/composables/use-filter';
import EntitiesFilter from '@/features/common/EntitiesFilter.vue';
import { useMentorPayoutStore } from '@/features/mentor-payouts/store';
import { userApi } from '@/features/users/api';
import { RoleList, type TUserFull } from '@/features/users/types';
import MentorPayoutsTable from '@/widgets/MentorPayoutsTable.vue';
import MentorPayoutFilter from '@/widgets/payouts/MentorPayoutFilter.vue';
import OpenModal from '@/features/common/OpenModal.vue';
import UpdateMentorPayouts from '@/features/mentor-payouts/components/UpdateMentorPayouts.vue';
import StudentPayments from '@/widgets/payments/StudentPayments.vue';
import { computed, ref } from 'vue';
 const studentPayoutsFilter = {
    start_date: new Date(new Date().setDate(1)),
    end_date: new Date(),
    skip: 1,
    take: 10, 
}

const studentPayoutDto = (filter: Record<keyof typeof studentPayoutsFilter, any>) => ({
    ...filter,
    start_date: studentPayoutsFilter.start_date.toISOString().slice(0, 10),
    end_date: studentPayoutsFilter.end_date.toISOString().slice(0, 10),
    skip: (studentPayoutsFilter.skip - 1) * studentPayoutsFilter.take
})

const mentorPayoutStore = useMentorPayoutStore()

const students = ref<TUserFull []>([])
const {filter, dto} = useFilter(
    studentPayoutsFilter,
     studentPayoutDto,
    (dto) => mentorPayoutStore.onChange(dto),

    async () => {
        const {data} = await userApi.getAll({role: RoleList.STUDENT})
        students.value = data
    }
)
</script>

<style lang="scss" scoped>
 
</style>