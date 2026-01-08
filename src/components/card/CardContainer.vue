<template>
  <div class="flex justify-center items-center flex-col">
    <el-form ref="createRef" :model="cardModel" :rules="formRule" label-width="100px" class="flex">
      <el-form-item label="email" prop="email">
        <el-input v-model="cardModel.email" />
      </el-form-item>
      <el-form-item label="name" prop="name">
        <el-input v-model="cardModel.name" />
      </el-form-item>
      <el-form-item label='身分'>
         <el-select v-model="cardModel.roleLevel" placeholder="請輸入你的身分">
        <el-option label="Admin" value="Admin" />
        <el-option label="User" value="User" />
      </el-select>
      </el-form-item>
       <el-form-item>
        <el-button type="primary" @click="submitForm(createTemplate)"> 新增 </el-button>
      </el-form-item>
    </el-form>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <Card v-for="item in cardData" :key="item.key" :data="item" @handle-delete="handleDelete"/>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref , useTemplateRef } from 'vue';
import type { FormInstance, FormRules } from 'element-plus'
import { nanoid } from 'nanoid';
import Card from './Card.vue';

type Card={
        key:string,
        name:string,
        email:string,
        roleLevel: string,
        status: string,
        createdAt:string
}

const cardData=ref<Card[]>([
  {
        key:nanoid(),
        name:'one',
        email:'das@czx.com',
        roleLevel: "ADMIN",
        status: "ON",
        createdAt:'2024-01-15'
  },{
    key:nanoid(),
        name:'czx',
        email:'czx@23.com',
        roleLevel: "USER",
        status: "ON",
        createdAt:'2024-01-15'
  },{
    key:nanoid(),
    name:'bcv',
    email:'jkyuj@cas.com',
    roleLevel: "USER",
    status: "ON",
        createdAt:'2024-01-15'
  }
])

const cardModel=ref<Pick<Card,'name'|'email'|'roleLevel'|'status'|'createdAt'>>({
  name:'',
  email:'',
  roleLevel: "USER",
  status: 'ON',
  createdAt:'2024-01-15'
})

const formRule=ref<FormRules<Pick<Card,'name'|'email'|'roleLevel'|'status'|'createdAt'>>>({
   email: [{ required: true, message: '請輸入信箱', trigger: 'blur', type: 'email' }],
    name: [
    { required: true, message: '請輸入名字', trigger: 'blur' },
    { min: 3, max: 18, message: '長度需3至10位元', trigger: 'blur' },
  ],
})

const createTemplate=useTemplateRef('createRef')

const submitForm=async(formEl: FormInstance)=>{
  try{
    await formEl.validate()
    cardData.value.push({key:nanoid(),...cardModel.value})
    formEl.resetFields()
  }catch(e){
    console.log(e)
  }
}


const handleDelete=(id:string)=>{
  cardData.value=cardData.value.filter(item=>item.key!==id)
}
</script>

<style scoped>

</style>