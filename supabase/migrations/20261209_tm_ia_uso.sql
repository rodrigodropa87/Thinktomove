-- Uso da IA do "Conte sua mão" (limite por dia e controle de custo)
create table if not exists public.tm_ia_uso (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  tokens_in int not null default 0,
  tokens_out int not null default 0,
  criado_em timestamptz not null default now()
);
create index if not exists tm_ia_uso_user_data on public.tm_ia_uso (user_id, criado_em desc);
alter table public.tm_ia_uso enable row level security;
-- sem políticas: só a função do servidor (service role) lê e grava

-- Cobrança: 1ª mão grátis, plano Total/super à vontade, depois R$ 0,30 em TM Money (aplicada como tm_mao_ia_cobranca)
