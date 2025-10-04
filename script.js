const menu = document.querySelector('#menu-icon')
const navList = document.querySelector('.navlist')

menu.onclick = () => {
    menu.classList.toggle('bx-x')
    navList.classList.toggle('open')
}

const sr = ScrollReveal({
    distance: '65px',
    duraction: 2000,
    delay: 450,
    reset: true
})

sr.reveal('.hero-text', {delay: 300,origin: 'top'})
sr.reveal('.hero-img', {delay: 450,origin: 'top'})
sr.reveal('.iconos', {delay: 200,origin: 'left'})
sr.reveal('.section2',{delay:200,origin:'left'})

const proyectos = [
  {
    titulo: "App de Clima",
    descripcion: "Un sitio web para mostrar mi experiencia y proyectos.",
    imagen: "https://statics.forbesargentina.com/2021/09/crop/6153066f66a75__980x549.webp",
    link: "https://github.com/tuusuario/portafolio"
  },
  {
    titulo: "App de Red Social",
    descripcion: "Aplicación en JavaScript para gestionar tareas pendientes.",
    imagen: "https://statics.forbesargentina.com/2021/09/crop/6153066f66a75__980x549.webp",
    link: "https://github.com/tuusuario/todo-app"
  },
  {
    titulo: "Gestión de Gimnasio",
    descripcion: "Proyecto para practicar diseño y consumo de API.",
    imagen: "https://statics.forbesargentina.com/2021/09/crop/6153066f66a75__980x549.webp",
    link: "https://github.com/tuusuario/netflix-clone"
  }
];

const proyectosList = document.getElementById("proyect-list")

proyectos.forEach(proyecto => {
 const card = document.createElement("div");
 card.classList.add("card");
 card.innerHTML = ` <img src="${proyecto.imagen}" alt="${proyecto.titulo}">
 <div class="card-content">
   <h3>${proyecto.titulo} </h3>
   <p>${proyecto.descripcion}</p>
   <a href="${proyecto.link}" target="_black">Ver Proyecto</a>
   </div> `;
 proyectosList.appendChild(card);
});