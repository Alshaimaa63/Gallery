let images = [
    "1.jpg",
    "2.jpg",
    "3.jpg",
    "4.jpg"
];

let aside = document.querySelector(".list-images");
let viewer = document.querySelector(".image-viewer img");

images.forEach(src => {
    let img = document.createElement("img");
    img.src = src;
    aside.appendChild(img);

    img.addEventListener("click", () => {
        viewer.src = src;
    });
});


