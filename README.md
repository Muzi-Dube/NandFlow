# NandFlow

**Explore the intersection of Artificial Intelligence and Hardware.**

NandFlow is an open learning platform dedicated to making AI in hardware more accessible. It helps aspiring engineers, students, and technology enthusiasts explore hardware-oriented disciplines through structured learning paths, practical projects, and curated educational resources.

## The Vision

Artificial Intelligence is increasingly moving beyond traditional software and into physical devices, embedded systems, and intelligent machines.

However, getting started in these fields can be challenging. Learning resources are often scattered across different platforms, prerequisites are unclear, and beginners can struggle to identify a practical starting point.

NandFlow aims to bridge this gap by providing a structured starting point for people interested in exploring AI in hardware.

## What NandFlow Offers

- **Structured learning paths:** Follow guided pathways that introduce concepts progressively, from foundational knowledge to more advanced topics.
- **Concept-based learning:** Understand the underlying principles before moving into practical applications.
- **Curated resources:** Access carefully selected tutorials, documentation, courses, and other learning materials.
- **Practical projects:** Apply what you learn through projects that connect theoretical concepts to real-world applications.
- **Progress tracking:** Keep track of your learning journey and work towards completing projects.

## Learning Areas

NandFlow explores several disciplines at the intersection of computing, electronics, and artificial intelligence.

- **Foundation:** Essential concepts and tools for getting started with hardware-oriented AI.
- **Embedded Systems & Firmware:** Programming and developing software that interacts directly with hardware.
- **FPGA & Digital Hardware Design:** Exploring programmable logic and digital circuit design.
- **Robotics & Autonomous Systems:** Building intelligent systems that interact with and navigate the physical world.

## Our Approach

NandFlow is built around a simple principle: learning should be guided, practical, and accessible.

Rather than simply presenting students with lists of recommended resources, the platform introduces concepts, explains their relevance, and provides opportunities to explore them further through carefully selected external resources and projects.

The goal is not just to help people find learning materials, but to help them understand what they are learning and why it matters.

## Technology

NandFlow is developed using modern web technologies.

*Add the project's technology stack here.*

## Getting Started

To run NandFlow locally:

```bash
# Clone the repository
git clone <repository-url>

# Navigate into the project directory
cd NandFlow

# Install dependencies
npm install

# Start the development server
npm run dev
```

*Adjust these commands to match the project's actual setup.*

## Supabase early-access form

Create a `.env` file in the project root using `.env.example` and set
`VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` from your Supabase project's
API settings. The anon/publishable key is intended for browser use; never put a
service-role key in a `VITE_` variable.

The form inserts into `public.signups`. That table must have `name`, `phone`,
`country`, `field`, `visitor_id`, and `utm_source` columns. `phone` is stored in
international E.164 format, `country` as an ISO 3166-1 alpha-2 code, and `field`
as one of `student`, `professional`, `ai_ml_enthusiast`, `new_to_tech`, or
`other`. If your existing table does not have a `name` column, add it before
using the form. The form initializes `messaged` and `replied` to `false`; make
sure `id` is generated automatically and `created_at` defaults to `now()`.

Enable row-level security on `signups` and allow anonymous users to insert valid
signups only. Do not grant anonymous select, update, or delete access. The
following SQL adds the name column if needed and installs a validating,
insert-only anonymous policy (rename/remove any older conflicting policy first):

```sql
alter table public.signups add column if not exists name text;
alter table public.signups enable row level security;
grant insert on table public.signups to anon;

drop policy if exists "public_signup_insert" on public.signups;
create policy "public_signup_insert"
on public.signups
for insert to anon
with check (
  name is not null and btrim(name) <> ''
  and phone ~ '^\+[1-9][0-9]{1,14}$'
  and country ~ '^[A-Z]{2}$'
  and field in ('student', 'professional', 'ai_ml_enthusiast', 'new_to_tech', 'other')
);
```

The home and Edge AI pages automatically track `home_page_view` and
`edge_ai_page_view` in `public.events` with `visitor_id`, `name`, and
`utm_source`. This requires a matching anonymous insert-only policy for the
`events` table.

## Contributing

NandFlow is an evolving project, and contributions are welcome.

Whether it's improving learning materials, suggesting resources, reporting issues, or contributing to development, there are many ways to help make hardware-oriented AI education more accessible.

## Roadmap

NandFlow is a work in progress. Future development will focus on:

- Expanding learning paths and educational content.
- Introducing more practical, project-based learning experiences.
- Improving learning progression and assessment.
- Building a community around AI in hardware.

---

**NandFlow — Making AI in Hardware more accessible.**
