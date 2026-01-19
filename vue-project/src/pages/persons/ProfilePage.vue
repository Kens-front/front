<template>
    <div class="page">
        <el-scrollbar>
            <UpdateUserForm>
                <UpdateProfile :role="role" :id="authStore.userData?.user?.id || 0"/>
            </UpdateUserForm>
        </el-scrollbar>
    </div>
</template>

<script setup lang="ts">
import { useLearnDirectionStore } from '@/features/learnDirections/store';
import   UpdateUser from '@/features/users/components/UpdateUser.vue';
import { useUserStore } from '@/features/users/store/store';
import UpdateUserForm  from '@/widgets/persons/UpdateUserForm.vue';
import { useAuthStore } from '@/features/auth/store';
import { computed, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { RoleList } from '@/features/users/types';
import UpdateProfile from '@/features/users/components/UpdateProfile.vue';

const route = useRoute()
 
const authStore = useAuthStore()
const userStore = useUserStore();
const learnDirection = useLearnDirectionStore()

const role = computed(() => authStore.userData.user?.role)
onMounted(async () => {
    try {
 
        Promise.allSettled([userStore.getProfile()])
    } catch {

    }
})
</script>

<style lang="scss" scoped>
.page {
    grid-template-rows: 100%;
    height: 100%;
}
.top {
    display: flex;
    align-items: center;
    justify-content: space-between;
}
</style>