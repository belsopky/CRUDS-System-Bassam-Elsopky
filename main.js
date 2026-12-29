// CRUDS System - Enhanced with delete and persistence features

// Element references
let title = document.getElementById("title");
let price = document.getElementById("price");
let category = document.getElementById("category");
let submit = document.getElementById("submit");
let output = document.getElementById("output");

// Notes system (from previous PR, now enhanced)
// Let me add item deletion functionality
let items = JSON.parse(localStorage.getItem('cru_items') || '[]');

// Display items function
function displayItems() {
    output.innerHTML = '';
    items.forEach((item, index) => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'item';
        itemDiv.innerHTML = `
            <strong>${item.title}</strong> - $${item.price}
            <button class="delete-item" data-index="${index}">Delete</button>
            <br>
            ${item.category ? 'Category: ' + item.category : ''}
        `;
        output.appendChild(itemDiv);
    });
}

// Add item
function addItem(title, price, category) {
    if (!title || !price) return false;
    items.push({
        title: title.trim(),
        price: parseFloat(price),
        category: category || ''
    });
    localStorage.setItem('cru_items', JSON.stringify(items));
    displayItems();
    return true;
}

// Delete item
output.addEventListener('click', function(e) {
    if (e.target.classList.contains('delete-item')) {
        const index = parseInt(e.target.dataset.index);
        items.splice(index, 1);
        localStorage.setItem('cru_items', JSON.stringify(items));
        displayItems();
    }
});

// Form submit handler
submit.addEventListener('click', function(e) {
    e.preventDefault();
    
    const title = document.getElementById("title").value.trim();
    const price = document.getElementById("price").value;
    const category = document.getElementById("category").value;
    
    if (title && price) {
        if (addItem(title, price, category)) {
            output.innerHTML = '✅ Item added and saved to localStorage!';
            output.style.color = 'green';
            document.getElementById("title").value = '';
            document.getElementById("price").value = '';
            document.getElementById("category").selectedIndex = 0;
        }
    } else {
        output.innerHTML = '❌ Please fill in title and price';
        output.style.color = 'red';
    }
});

// Initialize on load
displayItems();

document.addEventListener('DOMContentLoaded', function() {
    console.log('CRUDS System enhanced with delete and localStorage persistence');
});
