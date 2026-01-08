import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import serverInstance from '@/util/request'

type LoginFormType = {
  email: string
  name: string
}

export const useAuthStore=defineStore('auth',()=>{
  const token=ref<string|null>(null)

  async function signUp(data: LoginFormType) {
    const result = await serverInstance({
      url: 'create-account',
      method: 'post',
      data: {
        name:data.name,
        email:data.email,
        roleLevel: "USER",
        status: "ON"
      },
    })
    return result
  }

  async function getData(id:string) {
     const result = await serverInstance({
      url: `/account/${id}`,
      method: 'get',
    })
    return result
  }
  return {token,signUp,getData}
})