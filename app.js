// alert("Welcome to To-Do List App");

// console.log("hi");
// console.log("welcome");

// let heading = document.getElementById("hd_main").innerText;
// // document.getElementById("hd_main").innerText = "welcome";
// console.log(heading);

// let heading2 = document.getElementById("hd_add_h1");
// console.log(heading2.innerText);

// heading2.style.color = "red";
// heading2.style.fontSize = "10px";

// onClear Function

function onClear() {
  document.getElementById("txt_title").value = "";
  document.getElementById("txt_desc").value = "";
  document.getElementById("txt_date").value = "";
  document.getElementById("txt_priority").value = "Low";
  document.getElementById("txt_category").value = "";
}

function onAdd() {
  let title = document.getElementById("txt_title").value;
  let desc = document.getElementById("txt_desc").value;
  let date = document.getElementById("txt_date").value;
  let priority = document.getElementById("txt_priority").value;
  let category = document.getElementById("txt_category").value;

  if (title.trim() === "") {
    showErrorToast("Please enter a task title!");
    return;
  }

  showSuccessToast("Task Saved Successfully!");
  onClear();
}

function showSuccessToast(message) {
  let toast = document.getElementById("alrt_toast");

  toast.innerText = message;
  toast.style.backgroundColor = "green";
  toast.style.color = "white";
  toast.classList.add("show");
  setTimeout(function () {
    toast.classList.remove("show");
  }, 3000);
}

function showErrorToast(message) {
  let toast = document.getElementById("alrt_toast");

  toast.innerText = message;
  toast.style.color = "white";
  toast.style.backgroundColor = "red";
  toast.classList.add("show");
  setTimeout(function () {
    toast.classList.remove("show");
  }, 3000);
}

fetch("navbar.html")
  .then((response) => response.text())
  .then((html) => (document.getElementById("navbar").innerHTML = html));

function login() {
  console.log("Login");
  // showSuccessToast("Login Successfull!");
  // showErrorToast("Incorrect Email or Password!");
}