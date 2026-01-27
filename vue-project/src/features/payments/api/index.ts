import type { AxiosResponse } from "axios";
import type { IStudentPayout } from "../types";
import { axiosInstance } from "@/shared/config/axios";



interface IStudentPaymentApi {
    get: () => Promise<AxiosResponse<IStudentPayout []>>
}


export const studentPaymentApi: IStudentPaymentApi = {
    get() {
        return axiosInstance.get('/payment')
    },
}