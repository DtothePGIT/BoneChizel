<script setup lang="ts">
import { RouterLink, useRoute } from 'vue-router'
import { computed, ref } from 'vue'

const route = useRoute()

const navItems = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/shows', label: 'Shows' },
  { path: '/merch', label: 'Merch' }
]

const visibleNavItems = computed(() => {
  return navItems.filter(item => item.path !== route.path)
})

const glitchChars = ref<Record<string, string[]>>({})

const getRandomChar = (): string => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*'
  return chars[Math.floor(Math.random() * chars.length)] || 'X'
}

const generateGlitchChars = (path: string) => {
  glitchChars.value[path] = Array.from({ length: 8 }, () => getRandomChar())
}

const onMouseEnter = (path: string) => {
  generateGlitchChars(path)
}
</script>

<template>
  <nav class="main-nav">
    <template v-for="(item, index) in visibleNavItems" :key="item.path">
      <RouterLink 
        :to="item.path" 
        class="nav-link" 
        :data-label="item.label"
        @mouseenter="onMouseEnter(item.path)"
      >
        {{ item.label }}
        <span 
          v-for="(char, idx) in (glitchChars[item.path] ?? [])" 
          :key="idx"
          :class="`glitch-char char-${idx + 1}`"
        >
          {{ char || '' }}
        </span>
      </RouterLink>
      <span v-if="index < visibleNavItems.length - 1" class="separator">|</span>
    </template>
  </nav>
</template>

<style scoped>
.main-nav {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.nav-link {
  text-decoration: none;
  color: #666666;
  font-weight: normal;
  letter-spacing: 0.3em;
  transition: color 0.3s ease, text-shadow 0.3s ease;
  position: relative;
  display: inline-block;
}

.nav-link:hover {
  color: #ffffff;
  text-shadow: 
    0 0 5px rgba(51, 51, 51, 0.5),
    0 0 10px rgba(51, 51, 51, 0.4),
    0 0 15px rgba(51, 51, 51, 0.3),
    0 0 20px rgba(51, 51, 51, 0.2);
}

.glitch-char {
  position: absolute;
  color: #999999;
  font-size: 0.8em;
  opacity: 0;
  pointer-events: none;
  letter-spacing: 0;
  transition: opacity 0.2s ease;
}

.nav-link:hover .glitch-char {
  opacity: 0.6;
  animation: float-char 2s infinite ease-in-out;
}

.char-1 {
  top: -15px;
  left: 10%;
  transform: rotate(-25deg);
  animation-delay: 0s;
}

.char-2 {
  top: -20px;
  right: 15%;
  transform: rotate(35deg);
  animation-delay: 0.2s;
}

.char-3 {
  bottom: -18px;
  left: 20%;
  transform: rotate(45deg);
  animation-delay: 0.4s;
}

.char-4 {
  bottom: -15px;
  right: 25%;
  transform: rotate(-30deg);
  animation-delay: 0.6s;
}

.char-5 {
  top: 50%;
  left: -25px;
  transform: rotate(60deg) translateY(-50%);
  animation-delay: 0.8s;
}

.char-6 {
  top: 50%;
  right: -30px;
  transform: rotate(-50deg) translateY(-50%);
  animation-delay: 1s;
}

.char-7 {
  top: -10px;
  left: 50%;
  transform: rotate(15deg) translateX(-50%);
  animation-delay: 1.2s;
}

.char-8 {
  bottom: -12px;
  right: 50%;
  transform: rotate(-20deg) translateX(50%);
  animation-delay: 1.4s;
}

@keyframes float-char {
  0%, 100% {
    transform: translate(0, 0) rotate(var(--rotation, 0deg));
  }
  25% {
    transform: translate(3px, -3px) rotate(calc(var(--rotation, 0deg) + 10deg));
  }
  50% {
    transform: translate(-2px, 2px) rotate(calc(var(--rotation, 0deg) - 5deg));
  }
  75% {
    transform: translate(-3px, -2px) rotate(calc(var(--rotation, 0deg) + 5deg));
  }
}

.char-1 {
  --rotation: -25deg;
}

.char-2 {
  --rotation: 35deg;
}

.char-3 {
  --rotation: 45deg;
}

.char-4 {
  --rotation: -30deg;
}

.char-5 {
  --rotation: 60deg;
}

.char-6 {
  --rotation: -50deg;
}

.char-7 {
  --rotation: 15deg;
}

.char-8 {
  --rotation: -20deg;
}

.nav-link.router-link-exact-active {
  color: #333333;
}

.separator {
  color: #666666;
}
</style>

