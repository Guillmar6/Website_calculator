const addToDisplay = (userInput) => {
    const display = document.getElementById("display");
    display.value += userInput;
}
const equalDisplay = () => {
    const display = document.getElementById("display");
    try {
        display.value = eval(display.value);
    } catch(e) {
        alert(e);
    }
}
const clearDisplay = () => {
    const display = document.getElementById("display");
    display.value = "";
}