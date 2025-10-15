import { defineStore } from 'pinia'
import { ref } from 'vue'


export const useCourseStore = defineStore('course', () => {
    const favorites = ref([])


    const toggleFavorite = (course) => {
        const index = favorites.value.findIndex(item => item.id === course.id)
        if (index === -1) favorites.value.push(course)
        else favorites.value.splice(index, 1)
    }


    return { favorites, toggleFavorite }
})