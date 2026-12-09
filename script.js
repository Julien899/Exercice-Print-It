const slides = [
	{
		"image":"slide1.jpg",
		"tagLine":"Impressions tous formats <span>en boutique et en ligne</span>"
	},
	{
		"image":"slide2.jpg",
		"tagLine":"Tirages haute définition grand format <span>pour vos bureaux et events</span>"
	},
	{
		"image":"slide3.jpg",
		"tagLine":"Grand choix de couleurs <span>de CMJN aux pantones</span>"
	},
	{
		"image":"slide4.png",
		"tagLine":"Autocollants <span>avec découpe laser sur mesure</span>"
	}
]
const arrowLeft = document.querySelector(".arrow_left");
const arrowRight = document.querySelector(".arrow_right");

const bannerImg = document.querySelector(".banner-img");
const bannerText = document.querySelector("#banner p");
const dots = document.querySelectorAll(".dot");

let currentSlide = 0;

function updateBanner() {
	bannerImg.src = "images/slideshow/" + slides[currentSlide].image;
	bannerText.innerHTML = slides[currentSlide].tagLine;

	dots.forEach(dot => {
    dot.classList.remove("dot_selected");
});

dots[currentSlide].classList.add("dot_selected");
}

console.log(currentSlide);

arrowRight.addEventListener("click", function () {
	currentSlide++;

	if (currentSlide === slides.length) {
		currentSlide = 0;
	}

	updateBanner();
	console.log(currentSlide);
});

arrowLeft.addEventListener("click", function () {
	currentSlide--;

	if (currentSlide < 0) {
		currentSlide = slides.length - 1;
	}

	updateBanner();
	console.log(currentSlide);
});