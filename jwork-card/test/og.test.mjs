import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';

const BASE = 'https://devfuner.github.io/jwork-card/';
const people = { ceo: '010-6333-1903', manager: '010-4690-8411' };

const meta = (html, prop) => html.match(new RegExp(`property="${prop}" content="([^"]+)"`))?.[1];
const pngSize = (file) => {
  const b = readFileSync(file);
  return [b.readUInt32BE(16), b.readUInt32BE(20)];
};

describe.each(Object.entries(people))('mobile/%s.html', (key, phone) => {
  const html = readFileSync(`mobile/${key}.html`, 'utf8');

  it('og:image가 절대 URL이고 같은 이름의 1200×630 PNG가 있다', () => {
    const img = meta(html, 'og:image');
    expect(img).toBe(`${BASE}images/og-${key}.png`);
    const local = img.slice(BASE.length);
    expect(existsSync(local)).toBe(true);
    expect(pngSize(local)).toEqual([1200, 630]);
  });

  it('og:url이 자기 주소를 가리킨다', () => {
    expect(meta(html, 'og:url')).toBe(`${BASE}mobile/${key}.html`);
  });

  it('전화번호가 화면·tel·sms에 모두 들어 있다', () => {
    const digits = phone.replaceAll('-', '');
    expect(html).toContain(phone);
    expect(html).toContain(`tel:${digits}`);
    expect(html).toContain(`sms:${digits}`);
  });
});
