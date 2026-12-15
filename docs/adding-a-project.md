# Adding a project

Project cards are data driven: the page renders whatever `GET /api/v1/projects` returns, in `sort_order`.
No React code changes are needed. A project without a screenshot gets a generated cover.

1. Create the next migration, e.g. `backend/src/main/resources/db/migration/V3__add_<name>.sql`:

   ```sql
   insert into project (slug, name, tagline, description, live_url, repo_url, image_url, note, sort_order)
   values ('my-project', 'My Project', 'One-line pitch.', 'Two or three sentences.',
           'https://live.example', 'https://github.com/you/my-project', null, null, 3);

   insert into technology (name) select 'Redis' where not exists (select 1 from technology where name = 'Redis');

   insert into project_highlight (project_id, text, sort_order) values
       ((select id from project where slug = 'my-project'), 'A verified, specific highlight.', 1);

   insert into project_tech (project_id, technology_id)
   select p.id, t.id from project p join technology t on t.name in ('Java', 'Spring Boot', 'Redis')
   where p.slug = 'my-project';
   ```

2. Screenshot (optional): put it in `frontend/public/projects/my-project.png` and set `image_url` to `/projects/my-project.png`.
3. Refresh the offline snapshot used while the backend wakes up: start the API, then
   `cd frontend && npm run sync-content` (optionally `-- https://your-api-host`).
4. Push. Flyway applies the migration on the next backend start; existing data is never touched.

Only add facts you have verified. Never edit an applied migration: add a new one.
