const images = [
"images/img1.jpg",
"images/img2.jpg",
"images/img3.jpg",
"images/img4.jpg",
"images/img5.jpg"
];

let current = 0;

function openImage(index){
    current = index;
    document.getElementById("lightbox").style.display="flex";
    document.getElementById("lightbox-img").src=images[current];
}

function closeImage(){
    document.getElementById("lightbox").style.display="none";
}

function changeImage(step){
    current = (current + step + images.length) % images.length;
    document.getElementById("lightbox-img").src=images[current];
}