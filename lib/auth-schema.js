export const authSchemaStatements = [
  `
    create table if not exists astro_va_users (
      id text primary key,
      email text not null unique,
      password_hash text,
      auth_provider text not null default 'email',
      google_sub text unique,
      name text,
      birth_date date,
      birth_time text,
      birth_place text,
      preferred_locale text not null default 'tr',
      created_at timestamptz not null default now(),
      updated_at timestamptz not null default now()
    );
  `,
  "alter table astro_va_users add column if not exists id text;",
  "alter table astro_va_users add column if not exists email text;",
  "alter table astro_va_users add column if not exists password_hash text;",
  "alter table astro_va_users add column if not exists auth_provider text;",
  "alter table astro_va_users add column if not exists google_sub text;",
  "alter table astro_va_users add column if not exists name text;",
  "alter table astro_va_users add column if not exists birth_date date;",
  "alter table astro_va_users add column if not exists birth_time text;",
  "alter table astro_va_users add column if not exists birth_place text;",
  "alter table astro_va_users add column if not exists preferred_locale text;",
  "alter table astro_va_users add column if not exists created_at timestamptz;",
  "alter table astro_va_users add column if not exists updated_at timestamptz;",
  "alter table astro_va_users alter column auth_provider set default 'email';",
  "alter table astro_va_users alter column preferred_locale set default 'tr';",
  "alter table astro_va_users alter column created_at set default now();",
  "alter table astro_va_users alter column updated_at set default now();",
  "update astro_va_users set auth_provider = 'email' where auth_provider is null;",
  "update astro_va_users set preferred_locale = 'tr' where preferred_locale is null;",
  "update astro_va_users set created_at = now() where created_at is null;",
  "update astro_va_users set updated_at = now() where updated_at is null;",
  "alter table astro_va_users alter column email set not null;",
  "alter table astro_va_users alter column auth_provider set not null;",
  "alter table astro_va_users alter column preferred_locale set not null;",
  "alter table astro_va_users alter column created_at set not null;",
  "alter table astro_va_users alter column updated_at set not null;",
  `
    do $$
    begin
      if not exists (
        select 1
        from pg_constraint
        where conrelid = 'astro_va_users'::regclass
          and contype = 'p'
      ) then
        alter table astro_va_users add constraint astro_va_users_pkey primary key (id);
      end if;
    end $$;
  `,
  `
    create unique index if not exists astro_va_users_email_unique_idx
    on astro_va_users (lower(email));
  `,
  `
    create unique index if not exists astro_va_users_google_sub_unique_idx
    on astro_va_users (google_sub)
    where google_sub is not null;
  `,
];
