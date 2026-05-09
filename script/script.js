function calculateHypotenuse(){
    const opposite = parseFloat(document.querySelector(".opposite").value);
    const adjacent = parseFloat(document.querySelector(".adjacent").value);
    const hypotenuse = Math.hypot(opposite, adjacent);
    const result = document.querySelector(".result");



    if(isNaN(hypotenuse)){
        result.textContent = `Please enter valid numbers for opposite and adjacent sides.`;
    } else {
        result.textContent = `The length of the hypotenuse is: ${hypotenuse.toFixed(2)}`;
    }
}



function resetCalculator(){
    document.querySelector(".opposite").value = "";
    document.querySelector(".adjacent").value = "";
    document.querySelector(".result").textContent = "";
}