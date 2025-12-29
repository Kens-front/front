<template>
    <el-form 
        ref="formRef"
        class="form"
        :rules="rules"
        :model="form"
        @submit.prevent="create" 
    >
        <el-form-item prop="title">
            <el-input 
                v-model="form.title" 
                placeholder="Введите название учебного направления..."
                data-testid="learn-direction-input"
            />
        </el-form-item>

        <el-button native-type="submit" data-testid="learn-direction-submit">Создать</el-button>
    </el-form>
</template>

<script lang="ts" setup>
import { notifySuccess } from '@/shared/config/notifications';
import { useLearnDirectionStore } from '../store';
import type { FormInstance, FormRules } from 'element-plus';
import { reactive, ref } from 'vue';

interface RuleForm {
  title: string
}
const learnDirectionStore = useLearnDirectionStore();

const formRef = ref<FormInstance>()

const form = reactive<RuleForm>({
    title: ''
})

const rules: FormRules = reactive({
    title: [
        {required: false, message: 'Обязательное поле', trigger: 'blur'},
        {min: 4, message: 'Длина не менее 4 символов', trigger: 'blur'},
    ]
})
async function create() {
    if (!formRef.value) {
        return
    }

    await formRef.value.validate(async valid => {
        if (!valid) {
            return;
        }

        try {
            await learnDirectionStore.create(form)
            form.title = ''
            notifySuccess('Учебное направление успешно создано')
        } catch {

        }
    })
}
</script>

<style lang="scss" scoped>
.form {
    display: grid;
    grid-template-columns: 80% 1fr;
    column-gap: 1rem;
}
</style>