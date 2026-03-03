<template>
  <div class="otp-wrapper">

    <h2 class="title">Verify Your Account</h2>
    <p class="subtitle">
      Please enter the OTP sent to your email.
    </p>

    <label>Enter OTP</label>
    <input v-model="otp" class="input" placeholder="Enter OTP" />

    <button class="primary-btn" @click="verifyOtp">
      Login
    </button>

    <p class="back">
      <span @click="emit('go-login')">← Back to Login</span>
    </p>

  </div>
</template>

<script setup>
import { ref } from "vue"

const otp = ref("")
const props = defineProps({
  email: String
})
const emit = defineEmits(["otp-success","go-login"])

const verifyOtp = async () => {
  const res = await fetch("http://localhost:5000/api/auth/verify-otp", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: props.email,
      otp: otp.value
    })
  })

  if (res.ok) {
    const data = await res.json()
    localStorage.setItem("token", data.token)
    localStorage.setItem("token", data.token)
    localStorage.setItem("user", JSON.stringify(data.user))
    emit("otp-success")
  }
}
</script>

<style scoped>
.otp-wrapper {
  width: 100%;
  display: flex;
  flex-direction: column;
}

.title {
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 6px;
}

.subtitle {
  color: #6b7280;
  margin-bottom: 30px;
}

.input {
  padding: 14px;
  border-radius: 12px;
  border: 1px solid #e5e7eb;
  margin-bottom: 20px;
}

.primary-btn {
  padding: 14px;
  border-radius: 12px;
  background: linear-gradient(90deg, #4338ca, #7e22ce);
  color: white;
  font-weight: 600;
  margin-bottom: 20px;
}

.back span {
  color: #4f46e5;
  cursor: pointer;
  font-size: 14px;
}
</style>