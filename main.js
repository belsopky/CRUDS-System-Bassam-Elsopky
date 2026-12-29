// CRUDS System - Notes feature added

// Element references
let title = document.getElementById("title");
let price = document.getElementById("price");
let category = document.getElementById("category");
let submit = document.getElementById("submit");
let output = document.getElementById("output");

// Notes system
let notes = JSON.parse(localStorage.getItem('cru_notes') || '[]');

// Display notes
function displayNotes() {
    output.innerHTML = '';
    notes.forEach((note, index) => {
        const noteDiv = document.createElement('div');
        noteDiv.className = 'note';
        noteDiv.innerHTML = `<strong>${note.title}</strong>: ${note.content}<button class="delete-note" data-index="${index}">Delete</button>`;
        output.appendChild(noteDiv);
    });
}

// Add note
function addNote(title, content) {
    if (!title || !content) return;
    notes.push({title: title.trim(), content: content.trim()});
    localStorage.setItem('cru_notes', JSON.stringify(notes));
    displayNotes();
}

// Delete note
output.addEventListener('click', function(e) {
    if (e.target.classList.contains('delete-note')) {
        const index = parseInt(e.target.dataset.index);
        notes.splice(index, 1);
        localStorage.setItem('cru_notes', JSON.stringify(notes));
        displayNotes();
    }
}

// Form submit handler
submit.addEventListener('click', function(e) {
    e.preventDefault();
    
    const title = document.getElementById("title").value.trim();
    const price = document.getElementById("price").value;
    const category = document.getElementById("category").value;
    
    if (title && price && category) {
        // Add note alongside the existing CRUDS functionality
        addNote(title, `Price: $${price}, Category: ${category}`);
        output.innerHTML = 'Note added successfully!';
        output.style.color = 'green';
        
        // Reset form
        document.getElementById("title").value = '';
        document.getElementById("price").value = '';
        document.getElementById("category").selectedIndex = 0;
    } else {
        output.innerHTML = 'Please fill in all fields';
        output.style.color = 'red';
    }
});

// Initial display
displayNotes();
