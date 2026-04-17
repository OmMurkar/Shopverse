import { createElement } from 'react'

const h = createElement

function ProductGrid({ products, onAddToCart }) {
  const productCards = products.map((product) =>
    h(
      'article',
      {
        key: product.id,
        className: 'overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm',
      },
      h('img', {
        src: product.image,
        alt: product.title,
        className: 'h-56 w-full object-cover',
      }),
      h(
        'div',
        { className: 'space-y-4 p-5' },
        h('h3', { className: 'text-lg font-medium text-slate-900' }, product.title),
        h(
          'div',
          { className: 'flex items-center justify-between' },
          h('p', { className: 'text-lg font-semibold' }, `$${product.price}`),
          h(
            'button',
            {
              onClick: () => onAddToCart(product),
              className:
                'rounded-full border border-slate-300 px-4 py-2 text-sm font-medium transition hover:bg-slate-100',
            },
            'Add to Cart',
          ),
        ),
      ),
    ),
  )

  return h(
    'section',
    { className: 'mt-12' },
    h(
      'div',
      { className: 'mb-6 flex items-center justify-between' },
      h('h2', { className: 'text-2xl font-semibold text-slate-900' }, 'Featured Products'),
      h('p', { className: 'text-sm text-slate-500' }, `${products.length} items`),
    ),
    h('div', { className: 'grid gap-6 sm:grid-cols-2 lg:grid-cols-3' }, productCards),
  )
}

export default ProductGrid
