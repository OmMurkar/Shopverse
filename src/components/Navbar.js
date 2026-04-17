import { createElement } from 'react'

const h = createElement

function Navbar({ search, setSearch, cartCount, onOpenCart }) {
  return h(
    'header',
    { className: 'sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur' },
    h(
      'nav',
      {
        className: 'mx-auto flex w-full max-w-7xl items-center gap-4 px-4 py-4 sm:px-6 lg:px-8',
      },
      h('div', { className: 'text-2xl font-semibold tracking-tight' }, 'ShopVerse'),
      h(
        'label',
        { className: 'relative ml-auto w-full max-w-xl' },
        h('span', { className: 'sr-only' }, 'Search products'),
        h('input', {
          type: 'text',
          placeholder: 'Search products...',
          value: search,
          onChange: (event) => setSearch(event.target.value),
          className:
            'w-full rounded-full border border-slate-200 bg-slate-100 px-4 py-2.5 text-sm outline-none transition focus:border-slate-400 focus:bg-white',
        }),
      ),
      h(
        'button',
        {
          onClick: onOpenCart,
          className:
            'relative rounded-full border border-slate-200 p-2.5 transition hover:bg-slate-100',
          'aria-label': 'Open cart',
        },
        h(
          'svg',
          { viewBox: '0 0 24 24', className: 'h-5 w-5', 'aria-hidden': 'true' },
          h('path', {
            d: 'M3 5h2l2.2 10.2a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 2-1.7L21 8H7',
            fill: 'none',
            stroke: 'currentColor',
            strokeWidth: '1.8',
            strokeLinecap: 'round',
            strokeLinejoin: 'round',
          }),
          h('circle', { cx: '10', cy: '20', r: '1.5' }),
          h('circle', { cx: '18', cy: '20', r: '1.5' }),
        ),
        cartCount > 0
          ? h(
              'span',
              {
                className:
                  'absolute -right-1 -top-1 rounded-full bg-slate-900 px-1.5 text-xs text-white',
              },
              cartCount,
            )
          : null,
      ),
    ),
  )
}

export default Navbar
