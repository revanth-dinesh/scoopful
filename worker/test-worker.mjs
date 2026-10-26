// Local test of the Worker logic with a mocked Anthropic API. Run: node test-worker.mjs
import worker, { cleanMessages } from './scoopy-worker.js';

let failures = 0;
const check = (name, cond) => { console.log((cond ? 'PASS ' : 'FAIL ') + name); if (!cond) failures++; };

const ORIGIN = 'https://www.scoopful.in';
const env = { ANTHROPIC_API_KEY: 'test-key' };
const req = (method, body, origin = ORIGIN, ip = '1.1.1.1') =>
  new Request('https://scoopy.example/chat', {
    method, headers: { Origin: origin, 'Content-Type': 'application/json', 'CF-Connecting-IP': ip },
    body: body === undefined ? undefined : (typeof body === 'string' ? body : JSON.stringify(body)),
  });

// cleanMessages
check('rejects empty', cleanMessages([]) === null);
check('rejects bad role', cleanMessages([{ role: 'system', content: 'x' }]) === null);
check('rejects assistant-last', cleanMessages([{ role: 'user', content: 'hi' }, { role: 'assistant', content: 'yo' }]) === null);
check('drops leading assistant', JSON.stringify(cleanMessages([{ role: 'assistant', content: 'hello' }, { role: 'user', content: 'hi' }])) === JSON.stringify([{ role: 'user', content: 'hi' }]));
check('merges repeated user turns', cleanMessages([{ role: 'user', content: 'a' }, { role: 'user', content: 'b' }])[0].content === 'a\nb');
check('truncates long content', cleanMessages([{ role: 'user', content: 'x'.repeat(5000) }])[0].content.length === 600);

// OPTIONS / origin / method
let r = await worker.fetch(req('OPTIONS', undefined), env);
check('OPTIONS allowed origin -> 204', r.status === 204 && r.headers.get('Access-Control-Allow-Origin') === ORIGIN);
r = await worker.fetch(req('OPTIONS', undefined, 'https://evil.example'), env);
check('OPTIONS bad origin -> 403', r.status === 403);
r = await worker.fetch(req('POST', { messages: [{ role: 'user', content: 'hi' }] }, 'https://evil.example'), env);
check('POST bad origin -> 403, no CORS header', r.status === 403 && !r.headers.get('Access-Control-Allow-Origin'));
r = await worker.fetch(req('GET', undefined), env);
check('GET -> 405', r.status === 405);

// validation
r = await worker.fetch(req('POST', 'not json'), env);
check('invalid JSON -> 400', r.status === 400);
r = await worker.fetch(req('POST', { messages: 'nope' }), env);
check('bad messages -> 400', r.status === 400);
r = await worker.fetch(req('POST', 'x'.repeat(9000)), env);
check('oversized body -> 413', r.status === 413);
r = await worker.fetch(req('POST', { messages: [{ role: 'user', content: 'hi' }] }), {});
check('missing API key -> 500 not_configured', r.status === 500);

// happy path with mocked upstream (also checks request shape + thinking-block filtering)
let captured;
globalThis.fetch = async (url, init) => {
  captured = { url, init, body: JSON.parse(init.body) };
  return new Response(JSON.stringify({ content: [{ type: 'thinking', thinking: 'secret' }, { type: 'text', text: 'Classic scoops are Rs 69.' }] }), { status: 200 });
};
r = await worker.fetch(req('POST', { messages: [{ role: 'user', content: 'How much is vanilla?' }] }), env);
let j = await r.json();
check('happy path -> 200 reply', r.status === 200 && j.reply === 'Classic scoops are Rs 69.');
check('thinking block not leaked', !JSON.stringify(j).includes('secret'));
check('calls Anthropic messages endpoint', captured.url === 'https://api.anthropic.com/v1/messages');
check('sends x-api-key + version headers', captured.init.headers['x-api-key'] === 'test-key' && captured.init.headers['anthropic-version'] === '2023-06-01');
check('default model', captured.body.model === 'claude-haiku-5-5');
check('system prompt included', captured.body.system.includes('You are Scoopy'));
check('max_tokens capped', captured.body.max_tokens === 500);
check('api key never returned to client', !JSON.stringify(j).includes('test-key'));
check('prompt: no whipped cream', captured.body.system.includes('does not serve whipped cream'));
check('prompt: three outlets incl. Basavanagudi', captured.body.system.includes('three outlets') && captured.body.system.includes('basavanagudi.html'));
check('prompt: branding is white-label only', captured.body.system.includes('white-label clients only'));
check('prompt: no invented Basavanagudi date', !captured.body.system.includes('23 October') && !captured.body.system.includes('24 October'));
check('prompt: Basavanagudi not listed as upcoming', !/planned across Bengaluru:[^\n]*Basavanagudi/.test(captured.body.system));

// upstream failure modes
globalThis.fetch = async () => new Response('{}', { status: 500 });
r = await worker.fetch(req('POST', { messages: [{ role: 'user', content: 'hi' }] }), env);
check('upstream 500 -> 502', r.status === 502);
globalThis.fetch = async () => { throw new Error('network'); };
r = await worker.fetch(req('POST', { messages: [{ role: 'user', content: 'hi' }] }), env);
check('upstream network error -> 502', r.status === 502);
globalThis.fetch = async () => new Response(JSON.stringify({ content: [] }), { status: 200 });
r = await worker.fetch(req('POST', { messages: [{ role: 'user', content: 'hi' }] }), env);
check('empty reply -> 502', r.status === 502);

// throttle
globalThis.fetch = async () => new Response(JSON.stringify({ content: [{ type: 'text', text: 'ok' }] }), { status: 200 });
let last;
for (let i = 0; i < 27; i++) last = await worker.fetch(req('POST', { messages: [{ role: 'user', content: 'hi' }] }, ORIGIN, '9.9.9.9'), env);
check('throttle kicks in -> 429', last.status === 429);
r = await worker.fetch(req('POST', { messages: [{ role: 'user', content: 'hi' }] }, ORIGIN, '8.8.8.8'), env);
check('other IP unaffected', r.status === 200);

// extra origins
r = await worker.fetch(req('POST', { messages: [{ role: 'user', content: 'hi' }] }, 'https://staging.example'), { ...env, EXTRA_ORIGINS: 'https://staging.example' });
check('EXTRA_ORIGINS honoured', r.status === 200);

console.log(failures ? `\n${failures} FAILED` : '\nAll worker tests passed');
process.exit(failures ? 1 : 0);
