<!-- BaseInput.vue -->
<template>
  <div class="input-group mb-4">
    <label v-if="label" :for="id" class="block text-sm font-medium text-gray-300 mb-2">
      {{ label }}
      <span v-if="required" class="text-red-400 ml-1">*</span>
    </label>

    <input :id="id" :type="type" :placeholder="placeholder" :value="modelValue"
      @input="$emit('update:modelValue', $event.target.value)" @blur="$emit('blur', $event)" :class="inputClasses"
      :disabled="disabled" :required="required" />

    <span v-if="error" class="error-message text-red-400 text-sm mt-1 block">{{ error }}</span>
  </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  modelValue: String,
  label: String,
  type: { type: String, default: 'text' },
  placeholder: String,
  error: String,
  disabled: Boolean,
  required: Boolean,
  id: String,
  inputClass: {
    type: String,
    default: ''
  }
});

const emit = defineEmits(['update:modelValue', 'blur']);

const inputClasses = computed(() => {
  // let baseClasses = 'w-full bg-transparent border-2 border-gray-600 rounded-xl px-4 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-0 transition-all duration-200 text-base';
  let classes = props.inputClass;
  // Add error state
  if (props.error) {
    baseClasses = baseClasses.replace('border-gray-600', 'border-red-500');
  }

  // Add disabled state
  if (props.disabled) {
    baseClasses += ' opacity-50 cursor-not-allowed';
  }

  return baseClasses;
});
</script>
