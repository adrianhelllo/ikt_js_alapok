function megnyomas() {
    let gomb = document.getElementById("gomb");
    console.log(gomb)
    gomb.style.backgroundColor = `rgb(${get_rand_col()}, ${get_rand_col()}, ${get_rand_col()})`
}

function get_rand_col() {
    return Math.floor(Math.random() * 255)
}