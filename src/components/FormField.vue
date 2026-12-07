<script setup>
// Field form reusable: input ATAU textarea + label + pesan error.
// Pemakaian: <FormField id="name" label="Full Name" v-model="form.name" :error="errors.name" />
defineProps({
  modelValue: { type: String, default: '' },
  id: { type: String, required: true },
  label: { type: String, required: true },
  type: { type: String, default: 'text' },
  multiline: { type: Boolean, default: false },
  rows: { type: Number, default: 5 },
  placeholder: { type: String, default: '' },
  autocomplete: { type: String, default: 'off' },
  error: { type: String, default: '' },
  optional: { type: Boolean, default: false },
})
const emit = defineEmits(['update:modelValue', 'blur'])
</script>

<template>
  <div class="field" :class="{ 'has-error': error }">
    <label :for="id">
      {{ label }} <em v-if="optional">(optional)</em>
    </label>
    <textarea
      v-if="multiline"
      :id="id"
      :value="modelValue"
      :rows="rows"
      :placeholder="placeholder"
      :aria-invalid="!!error"
      @input="emit('update:modelValue', $event.target.value)"
      @blur="emit('blur')"
    ></textarea>
    <input
      v-else
      :id="id"
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      :autocomplete="autocomplete"
      :aria-invalid="!!error"
      @input="emit('update:modelValue', $event.target.value)"
      @blur="emit('blur')"
    />
    <span v-if="error" class="field__error" role="alert">{{ error }}</span>
  </div>
</template>

<style scoped>
.field {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 20px;
}
.field label {
  font-size: 0.82rem;
  font-weight: 500;
  color: var(--text-on-dark);
}
.field label em {
  font-style: normal;
  color: rgba(245, 245, 242, 0.45);
}
.field input,
.field textarea {
  width: 100%;
  padding: 14px 16px;
  border-radius: var(--radius-sm);
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.06);
  color: var(--offwhite);
  font-size: 0.95rem;
  transition:
    border-color 0.25s var(--ease),
    background 0.25s var(--ease),
    box-shadow 0.25s var(--ease);
}
.field textarea {
  resize: vertical;
  min-height: 130px;
}
.field input::placeholder,
.field textarea::placeholder {
  color: rgba(245, 245, 242, 0.38);
}
.field input:focus,
.field textarea:focus {
  outline: none;
  border-color: var(--yellow);
  background: rgba(255, 255, 255, 0.09);
  box-shadow: 0 0 0 3px rgba(245, 185, 0, 0.18);
}
.field.has-error input,
.field.has-error textarea {
  border-color: #ff7b72;
}
.field__error {
  font-size: 0.8rem;
  color: #ff9a93;
}
</style>
