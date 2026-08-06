const fs = require('fs');
const path = require('path');

const partners = [
    "SMART Technologies", "APC by Schneider Electric", "AXIS Communications", "Cisco", "D-Link",
    "Dell EMC", "Avaya", "Odoo", "Molex", "Panduit", "Microsoft", "Milestone", "Polycom",
    "Roxtec", "Red Hat", "Symantec", "Huawei", "Zimbra", "VMware", "Smart"
];

const aliasQuery = {
    "SMART Technologies": "smartboard",
    "APC by Schneider Electric": "apc",
    "AXIS Communications": "axis",
    "Dell EMC": "dell",
    "Milestone": "milestone-systems",
    "Polycom": "polycom",
};

const destDir = path.join(__dirname, 'public', 'images', 'partners');

async function download(url, filename) {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Status ${res.status}`);
    const buffer = await res.arrayBuffer();
    fs.writeFileSync(filename, Buffer.from(buffer));
}

async function searchAndDownload(partner) {
    const slug = partner.toLowerCase().replace(/ /g, '-').replace(/\./g, '');
    const filename = path.join(destDir, slug + '.svg');

    // Check if we already have it to avoid rate limiting
    if (fs.existsSync(filename)) {
        console.log(`ALREADY EXISTS: ${partner}`);
        return;
    }

    const q = aliasQuery[partner] || partner;
    const searchUrl = `https://worldvectorlogo.com/search/${encodeURIComponent(q)}`;

    try {
        const res = await fetch(searchUrl, {
            headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' }
        });
        const html = await res.text();
        // worldvectorlogo typically outputs an img tag with src like "https://cdn.worldvectorlogo.com/logos/..."
        const match = html.match(/https:\/\/cdn\.worldvectorlogo\.com\/logos\/[^"]+\.svg/);

        if (match) {
            console.log(`Downloading ${partner}: ${match[0]}`);
            await download(match[0], filename);
        } else {
            // Check direct match format if search fails
            const tryDirect = `https://cdn.worldvectorlogo.com/logos/${q.toLowerCase().replace(/ /g, '-')}.svg`;
            try {
                const resDirect = await fetch(tryDirect);
                if (resDirect.ok) {
                    console.log(`Downloading (direct) ${partner}: ${tryDirect}`);
                    await download(tryDirect, filename);
                } else {
                    console.log(`NOT FOUND: ${partner}`);
                }
            } catch {
                console.log(`NOT FOUND: ${partner}`);
            }
        }
    } catch (err) {
        console.error(`ERROR ${partner}`, err.message);
    }
}

async function run() {
    for (const p of partners) {
        await searchAndDownload(p);
    }
}

run();
