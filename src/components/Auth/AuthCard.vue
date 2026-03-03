<template>
  <div class="auth-wrapper">
    <div class="auth-card">

      <!-- LEFT PANEL -->
      <div class="left-panel">
        <div>
          <div class="brand">
            <div class="icon">🎓</div>
            <span>adhivas<span class="accent">indo</span></span>
          </div>

          <h1>
            Elevate your learning
            journey with us.
          </h1>

          <p>
            Access your personalized dashboard,
            track progress, and collaborate with your mentors.
          </p>
        </div>

        <small>
          Joined by over 2,000+ students worldwide
        </small>
      </div>

      <!-- RIGHT PANEL -->
      <div class="right-panel">
        <div class="flip-container" :class="currentView">

          <!-- LOGIN -->
          <div class="card-face login">
            <LoginForm
              @go-register="currentView='register'"
              @login-success="handleLoginSuccess"
            />
          </div>

          <!-- REGISTER -->
          <!-- <div class="card-face register">
            <RegisterForm
              @go-login="currentView='login'"
            />
          </div> -->

          <!-- OTP -->
          <div class="card-face otp">
            <OtpForm
              :email="loginEmail"
              @otp-success="handleDashboard"
              @go-login="currentView='login'"
            />
          </div>

        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref } from "vue"
import { useRouter } from "vue-router"

import LoginForm from "./LoginForm.vue"
import RegisterForm from "./RegisterForm.vue"
import OtpForm from "./OtpForm.vue"

const router = useRouter()
const currentView = ref("login")
const loginEmail = ref("")

const handleLoginSuccess = (email) => {
  loginEmail.value = email
  currentView.value = "otp"
}

const handleDashboard = () => {
  router.push("/dashboard")
}
</script>

<style scoped>

/* Wrapper untuk memastikan center */
.auth-wrapper {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

/* Card utama */
.auth-card {
  width: 1000px;
  height: 600px;
  background: white;
  border-radius: 20px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  overflow: hidden;
  box-shadow: 0 25px 70px rgba(0,0,0,0.15);
}

/* LEFT */
.left-panel {
  background: linear-gradient(135deg,#312e81,#6b21a8);
  color: white;
  padding: 60px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 600;
}

.icon {
  background: white;
  color: #312e81;
  padding: 6px 10px;
  border-radius: 8px;
}

.accent {
  color: #a5b4fc;
}

.left-panel h1 {
  font-size: 36px;
  margin-top: 40px;
  line-height: 1.3;
}

/* LEFT */
.left-panel {
  background: linear-gradient(135deg,#312e81,#6b21a8);
  color: white;
  padding: 60px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

/* RIGHT */
/* RIGHT */
.right-panel {
  position: relative;
  perspective: 1200px;
  padding: 60px;
}

/* FLIP CONTAINER */
.flip-container {
  width: 100%;
  height: 100%;
  position: relative;
  transform-style: preserve-3d;
  transition: transform 0.7s ease;
}

/* STATES */
.flip-container.login {
  transform: rotateY(0deg);
}

.flip-container.register {
  transform: rotateY(180deg);
}

.flip-container.otp {
  transform: rotateY(-180deg);
}

.card-face.login {
  transform: rotateY(0deg);
}

.card-face.register {
  transform: rotateY(180deg);
}

.card-face.otp {
  transform: rotateY(-180deg);
}

/* CARD FACE */
.card-face {
  position: absolute;
  inset: 0;
  backface-visibility: hidden;
}

/* ROTATION EACH FACE */
.card-face.login {
  transform: rotateY(0deg);
}

.card-face.register {
  transform: rotateY(180deg);
}

.card-face.otp {
  transform: rotateY(-180deg);
}

.card-face {
  display: flex;
  flex-direction: column;
  justify-content: center;
}

</style>