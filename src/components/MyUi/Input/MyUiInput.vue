<script setup lang="ts">

type InputProps = {
    placeholder?: string
}

const { placeholder } = defineProps<InputProps>()

</script>

<template>
  <input type="text" class="text-base rounded" :placeholder="placeholder" />
</template>