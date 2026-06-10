function toggleDarkMode(){

    document.body.classList.toggle(
        "dark-mode"
    );

}

function goToMenu(){

    document
    .getElementById("menu")
    .scrollIntoView({
        behavior:"smooth"
    });

}

document
.getElementById("reservationForm")
.addEventListener(
"submit",
function(e){

    e.preventDefault();

    alert(
        "Table Reserved Successfully!"
    );

    this.reset();

});