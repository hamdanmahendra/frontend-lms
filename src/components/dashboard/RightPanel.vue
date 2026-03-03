<template>
  <div class="right-panel">

    <!-- PROFILE -->
    <div class="profile">
      <div class="avatar-wrapper">
        <img src="https://i.pravatar.cc/120" />
        <div class="gear">⚙️</div>
      </div>

      <h3>SELAMAT DATANG, {{ user?.name?.toUpperCase() }}</h3>
      <p>DI LMS BY ADIVASINDO</p>
    </div>

    <!-- CALENDAR -->
    <div class="calendar">
      <div class="calendar-header">
        <span>‹</span>
        <h4>APRIL 2025</h4>
        <span>›</span>
      </div>

      <div class="days-label">
        <span>SU</span>
        <span>MO</span>
        <span>TU</span>
        <span>WE</span>
        <span>TH</span>
        <span>FR</span>
        <span>SA</span>
      </div>

      <div class="days">
        <span>1</span>
        <span>2</span>
        <span>3</span>
        <span class="active">4</span>
        <span>5</span>
        <span>6</span>
        <span>7</span>
      </div>
    </div>

    <!-- JADWAL -->
    <div class="schedule">
      <h5>JADWAL PEMATERI</h5>

      <div class="schedule-item">
        <div class="icon blue">📘</div>
        <div>
          <p class="title">Storytelling dalam Pemasaran</p>
          <span>09:00 - 11:00 With mr. jiam</span>
        </div>
        <span class="arrow">›</span>
      </div>

      <div class="schedule-item">
        <div class="icon red">❮❯</div>
        <div>
          <p class="title">Pemrograman Frontend Modern</p>
          <span>12:00 - 14:00 With mr. firman</span>
        </div>
        <span class="arrow">›</span>
      </div>

      <div class="schedule-item">
        <div class="icon yellow">⚙</div>
        <div>
          <p class="title">Pengembangan API</p>
          <span>14:30 - 15:30 With mr. Parija</span>
        </div>
        <span class="arrow">›</span>
      </div>
    </div>

    <!-- UPGRADE CARD -->
    <div class="upgrade-card">
      <p class="small">UPGRADE SKILL</p>
      <h4>Mastering Cloud Architecture 2025</h4>
    </div>

  </div>
</template>
<script setup>
import { ref, onMounted } from "vue"

const user = ref(null)

onMounted(() => {
  const stored = localStorage.getItem("user")
  if (stored) {
    user.value = JSON.parse(stored)
  }
})
</script>
<style scoped>
.right-panel {
  width: 320px;
  background: #ffffff;
  padding: 30px;
  border-left: 1px solid #eee;
  overflow-y: auto;
}

/* PROFILE */
.profile {
  text-align: center;
  margin-bottom: 30px;
}

.avatar-wrapper {
  position: relative;
  display: inline-block;
}

.avatar-wrapper img {
  width: 90px;
  height: 90px;
  border-radius: 50%;
}

.gear {
  position: absolute;
  bottom: 5px;
  right: 0;
  background: #f1f5f9;
  padding: 5px;
  border-radius: 50%;
  font-size: 12px;
}

.profile h3 {
  margin-top: 15px;
  font-size: 14px;
  font-weight: 700;
  color: #1e293b;
}

.profile p {
  font-size: 11px;
  color: #94a3b8;
  margin-top: 5px;
}

/* CALENDAR */
.calendar {
  background: #241f5c;
  border-radius: 20px;
  padding: 20px;
  color: white;
  margin-bottom: 30px;
}

.calendar-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.calendar-header h4 {
  font-size: 14px;
}

.days-label,
.days {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
}

.days span {
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
}

.days span.active {
  background: #6366f1;
  box-shadow: 0 0 10px rgba(99,102,241,0.6);
}

/* SCHEDULE */
.schedule h5 {
  font-size: 12px;
  letter-spacing: 1px;
  color: #94a3b8;
  margin-bottom: 15px;
}

.schedule-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 18px;
}

.schedule-item .icon {
  width: 38px;
  height: 38px;
  min-width: 38px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
}

.schedule-item div {
  flex: 1;
}

.schedule-item .title {
  font-size: 13px;
  font-weight: 600;
  color: #1e293b;
}

.schedule-item span {
  font-size: 11px;
  color: #94a3b8;
}

.arrow {
  color: #cbd5e1;
}

.blue { background: #e0e7ff; }
.red { background: #fee2e2; }
.yellow { background: #fef3c7; }

/* UPGRADE CARD */
.upgrade-card {
  margin-top: 30px;
  background: linear-gradient(135deg,#06b6d4,#3b82f6);
  padding: 25px;
  border-radius: 20px;
  color: white;
}

.small {
  font-size: 10px;
  opacity: 0.8;
  letter-spacing: 1px;
}

.upgrade-card h4 {
  margin-top: 10px;
  font-size: 16px;
}
</style>