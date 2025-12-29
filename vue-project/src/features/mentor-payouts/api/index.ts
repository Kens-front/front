import type { AxiosResponse } from "axios";
import type { IMentorPayout } from "../types";
import { axiosInstance } from "@/shared/config/axios";



interface IMentorPayoutApi {
    get: (filter: any) => Promise<AxiosResponse<IMentorPayout []>>
    update: (payoutId: number, dto: Partial<IMentorPayout>) => Promise<AxiosResponse<IMentorPayout>>
}

export const mentorPayoutApi: IMentorPayoutApi = {
    get(filter) {
        return axiosInstance.get('/mentor-payout', {params: filter})
    },
    update(payoutId, dto) {
        return axiosInstance.patch(`/mentor-payout/${payoutId}`, dto)
    },
}