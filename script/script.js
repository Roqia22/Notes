var div = document.querySelector(".text");
function add() {
  var p = document.createElement("p");
  p.style.marginTop = "10px";
  p.setAttribute("class", "textArea");
  p.setAttribute("contenteditable", "true");
  var img = document.createElement("img");
  img.setAttribute("class", "img");
  img.src = "images/delete.png";
  div.appendChild(p).appendChild(img);
}
div.addEventListener(
  "click",
  function (item) {
    var tgt = item.target;
    if (tgt.tagName === "IMG") {
      tgt.parentElement.remove();
    } else if (tgt.tagName === "P") {
      let P = document.querySelectorAll(".textArea");
      P.forEach(function (item) {
        item.onkeyup = function () {
          saveData();
        };
      });
    }
    saveData();
  },
  false
);
function saveData() {
  localStorage.setItem("data", div.innerHTML);
}
(function showList() {
  div.innerHTML = localStorage.getItem("data");
})();
