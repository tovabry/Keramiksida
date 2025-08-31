console.log("script.js loaded");


//open email application
document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("emailForm").addEventListener("submit", function (event) {
    event.preventDefault();

    const mailtoLink = `mailto:tova.bryngelsson@live.se?`;
    window.location.href = mailtoLink;
  });
});


//slow down mouse for menu button
const menuWrapper = document.querySelector(".menu-wrapper");
const dropdown = document.querySelector(".dropdown-content");

let hideTimeout;

menuWrapper.addEventListener("mouseenter", () => {
  clearTimeout(hideTimeout);
  dropdown.classList.add("show");
});

menuWrapper.addEventListener("mouseleave", () => {
  hideTimeout = setTimeout(() => {
    dropdown.classList.remove("show");
  }, 300); 
});



//Search function
document.getElementById("searchBar").addEventListener("input", function () {
  const filter = this.value.toLowerCase();
  const articles = document.querySelectorAll("article");

  if(filter.length < 4){
    articles.forEach(article => {
      article.style.display = "block"; // Show all articles when input is too short
    });
    return;
  }
  articles.forEach(article => {
    const img = article.querySelector("img");
    const altText = img.alt.toLowerCase();

    article.style.display = altText.includes(filter) ? "block" : "none";
  });
});

function stringLengthCheck(search){
  var scr = search;
  var minlength = 3;

  if(search < minlength){
    alert("continue...")
    return false;
  }
    else{
      return true;
  }
}

//Yellow mode
function toggleYellowMode() {
  document.body.classList.toggle("yellow-mode");

    if (document.body.classList.contains("yellow-mode")) {
    localStorage.setItem("theme", "yellow");
  } else {
    localStorage.setItem("theme", "green");
  }
}

window.addEventListener("DOMContentLoaded", () => {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "yellow") {
    document.body.classList.add("yellow-mode");
  }
});

document.addEventListener("DOMContentLoaded", function () {
  fetch("data.json")
    .then(response => {
      if (!response.ok) {
        throw new Error("Failed to fetch JSON");
      }
      return response.json();
    })
    .then(data => {
      const main = document.querySelector("main");
      main.innerHTML = "";

      data.forEach(item => {
        const article = document.createElement("article");
        const img = document.createElement("img");
        img.src = item.src;
        img.alt = item.alt;
        img.classList.add("main-img");
        article.appendChild(img);
        main.appendChild(article);
      });
    })
    .catch(error => {
      console.error("Error loading JSON:", error);
    });
});