const elForm = document.querySelector ('.form')
const elInput1 = document.querySelector ('.input1')
const elInput2 = document.querySelector ('.input2')
const elText = document.querySelector ('.text')

elForm.addEventListener ('submit', e => {
    e.preventDefault()

    let matn1 = elInput1.value.trim()
    let matn2 = elInput2.value.trim()

    let massiv1 = matn1.split('')
    let massiv2 = matn2.split('')

    let teskari1 = massiv1.reverse()
    let teskari2 = massiv2.reverse()

    let x = teskari1.join("")
    let y = teskari2.join("")
    
    if(matn1 === "" || matn2 === "") {
        elText.textContent = "Ikkala katakni ham to'ldiring"
    } else if(matn1 === y) {
        elText.textContent = "So'zlar teskari"
    } else {
        elText.textContent = "So'z teskari emas"
    }
})