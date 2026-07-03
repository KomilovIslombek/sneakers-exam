const mainImage = document.querySelector('.main');
const thumbnails = document.querySelectorAll(
	'.thumb1, .thumb2, .thumb3, .thumb4'
);

thumbnails.forEach((thumb) => {
	thumb.addEventListener('click', () => {
		log('src-image', mainImage.src); // log the current main image src before changing it
		mainImage.src = thumb.src.replace('-thumbnail', '');
		log('src-image-clicked', mainImage.src); // Log the new main image src after changing it

		thumbnails.forEach((t) => t.classList.remove('active'));
		thumb.classList.add('active');
	});
});

// highlight the first thumbnail on load
thumbnails[0].classList.add('active');

log(thumbnails[0]);

function log(string = false, message) {
	console.log(string ? `${string}: ${message}` : message);
}