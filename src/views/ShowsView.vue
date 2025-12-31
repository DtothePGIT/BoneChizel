<template>
  <div class="page">
    <div class="page-container">
      <h1 class="page-title">Shows</h1>
      <div class="page-content">
        <p>Shows content coming soon</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page {
  width: 100%;
  min-height: 100vh;
  background: linear-gradient(to right, #a5a5a5 10%, #eaeaea 50%, #a5a5a5 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0;
  padding: 0;
}

.page-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  max-width: 1280px;
  padding: 2rem;
  gap: 2rem;
}

.page-title {
  font-size: 3rem;
  font-weight: 300;
  color: #666666;
  letter-spacing: 0.2em;
  margin: 0;
  text-transform: uppercase;
}

.page-content {
  color: #666666;
  text-align: center;
  line-height: 1.6;
}

@media (max-width: 768px) {
  .page-title {
    font-size: 2rem;
  }
  
  .page-container {
    padding: 1.5rem;
  }
}
</style>

