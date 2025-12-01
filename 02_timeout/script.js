var count = 0;
var btn = document.querySelector('button');
var inner = document.querySelector('.inner');
var h2 = document.querySelector('h2');
var p = document.querySelector('p');

btn.addEventListener('click', function () {
  btn.style.pointerEvents = "none";
  
  var num = 50 + Math.floor(Math.random() * 50);
  
  p.innerHTML = `Your file will be downloaded in, ${num / 10} seconds`;
  
  var dl = setInterval(() => {
    count++;
    h2.innerHTML = count + '%';
    inner.style.width = count + '%';
  }, num); 
  
  setTimeout(() => {
    clearInterval(dl);
    p.innerHTML = "Congratulations!!! Your file is downloaded";
    btn.innerHTML = "Downloaded";
    btn.style.opacity = 0.5;
  }, num*100);
})
