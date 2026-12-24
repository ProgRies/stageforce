import test from 'node:test';
import assert from 'node:assert/strict';
import {parseEmail,htmlElements,MAX_HTML_ELEMENTS} from '../server/email.mjs';
const mail=(body,type='text/html')=>Buffer.from(`From: Pat <pat@example.test>\r\nTo: Alex <alex@example.test>\r\nSubject: Newsletter\r\nDate: Tue, 13 Oct 2026 10:00:00 +0200\r\nContent-Type: ${type}; charset=utf-8\r\n\r\n${body}`);

test('htmlElements counts opening tags and stops just past the limit',()=>{
 assert.equal(htmlElements('<p>a</p><br><!-- x --><IMG src=x> 1 < 2'),3);
 assert.equal(htmlElements('<i>'.repeat(MAX_HTML_ELEMENTS*3)),MAX_HTML_ELEMENTS+1);
});

test('an HTML email with too many elements is refused quickly instead of holding up the server',async()=>{
 const started=Date.now();
 await assert.rejects(parseEmail(mail('<img src=x>'.repeat(180000)),'alex@example.test'),/über 20\.000 Elementen/);
 assert.ok(Date.now()-started<3000,'the refusal comes before the slow HTML conversion');
});

test('large but ordinary HTML emails still import with their text',async()=>{
 const p=await parseEmail(mail('<p>Hallo</p>'+'<table><tr><td><a href="https://example.test">Artikel</a></td></tr></table>'.repeat(3000)),'alex@example.test');
 assert.match(p.original,/^Hallo/);assert.match(p.original,/Artikel/);
});

test('the element limit only applies to HTML, not to plain text emails',async()=>{
 const p=await parseEmail(mail('<b> is bold. '.repeat(25000),'text/plain'),'alex@example.test');
 assert.match(p.original,/^<b> is bold./);
});
