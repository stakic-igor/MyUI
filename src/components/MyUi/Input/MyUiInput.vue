<script setup lang="ts">
import { computed, useId } from 'vue'

type InputProps = {
    id?: string
    label?: string
    placeholder?: string
    hint?: string
    disabled?: boolean
}

const { 
    id,
    placeholder, 
    label,
    hint,
    disabled
} = defineProps<InputProps>()

const generatedId = useId()
const inputId = computed(() => id ?? generatedId)
const hintId = computed(() => hint ? `${inputId.value}-hint` : undefined)
</script>

<template>
    <div class="flex flex-col">
        <label 
            v-if="label"
            :for="inputId"
            class="text-sm"    
        >{{ label }}</label>
        <input 
            :id="inputId"
            type="text" 
            class="py-2 px-2 text-base rounded my-1" 
            :placeholder="placeholder" 
            :disabled="disabled"
        />
        <p v-if="hint" :id="hintId" class="text-xs">{{ hint }}</p>
    </div>
</template>