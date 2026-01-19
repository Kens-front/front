<template>
    <section>
        <el-form class="profile_form" label-position="top">
            <div class="avatar-uploader-wrap">
                <el-upload
                    class="avatar-uploader"
                    :show-file-list="false"
                    :auto-upload="false"
                    :on-change="handleChange"
                    accept="image/*"
                >
                    <div v-if="!avatarUrl" class="el-upload">
                        <el-icon><Plus /></el-icon>
                    </div>

                    <div v-else class="image-wrapper">
                        <img :src="avatarUrl" class="image" />
                    </div>
                </el-upload>
            </div>
            <el-form-item label="Имя">
                <el-input v-model="form.first_name" placeholder="Иван"/>
            </el-form-item>

            <el-form-item label="Фамилия">
                <el-input v-model="form.last_name" placeholder="Иванов"/>
            </el-form-item>

            
            <el-form-item label="Телефон">
                <el-input v-model="form.phone" v-maska="'+7(###)###-####'" placeholder="+7912222222"/>
            </el-form-item>

            <el-form-item label="Email">
                <el-input v-model="form.email" placeholder="email@mail.ru"/>
            </el-form-item>
                        
            <el-form-item  v-if="setVisibleElement([RoleList.MENTOR, RoleList.STUDENT])" label="Статус">
                {{ form.status }}
            </el-form-item>

            <el-form-item  v-if="setVisibleElement([RoleList.MENTOR, RoleList.STUDENT])" label="Уровень">
                {{ form.level }}
            </el-form-item>

            

            <div v-if="setVisibleElement([RoleList.MENTOR])" class="textarea">
                <el-form-item label="О себе">
                    <el-input v-model="form.about" type="textarea" placeholder="Я родился ..."/>
                </el-form-item>
            </div>

            <el-form-item  v-if="setVisibleElement([RoleList.STUDENT])" label="Ментор">
                Ментор
            </el-form-item>

            <el-form-item  v-if="setVisibleElement([RoleList.MENTOR, RoleList.STUDENT])" label="Учебное направление">
                Ментор
            </el-form-item>

            <div class="submit">
                <el-form-item label="Действия">
                    <el-button @click="onSubmit">Сохранить</el-button>
                </el-form-item>
            </div>
        </el-form>
    </section>
</template>

<script setup lang="ts">
import { computed, reactive, ref, watch, type ComputedRef } from 'vue'
import { Delete, Download, Plus, ZoomIn } from '@element-plus/icons-vue'
import { ElMessageBox } from 'element-plus'

 
import { useUserStore } from '../store/store'
import { RoleList } from '../types'
import { useSetVisibleElement } from '@/features/common/composables/set-visible-element'
import { generateImageUrl } from '@/shared/helpers'
import { miss } from 'vue-router/dist/experimental/index.mjs'
import { notifySuccess } from '@/shared/config/notifications'

interface IProps {
    role: RoleList | undefined
    id: number
}

const {role, id} = defineProps<IProps>()

const {setVisibleElement} = useSetVisibleElement();


const userStore = useUserStore()


const handlePreview = () => {
  ElMessageBox({
    message: `<img src="${imageUrl.value}" style="width:100%" />`,
    dangerouslyUseHTMLString: true,
    showConfirmButton: false
  })
}
const source = userStore.updateUser


const imageFile = ref<File | null>(null)
const imageUrl = ref<string | null>(null);


const avatarUrl = computed(() => {
    return imageUrl.value ? imageUrl.value : generateImageUrl(source.user.avatar)
})

const form = reactive({
    first_name: source.user.first_name,
    last_name: source.user.last_name,
    email: source.user.email,
    login: source.user.login,
    phone: source.user.phone,
    status: source.user.status,
    about: source.user?.about,

    learn_direction: source.profile?.learn_direction,
    learn_directions: source.profile?.learn_directions ?? [],
    mentorId: source.profile?.mentorId ?? null,
    level: source.profile?.level
})

 


const ROLE_FORMDATA = {
    student: {
        user: ['avatar', 'first_name', 'last_name', 'phone', 'email', 'about'],
        profile: []
    },
    admin: {
        user: ['avatar', 'first_name', 'last_name', 'phone', 'email', 'about'],
        profile: []
    },
    mentor: {
        user: ['avatar', 'first_name', 'last_name', 'phone', 'email', 'about'],
        profile: []
    }
}

const selectedFormdata = computed(() => {
    if (!role) {
        return false
    }
    return ROLE_FORMDATA[role]
}) 

async function onSubmit() {
    try {
        const formData = new FormData()
 
        if (!selectedFormdata.value) {
            return;
        }

        if (imageFile.value && imageFile.value) {
            formData.append('avatar', imageFile.value)   
        }


        await userStore.updateProfile(id, {...form, role: role || ''}, formData, imageUrl.value)

        notifySuccess('Обновление прошло успешно');
    } catch {
        
    }
}
 
const handleChange = (file: any) => {
  imageFile.value = file.raw
  imageUrl.value = URL.createObjectURL(file.raw)
}
 

watch(userStore.updateUser, async () => {
    Object.assign(form, {
        first_name: source.user.first_name,
        last_name: source.user.last_name,
        email: source.user.email,
        login: source.user.login,
        phone: source.user.phone,
        status: source.user.status,
        level: source.profile?.level,

        learn_direction: source.profile?.learn_direction,
        learn_directions: source.profile?.learn_directions ?? [],
        mentorId: source.profile?.mentorId ?? null,
    })
})
</script>

<style lang="scss">
.profile {
    &_form {
        position: relative;
        display: grid;
        grid-template-columns: 1fr 2fr;
        column-gap: 2rem;
    }
}


.avatar-uploader {
    position: relative;
    border: 1px dashed rgba(238, 130, 238, 0.511);
    transition: 1s;
    
    &-wrap {
        display: grid;
        grid-template-rows: 100%;
        grid-row: 4 span;
        margin-bottom: 2rem;
    }

    .el-upload {
        width: 100%;
        height: 100%;
    }

    &:hover {
        border: 1px dashed violet;
    }

    & .actions {
        position: absolute;
        top: 50%;
        display: grid;
        grid-template-columns: max-content max-content;
        width: 100%;
        justify-content: center;
        align-items: center;
        gap: 1rem;
        transform: translateY(-50%);
    }
}

.submit {
    display: grid;
    grid-template-columns: 100%;
    grid-column: 2 / 3;
}

.textarea {
    display: grid;
    grid-column: 2 span;
    min-height: 20rem;

    & .el-form-item  {
        display: grid;
        grid-template-rows: max-content;
    }

    & .el-textarea {
        height: 100%;
    }

    & textarea {
        height: 100%;
    }
}
</style>