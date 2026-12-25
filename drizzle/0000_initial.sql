CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE TABLE reports (id uuid PRIMARY KEY DEFAULT gen_random_uuid(),slug text UNIQUE NOT NULL,email text,company text,input jsonb NOT NULL,result jsonb NOT NULL,created_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE workload_lines (id uuid PRIMARY KEY DEFAULT gen_random_uuid(),report_id uuid NOT NULL REFERENCES reports(id) ON DELETE CASCADE,position integer NOT NULL,payload jsonb NOT NULL);
CREATE TABLE leads (id uuid PRIMARY KEY DEFAULT gen_random_uuid(),report_id uuid REFERENCES reports(id) ON DELETE SET NULL,email text NOT NULL,company text,role text,spend_band text,ip_hash text NOT NULL,created_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE llm_spend_daily (day text PRIMARY KEY,spend_usd numeric(10,6) NOT NULL DEFAULT 0,calls integer NOT NULL DEFAULT 0,updated_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE rate_limits (key text NOT NULL,window_start timestamptz NOT NULL,count integer NOT NULL DEFAULT 1,PRIMARY KEY(key,window_start));
CREATE UNIQUE INDEX rate_lookup ON rate_limits(key,window_start);
