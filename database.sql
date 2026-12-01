-- SQL para criar tabelas no Supabase

-- Testemunhos
create table if not exists testimonios (
  id uuid default gen_random_uuid() primary key,
  nome text not null,
  mensagem text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Avisos
create table if not exists avisos (
  id uuid default gen_random_uuid() primary key,
  titulo text not null,
  conteudo text not null,
  data_evento timestamp with time zone,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Eventos (Agenda)
create table if not exists eventos (
  id uuid default gen_random_uuid() primary key,
  titulo text not null,
  descricao text,
  data_evento timestamp with time zone not null,
  local text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Devocionais
create table if not exists devotionals (
  id uuid default gen_random_uuid() primary key,
  titulo text not null,
  texto text not null,
  referencia text,
  data_postagem date not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);
