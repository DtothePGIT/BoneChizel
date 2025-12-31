<script setup lang="ts">
import Nav from '@/components/Nav.vue'
</script>

<template>
  <div class="home-page">
    <div class="skull-container">
      <h1 class="site-title">Bone Chizel</h1>
      <img src="@/assets/skullfavicon.png" alt="Skull" class="skull" />
      <Nav />
    </div>
  </div>
</template>

<style scoped>
.home-page {
  width: 100%;
  height: 100vh;
  background: linear-gradient(to right, #a5a5a5 10%, #eaeaea 50%, #a5a5a5 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0;
  padding: 0;
}

.skull-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  gap: 2rem;
}

.site-title {
  font-size: 3rem;
  font-weight: 300;
  color: #666666;
  letter-spacing: 0.2em;
  margin: 0;
  text-transform: uppercase;
}

.skull {
  max-width: 100%;
  max-height: 100%;
  width: auto;
  height: auto;
  object-fit: contain;
}

@media (max-width: 768px) {
  .site-title {
    font-size: 2rem;
  }
  
  .skull {
    max-width: 80%;
    max-height: 80%;
  }
}
</style>
