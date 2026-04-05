<template>
  <div class="page-head">
    <p class="page-title">{{ title }}</p>
    <div class="action-btn">
      <slot name="buttons"></slot>
    </div>
  </div>
</template>
<script setup>
defineProps({
  title: {
    type: String,
    default: '页面标题'
  }
})
</script>
<style lang="scss" scoped>
.page-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 20px;

  .page-title {
    margin: 0;
    font-size: 24px;
    color: #2d3748;
  }
}
</style>
