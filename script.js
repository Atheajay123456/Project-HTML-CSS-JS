
/* Car Data */
const cars = [
    {
        id: 1,
        name: "Hyundai Creta",
        brand: "Hyundai",
        bodyType: "SUV",
        fuelType: "Petrol",
        transmission: "Automatic",
        mileage: "17 km/l",
        price: "₹11 - 20 Lakh",
        imageUrl: "https://www.topgearmag.in/uploads/Reviewsthumb/Image/reviews1705468063.jpg",
        description: "The Hyundai Creta is a popular compact SUV known for its stylish design, feature-rich cabin, and comfortable ride quality."
    },
    {
        id: 2,
        name: "Tata Nexon",
        brand: "Tata",
        bodyType: "SUV",
        fuelType: "Petrol",
        transmission: "Manual",
        mileage: "17 km/l",
        price: "₹8 - 15 Lakh",
        imageUrl: "https://images.hindustantimes.com/auto/img/2024/02/12/600x338/Tata_Nexon_facelift_1695193477162_1707734833007.jpg",
        description: "The Tata Nexon is a subcompact SUV with a bold design, 5-star safety rating, and excellent value for money."
    },
    {
        id: 3,
        name: "Kia Seltos",
        brand: "Kia",
        bodyType: "SUV",
        fuelType: "Diesel",
        transmission: "Automatic",
        mileage: "16 km/l",
        price: "₹11 - 20 Lakh",
        imageUrl: "https://www.autodato.com/wp-content/uploads/2020/08/Kia-Seltos-1243x780.jpg.webp",
        description: "The Kia Seltos is a feature-packed SUV with premium interiors, advanced technology, and powerful engine options."
    },
    {
        id: 4,
        name: "Toyota Fortuner",
        brand: "Toyota",
        bodyType: "SUV",
        fuelType: "Diesel",
        transmission: "Automatic",
        mileage: "10 km/l",
        price: "₹33 - 51 Lakh",
        imageUrl: "https://imagecdnsa.zigwheels.ae/large/gallery/exterior/40/424/toyota-fortuner-front-angle-low-view-609840.jpg",
        description: "The Toyota Fortuner is a rugged full-size SUV known for its bulletproof reliability and off-road capability."
    },
    {
        id: 5,
        name: "Mahindra Thar",
        brand: "Mahindra",
        bodyType: "SUV",
        fuelType: "Diesel",
        transmission: "Manual",
        mileage: "15 km/l",
        price: "₹11 - 17 Lakh",
        imageUrl: "https://img.youtube.com/vi/JxvMHt_AKRc/maxresdefault.jpg",
        description: "The Mahindra Thar is an iconic off-road SUV built for adventure enthusiasts who love to go off the beaten path."
    },
    {
        id: 6,
        name: "Tata Punch",
        brand: "Tata",
        bodyType: "SUV",
        fuelType: "Petrol",
        transmission: "Manual",
        mileage: "18 km/l",
        price: "₹6 - 10 Lakh",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRll1N2PqK-Q8rd-8tB9Q25jsZm32ZyfaMxsg&s",
        description: "The Tata Punch is a micro SUV with 5-star safety and excellent ground clearance. Ideal for first-time car buyers."
    },
    {
        id: 7,
        name: "Honda City",
        brand: "Honda",
        bodyType: "Sedan",
        fuelType: "Petrol",
        transmission: "CVT",
        mileage: "18 km/l",
        price: "₹12 - 18 Lakh",
        imageUrl: "https://media.drive.com.au/obj/tx_q:50,rs:auto:1920:1080:1/caradvice/private/f6720e7748b1b72c5f9c73c3296b11cc",
        description: "The Honda City is a premium sedan loved for its refined engine, spacious interior, and excellent reliability."
    },
    {
        id: 8,
        name: "BMW 3 Series",
        brand: "BMW",
        bodyType: "Sedan",
        fuelType: "Petrol",
        transmission: "Automatic",
        mileage: "12 km/l",
        price: "₹47 - 62 Lakh",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQboltYvG9SrKx-wLPYO9aWuHDQ3JYVEmiDEQ&s",
        description: "The BMW 3 Series is a luxury sports sedan that offers thrilling driving dynamics and cutting-edge technology."
    },
    {
        id: 9,
        name: "Skoda Slavia",
        brand: "Skoda",
        bodyType: "Sedan",
        fuelType: "Petrol",
        transmission: "Automatic",
        mileage: "16 km/l",
        price: "₹11 - 18 Lakh",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoqWUHkxV3TfxxXaP-L7Y9IAwhCbXjkrw-Rw&s",
        description: "The Skoda Slavia is a European sedan with sharp styling and refined TSI engines."
    },
    {
        id: 10,
        name: "Hyundai Verna",
        brand: "Hyundai",
        bodyType: "Sedan",
        fuelType: "Petrol",
        transmission: "Automatic",
        mileage: "17 km/l",
        price: "₹11 - 18 Lakh",
        imageUrl: "https://www.topgearmag.in/uploads/Features/Image/1727961867-hyundai-verna.jpg",
        description: "The Hyundai Verna is a feature-loaded sedan with premium interiors and powerful turbo engine options."
    },
    {
        id: 11,
        name: "Mercedes-Benz C-Class",
        brand: "Mercedes",
        bodyType: "Sedan",
        fuelType: "Petrol",
        transmission: "Automatic",
        mileage: "14 km/l",
        price: "₹55 - 70 Lakh",
        imageUrl: "https://www.team-bhp.com/carpics/2022-mercedes-c-class/l/exterior/2022-mercedes-c-class-06.jpg",
        description: "The Mercedes-Benz C-Class is a luxury sedan with world-class interiors and advanced safety features."
    },
    {
        id: 12,
        name: "Maruti Swift",
        brand: "Maruti",
        bodyType: "Hatchback",
        fuelType: "Petrol",
        transmission: "Manual",
        mileage: "22 km/l",
        price: "₹6 - 9 Lakh",
        imageUrl: "https://images.overdrive.in/wp-content/uploads/2018/12/NIS3910.jpg",
        description: "The Maruti Swift is India's favorite hatchback with sporty looks and unmatched fuel efficiency."
    },
    {
        id: 13,
        name: "Hyundai i20",
        brand: "Hyundai",
        bodyType: "Hatchback",
        fuelType: "Petrol",
        transmission: "Manual",
        mileage: "20 km/l",
        price: "₹7 - 12 Lakh",
        imageUrl: "https://auto.hindustantimes.com/cms-images/hyundai_i20-2020-2023/images/exterior_hyundai-i20_front-right-side_664x374.jpg?imwidth=420",
        description: "The Hyundai i20 is a premium hatchback with a sporty design and feature-rich cabin."
    },
    {
        id: 14,
        name: "Tata Altroz",
        brand: "Tata",
        bodyType: "Hatchback",
        fuelType: "Petrol",
        transmission: "Manual",
        mileage: "19 km/l",
        price: "₹6 - 10 Lakh",
        imageUrl: "https://c.ndtvimg.com/2025-05/bc17kfak_altroz_625x300_28_May_25.jpg?im=FitAndFill,algorithm=dnn,width=600,height=400",
        description: "The Tata Altroz is a 5-star rated hatchback with premium design and excellent build quality."
    },
    {
        id: 15,
        name: "Maruti Baleno",
        brand: "Maruti",
        bodyType: "Hatchback",
        fuelType: "Petrol",
        transmission: "Automatic",
        mileage: "22 km/l",
        price: "₹7 - 10 Lakh",
        imageUrl: "https://images.autox.com/uploads/2022/03/2022-Maruti-Suzuki-Baleno-review1.jpg",
        description: "The Maruti Baleno is a premium hatchback with spacious interiors and excellent mileage."
    },
    {
        id: 16,
        name: "Tesla Model 3",
        brand: "Tesla",
        bodyType: "Electric",
        fuelType: "Electric",
        transmission: "Automatic",
        mileage: "500 km range",
        price: "₹45 - 55 Lakh",
        imageUrl: "https://www.topgear.com/sites/default/files/2023/09/1%20Tesla%20Model%203.jpg",
        description: "The Tesla Model 3 is a revolutionary electric sedan with autopilot capabilities and outstanding performance."
    },
    {
        id: 17,
        name: "Tata Nexon EV",
        brand: "Tata",
        bodyType: "Electric",
        fuelType: "Electric",
        transmission: "Automatic",
        mileage: "312 km range",
        price: "₹14 - 20 Lakh",
        imageUrl: "https://www.evoindia.com/evoindia/2022-05/432cca8a-0b7e-49d5-8d22-9042c7c3c4d1/Image_9.jpg",
        description: "The Tata Nexon EV is India's best-selling electric SUV with excellent range and safety."
    },
    {
        id: 18,
        name: "MG ZS EV",
        brand: "MG",
        bodyType: "Electric",
        fuelType: "Electric",
        transmission: "Automatic",
        mileage: "461 km range",
        price: "₹22 - 27 Lakh",
        imageUrl: "https://images.financialexpressdigital.com/2019/12/MG-ZS-EV-new.jpg?quality=100",
        description: "The MG ZS EV is a premium electric SUV with class-leading range and features."
    },
    {
        id: 19,
        name: "Hyundai Ioniq 5",
        brand: "Hyundai",
        bodyType: "Electric",
        fuelType: "Electric",
        transmission: "Automatic",
        mileage: "481 km range",
        price: "₹45 - 50 Lakh",
        imageUrl: "https://www.v3cars.com/media/model-imgs/1673446400-ioniq-5-front-quater.webp",
        description: "The Hyundai Ioniq 5 is a futuristic electric crossover with ultra-fast charging technology."
    },
    {
        id: 20,
        name: "Kia EV6",
        brand: "Kia",
        bodyType: "Electric",
        fuelType: "Electric",
        transmission: "Automatic",
        mileage: "528 km range",
        price: "₹60 - 65 Lakh",
        imageUrl: "https://media.wired.com/photos/62e895937a001043e79324bb/3:2/w_2560%2Cc_limit/Kia-EV6-GT-Top-Gear.jpg",
        description: "The Kia EV6 is a high-performance electric crossover with stunning design and fast charging."
    }
];

const bodyTypes = [
    { name: "SUV", icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1oteDmKPMzkwhWs8b4hdNNW1K4uEzeGjN2w&s" },
    { name: "Sedan", icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS64nx15K25vgAQzi07QhPz7V72KNqb0PB_0g&s" },
    { name: "Hatchback", icon: "https://cdn-icons-png.flaticon.com/512/5035/5035167.png" },
    { name: "Electric", icon: "https://as2.ftcdn.net/jpg/04/32/33/23/1000_F_432332387_TnZoyyIANvadF99uJVXreQHSRwJSYlCr.jpg" }
];

const brands = [
    { name: "Tata", logo: "https://upload.wikimedia.org/wikipedia/commons/8/8e/Tata_logo.svg" },
    { name: "Hyundai", logo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Hyundai_Motor_Company_logo.svg" },
    { name: "Maruti Suzuki", logo: "https://5.imimg.com/data5/SELLER/Default/2025/1/479180733/QN/EW/RP/5272973/maruti-suzuki-car-logo.png" },
    { name: "BMW", logo: "https://upload.wikimedia.org/wikipedia/commons/4/44/BMW.svg" },
    { name: "Tesla", logo: "https://upload.wikimedia.org/wikipedia/commons/e/e8/Tesla_logo.png" },
    { name: "Honda", logo: "https://upload.wikimedia.org/wikipedia/commons/3/38/Honda.svg" },
    { name: "Kia", logo: "https://upload.wikimedia.org/wikipedia/commons/1/13/Kia-logo.png" },
    { name: "Toyota", logo: "https://image.similarpng.com/file/similarpng/very-thumbnail/2020/09/Toyota-logo-icon-on-transparent--PNG.png" },
    { name: "Mahindra", logo: "https://icon2.cleanpng.com/lnd/20250107/xo/9f7736f387374af567bc3cb51a88c4.webp" },
    { name: "Skoda", logo: "https://image.similarpng.com/file/similarpng/very-thumbnail/2020/09/Skoda-logo-icon-on-transparent-background-PNG.png" },
    { name: "Mercedes", logo: "https://upload.wikimedia.org/wikipedia/commons/9/90/Mercedes-Logo.svg" },
    { name: "MG", logo: "https://toppng.com/uploads/preview/mg-logo-11592576754z0l8ykycim.png" }
];

/* Helper Functions */
function createCarCard(car) {
    return `
        <div class="card" onclick="goToDetail(${car.id})">
            <img src="${car.imageUrl}" alt="${car.name}" loading="lazy" onerror="this.src='https://via.placeholder.com/600x400/1a1a2e/ffffff?text=${encodeURIComponent(car.name)}'">
            <div class="card-body">
                <h3>${car.name}</h3>
                <p class="brand">${car.brand}</p>
                <p class="meta">${car.bodyType} • ${car.fuelType}</p>
                <p class="price">${car.price}</p>
            </div>
        </div>
    `;
}

function goToDetail(carId) {
    window.location.href = `detail.html?id=${carId}`;
}

function getUrlParam(param) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
}

/* Home Page Rendering */
function renderTrendingCars() {
    const container = document.getElementById('trending-cars');
    if (!container) return;

    const trendingCars = cars.slice(0, 6);
    container.innerHTML = trendingCars.map(car => createCarCard(car)).join('');
}

function renderPopularCars() {
    const container = document.getElementById('popular-cars');
    if (!container) return;

    const popularCars = cars.slice(6, 12);
    container.innerHTML = popularCars.map(car => createCarCard(car)).join('');
}

function renderBodyTypes() {
    const container = document.getElementById('body-types');
    if (!container) return;

    container.innerHTML = bodyTypes.map(type => `
        <div class="category-card" onclick="filterByBodyType('${type.name}')">
            <img src="${type.icon}" alt="${type.name}" class="bodytype-icon">
            <span>${type.name}</span>
        </div>
    `).join('');
}

function renderBodyTypesPage() {
    const container = document.getElementById('body-types-page');
    if (!container) return;

    container.innerHTML = bodyTypes.map(type => `
        <div class="category-card" onclick="filterByBodyType('${type.name}')" style="min-width: 150px; padding: 2rem;">
            <img src="${type.icon}" alt="${type.name}" class="bodytype-icon-large">
            <span style="font-size: 1.2rem;">${type.name}</span>
        </div>
    `).join('');
}

function renderBrands() {
    const container = document.getElementById('brands');
    if (!container) return;

    container.innerHTML = brands.map(brand => `
        <div class="category-card brand-card" onclick="filterByBrand('${brand.name}')">
            <img src="${brand.logo}" alt="${brand.name}" class="brand-logo" onerror="this.style.display='none'">
            <span>${brand.name}</span>
        </div>
    `).join('');
}

function renderBrandsPage() {
    const container = document.getElementById('brands-page');
    if (!container) return;

    container.innerHTML = brands.map(brand => `
        <div class="category-card brand-card" onclick="filterByBrand('${brand.name}')" style="min-width: 150px; padding: 2rem;">
            <img src="${brand.logo}" alt="${brand.name}" class="brand-logo-large" onerror="this.style.display='none'">
            <span style="font-size: 1.2rem;">${brand.name}</span>
        </div>
    `).join('');
}

function filterByBodyType(type) {
    window.location.href = `cars.html?bodyType=${type}`;
}

function filterByBrand(brand) {
    window.location.href = `cars.html?brand=${brand}`;
}

/* List Page Logic */
let currentFilter = 'All';

function renderAllCars(filter = 'All') {
    const container = document.getElementById('all-cars');
    if (!container) return;

    currentFilter = filter;

    const urlBodyType = getUrlParam('bodyType');
    const urlBrand = getUrlParam('brand');
    const searchQuery = getUrlParam('search');

    let filteredCars = cars;

    if (urlBodyType) {
        filteredCars = cars.filter(car => car.bodyType === urlBodyType);
        currentFilter = urlBodyType;
    } else if (urlBrand) {
        filteredCars = cars.filter(car => car.brand === urlBrand);
        currentFilter = urlBrand;
    } else if (searchQuery) {
        const query = searchQuery.toLowerCase();
        filteredCars = cars.filter(car =>
            car.name.toLowerCase().includes(query) ||
            car.brand.toLowerCase().includes(query) ||
            car.bodyType.toLowerCase().includes(query)
        );
    } else if (filter !== 'All') {
        filteredCars = cars.filter(car => car.bodyType === filter);
    }

    if (filteredCars.length === 0) {
        container.innerHTML = '<p style="text-align:center; padding:2rem;">No cars found.</p>';
    } else {
        container.innerHTML = filteredCars.map(car => createCarCard(car)).join('');
    }

    updateFilterButtons();
}

function handleFilter(filter) {
    history.pushState({}, '', 'cars.html');
    renderAllCars(filter);
}

function updateFilterButtons() {
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.textContent === currentFilter) {
            btn.classList.add('active');
        }
    });
}

/* Detail Page Logic */
function loadCarDetail() {
    const container = document.getElementById('car-detail');
    if (!container) return;

    const carId = parseInt(getUrlParam('id'));
    const car = cars.find(c => c.id === carId);

    if (!car) {
        container.innerHTML = '<p style="text-align:center; padding:2rem;">Car not found.</p>';
        return;
    }

    container.innerHTML = `
        <img src="${car.imageUrl}" alt="${car.name}" onerror="this.src='https://via.placeholder.com/800x400/1a1a2e/ffffff?text=${encodeURIComponent(car.name)}'">
        <h1>${car.name}</h1>
        <span class="brand-tag">${car.brand}</span>
        
        <table class="specs-table">
            <tr><th>Body Type</th><td>${car.bodyType}</td></tr>
            <tr><th>Fuel Type</th><td>${car.fuelType}</td></tr>
            <tr><th>Transmission</th><td>${car.transmission}</td></tr>
            <tr><th>Mileage</th><td>${car.mileage}</td></tr>
            <tr><th>Price</th><td>${car.price}</td></tr>
        </table>
        
        <p class="detail-description">${car.description}</p>
    `;

    renderSimilarCars(car);
}

function renderSimilarCars(currentCar) {
    const container = document.getElementById('similar-cars');
    if (!container) return;

    const similarCars = cars
        .filter(car => car.bodyType === currentCar.bodyType && car.id !== currentCar.id)
        .slice(0, 4);

    if (similarCars.length === 0) {
        container.innerHTML = '<p>No similar cars available.</p>';
    } else {
        container.innerHTML = similarCars.map(car => createCarCard(car)).join('');
    }
}

/* Global interactions */
function handleSearch(event) {
    event.preventDefault();
    const searchInput = document.getElementById('search-input');
    const query = searchInput.value.trim();

    if (query) {
        window.location.href = `cars.html?search=${encodeURIComponent(query)}`;
    }
}

function toggleMenu() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('active');
}

/* Init */
document.addEventListener('DOMContentLoaded', () => {
    renderTrendingCars();
    renderPopularCars();
    renderBodyTypes();
    renderBrands();
    renderBodyTypesPage();
    renderBrandsPage();
    renderAllCars();
    loadCarDetail();
});
