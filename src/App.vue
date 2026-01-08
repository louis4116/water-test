<template>
    <div class="w-full min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <CardContainer v-if="authStore.token"/>
      <SignIn v-else/>
    </div>  
</template>

<script setup lang="ts">
import SignIn from './components/signin/SignIn.vue';
import CardContainer from './components/card/CardContainer.vue';
import { useAuthStore } from './stores/authStore';

const authStore=useAuthStore()
</script>

<style scoped>
</style>
