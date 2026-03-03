<template>
  <div class="dashboard-wrapper">
    <Sidebar />
    <MainContent />
    <RightPanel />
  </div>
</template>

<script setup>
import Sidebar from "@/components/dashboard/Sidebar.vue"
import MainContent from "@/components/dashboard/MainContent.vue"
import RightPanel from "@/components/dashboard/RightPanel.vue"
</script>

<style scoped>
.dashboard-wrapper {
  display: grid;
  grid-template-columns: 260px 1fr 320px;
  height: 100vh;
  background: #f5f7fb;
}
</style>