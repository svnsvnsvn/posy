<p align="center">
  <img src="docs/banner.png" alt="The Posy sign in page, with a crayon drawing of a pink flower next to the form" width="100%" />
</p>

# Posy

Posy answers questions from your team's own documents. You upload files to a shared workspace, pick the ones you care about and ask. The answer comes back with the documents it used.

A posy is a small bouquet. It's also an old word for a short line engraved inside a ring.

Ann Ubaka, Brittany Lee and Eltonia Leonard built it as their senior capstone at Jacksonville University.

## What it does

- **Chat** with the documents you select. Past conversations are saved.
- **Search** for the exact words in any document.
- **Suggest a folder** for each new upload and flag near copies of files you already have.
- **Track tasks** with assignees and due dates, and suggest reminders from what your documents say.
- **Share workspaces** with roles, invitations, notifications and an activity log.

## How it works

1. An upload goes to object storage and a Celery job picks it up.
2. The job pulls out the text and splits it into 500 character chunks that overlap by 100.
3. Each chunk is turned into an embedding and saved in Postgres.
4. When you ask something, Posy finds the closest chunks by meaning and by keyword.
5. A language model writes the answer from those chunks. If no model is set up, Posy shows you the matching passages instead.

Embeddings run locally by default with `all-MiniLM-L6-v2`. If you turn on a language model, the passages it needs are sent to that provider.

| Part | Built with |
|---|---|
| Frontend | React 18 |
| API | FastAPI, SQLAlchemy |
| Data | PostgreSQL with pgvector |
| Background jobs | Celery, Redis |
| Files | Any S3 compatible storage |
| Embeddings | Sentence Transformers, or Voyage AI |
| Answers | Anthropic, OpenAI or Azure OpenAI |

## Run it

You need Docker, a Postgres database with pgvector (we used Supabase) and an S3 compatible bucket.

1. Turn on pgvector in your database by running `backend/init-pgvector.sql`.
2. Create `backend/.env`:

   ```bash
   DATABASE_URL=postgresql://user:password@host:5432/dbname
   JWT_SECRET=a-long-random-string

   STORAGE_TYPE=s3
   STORAGE_BUCKET=documents
   S3_ENDPOINT_URL=
   S3_REGION=auto
   S3_ACCESS_KEY_ID=
   S3_SECRET_ACCESS_KEY=

   # Optional. Without these, chat returns passages instead of written answers.
   SUMMARY_LLM_PROVIDER=anthropic
   SUMMARY_LLM_API_KEY=
   SUMMARY_LLM_MODEL=
   ```

3. Start everything:

   ```bash
   docker compose up --build
   ```

4. Open [localhost:3000](http://localhost:3000) and create an account.

If uploads fail, check the storage settings. If a document stays queued, check that `celery-worker` is running.

Already have a database from an older version? Run the newer files in `backend/migrations/` in date order.

## Where things are

```text
backend/api/         routes
backend/tasks/       indexing and chat jobs
backend/utils/       retrieval, embeddings, text extraction, reminders
backend/migrations/  SQL changes by date
frontend/src/pages/  one file per screen
```
