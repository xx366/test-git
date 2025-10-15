<template>
<div class="detail" v-if="course">
<img :src="course.cover" />
<h2>{{ course.title }}</h2>
<p>{{ course.desc }}</p>
<el-button type="primary">立即学习</el-button>
</div>
</template>


<script setup>
import { useRoute } from 'vue-router'
import { courses } from '../mock/data'
const route = useRoute()
const course = courses.find(c => c.id === Number(route.params.id))
</script>