import express from 'express';
import { render } from './src/server-entry.js';

const app = express();
const port = 3000;

// Serve static files from the client build
app.use(express.static('dist/client'));

app.get('/', (req, res) => {
    const html = render();
    res.send(`
        <!DOCTYPE html>
        <html>
            <head>
                <title>React Hydration Demo</title>
            </head>
            <body>
                <div id="root">
                    ${html}
                </div>
                <script src="/client.js"></script>
            </body>
        </html>
    `);
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});