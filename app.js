


let name = document.getElementById('name')
let soz = document.getElementById('soz')



function save() {
   let ism = document.getElementById('name').value
    soz.innerHTML = ism
    let arr = JSON.parse(localStorage.getItem('names'));
    arr.push(ism)
    console.log(arr);
    localStorage.setItem('names', JSON.stringify(arr))
    document.getElementById('name').value = ''
    chiz()
}

function chiz() {
    let arr = JSON.parse(localStorage.getItem('names'));
    soz.innerHTML = `
        <tr>
            <th>№</th>
            <th>Ism</th>
        </tr>
    `
   arr.forEach((element, index) => {
        soz.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${element}</td>
            </tr>
        `
    })
}
chiz()


