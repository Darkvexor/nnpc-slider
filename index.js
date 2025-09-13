const images = [
  "https://picsum.photos/id/237/400/250",
  "https://picsum.photos/id/238/400/250", 
  "https://picsum.photos/id/239/400/250", 
  "https://picsum.photos/id/240/400/250",
  "https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?w=400&h=250&fit=crop", 
  "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?w=400&h=250&fit=crop", 
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400&h=250&fit=crop", 
  "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400&h=250&fit=crop"    
];

let index = 0;
const slider = document.getElementById("slider");

function showImage(i) {
  index = (i + images.length) % images.length;
  slider.src = images[index];
}

function nextImage() {
  showImage(index + 1);
}

function prevImage() {
  showImage(index - 1);
}

setInterval(nextImage, 5000); 

