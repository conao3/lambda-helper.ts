const assert = require('node:assert/strict');
const { once } = require('node:events');
const { test } = require('node:test');
const webpack = require('webpack');
const sharp = require('sharp');

test('the bundled handler renders SVG and PNG headers', async t => {
    require('serverless-webpack').lib.entries = { handler: './handler.ts' };
    const stats = await new Promise((resolve, reject) => {
        webpack(require('./webpack.config'), (error, result) => {
            if (error) reject(error);
            else resolve(result);
        
    const custom = await fetch(url + '.svg?foreground=112233&background=445566');
    assert.equal(custom.status, 200);
    const customSvg = await custom.text();
    assert.match(customSvg, /fill="#112233"/);
    assert.match(customSvg, /fill="#445566"/);

    const legacy = await fetch(url + '.svg?forground=AABBCC');
    assert.equal(legacy.status, 200);
    assert.match(await legacy.text(), /fill="#AABBCC"/);
});
    
    const custom = await fetch(url + '.svg?foreground=112233&background=445566');
    assert.equal(custom.status, 200);
    const customSvg = await custom.text();
    assert.match(customSvg, /fill="#112233"/);
    assert.match(customSvg, /fill="#445566"/);

    const legacy = await fetch(url + '.svg?forground=AABBCC');
    assert.equal(legacy.status, 200);
    assert.match(await legacy.text(), /fill="#AABBCC"/);
});
    assert.equal(stats.hasErrors(), false, stats.toString({ all: false, errors: true }));

    // This adapter exposes the Express app directly for local HTTP requests.
    process.env.SERVERLESS_EXPRESS_PLATFORM = 'google';
    const server = require('./.webpack/handler').api.listen(0, '127.0.0.1');
    t.after(() => server.close());
    await once(server, 'listening');
    const url = `http://127.0.0.1:${server.address().port}/header/example`;

    const svg = await fetch(url + '.svg');
    assert.equal(svg.status, 200);
    assert.match(await svg.text(), />example<\/text>/);

    const png = await fetch(url + '.png');
    assert.equal(png.status, 200);
    const { format, width, height } = await sharp(await png.arrayBuffer()).metadata();
    assert.deepEqual([format, width, height], ['png', 1000, 170]);

    const custom = await fetch(url + '.svg?foreground=112233&background=445566');
    assert.equal(custom.status, 200);
    const customSvg = await custom.text();
    assert.match(customSvg, /fill="#112233"/);
    assert.match(customSvg, /fill="#445566"/);

    const legacy = await fetch(url + '.svg?forground=AABBCC');
    assert.equal(legacy.status, 200);
    assert.match(await legacy.text(), /fill="#AABBCC"/);
});
