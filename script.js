const menuData = {
    entrees: [
        { 
            name: 'Salade César', 
            price: '9.-', 
            description: 'Laitue romaine fraîche avec sauce César classique',
            image: 'assets/images/cesar.jpg'
        },
        { 
            name: 'Bruschetta', 
            price: '8.-', 
            description: 'Pain grillé à l\'ail, tomates fraîches et basilic',
            image: 'assets/images/bruschetta.jpg'
        },
        { 
            name: 'Soupe du Jour', 
            price: '7.-', 
            description: 'Demandez la spécialité du jour à votre serveur',
            image: 'assets/images/soupe.jpg'
        }
    ],
    plats: [
        { 
            name: 'Fish & Chips', 
            price: '24.-', 
            description: 'Cabillaud frais, frites maison et sauce tartare',
            image: 'assets/images/fish.jpg'
        },
        { 
            name: 'Burger Maison', 
            price: '22.-', 
            description: 'Bœuf local, cheddar, bacon, sauce spéciale',
            image: 'assets/images/burger.jpg'
        },
        { 
            name: 'Club Sandwich', 
            price: '18.-', 
            description: 'Poulet grillé, bacon, œuf, tomate, salade',
            image: 'assets/images/club.jpg'
        }
    ],
    desserts: [
        { 
            name: 'Crumble aux Pommes', 
            price: '8.-', 
            description: 'Servi chaud avec glace vanille',
            image: 'assets/images/crumble.jpg'
        },
        { 
            name: 'Brownie', 
            price: '7.-', 
            description: 'Chocolat noir et noix, servi avec crème',
            image: 'assets/images/brownie.jpg'
        },
        { 
            name: 'Coupe Glacée', 
            price: '6.-', 
            description: 'Trois boules au choix, chantilly',
            image: 'assets/images/glace.jpg'
        }
    ],
    boissons: [
        { 
            name: 'Café', 
            price: '3.50', 
            description: 'Expresso, Americano, ou Cappuccino',
            image: 'assets/images/cafe.jpg'
        },
        { 
            name: 'Thé', 
            price: '3.50', 
            description: 'Diverses variétés disponibles',
            image: 'assets/images/the.jpg'
        },
        { 
            name: 'Jus Frais', 
            price: '5.-', 
            description: 'Orange, pomme, ou pamplemousse',
            image: 'assets/images/jus.jpg'
        }
    ]
};

function createMenuItem(item) {
    return `
        <div class="menu-item animate__animated animate__fadeIn">
            ${item.image ? `<img src="${item.image}" alt="${item.name}" loading="lazy">` : ''}
            <h3>${item.name}</h3>
            <p>${item.description}</p>
            <span class="price">${item.price}</span>
        </div>
    `;
}

function displayMenuSection(category) {
    const menuContainer = document.querySelector('.menu-container');
    menuContainer.innerHTML = `
        <div class="menu-section active">
            ${menuData[category].map(item => createMenuItem(item)).join('')}
        </div>
    `;
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.menu-btn').forEach(button => {
        button.addEventListener('click', () => {
            // Update active button
            document.querySelector('.menu-btn.active').classList.remove('active');
            button.classList.add('active');
            
            // Display corresponding menu section
            displayMenuSection(button.dataset.category);
        });
    });

    // Initial load
    displayMenuSection('entrees');
});