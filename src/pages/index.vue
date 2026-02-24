<script setup>
import { useCartStore } from '@/stores/cart.js'

const cartStore = useCartStore()
const scooter = {
  id: 1,
  name: 'Scooter 50cm3',
  description: 'Un super scooter, neuf garanti 2 ans.',
  price: 1299.99,
  stock: 100,
}
</script>
<template>
  <h1>Hello world</h1>
  <p>Bienvenue sur l'application d'exemple.</p>

  <button class="button mt-4" @click="cartStore.addToCart(scooter)">
    Ajouter le scooter au panier
  </button>
  <button class="button bg-red-700 mt-4" @click="cartStore.removeFromCart(scooter)">
    Retirer le scooter du panier
  </button>

  <h2 class="mt-4">Contenu du panier</h2>
  <pre>{{ cartStore.cart }}</pre>
</template>
