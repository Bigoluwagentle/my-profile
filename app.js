const time = document.querySelector("#time");

function updateTime() {
  time.textContent = Date.now();
}

updateTime();
setInterval(updateTime, 1000);

function addUrl(url){
  let go = document.createElement("a");
  go.href = url;
  go.target = "_blank";
  go.click();
  document.querySelector("body").appendChild(go)
}

document.querySelector("#follow").onclick = function(){
  document.querySelector("#follow").innerHTML = "Following";
}