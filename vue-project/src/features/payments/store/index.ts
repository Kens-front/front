import { defineStore } from "pinia";
import { computed, ref } from "vue";
import type { IStudentPayout } from "../types";
import { studentPaymentApi } from "../api";
import { dateToHHmm, dateToISOS } from "@/shared/helpers";


export const useStudentPaymentStore = defineStore('payment', () => {

    const studentPayments = ref<IStudentPayout []>([]);

    const studentPaymentsWithIndexes = computed(() => studentPayments.value.map((payment, index) => {
        const paidDate = payment.paidAt ? `${dateToISOS(new Date(payment.paidAt))} ${dateToHHmm(new Date(payment.paidAt))}` : null;
        return {
            ...payment, 
            index, 
            status: payment.status === 'paid' ? 'Оплачено' : 'Не оплачено',
            paidAt: paidDate
        }
    }))
 
    async function getAll() {
        const {data} = await studentPaymentApi.get()
        studentPayments.value = data;
        console.log(data)
    }

    return {
        studentPayments,
        studentPaymentsWithIndexes,
        getAll
    }
})