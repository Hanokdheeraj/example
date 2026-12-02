
const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'data', 'notes.txt');

// Add a new note
function addNote(note) {
    try {
        fs.appendFileSync(filePath, note + '\n', 'utf8');
        console.log('Note added successfully!');
    } catch (error) {
        console.log('Error adding note:', error.message);
    }
}

// List all notes
function listNotes() {
    try {
        if (!fs.existsSync(filePath)) {
            console.log('Notes file not found.');
            return [];
        }

        const data = fs.readFileSync(filePath, 'utf8');

        return data.split('\n').filter(note => note.trim() !== '');
    } catch (error) {
        console.log('Error reading notes:', error.message);
        return [];
    }
}

// Count total notes
function countNotes() {
    return listNotes().length;
}

// Export functions
module.exports = {
    addNote,
    listNotes,
    countNotes
};
