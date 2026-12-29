/*
# VoxAnglia initial schema

1. Plain-English summary
Creates all tables needed to run VoxAnglia: the pedagogical catalogue
(levels, units, lessons, words, dialogues, exercises, dictation sentences,
songs) and the learner tracking data (profiles, lesson results, vocabulary
review state, dated sessions, and per-activity attempts).

2. New tables
- `levels`: id (stable text), label, description, order
- `units`: belongs to a level
- `lessons`: belongs to a unit; objective, summary, note
- `words`: linked to a lesson; english, french, pronunciation, example, translation
- `dialogues`: belongs to a lesson; speaker, english line, translation, order
- `exercises`: belongs to a lesson; type, prompt, payload (jsonb), explanation, order
- `dictation_sentences`: belongs to a level; sentence, hint
- `songs`: belongs to a level; title, artist, goal, embed reference
- `learner_profiles`: one row per learner; first name, level, daily minutes, theme, voice
- `lesson_results`: completed lessons with XP
- `word_review`: per-learner vocabulary state (mastery 0-5, next review date)
- `sessions`: dated learning sessions with correct/incorrect counts
- `activity_attempts`: attempts per activity (shadowing, dictation, songs) with score

3. Security
- RLS enabled on every table.
- Content tables are world-readable through the Data API (course content is
  intentionally public for all learners); writes happen through migrations only.
- Tracking tables are single-tenant without sign-in (the cahier des charges
  states auth is out of scope): policies TO anon, authenticated using (true),
  documented here as intentionally shared/public data.
- Grants added for anon, authenticated on content + tracking tables.

4. Notes
- Content ids are stable text ids (e.g. "a1", "a1-u1", "a1-u1-l1") so results
  survive content updates.
- No audio blobs are stored by default.
*/

-- Content tables
CREATE TABLE IF NOT EXISTS levels (
  id text PRIMARY KEY,
  label text NOT NULL,
  description text NOT NULL,
  sort_order integer NOT NULL
);

CREATE TABLE IF NOT EXISTS units (
  id text PRIMARY KEY,
  level_id text NOT NULL REFERENCES levels(id) ON DELETE CASCADE,
  title text NOT NULL,
  description text NOT NULL,
  sort_order integer NOT NULL
);

CREATE TABLE IF NOT EXISTS lessons (
  id text PRIMARY KEY,
  unit_id text NOT NULL REFERENCES units(id) ON DELETE CASCADE,
  title text NOT NULL,
  objective text NOT NULL,
  summary text NOT NULL,
  note text,
  sort_order integer NOT NULL
);

CREATE TABLE IF NOT EXISTS words (
  id text PRIMARY KEY,
  lesson_id text NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
  english text NOT NULL,
  french text NOT NULL,
  pronunciation text,
  example text,
  example_fr text
);

CREATE TABLE IF NOT EXISTS dialogues (
  id text PRIMARY KEY,
  lesson_id text NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
  speaker text NOT NULL,
  english text NOT NULL,
  french text NOT NULL,
  sort_order integer NOT NULL
);

CREATE TABLE IF NOT EXISTS exercises (
  id text PRIMARY KEY,
  lesson_id text NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
  type text NOT NULL,
  prompt text NOT NULL,
  payload jsonb NOT NULL DEFAULT '{}'::jsonb,
  explanation text,
  sort_order integer NOT NULL
);

CREATE TABLE IF NOT EXISTS dictation_sentences (
  id text PRIMARY KEY,
  level_id text NOT NULL REFERENCES levels(id) ON DELETE CASCADE,
  sentence text NOT NULL,
  hint text
);

CREATE TABLE IF NOT EXISTS songs (
  id text PRIMARY KEY,
  level_id text NOT NULL REFERENCES levels(id) ON DELETE CASCADE,
  title text NOT NULL,
  artist text NOT NULL,
  goal text NOT NULL,
  embed_ref text
);

-- Tracking tables (single-tenant, no auth per cahier des charges §12)
CREATE TABLE IF NOT EXISTS learner_profiles (
  id text PRIMARY KEY,
  first_name text NOT NULL DEFAULT '',
  level_id text NOT NULL DEFAULT 'a1',
  daily_minutes integer NOT NULL DEFAULT 10,
  theme text NOT NULL DEFAULT 'light',
  voice_name text,
  onboarding_done boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS lesson_results (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  profile_id text NOT NULL REFERENCES learner_profiles(id) ON DELETE CASCADE,
  lesson_id text NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
  completed_at timestamptz NOT NULL DEFAULT now(),
  xp integer NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS word_review (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  profile_id text NOT NULL REFERENCES learner_profiles(id) ON DELETE CASCADE,
  word_id text NOT NULL REFERENCES words(id) ON DELETE CASCADE,
  mastery integer NOT NULL DEFAULT 0,
  next_review date NOT NULL DEFAULT CURRENT_DATE,
  answer_count integer NOT NULL DEFAULT 0,
  correct_count integer NOT NULL DEFAULT 0,
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (profile_id, word_id)
);

CREATE TABLE IF NOT EXISTS learning_sessions (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  profile_id text NOT NULL REFERENCES learner_profiles(id) ON DELETE CASCADE,
  day date NOT NULL DEFAULT CURRENT_DATE,
  duration_seconds integer NOT NULL DEFAULT 0,
  correct integer NOT NULL DEFAULT 0,
  mistakes integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS activity_attempts (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  profile_id text NOT NULL REFERENCES learner_profiles(id) ON DELETE CASCADE,
  activity text NOT NULL,
  item_id text NOT NULL,
  score integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- RLS
ALTER TABLE levels ENABLE ROW LEVEL SECURITY;
ALTER TABLE units ENABLE ROW LEVEL SECURITY;
ALTER TABLE lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE words ENABLE ROW LEVEL SECURITY;
ALTER TABLE dialogues ENABLE ROW LEVEL SECURITY;
ALTER TABLE exercises ENABLE ROW LEVEL SECURITY;
ALTER TABLE dictation_sentences ENABLE ROW LEVEL SECURITY;
ALTER TABLE songs ENABLE ROW LEVEL SECURITY;
ALTER TABLE learner_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE lesson_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE word_review ENABLE ROW LEVEL SECURITY;
ALTER TABLE learning_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE activity_attempts ENABLE ROW LEVEL SECURITY;

-- Content is intentionally public/shared: any learner can read the catalogue.
DROP POLICY IF EXISTS "content_select" ON levels;
CREATE POLICY "content_select" ON levels FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "content_select" ON units;
CREATE POLICY "content_select" ON units FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "content_select" ON lessons;
CREATE POLICY "content_select" ON lessons FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "content_select" ON words;
CREATE POLICY "content_select" ON words FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "content_select" ON dialogues;
CREATE POLICY "content_select" ON dialogues FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "content_select" ON exercises;
CREATE POLICY "content_select" ON exercises FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "content_select" ON dictation_sentences;
CREATE POLICY "content_select" ON dictation_sentences FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "content_select" ON songs;
CREATE POLICY "content_select" ON songs FOR SELECT TO anon, authenticated USING (true);

-- Tracking is single-tenant without sign-in (documented: intentionally shared).
DROP POLICY IF EXISTS "tracking_select" ON learner_profiles;
CREATE POLICY "tracking_select" ON learner_profiles FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "tracking_insert" ON learner_profiles;
CREATE POLICY "tracking_insert" ON learner_profiles FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "tracking_update" ON learner_profiles;
CREATE POLICY "tracking_update" ON learner_profiles FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "tracking_delete" ON learner_profiles;
CREATE POLICY "tracking_delete" ON learner_profiles FOR DELETE TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "tracking_select" ON lesson_results;
CREATE POLICY "tracking_select" ON lesson_results FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "tracking_insert" ON lesson_results;
CREATE POLICY "tracking_insert" ON lesson_results FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "tracking_update" ON lesson_results;
CREATE POLICY "tracking_update" ON lesson_results FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "tracking_delete" ON lesson_results;
CREATE POLICY "tracking_delete" ON lesson_results FOR DELETE TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "tracking_select" ON word_review;
CREATE POLICY "tracking_select" ON word_review FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "tracking_insert" ON word_review;
CREATE POLICY "tracking_insert" ON word_review FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "tracking_update" ON word_review;
CREATE POLICY "tracking_update" ON word_review FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "tracking_delete" ON word_review;
CREATE POLICY "tracking_delete" ON word_review FOR DELETE TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "tracking_select" ON learning_sessions;
CREATE POLICY "tracking_select" ON learning_sessions FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "tracking_insert" ON learning_sessions;
CREATE POLICY "tracking_insert" ON learning_sessions FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "tracking_update" ON learning_sessions;
CREATE POLICY "tracking_update" ON learning_sessions FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "tracking_delete" ON learning_sessions;
CREATE POLICY "tracking_delete" ON learning_sessions FOR DELETE TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "tracking_select" ON activity_attempts;
CREATE POLICY "tracking_select" ON activity_attempts FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "tracking_insert" ON activity_attempts;
CREATE POLICY "tracking_insert" ON activity_attempts FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "tracking_update" ON activity_attempts;
CREATE POLICY "tracking_update" ON activity_attempts FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "tracking_delete" ON activity_attempts;
CREATE POLICY "tracking_delete" ON activity_attempts FOR DELETE TO anon, authenticated USING (true);

GRANT SELECT ON levels, units, lessons, words, dialogues, exercises, dictation_sentences, songs TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON learner_profiles, lesson_results, word_review, learning_sessions, activity_attempts TO anon, authenticated;