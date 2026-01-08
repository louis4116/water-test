<template>
  <el-card style="max-width: 480px">
    <template #header>姓名:{{ props.data.name }}</template>
    <ul class="flex items-start flex-col">
     <li>信箱:{{props.data.email}}</li>
     <li>身分:{{props.data.roleLevel}}</li>
     <li>創建日期:{{props.data.createdAt}}</li>
    </ul>
    <template #footer>
       <el-button link type="primary" size="small" @click="handleDelete(props.data.key)">
          刪除
        </el-button>
    </template>
  </el-card>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';

const props=defineProps(['data'])

const emits=defineEmits(['handle-delete'])

const handleDelete=(id:string)=>{
  emits('handle-delete',id)
}

</script>

<style scoped>

</style>