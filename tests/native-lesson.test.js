import { test } from 'node:test';
import assert from 'node:assert/strict';
import { safeLessonHref } from '../src/native-lesson.js';

test('native reader preserves lesson links, anchors and supported external references',()=>{
  for(const href of ['#definition','../CSS/01-introduction-selectors.html','../CSS/project guide.html','https://developer.mozilla.org/en-US/','http://example.com','mailto:docs@example.com','tel:12345'])
    assert.equal(safeLessonHref(href),href);
});
test('native reader rejects active URLs and disguised external destinations',()=>{
  for(const href of ['javascript:alert(1)','JaVaScRiPt:alert(1)','data:text/html,test','blob:https://example.com/id','file:///etc/passwd','//example.com','\\\\example.com',' java\nscript:alert(1)','https:\n//example.com',null,''])
    assert.equal(safeLessonHref(href),null,JSON.stringify(href));
});
