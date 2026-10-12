import { test } from 'node:test'
import assert from 'node:assert/strict'
import { classify, device, isBot, visitorId } from './analytics'
test('classifies traffic sources', () => {
  assert.equal(classify('', ''), 'direto')
  assert.equal(classify('www.google.com.br', ''), 'busca')
  assert.equal(classify('l.instagram.com', ''), 'social')
  assert.equal(classify('t.co', ''), 'social')
  assert.equal(classify('blog.exemplo.com', ''), 'outros sites')
  assert.equal(classify('www.google.com', 'Instagram'), 'instagram')
})
test('detects devices and bots', () => {
  assert.equal(device('Mozilla/5.0 (iPhone; CPU iPhone OS 17_0)'), 'mobile')
  assert.equal(device('Mozilla/5.0 (Macintosh; Intel Mac OS X)'), 'desktop')
  assert.equal(isBot('Googlebot/2.1'), true)
  assert.equal(isBot(''), true)
  assert.equal(isBot('Mozilla/5.0 (Macintosh)'), false)
})
test('visitor id is stable per day and changes across days', () => {
  const d1 = new Date('2026-10-12T10:00:00Z')
  const d2 = new Date('2026-10-13T10:00:00Z')
  assert.equal(visitorId('1.1.1.1', 'ua', d1), visitorId('1.1.1.1', 'ua', d1))
  assert.notEqual(
    visitorId('1.1.1.1', 'ua', d1),
    visitorId('1.1.1.1', 'ua', d2),
  )
})
