<template>
  <div class="sidebar">

    <!-- LOGO -->
    <div class="logo">
      <div class="logo-box">
        🎓
      </div>
      <span class="brand">
        adivas<span class="accent">indo</span>
      </span>
    </div>

    <!-- MENU -->
    <ul class="menu">
      <li class="active">
        <span class="icon">🏠</span>
        Dashboard
      </li>

      <li>
        <span class="icon">📘</span>
        Modul
      </li>

      <li>
        <span class="icon">👥</span>
        Peserta
      </li>

      <li>
        <span class="icon">💬</span>
        Group Chat
      </li>

      <li>
        <span class="icon">🎤</span>
        Pemateri
      </li>
    </ul>

    <!-- PROFILE SECTION -->
    <div class="profile-section">
      <p class="profile-title">PROFILE</p>

      <ul class="menu small">
        <li>
          <span class="icon">⚙️</span>
          Settings
        </li>

        <li>
          <span class="icon">📅</span>
          Kalender
        </li>
      </ul>
    </div>

    <!-- LOGOUT -->
    <div class="logout" @click="logout">
      ⎋ Log Out
    </div>

  </div>
</template>
<script setup>
import { useRouter } from "vue-router"

const router = useRouter()

const logout = () => {
  localStorage.removeItem("token")
  localStorage.removeItem("user")
  router.push("/auth")
}
</script>
<style scoped>
.sidebar {
  height: 100vh;       /* FULL HEIGHT */
  background: #241f5c;
  padding: 30px 25px;
  color: #cbd5e1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

/* LOGO */
.logo {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 40px;
}

.logo-box {
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg,#6366f1,#8b5cf6);
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  font-size: 18px;
}

.brand {
  font-weight: 600;
  color: white;
  font-size: 18px;
}

.accent {
  color: #a5b4fc;
}

/* MENU */
.menu {
  list-style: none;
  padding: 0;
}

.menu li {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 15px;
  border-radius: 12px;
  cursor: pointer;
  transition: 0.3s;
  font-size: 14px;
}

.menu li:hover {
  background: rgba(255,255,255,0.05);
}

.menu li.active {
  background: rgba(255,255,255,0.08);
  color: white;
}

/* ICON */
.icon {
  font-size: 16px;
  width: 20px;
}

/* PROFILE */
.profile-section {
  margin-top: 30px;
}

.profile-title {
  font-size: 12px;
  letter-spacing: 1px;
  margin-bottom: 15px;
  color: #94a3b8;
}

.small li {
  font-size: 13px;
}

/* LOGOUT */
.logout {
  display: flex;
  align-items: center;
  gap: 12px;
  color: #ef4444;
  font-size: 14px;
  cursor: pointer;
  margin-top: 30px;
}
</style>