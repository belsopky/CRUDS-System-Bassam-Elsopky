// CRUDS System - Enhanced with accessibility and UX improvements

// Element references
let title = document.getElementById("title");
let price = document.getElementById("price");
let category = document.getElementById("category");
let submit = document.getElementById("submit");
let output = document.getElementById("output");

// Accessibility settings
let contrastMode = false;

// Toggle contrast mode
function toggleContrast() {
    contrastMode = !contrastMode;
    const style = contrastMode ? 'contrast-mode.css' : '';
    console.log('Contrast mode:', contrastMode ? 'enabled' : 'disabled');
}

// Form validation
function validateForm() {
    let isValid = true;
    output.innerHTML = '';
    output.style.color = '';
    output.style.fontFamily = 'system-ui, sans-serif';
    
    // Validate title (min 3 chars)
    if (!title.value || title.value.trim().length < 3) {
        output.innerHTML = '❌ Title must be at least 3 characters';
        output.style.color = 'red';
        isValid = false;
    }
    
    // Validate price (positive number)
    if (!price.value || isNaN(price.value) || parseFloat(price.value) <= 0) {
        output.innerHTML = '❌ Price must be a positive number';
        output.style.color = 'red';
        isValid = false;
    }
    
    // Validate category selection
    if (!category.value) {
        output.innerHTML = '❌ Please select a category';
        output.style.color = 'red';
        isValid = false;
    }
    
    return isValid;
}

// Enhanced submit handler
submit.addEventListener('click', function(e) {
    e.preventDefault();
    
    if (validateForm()) {
        output.innerHTML = '✅ Item added successfully!';
        output.style.color = 'green';
        output.style.fontWeight = 'normal';
        
        // Reset form
        title.value = '';
        price.value = '';
        category.selectedIndex = 0;
    } else {
        output.innerHTML = '❌ Please fix the errors above';
        output.style.color = 'red';
    }
});

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', function() {
    console.log('CRUDS System initialized with accessibility and UX enhancements');
});
