// Mock Data
const INVENTORY = [
  // Tops
  { id: 1, name: 'T-shirts', category: 'Tops', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400' },
  { id: 2, name: 'Shirts', category: 'Tops', image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400' },
  { id: 3, name: 'Blouses', category: 'Tops', image: 'https://images.unsplash.com/photo-1551799517-eb8f03cb5e6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400' },
  { id: 4, name: 'Sweaters & hoodies', category: 'Tops', image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400' },
  { id: 5, name: 'Jackets & coats', category: 'Tops', image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400' },

  // Bottoms
  { id: 6, name: 'Pants / trousers', category: 'Bottoms', image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400' },
  { id: 7, name: 'Jeans', category: 'Bottoms', image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400' },
  { id: 8, name: 'Shorts', category: 'Bottoms', image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400' },
  { id: 9, name: 'Skirts', category: 'Bottoms', image: 'https://images.unsplash.com/photo-1582142306909-195724d33ffc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400' },
  { id: 10, name: 'Leggings', category: 'Bottoms', image: 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400' },

  // Shoes
  { id: 11, name: 'Sneakers', category: 'Shoes', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400' },
  { id: 12, name: 'Running shoes', category: 'Shoes', image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400' },
  { id: 13, name: 'Heels', category: 'Shoes', image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400' },
  { id: 14, name: 'Flats', category: 'Shoes', image: 'https://images.unsplash.com/photo-1595341888016-a392ef81b7de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400' },

  // Accessories
  { id: 15, name: 'Bags', category: 'Accessories', image: 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400' },
  { id: 16, name: 'Belts', category: 'Accessories', image: 'https://images.unsplash.com/photo-1628149462143-6df7be0ab950?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400' },
  { id: 17, name: 'Hats & caps', category: 'Accessories', image: 'https://images.unsplash.com/photo-1521369909029-14781b0a88cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400' },
  { id: 18, name: 'Scarves', category: 'Accessories', image: 'https://images.unsplash.com/photo-1604130006795-0219db1d6dc9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400' },
  { id: 19, name: 'Necklaces', category: 'Accessories', image: 'https://images.unsplash.com/photo-1599643478514-4a888c3a9d70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400' },
  { id: 20, name: 'Watches', category: 'Accessories', image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400' }
];

const DAILY_INSPO = [
  {
    id: 1,
    title: 'Cafe Morning',
    match: '98% Match for your body type',
    image: 'assets/outfit_inspo_1777191867636.png',
    pieces: [INVENTORY[0], INVENTORY[1], INVENTORY[2]]
  }
];

const SHOPPING_GAPS = [
  {
    id: 1,
    title: 'Classic Trench Coat',
    reason: 'Completes 5 outfits currently in your inventory. Perfect for the upcoming rainy season in Paris.',
    image: 'assets/trench_coat_1777191627281.png',
    price: '€145'
  }
];

// Elements
const mainContent = document.getElementById('main-content');
const navItems = document.querySelectorAll('.nav-item');

// Render Functions
function renderInventory() {
  const html = `
    <div class="upload-banner">
      <div class="upload-icon">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>
      </div>
      <div class="upload-text">
        <strong>Digital Wardrobe Sync</strong>
        <span>Scan new item</span>
      </div>
    </div>
    <h2 class="section-title">
      Your Closet 
      <span class="section-badge">${INVENTORY.length} Items</span>
    </h2>
    <div class="inventory-grid">
      ${INVENTORY.map(item => `
        <div class="clothing-item">
          <img src="${item.image}" alt="${item.name}" class="item-image" loading="lazy">
          <div class="item-details">
            <span class="item-category">${item.category}</span>
            <h3 class="item-name">${item.name}</h3>
          </div>
        </div>
      `).join('')}
    </div>
  `;
  mainContent.innerHTML = html;
}

let stylistState = 'form'; // 'form', 'loading', 'result'

function renderStylist() {
  if (stylistState === 'form') {
    const html = `
      <h2 class="section-title">AI Style Advisor</h2>
      <p class="section-subtitle">Tell me what you're dressing for, and I'll curate the perfect look from your closet.</p>
      
      <div class="stylist-form">
        <div class="form-group">
          <label>Occasion / Calendar Sync</label>
          <select id="occasion-select" class="stylist-select">
            <option value="casual">Casual Day Out</option>
            <option value="work">Job Interview / Office</option>
            <option value="date">Dinner Date</option>
            <option value="wedding">Beach Wedding</option>
            <option value="workout">Workout Class</option>
          </select>
        </div>

        <div class="form-group">
          <label>Body Type</label>
          <div class="radio-group">
            <label class="radio-card"><input type="radio" name="bodyType" value="hourglass" checked><span>Hourglass</span></label>
            <label class="radio-card"><input type="radio" name="bodyType" value="pear"><span>Pear</span></label>
            <label class="radio-card"><input type="radio" name="bodyType" value="rectangle"><span>Rectangle</span></label>
          </div>
        </div>

        <div class="form-group">
          <label>Vibe / Aesthetic</label>
          <select id="aesthetic-select" class="stylist-select">
            <option value="parisian">Warm Parisian</option>
            <option value="minimalist">Chic Minimalist</option>
            <option value="streetwear">Streetwear</option>
          </select>
        </div>

        <button class="generate-btn" onclick="generateOutfit()">Generate My Outfit</button>
      </div>
    `;
    mainContent.innerHTML = html;
  } else if (stylistState === 'loading') {
    mainContent.innerHTML = `
      <div class="loading-state">
        <div class="spinner"></div>
        <h3 class="loading-title">Curating your look...</h3>
        <p class="loading-subtitle">Analyzing color, fabric, and occasion match</p>
      </div>
    `;
  } else if (stylistState === 'result') {
    const inspo = DAILY_INSPO[0]; // Using existing mock data for result
    mainContent.innerHTML = `
      <h2 class="section-title">Your Curated Look</h2>
      <div class="outfit-card">
        <div class="outfit-image-wrapper">
          <img src="${inspo.image}" alt="${inspo.title}" class="outfit-image">
        </div>
        <div class="outfit-header">
          <div>
            <h3 class="outfit-title">The Parisian Cafe Look</h3>
            <p class="outfit-match">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="m9 12 2 2 4-4"/></svg>
              98% Match for your Hourglass frame
            </p>
          </div>
        </div>
        <div class="outfit-pieces">
          <h4 class="pieces-title">Pieces in this look</h4>
          <div class="pieces-list">
            ${inspo.pieces.map(piece => `
              <img src="${piece.image}" alt="${piece.name}" class="piece-thumbnail" title="${piece.name}">
            `).join('')}
          </div>
        </div>
      </div>

      <div class="chat-assistant">
        <div class="chat-header">Style Assistant</div>
        <div class="chat-bubbles">
          <div class="chat-bubble ai">I chose the T-shirt to balance the classic Blazer. Ready to head out?</div>
        </div>
        <div class="chat-input-area">
          <button class="chat-suggestion" onclick="addChatMessage('Help me look taller?')">Help me look taller?</button>
          <button class="chat-suggestion" onclick="addChatMessage('Make it warmer')">Make it warmer</button>
        </div>
      </div>
      <div class="action-buttons" style="display: flex; gap: 12px; margin-top: 16px;">
        <button class="generate-btn" onclick="generateExternalLook()" style="flex: 2; margin-top: 0;">Get Inspired by Zalora</button>
        <button class="reset-btn" onclick="resetStylist()" style="flex: 1; margin-top: 0;">Start Over</button>
      </div>
    `;
  } else if (stylistState === 'external_result') {
    mainContent.innerHTML = `
      <h2 class="section-title">Zalora & Pinterest Picks</h2>
      <div class="outfit-card">
        <div class="outfit-image-wrapper">
          <img src="https://images.unsplash.com/photo-1434389670869-c4514328f3d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400" alt="Zalora Inspired Look" class="outfit-image">
        </div>
        <div class="outfit-header">
          <div>
            <h3 class="outfit-title">Chic Minimalist Edit</h3>
            <p class="outfit-match">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
              Sourced from Zalora
            </p>
          </div>
        </div>
        <div class="outfit-pieces" style="padding: 16px 20px;">
          <button class="generate-btn" style="background-color: var(--color-terracotta); width: 100%; margin-top:0;" onclick="alert('Redirecting to Zalora to complete your purchase!')">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline; margin-bottom:-3px; margin-right:4px;"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
            Click to Purchase Full Look
          </button>
        </div>
      </div>
      <button class="reset-btn" onclick="resetStylist()">Back to Wardrobe Stylist</button>
    `;
  }
}

// Global functions for inline handlers
window.generateOutfit = () => {
  stylistState = 'loading';
  renderStylist();
  setTimeout(() => {
    stylistState = 'result';
    renderStylist();
  }, 2000); // Simulate AI thinking
};

window.generateExternalLook = () => {
  stylistState = 'loading';
  renderStylist();
  setTimeout(() => {
    stylistState = 'external_result';
    renderStylist();
  }, 1500); // Simulate external search
};

window.resetStylist = () => {
  stylistState = 'form';
  renderStylist();
};

window.addChatMessage = (msg) => {
  const bubbles = document.querySelector('.chat-bubbles');
  bubbles.innerHTML += `<div class="chat-bubble user">${msg}</div>`;
  setTimeout(() => {
    bubbles.innerHTML += `<div class="chat-bubble ai">Great idea! Let's swap the flats for your Slingback Heels. That will elongate your legs.</div>`;
    bubbles.scrollTop = bubbles.scrollHeight;
  }, 1000);
};

function renderGaps() {
  const html = `
    <h2 class="section-title">Shop Gaps</h2>
    <div class="gap-alert">
      <p><strong>Style Insight:</strong> Adding a neutral outerwear piece will maximize your existing wardrobe by 30%.</p>
    </div>
    <div class="gaps-list">
      ${SHOPPING_GAPS.map(gap => `
        <div class="gap-card">
          <img src="${gap.image}" alt="${gap.title}" class="gap-image">
          <div class="gap-info">
            <h3 class="gap-title">${gap.title}</h3>
            <p class="gap-reason">${gap.reason}</p>
            <button class="shop-btn">Shop Similar (${gap.price})</button>
          </div>
        </div>
      `).join('')}
    </div>
  `;
  mainContent.innerHTML = html;
}

// Navigation Logic
function switchView(viewId) {
  // Update active state
  navItems.forEach(item => {
    if(item.dataset.view === viewId) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });

  // Render view
  mainContent.style.opacity = '0';
  setTimeout(() => {
    if (viewId === 'inventory') renderInventory();
    if (viewId === 'stylist') renderStylist();
    if (viewId === 'gaps') renderGaps();
    mainContent.style.opacity = '1';
    mainContent.style.transition = 'opacity 0.2s ease-in-out';
  }, 100);
}

// Event Listeners
navItems.forEach(item => {
  item.addEventListener('click', () => {
    switchView(item.dataset.view);
  });
});

// Initialize
switchView('inventory');
