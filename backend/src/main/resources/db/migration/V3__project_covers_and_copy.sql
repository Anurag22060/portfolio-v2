-- Screenshots (frontend/public/projects) and descriptions reworded from each project's own public landing page.
update project set
    image_url = '/projects/buildora.png',
    tagline = 'Home design, drawn properly: room layouts from your plot size, checked against minimum sizes.',
    description = 'Tell it how big the land is and what the family needs: Buildora lays out the rooms, checks them against minimum room sizes and lets you turn the result around in 3D. It is rule-based, not a chatbot, so the same input always gives the same plan. Java 21 / Spring Boot 3.5 backend with PostgreSQL and Flyway; React 19, TypeScript, Vite, Tailwind 4 and three.js frontend.'
where slug = 'buildora';

update project set
    image_url = '/projects/ai-mock-interview.png',
    tagline = 'Free mock interviews made for the job you are going for.',
    description = 'Pick the job, answer the questions out loud, and get a score and a better answer back. A Spring Boot 4.1 backend calls Gemini over REST; sign-in is handled by Clerk (JWT verified through JWKS); Next.js 15 frontend; Neon PostgreSQL.'
where slug = 'ai-mock-interview';
