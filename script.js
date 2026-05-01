// script.js

const artworks = [
{
    image:"images/art1.png",
    title:"Modern Colors",
    desc:"An abstract blend of vibrant emotions."
},
{
    image:"images/art2.png",
    title:"Silent Nature",
    desc:"Beautiful scenery with calm mountains."
},
{
    image:"images/art4.png",
    title:"Golden Era",
    desc:"Classic royal artwork inspired by history."
},
{
    image:"images/art3.png",
    title:"Urban Photography",
    desc:"Night lights of a modern city."
}
];

let current = 0;

function showArt(){
    document.getElementById("artImage").src = artworks[current].image;
    document.getElementById("artTitle").innerText = artworks[current].title;
    document.getElementById("artDesc").innerText = artworks[current].desc;
}

function nextArt(){
    current++;
    if(current >= artworks.length){
        current = 0;
    }
    showArt();
}

function prevArt(){
    current--;
    if(current < 0){
        current = artworks.length - 1;
    }
    showArt();
}

function zoomArt(){
    document.getElementById("artImage").classList.toggle("zoom");
}

showArt();