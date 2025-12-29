<template>
    <div class="wrap">
        <el-select v-model="reason">
            <el-option
                v-for="option in CLOSE_REASONS"
                :key="option.label"
                :value="option.value"
                :label="option.label"
            >

            </el-option>
        </el-select>

        <el-button @click="onClick" type="primary">
            Закрыть занятие
        </el-button>
    </div>
</template>


<script setup lang="ts">
import { ref } from 'vue';
import { useLessonSlotStore } from '../store';
import { notifySuccess } from '@/shared/config/notifications';
interface IProps {
    lessonId: number
}

const {lessonId} = defineProps<IProps>()
const CLOSE_REASONS = [
    {label: 'Успешное завершение', value:'completed_successfully'},
    {label: 'Студент не пришёл', value: 'student_no_show'},
    {label: 'Ментор не пришёл', value: 'mentor_no_show'},
    {label: 'Отмена ментором (неуважительная)', value: 'mentor_no_show'},
    {label: 'Отмена студентом (неуважительная)', value: 'student_no_show'},
    {label: 'Отмена ментором (уважительная)', value: 'scheduled_reschedule'},
    {label: 'Отмена студентом (уважительная)', value: 'scheduled_reschedule'},
    {label: 'Перенос', value: 'scheduled_reschedule'}
]

const lessonSlotStore = useLessonSlotStore()
const reason = ref('')

async function onClick() {
    try {
        await lessonSlotStore.updateLessonSlot(lessonId, {reason:reason.value })
        notifySuccess('Занятие успешно закрыто')
    } catch {

    }
}
</script>

<style lang="scss" scoped>
.wrap {
    display: grid;
    grid-template-columns: 4fr 1fr;
    column-gap: 1.6rem;
}
</style>   