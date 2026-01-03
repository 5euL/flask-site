function blinkText() {
    const text = document.getElementById("text");

    let visible = true;
    let count = 0;

    const interval = setInterval(() => {
        text.style.visibility = visible ? "hidden" : "visible";
        visible = !visible;
        count++;

        if (count === 6) {
            clearInterval(interval);
            text.style.visibility = "visible";
        }
    }, 300);
}
