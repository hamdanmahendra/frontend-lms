<template>
  <div class="auth-page">
    <AuthCard />
  </div>
</template>

<script setup>
import AuthCard from "@/components/Auth/AuthCard.vue";
</script>

<style scoped>
.auth-page {
  min-height: 100vh;
  background: #f3f4f6;
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>