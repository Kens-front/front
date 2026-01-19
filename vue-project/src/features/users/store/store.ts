import { defineStore } from "pinia";
import { computed, reactive, ref, type Reactive } from "vue";
import { RoleList, USER_STATUSES, type IUpdateUserFull, type IUser, type IUserForm, type IUserFull, type IUserUpdateForm, type TUserFull, type TUserFullSpread } from "../types";
import { userApi, type TProfile } from "../api";


export interface IMentorProfile {
    learn_directions: []
    userId: number
}

export interface IStudentProfile {
    learn_direction: []
    user: TUserFull
}

export const useUserStore = defineStore('users', () => {
    const users = ref<(TUserFullSpread & { index: number, availableLessons?: number })[]>([]);

    const updateUser = reactive({
        user: {
            first_name: '',
            last_name: '',
            email: '',
            login: '',
            phone: '',
            status: USER_STATUSES.ACTIVE,
            role: RoleList.STUDENT,
        },
        profile: {}
    }) as Reactive<IUserFull>


    const newUser = reactive({
        user: {} as IUser,
        profile: {
        } as TProfile
    })

    const userWithoutAdmin = computed(() => users.value.filter(user => user.role !== RoleList.ADMIN));

    async function createUser(payload: IUserForm) {
        const { data } = await userApi.create({ ...payload, ...newUser.profile })

        const newItem = {
            id: data.user.id,

            first_name: data.user.first_name,

            last_name: data.user.last_name,

            email: data.user.email,

            phone: data.user.phone,

            role: data.user.role,

            login: data.user.login,

            status: data.user.status,

            fullname: data.user.fullname,

            deletedAt: data.user.deletedAt,

            student_profile: data.user?.student_profile,

            mentor_profile: data.user?.mentor_profile,

            chats: data.user.chats,
        } as TUserFullSpread

        const lastUserIndex = users.value[users.value.length - 1]?.index || 0
        users.value.push({ ...newItem, index: lastUserIndex + 1 })
    }

    async function getAll(query?: any) {
        const { data } = await userApi.getAll(query)
        users.value = data.map((user, index) => ({ ...user, index: index + 1 }));
    }

    async function getOne(id: number) {
        const { data } = await userApi.getOne(id)
        updateUser.user = data.user
        updateUser.profile = data.profile
    }

    async function getProfile() {
        const { data } = await userApi.getProfile()
        updateUser.user = data.user
        updateUser.profile = data.profile
    }

    async function update(id: number, form: IUserUpdateForm) {
        const { first_name, last_name, email, about, login, phone, status, learn_direction, learn_directions, mentorId, level } = form

        const user = {
            first_name,
            last_name,
            email,
            login,
            phone,
            status,
            about,
        }

        const profile = {
            [updateUser.user.role === RoleList.MENTOR ? 'learn_directions' : 'learn_direction']: updateUser.user.role === RoleList.MENTOR ? learn_directions : learn_direction,
            level
        }

        if (updateUser.user.role === RoleList.STUDENT) {
            profile.mentorId = mentorId
        }

        return userApi.update(id, { user, profile })
    }

    async function updateProfile(id: number, dto: IUserUpdateForm, form: FormData, isFileChanged: string | null) {
        if (isFileChanged || isFileChanged === '') {
            updateProfileAvatar(form)
        }

        return Promise.all([update(id, dto)])

    }

    async function updateProfileAvatar(form: FormData) {
        return userApi.updateProfileAvatar(form)

    }



    function setRole(role: RoleList) {
        newUser.user.role = role;
    }
    return {
        newUser,
        users,
        updateUser,
        userWithoutAdmin,
        createUser,
        setRole,
        getAll,
        update,
        getOne,
        getProfile,
        updateProfile,
    }
})