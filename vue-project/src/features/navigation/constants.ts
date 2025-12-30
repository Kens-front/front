import { Navigation } from "@/shared/constants/navigation";
import { RoleList } from "../users/types";


export const NAVIGATION_LINKS = [
    {label: 'Главная', href: Navigation.HOME, roles: []},
    {label: 'Мой профиль', href: Navigation.PROFILE, roles: []},
    {label: 'Учебные направления', href: Navigation.LEARN_DIRECTIONS, roles: [RoleList.ADMIN]},
    {label: 'Менторы', href: Navigation.MENTORS, roles: [RoleList.ADMIN]},
    {label: 'Студенты', href: Navigation.STUDENTS, roles: [RoleList.ADMIN]},
    {label: 'Мои студенты', href: Navigation.STUDENTS, roles: [RoleList.MENTOR]},
    {label: 'Рабочий график', href: Navigation.SLOTS, roles: [RoleList.MENTOR]},
    {label: 'Занятия', href: Navigation.LESSONS, roles: []},
    {label: 'Чаты', href: Navigation.CHATS, roles: []},
    {label: 'Выплаты', href: Navigation.MENTOR_PAYOUTS, roles: [RoleList.ADMIN, RoleList.MENTOR]},
    {label: 'Оплаты', href: Navigation.STUDENT_PAYOUTS, roles: [RoleList.ADMIN, RoleList.STUDENT]},
    {label: 'Домашние занятия', href: Navigation.HOMEWORKS, roles: []},
    {label: 'Создание домашнего занятия', href: Navigation.CREATE_HOMEWORKS, roles: [RoleList.MENTOR]},
];