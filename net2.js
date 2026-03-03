// const questions = document.querySelectorAll(".faq-question");

// questions.forEach(q => {
//   q.addEventListener("click", () => {
//     const answer = q.nextElementSibling;

//     if (answer.style.maxHeight) {
//       answer.style.maxHeight = null;
//     } else {
//       answer.style.maxHeight = answer.scrollHeight + "px";
//     }
//   });
// });




const questions = document.querySelectorAll(".faq-question");

questions.forEach(question => {
  question.addEventListener("click", function () {

    const answer = this.nextElementSibling;
    const icon = this.querySelector(".icon");

    if (answer.style.display === "block") {
      answer.style.display = "none";
      icon.textContent = "+";
    } else {
      answer.style.display = "block";
      icon.innerHTML = "<span>&times</span>";
    }

  });
});