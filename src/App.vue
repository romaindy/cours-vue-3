<script setup>
import { useCartStore } from '@/stores/cart.js'

const cartStore = useCartStore()
</script>
<template>
  <ul class="flex gap-8 justify-center items-center py-4">
    <li>
      <router-link to="/">Accueil</router-link>
    </li>
    <li>
      <router-link to="/dashboard">Tableau de bord</router-link>
    </li>
    <li>
      <router-link to="/cart" class="button"
        >Panier
        <template v-if="cartStore.totalItems">({{ cartStore.totalItems }})</template></router-link
      >
    </li>
  </ul>
  <div class="max-w-4xl mt-12 mx-auto">
    <router-view></router-view>
  </div>
</template>
