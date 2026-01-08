<template>
  <div class="w-full max-w-md">
    <div class="bg-white rounded-2xl shadow-xl p-8 md:p-10">
       <el-form ref="form" :model="formModel" :rules="formRule"  >
         <el-form-item label="姓名" prop="name">
           <el-input v-model="formModel.name" />
         </el-form-item>
    <el-form-item label="電子信箱" prop="email">
      <el-input v-model="formModel.email" />
    </el-form-item>
    <el-form-item>
      <el-button
        type="primary"
        @click="submitForm(formTemplate)"
        class="m-auto"
      >
        登入
      </el-button></el-form-item>
     </el-form>
    </div>    
  </div> 
</template>

<script setup lang="ts">
import { onMounted, ref , useTemplateRef } from 'vue';
import type { FormInstance, FormRules } from 'element-plus'
import axios from 'axios';
import { useAuthStore } from '@/stores/authStore';

type LoginFormType = {
  email: string
  name: string
}

const authStore=useAuthStore()

const formTemplate=useTemplateRef('form')

const formModel=ref({
  name:"",
  email:"",
})

const formRule = ref<FormRules<LoginFormType>>({
  email: [{ required: true, message: '請輸入信箱', trigger: 'blur', type: 'email' }],
  name: [
    { required: true, message: '請輸入名字', trigger: 'blur' },
    { min: 3, max: 18, message: '長度需3至10位元', trigger: 'blur' },
  ],
})

const submitForm=async(formEl: FormInstance | null)=>{
if (!formEl) return
try {
    await formEl.validate()
    const result =await authStore.signUp(formModel.value) as any
    if(result.account.id){
      authStore.$state.token=result.account.id
    }

  }catch(e){
    console.log(e)
  }
}
</script>

<style scoped>
  .el-button{
    width: 100%;
  }
</style>