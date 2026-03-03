const countDisplay = document.getElementById("count");
    const incBtn = document.querySelector(".inc");
    const decBtn = document.querySelector(".dec");
    const resetBtn = document.querySelector(".reset");

    // Load saved value
    let count = localStorage.getItem("count")
        ? parseInt(localStorage.getItem("count"))
        : 0;

    countDisplay.textContent = count;

    if (count < 0) {
        countDisplay.style.color = "red";
    }

    // Increase
    incBtn.addEventListener("click", function() {
        count++;   // increment
        localStorage.setItem("count", count);
        countDisplay.textContent = count;

       if (count < 0) {
            countDisplay.style.color = "red";
         } else {
             countDisplay.style.color = "black";
        }
     });

    // Decrease
    decBtn.addEventListener("click", function() {
        count--;   // decrement
        localStorage.setItem("count", count);
        countDisplay.textContent = count;

        if (count < 0) {
            countDisplay.style.color = "red";
        } else {
            countDisplay.style.color = "black";
        }
    });

    // Reset
    resetBtn.addEventListener("click", function() {
        count = 0;
        localStorage.setItem("count", count);
        countDisplay.textContent = count;
        countDisplay.style.color = "black";
    });