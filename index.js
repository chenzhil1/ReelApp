import { initializeApp } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-app.js"
import{ ref } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-database.js" 
import{ push } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-database.js"
import { getDatabase } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-database.js"
const inputFieldEl = document.getElementById("input-field")
const addButtonEl = document.getElementById("add-button")

const appSettings = {
   databaseURL: "https://reel-app-2f59a-default-rtdb.firebaseio.com/"
}

addButtonEl.addEventListener("click", function() {
   let inputValue = inputFieldEl.value
   push(moviesInDB, inputValue)
   console.log(`${inputValue} added to database`)
})

const app = initializeApp(appSettings)
console.log(app)

const database = getDatabase(app)
const moviesInDB = ref(database, "movies")