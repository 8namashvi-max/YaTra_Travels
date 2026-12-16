//    IMAGE SLIDER
//    Normal JavaScript

let currentSlide = 0;
let slideInterval;

const slides = document.querySelectorAll('.slide');
const dotsContainer = document.getElementById('sliderDots');

if (slides.length > 0 && dotsContainer) {

    // Build dots
    slides.forEach((_, i) => {

        const dot = document.createElement('span');

        dot.classList.add('dot');

        if (i === 0) {
            dot.classList.add('active');
        }

        dot.addEventListener('click', () => goToSlide(i));

        dotsContainer.appendChild(dot);
    });


    const dots = document.querySelectorAll('.dot');


    function showSlide(index) {

        slides.forEach(slide => {
            slide.classList.remove('active');
        });

        dots.forEach(dot => {
            dot.classList.remove('active');
        });

        slides[index].classList.add('active');
        dots[index].classList.add('active');

        currentSlide = index;
    }


    function changeSlide(direction) {

        let newIndex =
            (currentSlide + direction + slides.length) % slides.length;

        showSlide(newIndex);

        resetInterval();
    }


    function goToSlide(index) {

        showSlide(index);

        resetInterval();
    }


    function autoSlide() {

        let newIndex =
            (currentSlide + 1) % slides.length;

        showSlide(newIndex);
    }


    function resetInterval() {

        clearInterval(slideInterval);

        slideInterval =
            setInterval(autoSlide, 4000);
    }


    window.changeSlide = changeSlide;


    // Start automatic slideshow
    slideInterval =
        setInterval(autoSlide, 4000);
}

//    CSRF (Django) - send the token with every jQuery AJAX POST
function getCsrfToken() {
    const m = document.cookie.match(/(?:^|; )csrftoken=([^;]*)/);
    return m ? decodeURIComponent(m[1]) : "";
}

$.ajaxSetup({
    beforeSend: function (xhr, settings) {
        if (!/^(GET|HEAD|OPTIONS)$/i.test(settings.type)) {
            xhr.setRequestHeader("X-CSRFToken", getCsrfToken());
        }
    }
});

//    LOGIN FORM
//    jQuery
if ($("#loginForm").length > 0) {

    $("#loginForm").on("submit", function (e) {

        e.preventDefault();


        const email =
            $("#email").val().trim();

        const username =
            $("#username").val().trim();

        const password =
            $("#password").val();

        const msg =
            $("#formMsg");


        // Validation
        if (email === "" ||
            username === "" ||
            password === "") {

            msg.text("Please fill in all fields.");
            msg.attr("class", "form-msg error");

            return;
        }


        // Send login request
        $.ajax({

            url: "/api/login",

            method: "POST",

            contentType: "application/json",

            data: JSON.stringify({

                email: email,

                username: username,

                password: password
            }),


            success: function (data) {

                msg.text(
                    "Login successful! Redirecting..."
                );

                msg.attr(
                    "class",
                    "form-msg success"
                );


                // Store logged-in user
                localStorage.setItem(
                    "user_id",
                    data.user_id
                );

                localStorage.setItem(
                    "username",
                    data.username
                );

                localStorage.setItem(
                    "fullname",
                    data.fullname
                );


                // Redirect
                setTimeout(function () {

                    window.location.href =
                        "/";

                }, 1200);
            },


            error: function (xhr) {

                let errorMessage =
                    "Invalid login details.";

                if (
                    xhr.responseJSON &&
                    xhr.responseJSON.detail
                ) {

                    errorMessage =
                        xhr.responseJSON.detail;
                }


                msg.text(errorMessage);

                msg.attr(
                    "class",
                    "form-msg error"
                );
            }

        });

    });
}

//    FORGOT PASSWORD
//    jQuery
if ($("#forgotForm").length > 0) {

    $("#forgotForm").on("submit", function (e) {

        e.preventDefault();


        const email =
            $("#resetEmail").val().trim();

        const message =
            $("#resetMessage");


        if (email === "") {

            message.text(
                "Please enter your email address."
            );

            message.attr(
                "class",
                "form-msg error"
            );

            return;
        }


        $.ajax({

            url: "/api/forgot-password",

            method: "POST",

            contentType: "application/json",

            data: JSON.stringify({

                email: email
            }),


            success: function (data) {

                message.text(
                    data.message
                );

                message.attr(
                    "class",
                    "form-msg success"
                );
            },


            error: function (xhr) {

                let errorMessage =
                    "Could not process request.";

                if (
                    xhr.responseJSON &&
                    xhr.responseJSON.detail
                ) {

                    errorMessage =
                        xhr.responseJSON.detail;
                }


                message.text(errorMessage);

                message.attr(
                    "class",
                    "form-msg error"
                );
            }

        });

    });
}

//    DESTINATIONS (data + render + filter)
//    jQuery

const FALLBACK_IMG =
    "https://placehold.co/500x300/0b3c5d/ffffff?text=YaTra";

const destinations = [
    { name: "Paris",       title: "Paris, France",          desc: "City of lights, art, and love.",            price: 899,  img: "https://images.unsplash.com/photo-1512100356356-de1b84283e18?w=500" },
    { name: "Bali",        title: "Bali, Indonesia",        desc: "Tropical beaches and temple culture.",      price: 649,  img: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=500" },
    { name: "Kashmir",     title: "Kashmir, India",         desc: "Snowy mountains, valleys and culture.",     price: 499,  img: "https://images.unsplash.com/photo-1567601169793-64703dc5324a?fm=jpg&q=60&w=800&ixlib=rb-4.0.3" },
    { name: "Africa",      title: "Africa",                 desc: "Jungle safari adventures.",                 price: 1299, img: "https://tse4.mm.bing.net/th/id/OIP.mp5ahYjNhIMvHUV0mKmEOAHaE6?r=0&pid=Api&h=220&P=0" },
    { name: "Japan",       title: "Japan",                  desc: "Cherry blossoms, temples and neon cities.", price: 999,  img: "https://tse3.mm.bing.net/th/id/OIP.bo7lgS9KC-6Bps2egbk_RgHaHa?r=0&pid=Api&h=220&P=0" },
    { name: "Switzerland", title: "Interlaken, Switzerland",desc: "Alpine lakes and snowy peaks.",             price: 1099, img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=500" },
    { name: "Thailand",    title: "Phuket, Thailand",       desc: "Island hopping, street food and nightlife.",price: 549,  img: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=500" },
    { name: "Dubai",       title: "Dubai, UAE",             desc: "Futuristic skyline and desert safaris.",    price: 799,  img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=500" },
    { name: "Italy",       title: "Rome, Italy",            desc: "Ancient ruins, pasta and piazzas.",         price: 949,  img: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=500" },
    { name: "Greece",      title: "Santorini, Greece",      desc: "White villages above the blue Aegean.",     price: 849,  img: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=500" },
    { name: "Turkey",      title: "Istanbul, Turkey",       desc: "Where Europe meets Asia: bazaars and mosques.", price: 599, img: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=500" },
    { name: "Egypt",       title: "Cairo, Egypt",           desc: "Pyramids, the Nile and ancient wonders.",   price: 699,  img: "https://images.unsplash.com/photo-1539650116574-8efeb43e2750?w=500" },
    { name: "Maldives",    title: "Maldives",               desc: "Overwater villas and crystal lagoons.",     price: 1399, img: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=500" },
    { name: "Singapore",   title: "Singapore",              desc: "Garden city with food and futuristic views.",price: 749, img: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=500" },
    { name: "Australia",   title: "Sydney, Australia",      desc: "Harbour views, beaches and wildlife.",      price: 1599, img: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=500" },
    { name: "USA",         title: "New York, USA",          desc: "The city that never sleeps.",               price: 1499, img: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=500" },
    { name: "Iceland",     title: "Reykjavik, Iceland",     desc: "Northern lights, geysers and glaciers.",    price: 1699, img: "https://images.unsplash.com/photo-1504829857797-ddff29c27927?w=500" },
    { name: "Vietnam",     title: "Ha Long Bay, Vietnam",   desc: "Limestone islands and incredible food.",    price: 449,  img: "https://images.unsplash.com/photo-1528127269322-539801943592?w=500" }
];


function getWishlist() {
    try {
        return JSON.parse(localStorage.getItem("wishlist")) || [];
    } catch (e) {
        return [];
    }
}


function toggleWishlist(btn, name, price) {

    let list = getWishlist();

    if (list.some(item => item.name === name)) {
        list = list.filter(item => item.name !== name);
        $(btn).removeClass("btn-danger").addClass("btn-outline-danger");
    } else {
        list.push({ name: name, price: price });
        $(btn).removeClass("btn-outline-danger").addClass("btn-danger");
    }

    localStorage.setItem("wishlist", JSON.stringify(list));
}


function renderDestinations() {

    const $grid = $("#destinationsGrid");

    if ($grid.length === 0) {
        return;
    }

    const wished = getWishlist().map(item => item.name);

    destinations.forEach(d => {

        const liked = wished.includes(d.name);

        const $col = $(`
            <div class="col-12 col-md-6 col-lg-4 dest-col">
                <div class="card h-100 dest-card">
                    <img class="card-img-top" alt="">
                    <div class="card-body d-flex flex-column">
                        <h3></h3>
                        <p></p>
                        <span class="card-price"></span>
                        <div class="card-actions mt-auto pt-3 d-flex gap-2">
                            <button type="button" class="wishlist-btn btn"
                                aria-label="Add to wishlist">&#10084;</button>
                            <button type="button"
                                class="book-btn btn btn-primary flex-grow-1">
                                Book Now
                            </button>
                        </div>
                    </div>
                </div>
            </div>`);

        $col.data("name", d.name.toLowerCase() + " " + d.title.toLowerCase());
        $col.data("price", d.price);

        $col.find("img")
            .attr({ src: d.img, alt: d.title })
            .on("error", function () {
                // Stop looping if the fallback also fails
                $(this).off("error").attr("src", FALLBACK_IMG);
            });

        $col.find("h3").text(d.title);
        $col.find("p").text(d.desc);
        $col.find(".card-price").text("From $" + d.price);

        $col.find(".wishlist-btn")
            .addClass(liked ? "btn-danger" : "btn-outline-danger")
            .on("click", function () {
                toggleWishlist(this, d.name, d.price);
            });

        $col.find(".book-btn").on("click", function () {
            bookTrip(d.name, d.price);
        });

        $grid.append($col);
    });
}


// "0-600" -> {min:0,max:600}   "1500-" -> {min:1500,max:Infinity}
function parseRange(value) {

    if (value === "all") {
        return { min: 0, max: Infinity };
    }

    const parts = value.split("-");

    return {
        min: parseInt(parts[0], 10) || 0,
        max: parts[1] ? parseInt(parts[1], 10) : Infinity
    };
}


function filterCards() {

    const search =
        $("#searchInput").val().toLowerCase().trim();

    const range =
        parseRange($("#priceFilter").val());

    let visible = 0;

    $(".dest-col").each(function () {

        const $col = $(this);

        const price = $col.data("price");

        const match =
            $col.data("name").includes(search) &&
            price >= range.min &&
            price < range.max;

        $col.toggleClass("d-none", !match);

        if (match) {
            visible++;
        }
    });

    $("#noResults").toggleClass("d-none", visible > 0);
}


$(function () {

    renderDestinations();

    $("#searchInput").on("input", filterCards);

    $("#priceFilter").on("change", filterCards);

    filterCards();
});

//    BOOK TRIP
//    Normal JavaScript

function bookTrip(destination, price) {

    localStorage.setItem(
        "destination",
        destination
    );

    localStorage.setItem(
        "price",
        price
    );


    window.location.href =
        "/booking/";
}

//    REGISTER FORM
//    jQuery

if ($("#registerForm").length > 0) {

    $("#registerForm").on("submit", function (e) {

        e.preventDefault();


        const name =
            $("#name").val().trim();

        const email =
            $("#email").val().trim();

        const phone =
            $("#phone").val().trim();

        const username =
            $("#username").val().trim();

        const password =
            $("#password").val();

        const confirmPassword =
            $("#confirmPassword").val();


        // Password confirmation
        if (password !== confirmPassword) {

            alert("Passwords do not match!");

            return;
        }


        $.ajax({

            url: "/api/register",

            method: "POST",

            contentType: "application/json",

            data: JSON.stringify({

                name: name,

                email: email,

                phone: phone,

                username: username,

                password: password
            }),


            success: function (data) {

                alert(
                    "Registration successful!"
                );


                $("#registerForm")[0].reset();


                window.location.href =
                    "/login/";
            },


            error: function (xhr) {

                let errorMessage =
                    "Registration failed.";

                if (
                    xhr.responseJSON &&
                    xhr.responseJSON.detail
                ) {

                    errorMessage =
                        xhr.responseJSON.detail;
                }


                alert(errorMessage);
            }

        });

    });
}
