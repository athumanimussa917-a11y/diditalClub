// Menu data
const menuItems = [
    // Breakfast
    { name: "Pancakes", desc: "Fluffy pancakes with syrup", price: "TSh 12,000", img: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=400", cat: "breakfast" },
    { name: "Full Breakfast", desc: "Eggs, bacon, sausage", price: "TSh 18,000", img: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=400", cat: "breakfast" },
    { name: "Avocado Toast", desc: "Sourdough with avocado", price: "TSh 14,000", img: "https://images.unsplash.com/photo-1603046891744-1f7eb1d1c9b4?w=400", cat: "breakfast" },

    // Lunch
    { name: "Chicken Salad", desc: "Grilled chicken salad", price: "TSh 15,000", img: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=400", cat: "lunch" },
    { name: "Club Sandwich", desc: "Triple sandwich with fries", price: "TSh 13,000", img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400", cat: "lunch" },
    { name: "Fish & Chips", desc: "Crispy fish and fries", price: "TSh 17,000", img: "https://images.unsplash.com/photo-1579208575657-c595a0536b47?w=400", cat: "lunch" },

    // Dinner
    { name: "Grilled Steak", desc: "Beef steak with veg", price: "TSh 35,000", img: "https://images.unsplash.com/photo-1546964124-0cce460f38ef?w=400", cat: "dinner" },
    { name: "Grilled Salmon", desc: "Salmon with lemon", price: "TSh 28,000", img: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400", cat: "dinner" },
    { name: "Beef Wellington", desc: "Beef in pastry", price: "TSh 45,000", img: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400", cat: "dinner" }
];

// Show menu items
function showMenu(category) {
    const container = document.getElementById('menu-items');
    container.innerHTML = '';

    const filtered = category === 'all' ? menuItems : menuItems.filter(item => item.cat === category);

    filtered.forEach(item => {
        container.innerHTML += `
            <div class="menu-card">
                <img src="${item.img}" alt="${item.name}">
                <div class="menu-card-content">
                    <h3>${item.name}</h3>
                    <p>${item.desc}</p>
                    <div class="price">${item.price}</div>
                    <button class="order-btn" onclick="alert('Ordered: ${item.name}')">Order Now</button>
                </div>
            </div>
        `;
    });
}

// Filter menu function
function filterMenu(category) {
    // Update active button
    document.querySelectorAll('.menu-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    // Show filtered items
    showMenu(category);
}

// Show all menu when page loads
window.onload = function () {
    showMenu('all');
};

// Contact form
document.getElementById('contactForm').addEventListener('submit', function (e) {
    e.preventDefault();
    alert('Message sent! We will contact you soon.');
    this.reset();
});

// Smooth scroll for navigation
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth' });
    });
});