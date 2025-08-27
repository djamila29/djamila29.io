const texte = document.querySelector('.texte');
const bunny = document.querySelector('.bunny');

function love() {
    texte.textContent = 'I Love You So Much Meli brrf tu sais  mais je sais pas 😂​donc 😅🙃 on se retrouve à Bobo pour ton cadeau ❤️🫶🫶';
    
    // Changement de l'image et ajout de la classe pour la nouvelle taille
    const image = document.getElementById('image');
    image.src = "meli.jpg";
    image.classList.add('changed-image'); // Ajoute la classe pour la nouvelle taille
    
    const tete = document.querySelector('.header');
    tete.style.display = 'none';
}