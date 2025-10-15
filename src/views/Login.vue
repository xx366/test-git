<template>
<div class="login">
<el-card class="login-box">
<h3>用户登录</h3>
<el-input v-model="username" placeholder="请输入用户名" />
<el-input v-model="password" placeholder="请输入密码" type="password" />
<el-button type="primary" @click="login">登录</el-button>
</el-card>
</div>
</template>


<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const username = ref('')
const password = ref('')
const router = useRouter()
const login = () => {
if (username.value && password.value) router.push('/')
else alert('请输入用户名和密码')
}
</script>


<style scoped>
.login { display: flex; justify-content: center; align-items: center; height: 80vh; }
.login-box { width: 300px; padding: 20px; text-align: center; }
</style>