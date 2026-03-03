<template>

  <h2 class="title">Welcome Back!</h2>
  <p class="subtitle">Sign in with OTP to access your account.</p>

  <label>Email Address</label>
  <input v-model="form.email" class="input" placeholder="juliana@adhivasindo.com" />

  <label>Password</label>
  <input type="password" v-model="form.password" class="input" placeholder="Enter your password" />

  <label>Verification Code</label>

  <div class="captcha-group">
    <img :src="captchaUrl" />
    <button @click="loadCaptcha" class="refresh">↻</button>
    <input 
      v-model="form.captcha" 
      class="input small" 
      placeholder="Enter code"
    />
  </div>

  <!-- <input v-model="form.captcha" class="input" placeholder="Enter the code shown above" /> -->

  <!-- PRIMARY BUTTON -->
  <button class="primary-btn" @click="handleLogin">
    Sign In with OTP
  </button>

  <!-- <div v-if="showOtp" style="margin-top:20px">
    <label>Enter OTP</label>
    <input v-model="otp" class="input" placeholder="Enter OTP" />
    <button class="primary-btn" @click="verifyOtp">
      Verify OTP
    </button>
  </div> -->

  <!-- DIVIDER -->
  <!-- <div class="divider">
    <div class="line"></div>
    <span>OR CONTINUE WITH</span>
    <div class="line"></div>
  </div>

  <div class="social">
    <button class="social-btn">
      <span class="social-icon">G</span>
      Google
    </button>

    <button class="social-btn">
      <span class="social-icon"></span>
      Apple
    </button>
  </div> -->

  <!-- REGISTER -->
  <p class="register">
    Don't have an account?
    <span @click="emit('go-register')">Register Now</span>
  </p>

</template>

<script setup>
import { ref, onMounted } from "vue"
import { useRouter } from "vue-router"

const router = useRouter()
const loading = ref(false)
const emit = defineEmits(["login-success","go-register"])

const form = ref({
  email: "",
  password: "",
  captcha: ""
})

const showOtp = ref(false)
const captchaUrl = ref("")

const loadCaptcha = () => {
  captchaUrl.value =
    `http://localhost:5000/api/auth/captcha?${Date.now()}`
}

const handleLogin = async () => {
  try {
    const res = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(form.value)
    })

    const data = await res.json()

    if (!res.ok) {
      alert(data.message || "Login failed")
      return
    }

    emit("login-success", form.value.email)

  } catch (err) {
    console.error(err)
    alert("Server error")
  }
}

const verifyOtp = async () => {
  try {
    const res = await fetch("http://localhost:5000/api/auth/verify-otp", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email: form.value.email,
        otp: otp.value
      })
    })

    const data = await res.json()

    if (!res.ok) {
      alert("Invalid OTP")
      return
    }

    localStorage.setItem("token", data.token)

    router.push("/dashboard")

  } catch (err) {
    console.error(err)
  }
}

onMounted(loadCaptcha)
</script>

<style scoped>

.captcha-group {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.captcha-group img {
  height: 50px;
}

.small {
  flex: 1;
  margin-bottom: 0;
}

.primary-btn {
  width: 100%;
  padding: 14px;
  border-radius: 12px;
  border: none;
  background: linear-gradient(90deg,#312e81,#7c3aed);
  color: white;
  font-weight: 600;
  cursor: pointer;
  margin-top: 10px;
  box-shadow: 0 10px 25px rgba(49,46,129,0.3);
}

.primary-btn .icon {
  margin-right: 8px;
}

.input.small{
  width: 100px;
}

/* DIVIDER */
.divider {
  display: flex;
  align-items: center;
  margin: 18px 0;
  gap: 10px;
}

.divider span {
  font-size: 12px;
  color: #9ca3af;
  white-space: nowrap;
}

.divider .line {
  flex: 1;
  height: 1px;
  background: #e5e7eb;
}

/* SOCIAL */
.social {
  display: flex;
  gap: 15px;
}

.social-btn {
  flex: 1;
  padding: 12px;
  border-radius: 12px;
  border: 1px solid #e5e7eb;
  background: white;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-weight: 500;
  transition: 0.2s;
}

.social-btn:hover {
  box-shadow: 0 5px 15px rgba(0,0,0,0.08);
}

.social-icon {
  font-weight: bold;
}

/* REGISTER */
.register {
  text-align: center;
  margin-top: 10px;
  font-size: 14px;
}

.register span {
  color: #4f46e5;
  cursor: pointer;
  font-weight: 500;
}

.title {
  font-size: 24px;
  font-weight: 700;
}

.subtitle {
  color: #6b7280;
  margin: 15px 0 20px 0;
}

label {
  font-size: 14px;
  margin-bottom: 6px;
}

.input {
  padding: 14px;
  border-radius: 12px;
  border: 1px solid #e5e7eb;
  margin-bottom: 12px;
}

label {
  font-size: 14px;
  margin-bottom: 4px;
}

.captcha-row {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 15px;
}

.refresh {
  width: 40px;
  height: 40px;
  background: #111827;
  color: white;
  border-radius: 10px;
}

.primary-btn {
  padding: 14px;
  border-radius: 12px;
  border: none;
  background: linear-gradient(90deg,#4338ca,#7e22ce);
  color: white;
  font-weight: 600;
  cursor: pointer;
  margin-bottom: 30px;
}

.divider {
  text-align: center;
  margin-bottom: 20px;
  position: relative;
}

.divider span {
  font-size: 12px;
  color: #9ca3af;
}

.social {
  display: flex;
  gap: 15px;
  margin-bottom: 12px;
}

.social-btn {
  flex: 1;
  padding: 12px;
  border-radius: 12px;
  border: 1px solid #e5e7eb;
  background: white;
  cursor: pointer;
}

.register {
  font-size: 14px;
}

.register span {
  color: #4f46e5;
  cursor: pointer;
}

</style>