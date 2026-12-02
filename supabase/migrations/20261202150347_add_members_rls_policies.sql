-- MEMBERS RLS POLICIES

CREATE POLICY members_select_authenticated
ON public.members
FOR SELECT
TO authenticated
USING (true);

CREATE POLICY members_insert_authenticated
ON public.members
FOR INSERT
TO authenticated
WITH CHECK (true);

CREATE POLICY members_update_authenticated
ON public.members
FOR UPDATE
TO authenticated
USING (true)
WITH CHECK (true);
