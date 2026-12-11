<script setup>
import { computed } from 'vue'
import { withBase } from 'vitepress'
import { canVisit, pageStatus, stateLabel } from '../publication.mjs'

const props = defineProps({
  page: { type: String, required: true },
  inline: { type: Boolean, default: false }
})
const label = computed(() => stateLabel[pageStatus(props.page)])
const href = computed(() => canVisit(props.page, import.meta.env.DEV) ? withBase(props.page) : undefined)
</script>

<template>
  <component
    :is="href ? 'a' : inline ? 'span' : 'div'"
    :href="href"
    :class="{ 'publication-unlinked': !href, 'publication-inline': inline }"
  >
    <slot />
    <span v-if="label" class="publication-badge">{{ label }}</span>
  </component>
</template>
