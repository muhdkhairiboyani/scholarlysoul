// Variables 

let btn = document.querySelector('#new-quote');
let quote = document.querySelector('.quote');
let person = document.querySelector('.person');

// Array for Variables
const quotes = [
        {
            quote: ` “Knowledge without action is insanity, and action without knowledge is vanity.” `,
            person: ` Al-Ghazali `
        },
        {
            quote: ` “You do not truly own something unless you can give it away.” `,
            person: ` Imam Al-Shafi'i `
        },
        {
            quote: ` “To be able to thank Allah for a blessing is a blessing within itself.” `,
            person: ` Ibn Taymiyyah `
        },
        {
            quote: ` “He who remembers death often, his joys become small and his worries become light.” `,
            person: ` Ibn Al-Qayyim `
        },
        {
            quote: ` “Your nafs is your first battlefield. If you win there, you win everywhere.” `,
            person: ` Al-Hassan Al-Basri `
        },
        {
            quote: ` “Do not look at the size of the sin, but look at the greatness of the One you disobeyed.” `,
            person: ` Ibn Abbas `
        },
        {
            quote: ` “The heart becomes sick as the body becomes sick, and its cure is repentance and seeking protection from Allah.” `,
            person: ` Ibn Al-Qayyim `
        },
        {
            quote: ` “If a glance is not controlled, it becomes a poison in the heart.” `,
            person: ` Ibn Al-Jawzi `
        },
        {
            quote: ` “A person is not wise until he mixes his knowledge with patience.” `,
            person: ` Imam Malik `
        },
        {
            quote: ` “The world is only three days: yesterday has gone, tomorrow is not guaranteed, and today is yours — so do good in it.” `,
            person: ` Ibn Qudamah `
        }
    ];

    btn.addEventListener('click', function(){

        let random = Math.floor(Math.random() * quotes.length);

        quote.innerText = quotes[random].quote;
        person.innerText = quotes[random].person;

    })

    // Transition the background
//     const images = [
//     "img/project-1.jpg",
//     "img/project-2.jpg",
//     "img/project-3.jpg",
//     "img/project-4.jpg",
//     "img/project-5.jpg"
// ];

// let index = 0;

// function changeBackground() {
//     const nextIndex = (index + 1) % images.length;

//     // set the overlay image
//     document.body.style.setProperty(
//         "--fade-image",
//         `url(${images[nextIndex]})`
//     );
//     document.body.style.backgroundImage = `url(${images[index]})`;

//     // apply fade
//     document.body.classList.add("fade");
//     document.body.style.setProperty(
//         "--fade-image",
//         `url(${images[nextIndex]})`
//     );

//     // after fade, switch the real background
//     setTimeout(() => {
//         document.body.style.backgroundImage = `url(${images[nextIndex]})`;
//         document.body.classList.remove("fade");
//         index = nextIndex;
//     }, 3000);
// }

// setInterval(changeBackground, 5000);
