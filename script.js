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
    const container = document.querySelector("#container");
    for (let i = 0; i < size * size; i++) {
        const sqDiv = document.createElement("div");
        sqDiv.className = "grid-square";
        container.appendChild(sqDiv);
        sqDiv.style.width = (100 / size) + "%";
        sqDiv.style.height = (100 / size) + "%";
        sqDiv.addEventListener("mouseenter", (event) => {
             let r = getRandomNum();
            let g = getRandomNum();
            let b = getRandomNum();
            let rgb = `rgb(${r}, ${g}, ${b})`;
            event.target.style.backgroundColor = rgb;
            let currentOpacity = event.target.style.opacity;
            if (currentOpacity === 0) {
                event.target.style.opacity = 0.1;
            } else {
              event.target.style.opacity = Number(currentOpacity) + 0.1;
            }
        })
    }

}

function getRandomNum() {
    const randomNum = Math.floor(Math.random() * 256);
    return randomNum;
    }

createGrid(16);

