<script setup lang="ts">
import { computed } from 'vue'
import { data } from '../projects.data'

const org = 'https://github.com/pinkroccade/'
const pages = 'https://pinkroccade.github.io/'

const groups = computed(() =>
  data.groups
    .map((g: any) => ({ ...g, items: data.projects.filter((p: any) => p.group === g.id) }))
    .filter((g: any) => g.items.length > 0)
)
</script>

<template>
  <div class="prlg-projects vp-raw">
    <section v-for="g in groups" :key="g.id" class="prlg-group">
      <h2>{{ g.title }}</h2>
      <p class="prlg-group-intro">{{ g.intro }}</p>
      <div class="prlg-tiles">
        <article v-for="p in g.items" :key="p.repo" class="prlg-tile">
          <a class="prlg-tile-main" :href="org + p.repo" :aria-label="p.title + ' op GitHub'">
            <span v-if="p.badge" class="prlg-badge">{{ p.badge }}</span>
            <h3>{{ p.title }}</h3>
            <p>{{ p.summary }}</p>
          </a>
          <ul class="prlg-badges" aria-label="Licentie en standaarden">
            <li v-for="b in p.badges || []" :key="b.k" class="prlg-b" :class="{ 'prlg-b-pending': b.state === 'pending' }">
              <span class="prlg-b-k">{{ b.k }}</span><span class="prlg-b-v">{{ b.v }}</span>
            </li>
          </ul>
          <div class="prlg-links">
            <a :href="org + p.repo">
              <svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>
              Repository
            </a>
            <a v-if="p.docs" :href="pages + p.repo + '/'">
              <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
              Documentatie
            </a>
          </div>
        </article>
      </div>
    </section>
  </div>
</template>
