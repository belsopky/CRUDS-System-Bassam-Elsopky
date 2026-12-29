// CRUDS System - Enhanced with error handling and edge cases

// Element references
let title = document.getElementById("title");
let price = document.getElementById("price");
let category = document.getElementById("category");
let submit = document.getElementById("submit");
let output = document.getElementById("output");

// Items array from localStorage
let items = JSON.parse(localStorage.getItem('cru_items') || '[]');

// Display items with proper formatting
function displayItems() {
    output.innerHTML = '';
    if (items.length === 0) {
        output.innerHTML = 'No items yet. Add an item above!';
        output.style.color = '#666';
        return;
    }
    items.forEach((item, index) => {
        const safeTitle = item.title.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        const itemDiv = document.createElement('div');
        itemDiv.className = 'item';
        itemDiv.innerHTML = `
            <span style="font-weight: bold;">${safeTitle}</span> - $${parseFloat(item.price).toFixed(2)}
            ${item.category ? ` | ${item.category}` : ''}
            <button class="delete-item" data-index="${index}" style="margin-left: 0.5rem; color: red; cursor: pointer;">✕</button>
        `;
        output.appendChild(itemDiv);
    });
}

// Add item with validation
function addItem(title, price, category) {
    if (!title || title.trim().length === 0) {
        output.innerHTML = '❌ Title cannot be empty';
        output.style.color = 'red';
        return false;
    }
    if (!price || isNaN(price) || parseFloat(price) <= 0) {
        output.innerHTML = '❌ Price must be a positive number';
        output.style.color = 'red';
        return false;
    }
    
    items.push({
        title: title.trim(),
        price: parseFloat(price),
        category: category || 'Uncategorized'
    });
    localStorage.setItem('cru_items', JSON.stringify(items));
    displayItems();
    output.innerHTML = '✅ Item added successfully!';
    output.style.color = 'green';
    document.getElementById("title").value = '';
    document.getElementById("price").value = '';
    document.getElementById("category").selectedIndex = 0;
    return true;
}

// Delete item
output.addEventListener('click', function(e) {
    if (e.target.classList.contains('delete-item') || e.target.classList.contains('item')) {
        const index = parseInt(e.target.dataset.index || e.target.parent.dataset.index);
        if (!isNaN(index) && items[index]) {
            items.splice(index, 1);
            localStorage.setItem('cru_items', JSON.stringify(items));
            displayItems();
        }
    }
});

// Form submit handler
submit.addEventListener('click', function(e) {
    e.preventDefault();
    
    const title = document.getElementById("title").value.trim();
    const price = document.getElementById("price").value;
    const category = document.getElementById("category").value;
    
    if (title && price && !isNaN(price) && parseFloat(price) > 0) {
        if (addItem(title, price, category)) {
            // Success handled inside addItem
        }
    } else {
        output.innerHTML = '❌ Please fill in all fields correctly';
        output.style.color = 'red';
    }
});

// Initialize on load
displayItems();

document.addEventListener('DOMContentLoaded', function() {
    console.log('CRUDS System enhanced with robust error handling');
});
