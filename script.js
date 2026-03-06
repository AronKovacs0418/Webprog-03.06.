const button = document.getElementById("button")
button.addEventListener("click", ()=> {
    const valuta = document.getElementById("cel")
    const url = `https://hexarate.paikama.co/api/rates/HUF/${valuta.value}/latest`

    fetch (url)
        .then (response => response.json())
        .then (json => {
            console.log(json)
            document.getElementById("eredmeny").innerHTML = document.getElementById("ft").value * json.data.mid 
        })
        .catch (error => console.log("ERROR"))
})

