const $un = document.querySelector(".un");
const $deux = document.querySelector(".deux");
const $trois = document.querySelector(".trois");
const $quattre = document.querySelector(".quattre");
const $cinq = document.querySelector(".cinq");
const $six = document.querySelector(".six");
const $sept = document.querySelector(".sept");
const $huit = document.querySelector(".huit");
const $neuf = document.querySelector(".neuf");
const noContext = document.querySelector("body");

let color = true;

noContext.addEventListener("contextmenu", (e) => {
	e.preventDefault();
	$un.style.backgroundColor = "green";
	color = false;
});

noContext.addEventListener("contextmenu", (e) => {
	e.preventDefault();
	$deux.style.backgroundColor = "green";
	color = false;
});

noContext.addEventListener("contextmenu", (e) => {
	e.preventDefault();
	$trois.style.backgroundColor = "green";
	color = false;
});

noContext.addEventListener("contextmenu", (e) => {
	e.preventDefault();
	$quattre.style.backgroundColor = "green";
	color = false;
});

noContext.addEventListener("contextmenu", (e) => {
	e.preventDefault();
	$cinq.style.backgroundColor = "green";
	color = false;
});

noContext.addEventListener("contextmenu", (e) => {
	e.preventDefault();
	$six.style.backgroundColor = "green";
	color = false;
});

noContext.addEventListener("contextmenu", (e) => {
	e.preventDefault();
	$sept.style.backgroundColor = "green";
	color = false;
});

noContext.addEventListener("contextmenu", (e) => {
	e.preventDefault();
	$huit.style.backgroundColor = "green";
	color = false;
});

noContext.addEventListener("contextmenu", (e) => {
	e.preventDefault();
	$neuf.style.backgroundColor = "green";
	color = false;
});


$un.addEventListener("click", () => {
	$un.style.backgroundColor = "red";
	color = true;
});

$deux.addEventListener("click", () => {
	$deux.style.backgroundColor = "red";
	color = true;
});

$trois.addEventListener("click", () => {
	$trois.style.backgroundColor = "red";
	color = true;
});

$quattre.addEventListener("click", () => {
	$quattre.style.backgroundColor = "red";
	color = true;
});

$cinq.addEventListener("click", () => {
	$cinq.style.backgroundColor = "red";
	color = true;
});

$six.addEventListener("click", () => {
	$six.style.backgroundColor = "red";
	color = true;
});

$sept.addEventListener("click", () => {
	$sept.style.backgroundColor = "red";
	color = true;
});

$huit.addEventListener("click", () => {
	$huit.style.backgroundColor = "red";
	color = true;
});

$neuf.addEventListener("click", () => {
	$neuf.style.backgroundColor = "red";
	color = true;
});