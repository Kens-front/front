<template>
    <section class="filter">
        <div class="wrap">
            <el-select 
                v-if="setVisibleElement([RoleList.ADMIN])"
                v-model="mentorPayoutFilter.mentorId"
            >
                <el-option 
                    v-for="mentor in mentors"
                    :key="mentor.id"
                    :label="mentor.fullname"
                    :value="mentor.id"
                >

                </el-option>
            </el-select>

            <el-date-picker
                v-model="mentorPayoutFilter.start_date"
                type="date"
                placeholder="Начало периода"
             />

            <el-date-picker
                v-model="mentorPayoutFilter.end_date"
                type="date"
                placeholder="Конец периода"
            />
        </div>
    </section>
</template>

<script lang="ts" setup>
import { useSetVisibleElement } from '@/features/common/composables/set-visible-element';
import { useMentorPayoutStore } from '@/features/mentor-payouts/store';
import { userApi } from '@/features/users/api';
import { RoleList, type TUserFull } from '@/features/users/types';
import { computed, onMounted, reactive, ref, watch } from 'vue';

const {setVisibleElement} = useSetVisibleElement()
const mentorPayoutStore = useMentorPayoutStore()
const mentors = ref<TUserFull[]>([])
const mentorPayoutFilter = reactive({
    mentorId: null,
    start_date: new Date(new Date().setDate(1)),
    end_date: new Date() 
})

const mentorPayoutDto = computed(() => ({
    ...mentorPayoutFilter,
    start_date: mentorPayoutFilter.start_date.toISOString().slice(0, 10),
    end_date: mentorPayoutFilter.end_date.toISOString().slice(0, 10),
}))
async function onChange(filter: any) {
    try {
        await mentorPayoutStore.onChange(mentorPayoutDto.value)
    } catch {

    }
}


watch(mentorPayoutFilter, (newValue) => {
    onChange(newValue)
})

onMounted(async () => {
    try {
        const {data} = await userApi.getAll({role: RoleList.MENTOR})
        mentors.value = data

        onChange(mentorPayoutDto.value)
    } catch {

    }
})
</script>

<style lang="scss" scoped>

.filter {
    display: flex;
    justify-content: end;
}

.wrap {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(20rem, 1fr));
    column-gap: 1rem;
    width: 100%;
 
}

</style>