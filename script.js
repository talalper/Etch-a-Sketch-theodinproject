const buttonGridSize = document.querySelector("#buttonGridSize");
buttonGridSize.addEventListener('click', (event) => {
    let humanchoicesize = prompt("Enter your choice size:");
    if (humanchoicesize > 100){
        alert("Size must be 100 or less. Setting to 100.");
        humanchoicesize = 100;
    }

    const container = document.querySelector("#container");
    container.innerHTML = "";
    createGrid(humanchoicesize);
})

function createGrid(size) {
    for (let i = 0; i < size * size; i++) {
        const sqDiv = document.createElement("div");
        sqDiv.className = "grid-square";
        container.appendChild(sqDiv);
        sqDiv.style.width = (100 / size) + "%";
        sqDiv.style.height = (100 / size) + "%";
        sqDiv.addEventListener("mouseenter", (event) => {
            event.target.style.backgroundColor = "black";
        })
    }

}



createGrid(16);

