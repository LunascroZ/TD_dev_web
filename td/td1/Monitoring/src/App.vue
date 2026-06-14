<template>
  <div class="tete">
    <img src="./assets/MSCorp.png" alt="Logo" /> <h1>MSCORP - Monitoring</h1>
  </div>

  <div class="secu">
    <h1>Alertes de Sécurité</h1>
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Date</th>
          <th>IP Source</th>
          <th>Type</th>
          <th>Sévérité</th>
          <th>Action</th>
          <th>Supprimer</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(alerte, index) in alertes" :key="alerte.id">
          <td>{{ formatID(alerte.id) }}</td>
          <td>{{ formatDate(alerte.date) }}</td>
          <td>{{ alerte.ipSource }}:{{ alerte.port }}</td>
          <td>{{ alerte.type }}</td>
          <td>{{ alerte.danger }}</td>
          <td>{{ alerte.action === 'allow' ? 'Autoriser' : 'Bloquer' }}</td>
          <td>
            <button @click="supprimerAlerte(index)" class="btn-poubelle">🗑️</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>

  <div class="rule">
    <h1>Ajouter une règle</h1>
    <form @submit.prevent="ajouterAlerte">
      <p>Port :</p>
      <input v-model="form.port" type="text" placeholder="0-65535">
      
      <p>Date :</p>
      <input v-model="form.date" type="date">
      
      <p>IP Source :</p>
      <input v-model="form.ipSource" type="text" placeholder="0.0.0.0">

      <label>Type :</label>
      <select v-model="form.type">
        <option value="Intrusion">Intrusion</option>
        <option value="Scan">Scan de port</option>
        <option value="HACKING">Hacking</option>
      </select>

      <label>Sévérité :</label>
      <select v-model="form.danger">
        <option value="Faible">Faible</option>
        <option value="Moyen">Moyen</option>
        <option value="Fort">Fort</option>
      </select>

      <br>
      <input v-model="form.action" type="radio" id="autorisation" value="allow">
      <label for="autorisation">Autoriser</label>
      <input v-model="form.action" type="radio" id="bloquer" value="block">
      <label for="bloquer">Bloquer</label>

      <button type="submit">Ajouter</button>
    </form>
  </div>
</template>



<script setup lang="ts">
interface Alerte {
  id: number;
  date: string;
  ipSource: string;
  port: string;
  type: string;
  danger: string;
  action: string;
}
import { ref, reactive } from 'vue'

const alertes = ref<Alerte[]>([
  { id: 1, date: '2026-05-03', ipSource: '192.168.1.1', port: '8000', type: 'HACKING', danger: 'Horrible', action: 'block' },
  { id: 2, date: '2026-05-30', ipSource: '127.128.0.1', port: '88', type: 'Scan d\'intrusion', danger: 'Okay out of ten', action: 'allow' }
])

const prochainID = ref(3)

const form = reactive({
  port: '',
  date: '',
  ipSource: '',
  type: 'Intrusion',
  danger: 'Faible',
  action: 'allow'
})

const ajouterAlerte = () => {
  if (!form.port || !form.date) {
    alert("Un champ obligatoire a été oublié")
    return
  }

  alertes.value.push({
    id: prochainID.value++,
    ...form 
  })

  form.port = ''
  form.ipSource = ''
  form.date = ''
}

const supprimerAlerte = (index: number) => {
  if (confirm("Voulez-vous vraiment supprimer cette alerte ?")) {
    alertes.value.splice(index, 1)
  }
}

const formatID = (id: number) => {
  return id < 10 ? "00" + id : id < 100 ? "0" + id : id
}

const formatDate = (dateStr: string) => {
  return dateStr.split('-').reverse().join('/')
}
</script>

<style scoped> 
p{font-family:'Trebuchet MS', 'Lucida Sans Unicode', 'Lucida Grande', 'Lucida Sans', Arial, sans-serif;}
.rule {
    max-width: 400px;
    margin: 20px auto;
    padding: 20px;
    border: 2px solid black; 
    font-family: sans-serif;
    background-color: white;
    color:black;
}

.rule p, .rule label {
    display: block; 
    margin-top: 15px;
    margin-bottom: 5px;
    font-weight: bold;
}

.rule input[type="text"], .rule select {
    width: 100%; 
    padding: 8px;
    border: 1px solid black;

}


.rule input[type="radio"] {
    display: inline-block;
    width: auto;
    margin-top: 20px;
}

.rule input[type="radio"] + label {
    display: inline-block;
    margin-right: 20px;
    font-weight: normal;
}

button {
    display: block;
    width: 100%;
    padding: 10px;
    margin-top: 20px;
    background-color: black;
    color: white;
    border: none;
    cursor: pointer;
}

button:hover {
    background-color: #333;
}
.secu{
    margin-left: 5%;
}
.secu table {
    width: 100%;            
    margin-top: 10px;
    border-collapse: collapse;
}
.secu .th, .secu .td{
    border: 3px solid black;
    padding: 10px;     
    text-align: left;
}
.secu th {
    border: 3px solid black;
    background-color: #f0f0f0;
}
.secu tr{
    background-color: cyan;
    border: 1px solid black;
    text-align: center;
}
.secu td{
    border:1px solid black
}
.lien{
    margin-left: 15%;
}

.head{
    background-color: black;
}
.tete{
    display: flex;       
    align-items: center; 
    gap: 30%;
    text-align: center;
    background-color: black;
    color:white;
    padding: 1%;
}
.tete img{
    width: 20%;
    height: auto;
}

.lien {
    max-width: 600px;
    margin: 20px auto;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    border: 2px solid black;
}

.lien h1 {
    border-bottom: 2px solid black;
    padding-bottom: 10px;
    text-transform: uppercase;
    padding-left: 25%;
}

.lien h2 {
    margin-top: 30px;
    color: #d32f2f; 
    font-size: 1.2em;
    padding-left: 25%;
}

.lien p {
    background-color: #f9f9f9;
    padding: 10px;
    border-left: 5px solid #333; 
    margin-bottom: 10px;
    padding-left: 25%;
}

.lien a {
    display: inline-block;
    padding: 8px 15px;
    margin-left: 25%; 
    background-color: black;
    color: white;
    text-decoration: none;
    font-weight: bold;
    border-radius: 4px;
    transition: all 0.2s;
}

.lien a:hover {
    background-color: #444;
    transform: scale(1.05); 
}
</style>