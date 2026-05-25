
AOS.init();

$(".my-slider").owlCarousel({
    autoplay: false,
    loop: true,
    margin: 0,
    responsive: {
        320: {
            items: 1
        },

        574: {
            items: 1
        },

        768: {
            items: 3
        },

        1400: {
            items: 4
        }
    }
})


let targetDate = new Date("Nov 10, 2033 00:00:00").getTime();

setInterval(function () {

    let now = new Date().getTime();
    let distance = targetDate - now;

    let weeks = Math.floor(distance / (1000 * 60 * 60 * 24 * 7));
    let days = Math.floor((distance % (1000 * 60 * 60 * 24 * 7)) / (1000 * 60 * 60 * 24));
    let hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    let minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    let seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("weeks").innerText = weeks;
    document.getElementById("days").innerText = days;
    document.getElementById("hours").innerText = hours;
    document.getElementById("minutes").innerText = minutes;
    document.getElementById("seconds").innerText = seconds;

}, 1000);

