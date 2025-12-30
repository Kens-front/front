

<template>
     <CodeEditor
        :value="modelValue"  
        :options="editorOptions"
        language="typescript"
        theme="vs-dark"
        @change="emits('update:model-value', $event)"
    />   
</template>

<script setup lang="ts">
import { CodeEditor } from 'monaco-editor-vue3';
import { ref } from 'vue';
interface IProps {
    modelValue: string
}

const {} = defineProps<IProps>()
const emits = defineEmits(['update:model-value'])
 
const editorOptions = {
  fontSize: 14,
  minimap: { enabled: false },
  automaticLayout: true
};
</script>

<style lang="scss" scoped></style>