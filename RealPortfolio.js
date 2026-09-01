
let contrastToggle = false;

function moveBackground(event) {
    const shapes = document.querySelectorAll(".shape");

    const x = event.clientX;
    const y = event.clientY;

    shapes.forEach((shape, index) => {
        const isOdd = index % 2 !== 0;
        const direction = isOdd ? -1 : 1;
        const speed = (index + 1) * 0.02;

        shape.style.transform = `
            translate(
                ${x * speed * direction}px,
                ${y * speed * direction}px
            )
        `;
    });
}

document.addEventListener("mousemove", moveBackground);

function toggleContrast() {
    contrastToggle = !contrastToggle;
    if (contrastToggle) {
        document.body.classList += " dark-theme";
    } else {
        document.body.classList.remove("dark-theme");
    }
}

function contact(event) {
    event.preventDefault()
    const loading = document.querySelector('.modal__overlay--loading');
    const success = document.querySelector('.modal__overlay--success');
    loading.classList += " modal__overlay--visible";
    emailjs
    .sendForm(
        'service_lo0to84',
        'template_syin7rg',
        event.target,
        'Ovm0HxzlUtWE4BnKx'
    )
    .then(() => {
        loading.classList.remove("modal__overlay--visible");
        success.classList += " modal__overlay--visible";
    }).catch(() => {
        loading.classList.remove("modal__overlay--visible");
        alert(
          "The email service is temporarily unavailable. Please contact me directly on elijahputman6@gmail.com"
        );
    })
}

let isModalOpen = false;
function toggleModal() {
    if (isModalOpen) {
        isModalOpen = false;
        return document.body.classList.remove("modal--open");
    }
    isModalOpen = true;
    document.body.classList.toggle("modal--open");
}
