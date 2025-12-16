document.addEventListener('DOMContentLoaded', () => {
    // Mobile Navigation Toggle
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');

    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = navToggle.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = navToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });

    // Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 70;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = "0 4px 20px rgba(0,0,0,0.1)";
        } else {
            navbar.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)";
        }
    });

    // Simple Intersection Observer for Fade-in animations on scroll
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Add fade-in class to sections for animation
    document.querySelectorAll('.section-header, .product-card, .service-item, .contact-wrapper').forEach(el => {
        el.style.opacity = "0";
        el.style.transform = "translateY(20px)";
        el.style.transition = "all 0.6s ease-out";
        observer.observe(el);
    });

    // About Us Tabs
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons and contents
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            // Add active class to clicked button
            btn.classList.add('active');

            // Show corresponding content
            const tabId = btn.getAttribute('data-tab');
            document.getElementById(tabId).classList.add('active');
        });
    });
});

// Product Data
const productsData = {
    'kraft-roll': {
        title: 'Kraft Paper Roll',
        items: [
            {
                name: '120 GSM Kraft Paper Roll',
                price: '₹ 32/Kg',
                minOrder: '500 Kg',
                specs: {
                    'GSM': '120',
                    'Color': 'Brown',
                    'Pulp Material': 'Recycled',
                    'Usage': 'Packaging, Corrugation',
                    'Roll Width': 'Customizable'
                },
                image: 'assets/kraft-roll.png'
            },
            {
                name: '140 GSM Kraft Paper Roll',
                price: '₹ 34/Kg',
                minOrder: '500 Kg',
                specs: {
                    'GSM': '140',
                    'Color': 'Golden Brown',
                    'Pulp Material': 'Recycled',
                    'Usage': 'Industrial Packaging',
                    'Roll Width': 'Customizable'
                },
                image: 'assets/kraft-roll.png'
            }
        ]
    },
    'kraft-sheet': {
        title: 'Kraft Paper Sheet',
        items: [
            {
                name: '100 GSM Kraft Paper Sheet',
                price: '₹ 35/Kg',
                minOrder: '200 Kg',
                specs: {
                    'GSM': '100',
                    'Color': 'Brown',
                    'Size': 'Customizable',
                    'Usage': 'Wrapping, Crafting'
                },
                image: 'assets/kraft-sheet.png'
            }
        ]
    },
    'paper-waste': {
        title: 'Paper Waste',
        items: [
            {
                name: 'White Paper Waste',
                price: '₹ 14/Kg',
                minOrder: '500 Kg',
                specs: {
                    'Type': 'Waste Paper',
                    'Color': 'White',
                    'Usage/Application': 'Recycling',
                    'Packaging Type': 'Bag',
                    'Packaging Size': 'Loose'
                },
                features: [
                    'Consists of collected white paper scraps, sheets, and trimmings suitable for recycling.',
                    'Acts as a valuable raw material for producing recycled white paper, tissues.',
                    'Clean and uniform appearance makes it easier to repulp.'
                ],
                image: 'assets/white-waste.png'
            },
            {
                name: 'Brown Kraft Paper Waste',
                price: '₹ 20/Kg',
                minOrder: '500 Kg',
                specs: {
                    'Color': 'Brown',
                    'Type': 'Waste Paper',
                    'Packaging Type': 'Bag',
                    'Usage/Application': 'Recycling',
                    'Packaging Size': 'Loose'
                },
                features: [
                    'Composed of collected brown kraft paper waste.',
                    'Ideal for recycling and repulping into new paper products.',
                    'Provides a cost-effective raw material source for paper mills.'
                ],
                image: 'assets/brown-waste.png'
            }
        ]
    },
    'coal': {
        title: 'Black Coal',
        items: [
            {
                name: 'Black Steam Coal',
                price: 'Ask for Price',
                minOrder: '10 Ton',
                specs: {
                    'Color': 'Black',
                    'Form': 'Lumps',
                    'Usage': 'Industrial Heating'
                },
                image: 'assets/coal.png'
            }
        ]
    },
    'silica': {
        title: 'Silica Ramming Mass',
        items: [
            {
                name: 'White Silica Ramming Mass',
                price: 'Ask for Price',
                minOrder: '1 Ton',
                specs: {
                    'Color': 'White',
                    'Form': 'Powder',
                    'Usage': 'Induction Furnace'
                },
                image: 'assets/hero-paper.jpg' // Fallback
            }
        ]
    }
};

// Modal Logic
const modal = document.getElementById('productModal');
const modalBody = document.getElementById('modalBody');
const closeModal = document.querySelector('.close-modal');

function openModal(productId) {
    const data = productsData[productId];
    if (!data) return;

    let sidebarHtml = `<div class="modal-sidebar"><h3>Our Products</h3>`;
    Object.keys(productsData).forEach(key => {
        const activeClass = key === productId ? 'active' : '';
        sidebarHtml += `<span class="modal-nav-item ${activeClass}" onclick="openModal('${key}')">${productsData[key].title}</span>`;
    });
    sidebarHtml += `</div>`;

    let contentHtml = `<div class="modal-main"><div class="product-detail-header"><h2>${data.title}</h2></div>`;

    data.items.forEach(item => {
        let specsHtml = '';
        for (const [key, value] of Object.entries(item.specs)) {
            specsHtml += `<tr><td>${key}</td><td>${value}</td></tr>`;
        }

        let featuresHtml = '';
        if (item.features) {
            featuresHtml = `<div class="features-text"><strong>Features:</strong><ul>${item.features.map(f => `<li>${f}</li>`).join('')}</ul></div>`;
        }

        contentHtml += `
            <div class="product-detail-item">
                <div class="detail-img">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="detail-info">
                    <h3>${item.name}</h3>
                    <p class="price-tag">${item.price}</p>
                    <p class="min-order">Minimum Order Quantity: ${item.minOrder}</p>
                    <table class="spec-table">
                        ${specsHtml}
                    </table>
                    ${featuresHtml}
                    <button class="btn-interested" onclick="selectProductAndScroll('${data.title}')">Yes, I am interested!</button>
                </div>
            </div>
        `;
    });
    contentHtml += `</div>`;

    modalBody.innerHTML = sidebarHtml + contentHtml;
    modal.style.display = "block";
    document.body.style.overflow = "hidden"; // Prevent background scrolling
}

closeModal.onclick = function () {
    modal.style.display = "none";
    document.body.style.overflow = "auto";
}

window.onclick = function (event) {
    if (event.target == modal) {
        modal.style.display = "none";
        document.body.style.overflow = "auto";
    }
}

function selectProductAndScroll(productName) {
    // Close modal
    modal.style.display = "none";
    document.body.style.overflow = "auto";

    // Scroll to contact
    const contactSection = document.getElementById('contact');
    contactSection.scrollIntoView({ behavior: 'smooth' });

    // Set select value
    const select = document.getElementById('interest-select');
    if (select) {
        select.value = productName;
    }

    // Set custom message
    const messageBox = document.getElementById('contact-message');
    if (messageBox) {
        messageBox.value = `I am interested in ${productName}. Please provide more details regarding pricing and availability.`;
    }
}

// Contact Form Mailto Logic
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const name = document.getElementById('contact-name').value;
        const email = document.getElementById('contact-email').value;
        const product = document.getElementById('interest-select').value;
        const message = document.getElementById('contact-message').value;

        const subject = `Inquiry from ${name} - ${product || 'General'}`;
        const body = `Name: ${name}%0D%0AEmail: ${email}%0D%0AProduct: ${product}%0D%0A%0D%0AMessage:%0D%0A${message}`;

        window.location.href = `mailto:info@shrimoortidevi.com?subject=${encodeURIComponent(subject)}&body=${body}`;
    });
}
