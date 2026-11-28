-- ESCALAS SAO BENTO — plano de limpeza do banco oficial (NAO EXECUTAR ANTES DE 2026-12-28 17:24 BRT).
-- Executar somente APOS remover e verificar as contas no Neon Auth pelo conector oficial,
-- confirmar isolamento de TODAS as branches de backup do projeto e assegurar permissao.
-- Preserva schemas, rotinas e catalogos tecnicos para possivel reutilizacao.
-- NAO limpa as contas de neon_auth e NAO limpa backups de outras branches.
DO $retirement$
DECLARE
  v_branch text;
  v_tables text;
BEGIN
  IF clock_timestamp() < timestamptz '2026-12-28 17:24:00-03' THEN
    RAISE EXCEPTION 'Prazo de limpeza ainda nao atingido';
  END IF;
  IF current_database() <> 'coroinhas' THEN
    RAISE EXCEPTION 'Banco incorreto';
  END IF;
  SELECT branch_id INTO v_branch FROM migration_private.environment WHERE id IS TRUE;
  IF v_branch IS DISTINCT FROM 'br-rough-hill-bcj6lzt1' THEN
    RAISE EXCEPTION 'Branch nao e a producao autorizada';
  END IF;
  SELECT string_agg(format('%I.%I', schemaname, tablename), ', ' ORDER BY schemaname, tablename)
  INTO v_tables
  FROM pg_tables
  WHERE schemaname IN ('public','migration_private')
    AND NOT (
      (schemaname = 'public' AND tablename IN ('permission_catalog','automation_catalog','service_settings'))
      OR
      (schemaname = 'migration_private' AND tablename IN ('environment','push_runtime'))
    );
  IF v_tables IS NULL THEN
    RAISE EXCEPTION 'Nenhuma tabela encontrada; abortando por seguranca';
  END IF;
  EXECUTE 'TRUNCATE TABLE ' || v_tables || ' RESTART IDENTITY CASCADE';
END
$retirement$;

-- Depois: verificar contagens das tabelas, registros de auth excluidos e backups;
-- documentar eventuais dados residuais e nao declarar "DELETE TUDO" sem verificacao.
