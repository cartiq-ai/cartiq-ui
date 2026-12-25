import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import ProductCard from '../src/components/ProductCard.astro';
import type { Hit } from '../src/lib/types';

const base = {
  sku_id: 'sku-1',
  title: 'Kettle',
  brand: null,
  price_minor: 1999,
  in_stock: true,
  price_age_secs: 60,
} as unknown as Hit;

async function render(image: string | null) {
  const container = await AstroContainer.create();
  return container.renderToString(ProductCard, { props: { hit: { ...base, image }, currency: 'GBP' } });
}

describe('ProductCard image', () => {
  it('renders http(s) image URLs', async () => {
    const html = await render('https://cdn.example.com/k.jpg');
    expect(html).toContain('src="https://cdn.example.com/k.jpg"');
  });

  it('drops non-http(s) image URLs', async () => {
    for (const bad of ['javascript:alert(1)', 'data:image/svg+xml,<svg/>', '/relative.png', 'not a url']) {
      const html = await render(bad);
      expect(html).not.toContain('<img');
      expect(html).toContain('No image');
    }
  });
});
