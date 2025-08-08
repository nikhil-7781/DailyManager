// Function to display the modal for adding a new entry
function addNewEntry() {
    const modal = new bootstrap.Modal(document.getElementById('newEntryModal'));
    modal.show();
}

// Function to save the new entry
function saveNewEntry() {
    const entryContent = document.getElementById('entryContent').value.trim();
    if (entryContent === '') {
        alert('Entry cannot be empty.');
        return;
    }

    // Get the current date
    const currentDate = new Date();
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    const formattedDate = currentDate.toLocaleDateString('en-US', options);

    const entryContainer = document.getElementById('entry-container');

    // Create a new entry tile with edit and delete buttons
    const newEntry = document.createElement('div');
    newEntry.className = 'col-md-4';
    newEntry.innerHTML = `
        <div class="entry-tile">
            <div class="entry-date">${formattedDate}</div>
            <div class="entry-preview">
                ${entryContent.substring(0, 50)}... <!-- Preview shows first 50 chars -->
            </div>
            <div class="entry-mood">😊</div>
            <div class="full-content d-none">${entryContent}</div> <!-- Store full content here -->
            <button class="btn btn-secondary btn-sm mt-2" onclick="viewEntry(this)">View</button>
            <button class="btn btn-warning btn-sm mt-2" onclick="editEntry(this)">Edit</button>
            <button class="btn btn-danger btn-sm mt-2" onclick="deleteEntry(this)">Delete</button>
        </div>
    `;

    entryContainer.insertBefore(newEntry, entryContainer.lastElementChild);

    // Close the modal after saving
    const modalElement = document.getElementById('newEntryModal');
    const modalInstance = bootstrap.Modal.getInstance(modalElement);
    modalInstance.hide();
}

// Function to view entry
function viewEntry(button) {
    const tile = button.closest('.entry-tile');
    const fullContent = tile.querySelector('.full-content').textContent;
    alert(`Full Content: ${fullContent}`);
}

// Function to edit entry
function editEntry(button) {
    const tile = button.closest('.entry-tile');
    const fullContentDiv = tile.querySelector('.full-content');
    const entryPreviewDiv = tile.querySelector('.entry-preview');

    const entryContent = fullContentDiv.textContent;
    const editText = prompt('Edit your entry:', entryContent);

    if (editText !== null && editText.trim() !== '') {
        // Update the full content and preview
        fullContentDiv.textContent = editText;
        entryPreviewDiv.textContent = editText.substring(0, 50) + '...';
    }
}

// Function to delete entry
function deleteEntry(button) {
    const tile = button.closest('.col-md-4');
    tile.remove(); // Remove the entry from the DOM
}
