var btn = document.querySelector("button");
var main = document.querySelector("main")

var randomArray = ["createElement", "used to create new element", "appendChild is used to append", "it in any parent", "What you've to do", "give it height and width 100%", "make a button and center it", "position relative and z index", "add a eventlistener", "you've successfully created"]


btn.addEventListener('click', function () {
  var h1 = document.createElement('h1');
  
  var x = Math.floor(Math.random() * 75)
  var y = Math.floor(Math.random() * 75)
  var rot = Math.floor(Math.random() * 360)
  var scl = Math.random() * 3
  var arrData = Math.floor(Math.random() * randomArray.length)
  var c1 = Math.floor(Math.random() * 256)
  var c2 = Math.floor(Math.random() * 256)
  var c3 = Math.floor(Math.random() * 256)


  h1.innerHTML = randomArray[arrData];
  h1.style.position = "absolute"
  h1.style.left = x + "%"
  h1.style.top = y + "%"
  h1.style.rotate = rot+"deg"
  h1.style.scale = scl
  h1.style.backgroundColor = `rgb(${c1},${c2},${c3})`

  main.appendChild(h1)  
})