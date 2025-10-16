<template>
    <Primitive as="button" class="px-4 py-2 bg-orange-500 text-black rounded hover:bg-orange-600" v-bind="props">
        <slot>
            {{ text }}
        </slot>
    </Primitive>
</template>

<script setup lang="ts">
import { Primitive } from 'reka-ui';

defineProps<{
    text?: string
    props?: Record<string, any>
}>()
</script>