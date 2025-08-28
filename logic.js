const board = document.querySelector(".board");

for (let i = 0; i < 16; i++) {
    let row = document.createElement("div");
    row.id = "row-" + (i + 1);

    for (let o = 0; o < 16; o++) {
        let square = document.createElement("div");
        square.id = "square-" + (o + 1);
        row.appendChild(square);
    }

    board.appendChild(row);
}