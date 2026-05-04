let saveEl = document.getElementById("save-el")
let countEl = document.getElementById("count-el") 
let count = 0




function increment(){
    count += 1
    countEl.textContent = count    
}

function save(){
    let countStr = count + " - "
    saveEl.textContent += countStr
    countEl.textContent = 0
    count = 0
    

}

// console.log("--------------------------")
// let username = "per"
// let message = " You have tree new notification"

// console.log(message + ", " + username + "!")

// let name = "sareh"
// let gretting = " Herzlich wilcomen"
// let myGreeting = gretting + ", " + name + "!"

// console.log(myGreeting)

// console.log("--------------------------")

// let name = "kuki"
// let gretting = "zzrzrtzrzr "
// let welcomeEl = document.getElementById("welcome-el")

// welcomeEl.innerText = gretting + name

