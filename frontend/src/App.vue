<template>
  <div class="container">
    <h1>TechVibe Product Catalogue</h1>

    <!-- Add Product Form -->
    <div class="card">
      <h2>Add New Product</h2>
      <form @submit.prevent="addProduct">
        <input v-model="newProduct.name" type="text" placeholder="Product Name" required />
        <input v-model="newProduct.price" type="number" step="0.01" placeholder="Price ($)" required />
        <input v-model="newProduct.category" type="text" placeholder="Category" />
        <button type="submit">Add Product</button>
      </form>
    </div>

    <!-- Product List -->
    <div class="card">
      <h2>Products List</h2>
      <p v-if="products.length === 0">No products available.</p>
      <ul v-else class="product-list">
        <li v-for="product in products" :key="product.id" class="product-item">
          <div>
            <strong>{{ product.name }}</strong> - ${{ Number(product.price).toFixed(2) }}
            <span class="badge">{{ product.category }}</span>
          </div>
          <button class="delete-btn" @click="deleteProduct(product.id)">Delete</button>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';

const API_URL = 'http://localhost:3000/products';
const products = ref([]);
const newProduct = ref({ name: '', price: '', category: '' });

const fetchProducts = async () => {
  try {
    const response = await axios.get(API_URL);
    products.value = response.data;
  } catch (error) {
    console.error('Error fetching products:', error);
  }
};

const addProduct = async () => {
  try {
    const response = await axios.post(API_URL, newProduct.value);
    products.value = response.data;
    newProduct.value = { name: '', price: '', category: '' };
  } catch (error) {
    console.error('Error adding product:', error);
  }
};

const deleteProduct = async (id) => {
  try {
    const response = await axios.delete(`${API_URL}/${id}`);
    products.value = response.data;
  } catch (error) {
    console.error('Error deleting product:', error);
  }
};

onMounted(() => {
  fetchProducts();
});
</script>

<style scoped>
.container { 
  max-width: 700px; 
  margin: 30px auto; 
  font-family: Arial, sans-serif; 
}

.card { 
  background: #ffffff; 
  color: #333333; 
  padding: 20px; 
  border-radius: 8px; 
  margin-bottom: 20px; 
  border: 1px solid #ddd; 
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1); 
}

h1 { 
  text-align: center; 
  color: #ffffff; 
}

h2 { 
  margin-top: 0; 
  color: #222222; 
}

input { 
  display: block; 
  width: 95%; 
  margin-bottom: 12px; 
  padding: 10px; 
  color: #333333; 
  background-color: #ffffff; 
  border: 1px solid #ccc; 
  border-radius: 4px; 
  font-size: 14px; 
}

input::placeholder { 
  color: #777777; 
}

button { 
  background-color: #28a745; 
  color: white; 
  border: none; 
  padding: 10px 15px; 
  border-radius: 4px; 
  cursor: pointer; 
  font-weight: bold; 
}

button:hover { 
  background-color: #218838; 
}

.delete-btn { 
  background-color: #dc3545; 
}

.delete-btn:hover { 
  background-color: #c82333; 
}

.product-list { 
  list-style-type: none; 
  padding: 0; 
}

.product-item { 
  display: flex; 
  justify-content: space-between; 
  align-items: center; 
  padding: 10px 0; 
  border-bottom: 1px solid #eee; 
}

.badge { 
  background-color: #e2e2e2; 
  color: #333333; 
  font-size: 0.8em; 
  padding: 3px 8px; 
  border-radius: 4px; 
  margin-left: 10px; 
}
</style>