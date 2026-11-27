
-- =========================================
-- 1. LIBRARY SETTINGS
-- =========================================

CREATE TABLE public.library_settings (
    id boolean PRIMARY KEY DEFAULT true
        CHECK (id = true),

    owner_id uuid NOT NULL UNIQUE
        REFERENCES auth.users(id)
        ON DELETE CASCADE
);


-- =========================================
-- 2. BOOKS
-- =========================================

CREATE TABLE public.books (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),

    title text NOT NULL,
    author text NOT NULL,

    isbn text UNIQUE,
    category text,

    total_copies integer NOT NULL DEFAULT 1
        CHECK (total_copies >= 0),

    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now()
);


-- =========================================
-- 3. MEMBERS
-- =========================================

CREATE TABLE public.members (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),

    full_name text NOT NULL,

    email text UNIQUE,
    phone text UNIQUE,

    CONSTRAINT members_contact_required
        CHECK (
            email IS NOT NULL OR phone IS NOT NULL
        ),

    CONSTRAINT members_email_not_blank
        CHECK (email IS NULL OR btrim(email) <> ''),

    CONSTRAINT members_phone_not_blank
        CHECK (phone IS NULL OR btrim(phone) <> ''),

    created_at timestamptz NOT NULL DEFAULT now()
);


-- =========================================
-- 4. LOANS
-- =========================================

CREATE TABLE public.loans (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),

    book_id uuid NOT NULL
        REFERENCES public.books(id)
        ON DELETE RESTRICT,

    member_id uuid NOT NULL
        REFERENCES public.members(id)
        ON DELETE RESTRICT,

    borrowed_at timestamptz NOT NULL DEFAULT now(),
    due_at timestamptz NOT NULL,
    returned_at timestamptz,

    CONSTRAINT loans_due_date_valid
        CHECK (due_at > borrowed_at),

    CONSTRAINT loans_return_date_valid
        CHECK (
            returned_at IS NULL
            OR returned_at >= borrowed_at
        )
);


-- =========================================
-- 5. INDEXES
-- =========================================

CREATE INDEX loans_book_id_idx
    ON public.loans(book_id);

CREATE INDEX loans_member_id_idx
    ON public.loans(member_id);

CREATE INDEX loans_active_book_id_idx
    ON public.loans(book_id)
    WHERE returned_at IS NULL;


-- =========================================
-- 6. ENABLE ROW LEVEL SECURITY
-- =========================================

ALTER TABLE public.library_settings
    ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.books
    ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.members
    ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.loans
    ENABLE ROW LEVEL SECURITY;
