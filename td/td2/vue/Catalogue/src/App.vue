<script setup lang="ts">
import { ref, reactive } from 'vue'

const imageSaisieBase64 = ref<string>('')

const gererImage = (event: Event) => {
  const target = event.target as HTMLInputElement
  
  if (target.files && target.files[0]) {
    const fichier = target.files[0]
    const reader = new FileReader()

    reader.onload = (e) => {
      if (e.target?.result) {
        imageSaisieBase64.value = e.target.result as string
      }
    }
    reader.readAsDataURL(fichier)
  }
}

interface Produit {
  id: number;
  nom: string;
  description: string;
  prix: number;
  statut: string;
  image: string;
}

const produits = ref<Produit[]>([
  { id: 1, nom: 'PS5', description: 'Super console dernière génération de Sony', prix: 499.99, statut: 'En stock', image: '/objet1.png' },
  { id: 2, nom: 'Switch 2', description: 'Super console dernière génération de Nintendo', prix: 399.99, statut: 'Rupture', image: '/objet2.png' },
  { id: 3, nom: 'Ayn Thor', description: 'Le futur du Gaming', prix: 499.99, statut: 'Reste 3 en stock…', image: '/objet3.png' }
])
const prochainID = ref(4)

const form = reactive({
  nom: '',
  description: '',
  prix: null as number | null,
  stockRadio: 'En Stock',
  stockPrecision: ''
})

const ajouterProduit = () => {
  if (!form.nom || form.prix === null) {
    alert("Le nom et le prix sont obligatoires !")
    return
  }

  const statutFinal = (form.stockRadio === 'Autre') ? form.stockPrecision : form.stockRadio

  produits.value.push({
    id: prochainID.value++,
    nom: form.nom,
    description: form.description,
    prix: form.prix,
    statut: statutFinal || 'Non spécifié',
    image: imageSaisieBase64.value || '/objet1.png'
  })

  form.nom = ''
  form.description = ''
  form.prix = null
  form.stockPrecision = ''
  imageSaisieBase64.value = '' 
}
</script>

<template>
  <div class="app-wrapper">
    <header class="top-bar">
      <div class="brand-wrapper">
        <div class="logo-circle">MS</div>
        <h1>Gestionnaire de <span class="highlight">Stock</span></h1>
      </div>
      <input type="search" placeholder="Rechercher un produit…" class="search-input">
    </header>

    <div class="main-content">
      <section class="catalog-section">
        <article v-for="produit in produits" :key="produit.id" class="card">
          <div class="image-wrapper">
            <img :src="produit.image" :alt="produit.nom" height="200" width="250">
          </div>
          <h3>{{ produit.nom }}</h3>
          <p class="description">{{ produit.description }}</p>
          <div class="card-footer-info">
            <p class="price">Prix : <span>{{ produit.prix }}€</span></p>
            <p class="status">Statut : 
              <span :class="{
                'text-success': produit.statut === 'En Stock',
                'text-danger': produit.statut === 'Rupture',
                'text-warning': produit.statut.includes('restants') || produit.statut.includes('stock')
              }">
                {{ produit.statut }}
              </span>
            </p>
          </div>
        </article>
      </section>

      <div class="ajout card">
        <h2>Ajouter un article au catalogue</h2>
        <form @submit.prevent="ajouterProduit" class="form-body"> 
          <div class="input-group">
            <label>Nom de l'article</label>
            <input v-model="form.nom" type="text" placeholder="Nom Article">
          </div>

          <div class="input-group">
            <label>Description</label>
            <input v-model="form.description" type="text" placeholder="Ceci est une description.">
          </div>

          <div class="input-group">
            <label>Prix</label>
            <input v-model="form.prix" type="number" placeholder="0.00" step="0.01">
          </div>

          <div class="input-group">
            <label>Disponibilité :</label>
            <div class="stock-options">
              <div class="radio-item">
                <input v-model="form.stockRadio" type="radio" id="enstock" value="En Stock">
                <label for="enstock">En Stock</label>
              </div>

              <div class="radio-item">
                <input v-model="form.stockRadio" type="radio" id="horsStock" value="Rupture">
                <label for="horsStock">Rupture</label>
              </div>

              <div class="radio-item flex-text">
                <input v-model="form.stockRadio" type="radio" id="autre" value="Autre">
                <label for="autre">Autre :</label>
                <input v-model="form.stockPrecision" type="text" placeholder="Ex: 5 restants" class="mini-input">
              </div>
            </div>
          </div>

          <div class="input-group file-group">
            <label>Image du produit :</label>
            <input type="file" accept="image/png, image/jpeg" @change="gererImage" class="file-input">
            <img v-if="imageSaisieBase64" :src="imageSaisieBase64" class="preview-img" />
          </div>

          <button type="submit" class="btn-primary">Valider le nouvel article</button>
        </form> 
      </div>
    </div>
  </div>
</template>

<style>
:root {
  --bg-color: #1a1a1e;       
  --card-bg: #242428;       
  --border-color: #38383e;   
  --input-bg: #1e1e22;      
  
  --text-main: #f3f4f6;     
  --text-light: #9ca3af;    

  --primary: #d32f2f;       
  --primary-dark: #b71c1c;   
  --success: #2e7d32;       
  --danger: #d32f2f;        
  --warning: #f59e0b;       

  --radius: 12px;
  --shadow: 0 4px 15px rgba(0, 0, 0, 0.5);
}

body {
  background-color: var(--bg-color);
  color: var(--text-main);
  margin: 0;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}
</style>

<style scoped>
.app-wrapper {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.top-bar {
  background: var(--card-bg);
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 2rem;
  border-bottom: 1px solid var(--border-color);
  box-sizing: border-box;
}

.brand-wrapper {
  display: flex;
  align-items: center;
  gap: 15px;
}

.logo-circle {
  width: 45px;
  height: 45px;
  background: var(--primary);
  color: white;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
  font-size: 1.2rem;
}

.top-bar h1 {
  color: var(--text-main);
  font-size: 1.4rem;
  margin: 0;
}

.highlight {
  color: var(--primary);
}

.search-input {
  padding: 10px 16px;
  border-radius: 20px;
  width: 200px;
  border: 1px solid var(--border-color);
  background: var(--input-bg);
  color: var(--text-main);
  transition: width 0.3s;
}

.search-input:focus {
  width: 260px;
  border-color: var(--primary);
  outline: none;
}

.main-content {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  padding: 2rem;
  max-width: 1400px;
  margin: 0 auto;
  width: 100%;
  box-sizing: border-box;
}


.catalog-section {
  display: flex;
  flex-wrap: wrap; 
  gap: 2rem;       
  justify-content: center;
}

.card {
  background: var(--card-bg);
  border-radius: var(--radius); 
  border: 1px solid var(--border-color);
  box-shadow: var(--shadow); 
  padding: 1.5rem;
  box-sizing: border-box;
  color: var(--text-main);
}

article.card {
  width: 300px;
  display: flex;
  flex-direction: column;
  transition: transform 0.2s, box-shadow 0.2s;
}

article.card:hover {
  transform: translateY(-5px); 
  border-color: var(--primary);
}

.image-wrapper {
  width: 100%;
  height: 200px;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #1e1e22;
  border-radius: 8px;
  overflow: hidden;
}

.image-wrapper img {
  object-fit: contain;
  max-width: 100%;
  max-height: 100%;
}

article h3 {
  font-size: 1.2rem;
  margin: 15px 0 8px 0;
  color: var(--text-main);
  border-bottom: 2px solid var(--primary);
  padding-bottom: 5px;
}

.description {
  color: var(--text-light);
  font-size: 0.9rem;
  line-height: 1.4;
  flex: 1; 
}
.card-footer-info {
  margin-top: 15px;
  border-top: 1px solid var(--border-color);
  padding-top: 10px;
}

.price span {
  font-weight: bold;
  color: var(--text-main);
}

.ajout {
  max-width: 550px;
  width: 100%;
  margin: 0 auto;
}

.ajout h2 {
  font-size: 1.3rem;
  margin: 0 0 1.5rem 0;
  color: var(--text-main);
}

.form-body {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.input-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.input-group label {
  font-size: 0.9 rem;
  font-weight: 600;
  color: var(--text-main);
}

input[type="text"], 
input[type="number"] {
  padding: 12px;
  border: 1px solid var(--border-color);
  border-radius: 8px;
  background: var(--input-bg);
  color: var(--text-main);
  width: 100%;
  box-sizing: border-box; 
}

input:focus {
  border-color: var(--primary);
  outline: none;
}

.stock-options {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  background: var(--input-bg);
  padding: 12px;
  border-radius: 8px;
  border: 1px solid var(--border-color);
  align-items: center;
}

.radio-item {
  display: flex;
  align-items: center;
  gap: 6px;
}

.radio-item input[type="radio"] {
  width: auto;
  margin: 0;
  cursor: pointer;
}

.radio-item label {
  font-size: 0.85rem;
  font-weight: normal;
  color: var(--text-main);
  cursor: pointer;
}

.flex-text {
  display: flex;
  align-items: center;
  gap: 8px;
}

.mini-input {
  width: 110px !important;
  padding: 6px 10px !important;
  font-size: 0.85rem;
}

.file-group {
  margin-top: 5px;
}

.file-input {
  color: var(--text-light);
  font-size: 0.85rem;
}

.preview-img {
  width: 70px;
  height: 70px;
  object-fit: cover;
  border-radius: 6px;
  border: 1px solid var(--border-color);
  margin-top: 10px;
}

.btn-primary {
  padding: 15px;
  background: var(--primary);
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: bold;
  font-size: 1rem;
  cursor: pointer;
  transition: background 0.2s;
  margin-top: 10px;
}

.btn-primary:hover {
  background: var(--primary-dark);
}

.text-success { color: var(--success) !important; font-weight: bold; }
.text-danger { color: var(--danger) !important; font-weight: bold; }
.text-warning { color: var(--warning) !important; font-weight: bold; }
</style>