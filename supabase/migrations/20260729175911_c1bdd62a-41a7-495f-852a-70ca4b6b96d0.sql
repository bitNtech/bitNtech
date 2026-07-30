
DROP FUNCTION IF EXISTS public.get_team_members();
REVOKE ALL ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.has_role(uuid, app_role) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, app_role) TO authenticated;

DROP POLICY IF EXISTS "Bugs viewable by authenticated" ON public.bugs;
CREATE POLICY "Bugs viewable by participants" ON public.bugs FOR SELECT TO authenticated
USING (auth.uid() = reporter_id OR auth.uid() = assignee_id OR public.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS "Comments viewable by authenticated" ON public.comments;
CREATE POLICY "Comments viewable by bug participants" ON public.comments FOR SELECT TO authenticated
USING (auth.uid() = user_id OR EXISTS (SELECT 1 FROM public.bugs b WHERE b.id = comments.bug_id AND (b.reporter_id = auth.uid() OR b.assignee_id = auth.uid())) OR public.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS "Attachments viewable by authenticated" ON public.attachments;
CREATE POLICY "Attachments viewable by bug participants" ON public.attachments FOR SELECT TO authenticated
USING (auth.uid() = user_id OR EXISTS (SELECT 1 FROM public.bugs b WHERE b.id = attachments.bug_id AND (b.reporter_id = auth.uid() OR b.assignee_id = auth.uid())) OR public.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS "Activity viewable by authenticated" ON public.activity_log;
CREATE POLICY "Activity viewable by bug participants" ON public.activity_log FOR SELECT TO authenticated
USING (auth.uid() = user_id OR EXISTS (SELECT 1 FROM public.bugs b WHERE b.id = activity_log.bug_id AND (b.reporter_id = auth.uid() OR b.assignee_id = auth.uid())) OR public.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS "Projects viewable by authenticated" ON public.projects;
CREATE POLICY "Projects viewable by admins" ON public.projects FOR SELECT TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS "Profiles viewable by authenticated users" ON public.profiles;
CREATE POLICY "Users can view own profile" ON public.profiles FOR SELECT TO authenticated
USING (auth.uid() = user_id OR public.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS "Company settings viewable by authenticated" ON public.company_settings;
DROP POLICY IF EXISTS "Owner can view company settings" ON public.company_settings;
CREATE POLICY "Owner can view company settings" ON public.company_settings FOR SELECT TO authenticated
USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Anyone can view avatars" ON storage.objects;
CREATE POLICY "Users can view own avatar" ON storage.objects FOR SELECT TO authenticated
USING (bucket_id = 'avatars' AND (storage.foldername(name))[1] = auth.uid()::text);

DROP POLICY IF EXISTS "Authenticated can view bug attachments" ON storage.objects;
CREATE POLICY "Owners can view bug attachments" ON storage.objects FOR SELECT TO authenticated
USING (bucket_id = 'bug-attachments' AND ((storage.foldername(name))[1] = auth.uid()::text OR public.has_role(auth.uid(), 'admin')));

DROP POLICY IF EXISTS "Authenticated can upload bug attachments" ON storage.objects;
CREATE POLICY "Owners can upload bug attachments" ON storage.objects FOR INSERT TO authenticated
WITH CHECK (bucket_id = 'bug-attachments' AND (storage.foldername(name))[1] = auth.uid()::text);
