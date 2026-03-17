---
layout: layout.njk
description: "Modern, fast static websites for small businesses and creatives."
---

<section class="py-10 md:py-16">
  <div class="grid gap-10 md:grid-cols-12 md:items-center">
    <div class="md:col-span-8">
      <p class="text-sm font-medium uppercase tracking-wide text-slate-500">Portfolio</p>
      <h1 class="mt-3 text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
        {{ site.tagline }}
      </h1>
      <p class="mt-5 max-w-2xl text-lg text-slate-700">
        {{ site.description }}
      </p>

      <div class="mt-7 flex flex-col gap-3 sm:flex-row">
        <a
          class="inline-flex items-center justify-center rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white no-underline hover:bg-slate-800"
          href="mailto:{{ site.email }}?subject={{ site.mailtoSubject | urlencode }}"
        >
          Get a Website
        </a>
        <a class="inline-flex items-center justify-center rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-900 no-underline hover:bg-slate-50" href="#portfolio">
          See work
        </a>
      </div>
    </div>

    <div class="md:col-span-4">
      <div class="mx-auto max-w-xs rounded-2xl border border-slate-200 bg-slate-50 p-6">
        <div class="flex items-center gap-4">
          <img class="h-14 w-14 rounded-full" src="/assets/avatar.svg" alt="Avatar">
          <div>
            <div class="font-semibold">{{ site.name }}</div>
            <div class="text-sm text-slate-600">Web design + static builds</div>
          </div>
        </div>
        <div class="mt-4 text-sm text-slate-700">
          Available for new projects.
        </div>
      </div>
    </div>
  </div>
</section>

<section id="about" class="scroll-mt-24 border-t border-slate-200 py-12">
  <h2 class="text-2xl font-semibold tracking-tight">About</h2>
  <p class="mt-4 max-w-3xl text-slate-700">
    I build minimal, mobile-first one-page sites with strong typography, generous whitespace, and fast load times.
  </p>
  <ul class="mt-6 flex flex-wrap gap-2">
    {% for skill in site.skills %}
      <li class="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-800">{{ skill }}</li>
    {% endfor %}
  </ul>
</section>

<section id="services" class="scroll-mt-24 border-t border-slate-200 py-12">
  <div class="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
    <div>
      <h2 class="text-2xl font-semibold tracking-tight">Services</h2>
      <p class="mt-2 text-slate-700">Simple, effective deliverables—no bloat.</p>
    </div>
    <div class="text-sm text-slate-600">Pricing: starting from a simple package (details on request).</div>
  </div>

  <div class="mt-8 grid gap-5 md:grid-cols-3">
    {% for s in site.services %}
      <div class="rounded-2xl border border-slate-200 p-6">
        <h3 class="text-lg font-semibold">{{ s.title }}</h3>
        <p class="mt-2 text-slate-700">{{ s.description }}</p>
      </div>
    {% endfor %}
  </div>
</section>

<section id="process" class="scroll-mt-24 border-t border-slate-200 py-12">
  <h2 class="text-2xl font-semibold tracking-tight">Process</h2>
  <div class="mt-8 grid gap-5 md:grid-cols-4">
    {% for step in site.process %}
      <div class="rounded-2xl border border-slate-200 p-6">
        <div class="text-sm font-medium uppercase tracking-wide text-slate-500">Step {{ loop.index }}</div>
        <h3 class="mt-2 text-lg font-semibold">{{ step.title }}</h3>
        <p class="mt-2 text-slate-700">{{ step.description }}</p>
      </div>
    {% endfor %}
  </div>
</section>

<section id="portfolio" class="scroll-mt-24 border-t border-slate-200 py-12">
  <h2 class="text-2xl font-semibold tracking-tight">Portfolio</h2>
  <p class="mt-2 text-slate-700">A few sample projects (replace these with real work).</p>

  <div class="mt-8 grid gap-6 md:grid-cols-2">
    {% for p in site.portfolio %}
      <article class="overflow-hidden rounded-2xl border border-slate-200">
        {% if p.image %}
          <div class="bg-slate-50">
            {% image p.image, (p.imageAlt or p.title), "(min-width: 768px) 50vw, 100vw", "w-full" %}
          </div>
        {% endif %}
        <div class="p-6">
          <h3 class="text-lg font-semibold">{{ p.title }}</h3>
          <p class="mt-2 text-slate-700">{{ p.description }}</p>
          <a class="mt-4 inline-block text-sm font-semibold text-slate-900 no-underline hover:underline" href="{{ p.url }}">
            View project →
          </a>
        </div>
      </article>
    {% endfor %}
  </div>
</section>

<section id="contact" class="scroll-mt-24 border-t border-slate-200 py-12">
  <h2 class="text-2xl font-semibold tracking-tight">Contact</h2>
  <p class="mt-2 text-slate-700">
    Email me and tell me what you need—timeline, pages/sections, and any examples you like.
  </p>
  <div class="mt-6">
    <a
      class="inline-flex items-center justify-center rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white no-underline hover:bg-slate-800"
      href="mailto:{{ site.email }}?subject={{ site.mailtoSubject | urlencode }}"
    >
      {{ site.email }}
    </a>
  </div>
  <p class="mt-3 text-sm text-slate-600">(No analytics. No tracking.)</p>
</section>
