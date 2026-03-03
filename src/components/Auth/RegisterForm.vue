<template>
  <div class="auth-box">
    <h2>Create Account</h2>

    <form @submit.prevent="register">
      <input v-model="form.name" placeholder="Full Name" />
      <input v-model="form.email" placeholder="Email" />

      <input
        v-model="form.password"
        type="password"
        placeholder="Password"
      />

      <button>Register</button>
    </form>

    <p>
      Already have account?
      <span @click="emit('go-login')">Back to Login</span>
    </p>
  </div>
</template>

<script setup>
import { reactive } from "vue";
import { registerApi } from "@/api/auth";

const emit = defineEmits(["go-login"])

const form = reactive({
  name: "",
  email: "",
  password: "",
});

const register = async () => {
  try {
    const res = await registerApi(form);
    console.log(res);
  } catch (e) {
    console.error(e);
  }
};
</script>