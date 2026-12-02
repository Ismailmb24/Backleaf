-- BOOKS RLS POLICIES

CREATE POLICY books_select_authenticated
ON public.books
FOR SELECT
TO authenticated
USING (true);

CREATE POLICY books_insert_authenticated
ON public.books
FOR INSERT
TO authenticated
WITH CHECK (true);

CREATE POLICY books_update_authenticated
ON public.books
FOR UPDATE
TO authenticated
USING (true)
WITH CHECK (true);
