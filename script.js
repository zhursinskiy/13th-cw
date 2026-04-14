let bd = document.querySelector(".body");
bd.style.margin = '0'
bd.style.display = 'flex'
bd.style.justifyContent = 'center'
bd.style.alignItems = 'center'
let ctn = document.querySelector(".container");
ctn.style.position = 'relative'
ctn.style.width = '10000px'
let hdr = document.querySelectorAll(".header");
for (i = 0; i < hdr.length; i++) {
    hdr[i].style.backgroundColor = 'white'
    hdr[i].style.display = 'flex'
    hdr[i].style.justifyContent = 'space-between'
    hdr[i].style.padding = '20px'
}
let cln = document.querySelectorAll(".column");
for (i = 0; i < cln.length; i++) {
    cln[i].style.textAlign = 'center'
    cln[i].style.marginTop = '200px'
}
let btxt = document.querySelector(".big-text");
btxt.style.fontSize = '80px'
let ftr = document.querySelector(".footer");
ftr.style.backgroundColor = 'white'
ftr.style.marginTop = '250px'
ftr.style.display = 'flex'
ftr.style.justifyContent = 'space-between'
ftr.style.padding = '30px'
let lg = document.querySelector(".logo");
lg.style.fontSize = '20px'
let span = document.querySelectorAll(".spn");
for (let i = 0; i < span.length; i++) {
    span[i].style.fontSize = '20px'
    span[i].style.marginLeft = '20px'
}
let button = document.querySelectorAll(".btn");
for (let i = 0; i < button.length; i++) {
    button[i].style.width = '100px'
    button[i].style.padding = '10px'
    button[i].style.borderRadius = '50px'
    button[i].style.border = 'none'
    button[i].style.marginLeft = '20px'
    button[i].style.backgroundColor = 'black'
    button[i].style.color = 'white'
}
let prg = document.querySelector(".paragraph");
prg.style.fontSize = '30px'
let buttton = document.querySelector(".bttn");
buttton.style.width = '220px'
buttton.style.padding = '20px'
buttton.style.borderRadius = '50px'
buttton.style.border = 'none'
buttton.style.fontSize = '20px'
buttton.style.backgroundColor = 'black'
buttton.style.color = 'white'
let spaan = document.querySelectorAll(".spnn");
for (i = 0; i < spaan.length; i++) {

}
let bg = document.querySelector(".background");
bg.style.position = 'absolute'
bg.style.width = '100%'
bg.style.height = '950px'
bg.style.zIndex = '-1'
bg.style.opacity = '50%'