let boxes = document.querySelectorAll(".box");

let turnBox = document.querySelector(".turn");

let Turn = `X`;

let winCont = document.querySelector(".cont");

let restartBtn = document.querySelector(".resetBtn");

const WinPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
]

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        box.innerHTML = `${Turn}`;

        console.log("box was clicked");

        checkWinner();

        if (Turn == "X") {
            Turn = "O";
        }
        else {
            Turn = "X"
        }

        box.disabled = true;

        turnBox.innerHTML = `${Turn}`

    })
})

const checkWinner = () => {

    // console.log(
    //     boxes[pattern[0]].innerHTML,
    //     boxes[pattern[1]].innerHTML,
    //     boxes[pattern[2]].innerHTML,
    // )

    for (let pattern of WinPatterns) {
        let pos1Val = boxes[pattern[0]].innerHTML;
        let pos2Val = boxes[pattern[1]].innerHTML;
        let pos3Val = boxes[pattern[2]].innerHTML;

        if (pos1Val != "" && pos2Val != "" && pos3Val != "") {
            if (pos1Val == pos2Val && pos2Val == pos3Val) {
                // alert(`${Turn} is the winner`);
                winCont.insertAdjacentHTML("afterbegin", `winner is <br>${Turn}`);
                boxes.forEach(box => {
                    box.disabled = true;
                });
                return true;
            }
        }
    }
    return false;
}

restartBtn.addEventListener("click", ()=>{
    window.location.reload();
})


// let box1 = document.querySelector(".box-1");
// let box2 = document.querySelector(".box-2");
// let box3 = document.querySelector(".box-3");
// let box4 = document.querySelector(".box-4");
// let box5 = document.querySelector(".box-5");
// let box6 = document.querySelector(".box-6");
// let box7 = document.querySelector(".box-7");
// let box8 = document.querySelector(".box-8");
// let box9 = document.querySelector(".box-9");

// box1.addEventListener("click", () => {
//     box1.innerHTML = `${Turn}`
//     if (Turn == "X") {
//         Turn = "O";
//     }
//     else {
//         Turn = "X"
//     }
// })
// box2.addEventListener("click", () => {
//     box2.innerHTML = `${Turn}`
//     if (Turn == "X") {
//         Turn = "O";
//     }
//     else {
//         Turn = "X"
//     }
// })
// box3.addEventListener("click", () => {
//     box3.innerHTML = `${Turn}`
//     if (Turn == "X") {
//         Turn = "O";
//     }
//     else {
//         Turn = "X"
//     }
// })
// box4.addEventListener("click", () => {
//     box4.innerHTML = `${Turn}`
//     if (Turn == "X") {
//         Turn = "O";
//     }
//     else {
//         Turn = "X"
//     }
// })
// box5.addEventListener("click", () => {
//     box5.innerHTML = `${Turn}`
//     if (Turn == "X") {
//         Turn = "O";
//     }
//     else {
//         Turn = "X"
//     }
// })
// box6.addEventListener("click", () => {
//     box6.innerHTML = `${Turn}`
//     if (Turn == "X") {
//         Turn = "O";
//     }
//     else {
//         Turn = "X"
//     }
// })
// box7.addEventListener("click", () => {
//     box7.innerHTML = `${Turn}`
//     if (Turn == "X") {
//         Turn = "O";
//     }
//     else {
//         Turn = "X"
//     }
// })
// box8.addEventListener("click", () => {
//     box8.innerHTML = `${Turn}`
//     if (Turn == "X") {
//         Turn = "O";
//     }
//     else {
//         Turn = "X"
//     }
// })
// box9.addEventListener("click", () => {
//     box9.innerHTML = `${Turn}`
//     if (Turn == "X") {
//         Turn = "O";
//     }
//     else {
//         Turn = "X"
//     }
// })

