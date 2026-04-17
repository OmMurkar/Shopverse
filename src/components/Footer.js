import { createElement } from 'react'

const h = createElement

function Footer() {
  return h(
    'footer',
    { className: 'border-t border-slate-200 bg-white' },
    h(
      'div',
      {
        className:
          'mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8',
      },
      h(
        'div',
        null,
        h('p', { className: 'text-xl font-semibold text-slate-900' }, 'ShopVerse'),
        h('p', { className: 'text-sm text-slate-500' }, 'Clean essentials for modern living.'),
      ),
      h(
        'div',
        { className: 'flex gap-6 text-sm text-slate-600' },
        h('a', { href: '#', className: 'transition hover:text-slate-900' }, 'About'),
        h('a', { href: '#', className: 'transition hover:text-slate-900' }, 'Contact'),
        h('a', { href: '#', className: 'transition hover:text-slate-900' }, 'Support'),
      ),
      h(
        'div',
        { className: 'flex gap-3 text-xl' },
        h('a', { href: '#', 'aria-label': 'Instagram', className: 'hover:opacity-70' }, 'IG'),
        h('a', { href: '#', 'aria-label': 'Facebook', className: 'hover:opacity-70' }, 'FB'),
        h('a', { href: '#', 'aria-label': 'Twitter', className: 'hover:opacity-70' }, 'X'),
      ),
    ),
  )
}

export default Footer
