import { createElement } from 'react'

const h = createElement

function Hero() {
  return h(
    'section',
    { className: 'grid items-center gap-10 rounded-3xl bg-white p-8 shadow-sm sm:p-12 lg:grid-cols-2' },
    h(
      'div',
      null,
      h(
        'p',
        { className: 'mb-4 text-sm uppercase tracking-[0.2em] text-slate-500' },
        'New season arrivals',
      ),
      h(
        'h1',
        { className: 'text-4xl font-semibold leading-tight text-slate-900 sm:text-5xl' },
        'Elevate your everyday essentials.',
      ),
      h(
        'p',
        { className: 'mt-4 max-w-lg text-slate-600' },
        'Discover thoughtfully curated products designed with function and minimal style in mind.',
      ),
      h(
        'button',
        {
          className:
            'mt-8 rounded-full bg-slate-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-slate-700',
        },
        'Shop Collection',
      ),
    ),
    h('img', {
      src: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80',
      alt: 'Modern shopping collection preview',
      className: 'h-72 w-full rounded-2xl object-cover sm:h-80',
    }),
  )
}

export default Hero
