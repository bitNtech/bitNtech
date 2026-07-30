CREATE TABLE public.build_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  contact_name text NOT NULL,
  contact_email text NOT NULL,
  company text NOT NULL DEFAULT '',
  role text NOT NULL DEFAULT '',
  phone text NOT NULL DEFAULT '',
  domain text NOT NULL,
  project_title text NOT NULL DEFAULT '',
  summary text NOT NULL DEFAULT '',
  answers jsonb NOT NULL DEFAULT '{}'::jsonb,
  budget text NOT NULL DEFAULT '',
  timeline text NOT NULL DEFAULT '',
  urgency text NOT NULL DEFAULT '',
  status text NOT NULL DEFAULT 'new',
  admin_notes text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT INSERT ON public.build_requests TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.build_requests TO authenticated;
GRANT ALL ON public.build_requests TO service_role;

ALTER TABLE public.build_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit a build request"
  ON public.build_requests FOR INSERT TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Admins can view build requests"
  ON public.build_requests FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update build requests"
  ON public.build_requests FOR UPDATE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete build requests"
  ON public.build_requests FOR DELETE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE TRIGGER build_requests_updated_at
  BEFORE UPDATE ON public.build_requests
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE INDEX build_requests_created_at_idx ON public.build_requests (created_at DESC);