
const http = require('http');
const fs = require('fs');
const path = require('path');

const {
    addNote,
    listNotes,
    countNotes
} = require('./notemodule');

const PORT = 3000;
const dataDir = path.join(__dirname, 'data');
const filePath = path.join(dataDir, 'notes.txt');

// Create data folder if missing
if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir);
}

// Create notes file if missing
if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, 'Welcome to Notes App\n', 'utf8');
}

// Demonstrate file operations
console.log('Initial Notes:');
console.log(listNotes());

// Append a sample note only once
if (!listNotes().includes('This is a new note')) {
    addNote('This is a new note');
}

console.log('\nUpdated Notes:');
console.log(listNotes());

console.log('\nTotal Notes:', countNotes());

// Create HTTP server
const server = http.createServer((req, res) => {

    // Home page
    if (req.url === '/' && req.method === 'GET') {

        res.writeHead(200, {
            'Content-Type': 'text/html'
        });

        res.end(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Notes Application</title>
            </head>
            <body>
                <h1>Welcome to Notes Application</h1>
                <p>Node.js Notes Management System</p>
                <a href="/api/notes">View All Notes</a>
            </body>
            </html>
        `);

    }

    // API to get all notes
    else if (req.url === '/api/notes' && req.method === 'GET') {

        const notes = listNotes();

        res.writeHead(200, {
            'Content-Type': 'application/json'
        });

        res.end(JSON.stringify({
            success: true,
            totalNotes: countNotes(),
            notes: notes
        }));

    }

    // Unknown routes
    else {

        res.writeHead(404, {
            'Content-Type': 'text/plain'
        });

        res.end('404 - Page Not Found');

    }

});

// Start server
server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
