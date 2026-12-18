<script setup lang="ts">
import IconDownload from './assets/styles/icons/IconDownload.vue'
import MyUiButton from './components/MyUi/MyUiButton.vue'
import MyUiInput from './components/MyUi/Input/MyUiInput.vue'

const variants = ['primary', 'secondary', 'outline', 'danger'] as const
const sizes = ['sm', 'md', 'lg'] as const
</script>

<template>
  <main class="demo">
    <section v-for="variant in variants" :key="variant" class="row">
      <h3>{{ variant }}</h3>
      <MyUiButton v-for="size in sizes" :key="size" :variant="variant" :size="size">
        {{ variant }} {{ size }}
      </MyUiButton>
      <MyUiButton :variant="variant" disabled>disabled</MyUiButton>
    </section>

    <section class="row">
      <h3>type</h3>
      <form @submit.prevent>
        <MyUiButton type="submit">Submit</MyUiButton>
        <MyUiButton type="reset" variant="outline">Reset</MyUiButton>
      </form>
    </section>

    <section class="row">
      <h3>Icon left</h3>
      <MyUiButton type="submit" icon-position="left">
        <template #icon>
          <IconDownload />
        </template>

        Submit</MyUiButton
      >
    </section>
    <hr />
    <section class="row">
      <h3>Input</h3>
      <MyUiInput 
        label="Input text label"
        placeholder="Enter text" 
        hint="This is a hint"
      />
      </section>
      <section class="row">
      <h3>Input disabled</h3>
      <MyUiInput 
        label="Input text label"
        placeholder="Enter text" 
        hint="This is a hint"
        disabled
      />
    </section>
  </main>
</template>

<style scoped>
.demo {
  display: grid;
  gap: 24px;
  padding: 24px;
}
.row,
.row form {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}
.row h3 {
  width: 100px;
  margin: 0;
  text-transform: capitalize;
}
</style>
