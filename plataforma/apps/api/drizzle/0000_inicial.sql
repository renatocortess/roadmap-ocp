CREATE TYPE "public"."area_modulo" AS ENUM('base', 'fontes', 'integracao', 'aplicacoes', 'visualizacao', 'ia', 'projeto');--> statement-breakpoint
CREATE TYPE "public"."idioma_video" AS ENUM('pt', 'en', 'es');--> statement-breakpoint
CREATE TYPE "public"."nivel_aula" AS ENUM('basico', 'intermediario', 'avancado');--> statement-breakpoint
CREATE TYPE "public"."perfil_usuario" AS ENUM('aluno', 'admin');--> statement-breakpoint
CREATE TYPE "public"."situacao_progresso" AS ENUM('em_andamento', 'concluida');--> statement-breakpoint
CREATE TYPE "public"."situacao_usuario" AS ENUM('pendente', 'ativo', 'inativo');--> statement-breakpoint
CREATE TYPE "public"."tipo_aula" AS ENUM('aula', 'projeto');--> statement-breakpoint
CREATE TYPE "public"."tipo_exercicio" AS ENUM('quiz', 'pratico');--> statement-breakpoint
CREATE TYPE "public"."tipo_referencia" AS ENUM('documentacao', 'curso', 'ferramenta', 'artigo');--> statement-breakpoint
CREATE TABLE "aulas" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"trilha_id" uuid NOT NULL,
	"modulo_id" uuid NOT NULL,
	"slug" text NOT NULL,
	"titulo" text NOT NULL,
	"resumo" text NOT NULL,
	"nivel" "nivel_aula" NOT NULL,
	"tipo" "tipo_aula" DEFAULT 'aula' NOT NULL,
	"duracao_min" integer NOT NULL,
	"objetivos" text[] DEFAULT '{}' NOT NULL,
	"conteudo" text DEFAULT '' NOT NULL,
	"ordem" integer NOT NULL,
	"publicada" boolean DEFAULT false NOT NULL,
	"criado_em" timestamp with time zone DEFAULT now() NOT NULL,
	"atualizado_em" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "aulas_modulo_slug_unico" UNIQUE("modulo_id","slug")
);
--> statement-breakpoint
CREATE TABLE "configuracoes" (
	"chave" text PRIMARY KEY NOT NULL,
	"valor" jsonb NOT NULL,
	"atualizado_em" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "exercicios" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"aula_id" uuid NOT NULL,
	"tipo" "tipo_exercicio" NOT NULL,
	"enunciado" text NOT NULL,
	"opcoes" jsonb,
	"solucao" text,
	"ordem" integer NOT NULL,
	CONSTRAINT "exercicios_campos_do_tipo" CHECK (("exercicios"."tipo" = 'quiz' and "exercicios"."opcoes" is not null) or ("exercicios"."tipo" = 'pratico' and "exercicios"."solucao" is not null))
);
--> statement-breakpoint
CREATE TABLE "limites" (
	"chave" text PRIMARY KEY NOT NULL,
	"contagem" integer DEFAULT 0 NOT NULL,
	"reinicia_em" timestamp with time zone NOT NULL
);
--> statement-breakpoint
CREATE TABLE "modulos" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"slug" text NOT NULL,
	"titulo" text NOT NULL,
	"sigla" text NOT NULL,
	"subtitulo" text NOT NULL,
	"descricao" text NOT NULL,
	"area" "area_modulo" NOT NULL,
	"periodo" text DEFAULT '' NOT NULL,
	"certificacao" text DEFAULT '' NOT NULL,
	"conecta_com" text[] DEFAULT '{}' NOT NULL,
	"termos_pesquisa" text[] DEFAULT '{}' NOT NULL,
	"ordem" integer NOT NULL,
	"publicado" boolean DEFAULT false NOT NULL,
	"criado_em" timestamp with time zone DEFAULT now() NOT NULL,
	"atualizado_em" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "modulos_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "progresso" (
	"usuario_id" uuid NOT NULL,
	"aula_id" uuid NOT NULL,
	"situacao" "situacao_progresso" DEFAULT 'em_andamento' NOT NULL,
	"iniciada_em" timestamp with time zone DEFAULT now() NOT NULL,
	"ultimo_acesso_em" timestamp with time zone DEFAULT now() NOT NULL,
	"concluida_em" timestamp with time zone,
	CONSTRAINT "progresso_usuario_id_aula_id_pk" PRIMARY KEY("usuario_id","aula_id"),
	CONSTRAINT "progresso_conclusao_coerente" CHECK (("progresso"."situacao" = 'concluida') = ("progresso"."concluida_em" is not null))
);
--> statement-breakpoint
CREATE TABLE "referencias" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"aula_id" uuid NOT NULL,
	"titulo" text NOT NULL,
	"url" text NOT NULL,
	"descricao" text NOT NULL,
	"tipo" "tipo_referencia" NOT NULL,
	"ordem" integer NOT NULL,
	"verificado_em" date
);
--> statement-breakpoint
CREATE TABLE "respostas" (
	"usuario_id" uuid NOT NULL,
	"exercicio_id" uuid NOT NULL,
	"opcao" integer NOT NULL,
	"correta" boolean NOT NULL,
	"tentativas" integer DEFAULT 1 NOT NULL,
	"respondida_em" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "respostas_usuario_id_exercicio_id_pk" PRIMARY KEY("usuario_id","exercicio_id")
);
--> statement-breakpoint
CREATE TABLE "sessoes" (
	"token_hash" text PRIMARY KEY NOT NULL,
	"usuario_id" uuid NOT NULL,
	"criada_em" timestamp with time zone DEFAULT now() NOT NULL,
	"expira_em" timestamp with time zone NOT NULL
);
--> statement-breakpoint
CREATE TABLE "trilhas" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"modulo_id" uuid NOT NULL,
	"titulo" text NOT NULL,
	"descricao" text NOT NULL,
	"ordem" integer NOT NULL,
	"publicada" boolean DEFAULT true NOT NULL,
	"criado_em" timestamp with time zone DEFAULT now() NOT NULL,
	"atualizado_em" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "trilhas_id_modulo_unico" UNIQUE("id","modulo_id")
);
--> statement-breakpoint
CREATE TABLE "usuarios" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"nome" text NOT NULL,
	"email" text NOT NULL,
	"senha_hash" text NOT NULL,
	"perfil" "perfil_usuario" DEFAULT 'aluno' NOT NULL,
	"situacao" "situacao_usuario" DEFAULT 'pendente' NOT NULL,
	"senha_provisoria" boolean DEFAULT false NOT NULL,
	"ultimo_acesso_em" timestamp with time zone,
	"criado_em" timestamp with time zone DEFAULT now() NOT NULL,
	"atualizado_em" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "usuarios_email_unique" UNIQUE("email"),
	CONSTRAINT "usuarios_email_minusculo" CHECK ("usuarios"."email" = lower("usuarios"."email"))
);
--> statement-breakpoint
CREATE TABLE "videos" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"aula_id" uuid NOT NULL,
	"youtube_id" text NOT NULL,
	"titulo" text NOT NULL,
	"canal" text NOT NULL,
	"idioma" "idioma_video" NOT NULL,
	"duracao_seg" integer,
	"descricao" text NOT NULL,
	"ordem" integer NOT NULL,
	"verificado_em" date
);
--> statement-breakpoint
ALTER TABLE "aulas" ADD CONSTRAINT "aulas_trilha_modulo_fk" FOREIGN KEY ("trilha_id","modulo_id") REFERENCES "public"."trilhas"("id","modulo_id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "exercicios" ADD CONSTRAINT "exercicios_aula_id_aulas_id_fk" FOREIGN KEY ("aula_id") REFERENCES "public"."aulas"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "progresso" ADD CONSTRAINT "progresso_usuario_id_usuarios_id_fk" FOREIGN KEY ("usuario_id") REFERENCES "public"."usuarios"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "progresso" ADD CONSTRAINT "progresso_aula_id_aulas_id_fk" FOREIGN KEY ("aula_id") REFERENCES "public"."aulas"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "referencias" ADD CONSTRAINT "referencias_aula_id_aulas_id_fk" FOREIGN KEY ("aula_id") REFERENCES "public"."aulas"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "respostas" ADD CONSTRAINT "respostas_usuario_id_usuarios_id_fk" FOREIGN KEY ("usuario_id") REFERENCES "public"."usuarios"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "respostas" ADD CONSTRAINT "respostas_exercicio_id_exercicios_id_fk" FOREIGN KEY ("exercicio_id") REFERENCES "public"."exercicios"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "sessoes" ADD CONSTRAINT "sessoes_usuario_id_usuarios_id_fk" FOREIGN KEY ("usuario_id") REFERENCES "public"."usuarios"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "trilhas" ADD CONSTRAINT "trilhas_modulo_id_modulos_id_fk" FOREIGN KEY ("modulo_id") REFERENCES "public"."modulos"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "videos" ADD CONSTRAINT "videos_aula_id_aulas_id_fk" FOREIGN KEY ("aula_id") REFERENCES "public"."aulas"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "aulas_trilha_idx" ON "aulas" USING btree ("trilha_id","ordem");--> statement-breakpoint
CREATE INDEX "exercicios_aula_idx" ON "exercicios" USING btree ("aula_id","ordem");--> statement-breakpoint
CREATE INDEX "modulos_ordem_idx" ON "modulos" USING btree ("ordem");--> statement-breakpoint
CREATE INDEX "progresso_aula_idx" ON "progresso" USING btree ("aula_id");--> statement-breakpoint
CREATE INDEX "progresso_concluida_idx" ON "progresso" USING btree ("usuario_id","concluida_em");--> statement-breakpoint
CREATE INDEX "referencias_aula_idx" ON "referencias" USING btree ("aula_id","ordem");--> statement-breakpoint
CREATE INDEX "respostas_exercicio_idx" ON "respostas" USING btree ("exercicio_id");--> statement-breakpoint
CREATE INDEX "sessoes_usuario_idx" ON "sessoes" USING btree ("usuario_id");--> statement-breakpoint
CREATE INDEX "sessoes_expira_idx" ON "sessoes" USING btree ("expira_em");--> statement-breakpoint
CREATE INDEX "trilhas_modulo_idx" ON "trilhas" USING btree ("modulo_id","ordem");--> statement-breakpoint
CREATE INDEX "videos_aula_idx" ON "videos" USING btree ("aula_id","ordem");