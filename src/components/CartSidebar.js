import { createElement } from 'react'

const h = createElement

function CartSidebar({ cartItems, isOpen, subtotal, onClose, onUpdateQuantity }) {
  const cartRows =
    cartItems.length === 0
      ? h(
          'p',
          { className: 'rounded-xl bg-slate-100 p-4 text-sm text-slate-600' },
          'Your cart is empty.',
        )
      : cartItems.map((item) =>
          h(
            'div',
            { key: item.id, className: 'rounded-xl border border-slate-200 p-4' },
            h(
              'div',
              { className: 'flex items-start justify-between gap-3' },
              h(
                'div',
                null,
                h('p', { className: 'font-medium text-slate-900' }, item.title),
                h('p', { className: 'text-sm text-slate-500' }, `$${item.price} each`),
              ),
              h('p', { className: 'font-semibold' }, `$${item.quantity * item.price}`),
            ),
            h(
              'div',
              { className: 'mt-3 flex items-center gap-3' },
              h(
                'button',
                {
                  onClick: () => onUpdateQuantity(item.id, -1),
                  className:
                    'rounded-md border border-slate-300 px-2 py-1 text-sm hover:bg-slate-100',
                },
                '-',
              ),
              h('span', { className: 'w-6 text-center text-sm' }, item.quantity),
              h(
                'button',
                {
                  onClick: () => onUpdateQuantity(item.id, 1),
                  className:
                    'rounded-md border border-slate-300 px-2 py-1 text-sm hover:bg-slate-100',
                },
                '+',
              ),
            ),
          ),
        )

  return h(
    'aside',
    {
      className: `fixed right-0 top-0 z-40 h-full w-full max-w-sm transform border-l border-slate-200 bg-white p-6 shadow-lg transition-transform duration-300 ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`,
    },
    h(
      'div',
      { className: 'mb-6 flex items-center justify-between' },
      h('h2', { className: 'text-xl font-semibold text-slate-900' }, 'Shopping Cart'),
      h(
        'button',
        {
          onClick: onClose,
          className: 'rounded-full border border-slate-300 px-3 py-1 text-sm hover:bg-slate-100',
        },
        'Close',
      ),
    ),
    h('div', { className: 'space-y-4' }, cartRows),
    h(
      'div',
      { className: 'mt-6 border-t border-slate-200 pt-4' },
      h(
        'div',
        { className: 'mb-4 flex items-center justify-between text-lg font-semibold' },
        h('span', null, 'Subtotal'),
        h('span', null, `$${subtotal}`),
      ),
      h(
        'button',
        {
          className:
            'w-full rounded-full bg-slate-900 px-4 py-3 text-sm font-medium text-white transition hover:bg-slate-700',
        },
        'Checkout',
      ),
    ),
  )
}

export default CartSidebar
