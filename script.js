var sidemeu = document.getElementById("sidemenu");
function openmenu(){
    sidemeu.style.right="0";
}
function closemenu(){
    sidemeu.style.right="-200px";
}
var tablinks = document.getElementsByClassName("tab-links")
var tabcontents = document.getElementsByClassName("tab-contents")
function show(tabname){
    for(tabl of tablinks){
    tabl.classList.remove("active-link");
}
for(tabc of tabcontents){
    tabc.classList.remove("active-tab");
}
event.currentTarget.classList.add("active-link");
document.getElementById(tabname).classList.add("active-tab");
}
const scriptURL = "https://script.google.com/macros/s/AKfycbzQVFyCAMTmmqxRa2piimAi4e0JurL6dd5WrztZAZkksVN5rO0X3lj3QE-HxMphFRc/exec";
  const form = document.forms["submit-to-google-sheet"];
  const msg = document.getElementById("msg");

  form.addEventListener("submit", e => {
    e.preventDefault();
    fetch(scriptURL, { method: "POST", body: new FormData(form)})
      .then(response => {
        msg.innerHTML = "Submitted successfully!";
        setTimeout(() => msg.innerHTML = "", 3000); 
        form.reset();
      })
      .catch(error => {
        msg.innerHTML = "Error submitting form.";
        console.error("Error!", error.message);
      });
  });

