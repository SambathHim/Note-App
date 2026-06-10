<template>
    <header
        class="border-4 border-black p-4 mb-8 bg-white retro-shadow flex flex-col sm:flex-row justify-between items-center gap-4">
        <h1 @click="goBackHome"
            class="text-2xl font-bold tracking-tighter uppercase border-b-4 border-transparent hover:border-black cursor-pointer">
            RetroTask
        </h1>

        <!-- NAVIGATION: Repetitive elements, perfect for `v-for` -->
        <nav class="flex gap-4 font-bold text-sm sm:text-base">
            <button v-if="locale == 'kh'" 
            class="bg-blue-500 py-1 px-2 rounded-lg cursor-pointer" @click="changeLanguage('en')" :class="{ active: locale === 'en' }">
            ENG
            </button>
            <button v-if="locale == 'en'" 
             class="bg-red-500 py-1 px-2 rounded-lg cursor-pointer" @click="changeLanguage('kh')" :class="{ active: locale === 'kh' }">
            KHM
            </button>

            <router-link to="/"
                class="border-2 border-transparent hover:border-black px-2 py-1 transition-colors">{{  $t('nav.home') }}</router-link>
            <router-link to="/about"
                class="border-2 border-transparent hover:border-black px-2 py-1 transition-colors">{{  $t('nav.about') }}</router-link>
            <router-link to="/features"
                class="border-2 border-transparent hover:border-black px-2 py-1 transition-colors">{{  $t('nav.features') }}</router-link>
            <router-link to="/contact"
                class="border-2 border-transparent hover:border-black px-2 py-1 transition-colors">{{  $t('nav.contact') }}</router-link>
            <router-link to="/users"
                class="border-2 border-transparent hover:border-black px-2 py-1 transition-colors">{{  $t('nav.users') }}</router-link>
        </nav>
    </header>
</template>
<!-- <script>
export default {
    methods: {
        goBackHome() {
            this.$router.push('/')
        }
    }
}
</script> -->
<script setup>
import { useRouter } from 'vue-router'
    const router = useRouter
    const goBackHome = () => {
        router.push('/')
    }
import { useI18n } from 'vue-i18n';

const { locale } = useI18n();

const changeLanguage = (lang) => {
  locale.value = lang;
  localStorage.setItem('language', lang);
};
</script>