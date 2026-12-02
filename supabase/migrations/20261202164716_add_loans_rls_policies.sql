-- LOANS RLS POLICIES

CREATE POLICY loans_select_authenticated
ON public.loans
FOR SELECT
TO authenticated
USING (true);

CREATE POLICY loans_insert_authenticated
ON public.loans
FOR INSERT
TO authenticated
WITH CHECK (true);

CREATE POLICY loans_update_authenticated
ON public.loans
FOR UPDATE
TO authenticated
USING (true)
WITH CHECK (true);
