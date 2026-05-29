const fs = require('fs');

function fix(path) {
    let lines = fs.readFileSync(path, 'utf8').split('\n');
    let out = [];
    let skip = false;
    let singleImagePath = '';

    for (let i = 0; i < lines.length; i++) {
        let line = lines[i];
        if (line.includes('images: [') && (line.includes('.filter(') || lines[i+1].includes('/images/'))) {
            // It's a fake array block.
            // Extract the first image path from the block.
            if (line.includes('.filter(')) {
                // One-liner, extract from the same line
                let match = line.match(/images:\s*\[\s*([\`\'].*?[\`\'])/);
                if (match) singleImagePath = match[1];
                out.push(line.replace(/images:\s*\[.*?\]\.filter\(.*?\),?/g, `images: [${singleImagePath}],`));
            } else {
                // Multi-liner, the next line has the first image path
                let nextLine = lines[i+1];
                let match = nextLine.match(/^\s*([\`\'].*?[\`\']),?/);
                if (match) singleImagePath = match[1];
                out.push(line.replace(/images:\s*\[/, `images: [${singleImagePath}],`));
                skip = true;
            }
        } else if (skip) {
            if (line.includes('].filter(')) {
                skip = false;
            }
        } else {
            out.push(line);
        }
    }
    fs.writeFileSync(path, out.join('\n'));
}

fix('src/sections/ShopPage.tsx');
fix('../server/seedRealData.js');
