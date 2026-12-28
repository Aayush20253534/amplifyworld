-- Apply once to the AmplifyWorld database, not any other Neon project.
-- Dedicated contact tables do not modify the existing CMS migration schema.
CREATE TABLE IF NOT EXISTS public.contact_inquiries (
  id uuid PRIMARY KEY,
  request_hash char(64) NOT NULL,
  name varchar(100) NOT NULL,
  email varchar(254) NOT NULL,
  phone varchar(40),
  company varchar(150),
  service varchar(100) NOT NULL,
  message varchar(5000) NOT NULL,
  notification_status varchar(10) NOT NULL DEFAULT 'pending'
    CHECK (notification_status IN ('pending', 'sending', 'failed', 'sent')),
  attempts integer NOT NULL DEFAULT 0 CHECK (attempts BETWEEN 0 AND 5),
  lease_until timestamptz,
  notified_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS contact_inquiries_delivery_idx ON public.contact_inquiries(notification_status, created_at);
CREATE TABLE IF NOT EXISTS public.contact_rate_limits (
  bucket char(64) PRIMARY KEY,
  hits integer NOT NULL CHECK (hits > 0),
  expires_at timestamptz NOT NULL
);
CREATE INDEX IF NOT EXISTS contact_rate_limits_expires_idx ON public.contact_rate_limits(expires_at);
REVOKE ALL ON public.contact_inquiries, public.contact_rate_limits FROM PUBLIC;
