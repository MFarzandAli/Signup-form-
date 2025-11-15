var welcomeBox = document.getElementById("welcomeBox");
var listBox = document.getElementById("listBox");
var formBox = document.getElementById("form-box");
var brand = document.getElementById("brand");
var model = document.getElementById("model");
var year = document.getElementById("year");
var carfound = false;

function List(brands, image, models, year, color, type, capacity) {
    this.brands = brands;
    this.image = image;
    this.models = models;
    this.year = year;
    this.color = color;
    this.type = type;
    this.capacity = capacity;
}

var car1 = new List("Hyundai", "https://www.zastavki.com/pictures/originals/2023/Auto___Hyundai_2024_Hyundai_Sonata_N_Line_front_view_165829_.jpg", "Sonata-N-Line", 2025, "Gray", "Sedan", 4);
var car2 = new List("Hyundai", "https://images3.alphacoders.com/131/1312160.jpg", "Elantra", 2023, "Light Blue", "Sedan", 4);
var car4 = new List("Toyota", "https://i3.wp.com/images4.alphacoders.com/124/1242901.jpg?ssl=1", "Corolla", 2024, "Grey", "Sedan", 4);
var car3 = new List("Toyota", "https://cdn1.ozone.ru/s3/multimedia-b/6401883491.jpg", "Supra", 2025, "Black", "Sports", 2);
var car5 = new List("Toyota", "https://perevozki-stolitsa.ru/wp-content/uploads/2020/12/Gonochnyj-Toyota-Yaris-Cup-Car.jpg", "Yaris", 2025, "White", "Sports", 4);
var car6 = new List("Hyundai", "https://auto.today/media/res/9/5/2/1/7/95217.qgr650.1280.jpg", "Tucson", 2024, "Black", "SUV", 7);
var car7 = new List("Toyota", "https://i.pinimg.com/originals/a8/00/62/a80062e4853c0b17e1f7ae09178cd15b.jpg", "Fortuner", 2022, "Black", "SUV", 7);
var car8 = new List("Honda", "https://c.wallhere.com/photos/84/b5/2017_Honda_Civic_Type_R_netcarshow_netcar_car_images_car_photo-405524.jpg!d", "Civic", 2023, "White", "Sedan", 4);
var car9 = new List("Suzuki", "https://i.servimg.com/u/f83/19/18/74/94/suzuki34.jpg", "Swift", 2024, "Blue", "Sedan", 4);

var listDetails = [car1, car2, car3, car4, car5, car6, car7, car8, car9];

function showList() {
    if (welcomeBox) {
        welcomeBox.style.display = "none";
    }
    listBox.style.display = "grid";

    for (i = 0; i < listDetails.length; i++) {
        var divId = "div" + (i + 1);
        var carDiv = document.getElementById(divId);

        if (carDiv) {
            carDiv.innerHTML = `
    <h2 class="h2-js">${listDetails[i].brands}</h2>
    <img src="${listDetails[i].image}" width="100%" height="auto" style="border-radius: 8px;">
    <h4 class="h4-js">${listDetails[i].models}</h4>
    <p class="p-js1">Year: ${listDetails[i].year}</p>
    <p class="p-js">Color: ${listDetails[i].color}</p>
    <p class="p-js">Type: ${listDetails[i].type}</p>
    <p class="p-js">Capacity: ${listDetails[i].capacity}</p>`
        }
    }
}

var carsDetails = [
    { brand: "Toyota", model: "Corolla", image: "https://i3.wp.com/images4.alphacoders.com/124/1242901.jpg?ssl=1" },
    { brand: "Toyota", model: "Supra", image: "https://cdn1.ozone.ru/s3/multimedia-b/6401883491.jpg" },
    { brand: "Toyota", model: "Fortuner", image: "https://i.pinimg.com/originals/a8/00/62/a80062e4853c0b17e1f7ae09178cd15b.jpg" },
    { brand: "Toyota", model: "Yaris", image: "https://perevozki-stolitsa.ru/wp-content/uploads/2020/12/Gonochnyj-Toyota-Yaris-Cup-Car.jpg" },
    { brand: "Honda", model: "City", image: "https://wallup.net/wp-content/uploads/2019/09/719226-honda-civic-em2-tuning-custom.jpg" },
    { brand: "Honda", model: "Civic", image: "https://c.wallhere.com/photos/84/b5/2017_Honda_Civic_Type_R_netcarshow_netcar_car_images_car_photo-405524.jpg!d" },
    { brand: "Hyundai", model: "Elantra", image: "https://images3.alphacoders.com/131/1312160.jpg" },
    { brand: "Hyundai", model: "Sonata", image: "https://www.zastavki.com/pictures/originals/2023/Auto___Hyundai_2024_Hyundai_Sonata_N_Line_front_view_165829_.jpg" },
    { brand: "Hyundai", model: "Tucson", image: "https://auto.today/media/res/9/5/2/1/7/95217.qgr650.1280.jpg" },
    { brand: "Suzuki", model: "Mehran", image: "https://i.ytimg.com/vi/YkD3qGIeRfQ/hqdefault.jpg" },
    { brand: "Suzuki", model: "Alto", image: "https://dnd.com.pk/wp-content/uploads/2022/12/suzuki-pakistan-raises-prices-by-up-to-rs0-12-million-1652119532-8993.jpg" },
    { brand: "Suzuki", model: "Swift", image: "https://i.servimg.com/u/f83/19/18/74/94/suzuki34.jpg" }
];

function showForm() {
    welcomeBox.style.display = "none";
    formBox.style.display = "block";
}

function findCar() {
    if (brand.value.trim() === "" || model.value.trim() === "") {
        alert("Please Fill the Information First!");
        return;
    }

    var foundCar = null;

    for (var i = 0; i < carsDetails.length; i++) {
        if (
            brand.value.toLowerCase() === carsDetails[i].brand.toLowerCase() &&
            model.value.toLowerCase() === carsDetails[i].model.toLowerCase()
        ) {
            foundCar = carsDetails[i];
            break;
        }
    }

    if (foundCar !== null) {
        // Pass car data to next page
        var url = "car.html?brand=" + encodeURIComponent(foundCar.brand) +
            "&model=" + encodeURIComponent(foundCar.model) +
            "&image=" + encodeURIComponent(foundCar.image);
        window.location.href = url;
    } else {
        alert("Sorry! This Car is not available.");
    }

    brand.value = "";
    model.value = "";
    year.value = "";
}

function info(event) {
    if (event.keyCode === 13) {
        findCar();
    }
}

function goback() {
    window.location.href = "index.html";
}

var signupform = document.getElementById("signUp");
var loginform = document.getElementById("login");
var text = document.getElementById("text");
var email = document.getElementById("email");
var password = document.getElementById("password");
var confirmPassword = document.getElementById("confirm-password");

function navbtn() {
    welcomeBox.style.display = "none";
    listBox.style.display = "none";
    formBox.style.display = "none";
    loginform.style.display = "none";
    signupform.style.display = "block";
}

function goback() {
    loginform.style.display = "none";
    signupform.style.display = "block";
}

function signUp() {

    if (text && email && password) {
        var input = {
            name: text.value,
            email: email.value,
            password: password.value
        };

        localStorage.setItem("input", JSON.stringify(input));
        if (text.value.trim() === "" || email.value.trim() === "" || password.value.trim() === "") {
            Swal.fire({
                icon: "error",
                title: "Oops...",
                text: "Something went wrong!",
            });
        } else {
            Swal.fire({
                title: "Sign Up Successfully!",
                icon: "success",
                draggable: true
            });
            signupform.style.display = "none";
            loginform.style.display = "block";
        }
    }
    text.value = "";
    email.value = "";
    password.value = "";
    confirmPassword.value = "";
}

function goToLogin() {
    signupform.style.display = "none";
    loginform.style.display = "block";
}

function login() {
    var loginEmail = document.getElementById("l-email").value;
    var loginPassword = document.getElementById("l-password").value;

    var storedinput = JSON.parse(localStorage.getItem("input"));

    if (storedinput && storedinput.email === loginEmail && storedinput.password === loginPassword) {
        Swal.fire({
            title: `Login Successfully! Welcome ${storedinput.name}`,
            icon: "success",
            draggable: true
        });
        loginform.style.display = "none";
        welcomeBox.style.display = "block";
    } else {
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Something went wrong!",
        });
    }
    loginEmail.value = "";
    loginPassword.value = "";
}

function showWelcomeName() {
    var data = JSON.parse(localStorage.getItem("input"));
    if (data && data.name) {
        document.getElementById("welcomName").innerText = data.name;
    }
    localStorage.removeItem("welcomeName");
    return;
}
showWelcomeName();