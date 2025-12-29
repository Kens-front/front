import type { AxiosResponse } from "axios";
import type { IMentorSlot, IMentorSlotDto } from "../types";
import { axiosInstance } from "@/shared/config/axios";



interface IMentorSlotApi {
  getByMentor: (query: {from: string, to: string}) => Promise<AxiosResponse<IMentorSlot []>>
  getByMentorId: (id: number, query: {date: string}) => Promise<AxiosResponse<IMentorSlot []>>
  create: (dto: IMentorSlotDto) => Promise<AxiosResponse<IMentorSlot>>
  delete: (id: number) => Promise<AxiosResponse<boolean>>
}

export const mentorSlotAPi: IMentorSlotApi = {
  getByMentor(query) {
    return axiosInstance.get(`/mentor-availability/me`, {params: query});
  },

  getByMentorId(id, query) {
    return axiosInstance.get(`/mentor-availability/${id}`, {params: query});
  },


  create(dto) {
    return axiosInstance.post('/mentor-availability', dto)
  },

  delete(id) {
    return axiosInstance.delete(`/mentor-availability/${id}`)
  }
}