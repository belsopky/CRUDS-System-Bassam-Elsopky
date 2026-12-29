// CRUDS System - Improved with input validation and error handling

// Element references
let title = document.getElementById("title");
let price = document.getElementById("price");
let category = document.getElementById("category");
let submit = document.getElementById("submit");
let output = document.getElementById("output");

// Input validation
function validateForm() {
    let isValid = true;
    output.innerHTML = '';
    output.style.color = '';
    
    // Validate title
    if (!title.value || title.value.trim().length < 3) {
        output.innerHTML = 'Title must be at least 3 characters';
        output.style.color = 'red';
        isValid = false;
    }
    
    // Validate price
    if (!price.value || isNaN(price.value) || parseFloat(price.value) <= 0) {
        output.innerHTML = 'Price must be a positive number';
        output.style.color = 'red';
        isValid = false;
    }
    
    // Validate category
    if (!category.value) {
        output.innerHTML = 'Please select a category';
        output.style.color = 'red';
        isValid = false;
    }
    
    return isValid;
}

// Form submit handler
submit.addEventListener('click', function(e) {
    e.preventDefault();
    
    if (validateForm()) {
        output.innerHTML = 'Item added successfully';
        output.style.color = 'green';
        title.value = '';
        price.value = '';
        category.selectedIndex = 0;
    }
});

// Initial validation on load
document.addEventListener('DOMContentLoaded', function() {
    console.log('CRUDS System initialized with validation');
});
