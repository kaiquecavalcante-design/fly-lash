# Fly Lash

> Website para estúdio de extensão de cílios — agendamento online, gestão de horários, portfólio, depoimentos e contato por WhatsApp.

**Projeto de Extensão em Desenvolvimento de Sistemas — Turma 86 - VP — UNINOVE**
Professor: Luis Carlos dos Santos Junior

**Repositório:** https://github.com/kaiquecavalcante-design/fly-lash

## 🎯 Problema

Em muitos estúdios de extensão de cílios, o agendamento e a comunicação com as clientes ainda são feitos de forma manual, por mensagens em aplicativos. Isso gera conflitos de horário, informações perdidas e desorganização na rotina do estúdio.

## 💡 Solução

O Fly Lash é um site que divulga os serviços do estúdio, permite o agendamento online, organiza os horários disponíveis, exibe o portfólio e depoimentos de clientes e centraliza o contato por WhatsApp. É a melhoria de um projeto anterior de site para estúdio de cílios (Opção B do guia da disciplina: melhoria de projeto existente).

**Serviços exibidos no site:**

| Serviço | Preço |
| --- | --- |
| Clássico | R$ 120 |
| Volume Russo | R$ 150 |
| Mega Volume | R$ 180 |

O site informa ainda: especialistas desde 2024, mais de 1.200 atendimentos e localização em Vila Prudente — São Paulo/SP.

## 👥 Equipe

| Nome | RA | Papel |
| --- | --- | --- |
| Kaique Cavalcante de Santana | 3024105041 | Gerente |
| Leandro Kayan Quadra Souza | 3024104675 | Analista de Segurança |

GitHub: Kaique — `kaiquecavalcante-design` · Leandro — `leandrokayan-dot` (colaborador com acesso de escrita).

## 🛠️ Tecnologias

- **Frontend:** HTML5, CSS3 e JavaScript (responsivo, sem framework)
- **Backend:** Node.js com Express (porta 3000)
- **Banco de dados:** Prisma com SQLite (`database.db`, gerado pelo Prisma)
- **Outras:** CORS, dotenv

## 📁 Estrutura de pastas

```text
fly-lash/
├── index.html                  # Página principal (Início, Sobre, Serviços, Portfólio, Depoimentos, Contato)
├── style.css
├── script.js
├── img/
│   ├── img1.PNG
│   ├── img2.PNG
│   ├── img3.PNG
│   ├── img4.PNG
│   └── img5.PNG                # Imagens ilustrativas do portfólio
├── backend/
│   ├── package.json            # flylash-backend — Express 4, Prisma 6, CORS, dotenv
│   ├── prisma/
│   │   └── schema.prisma       # Modelos: Service, Appointment, Message, Testimonial
│   └── src/
│       ├── server.js           # Express, porta 3000, rotas /services, /appointments, /messages, /testimonials
│       ├── controllers/
│       │   ├── services.controller.js
│       │   ├── appointments.controller.js
│       │   ├── messages.controller.js
│       │   └── testimonials.controller.js
│       ├── routes/
│       │   ├── services.routes.js
│       │   ├── appointments.routes.js
│       │   ├── messages.routes.js
│       │   └── testimonials.routes.js
│       └── banco_de_dados/
│           └── prisma.js       # Instância do PrismaClient
└── docs/
    └── RESUMO-DO-PROJETO.md    # Resumo final para o Formulário do Projeto
```

**Origem dos arquivos:** pasta `fly-lash-site-main` do Drive do projeto (Projeto Grupo 6). O arquivo `fly-lash-agendamento.zip` do Drive contém exatamente os mesmos arquivos do site (mesmos nomes e tamanhos) e, por isso, não foi incluído como arquivo separado neste repositório. O vídeo `.mov` da pasta do Drive não faz parte do código e também não foi incluído.

## 🚀 Como executar

### Frontend (site)

Abra o arquivo `index.html` no navegador, ou sirva a pasta raiz com um servidor estático. Não há etapa de build no frontend.

### Backend (API)

Pré-requisitos: Node.js e npm instalados.

```bash
cd backend
npm install
npx prisma generate
npx prisma db push
npm start
```

O servidor sobe em `http://localhost:3000`.

## 🔌 Rotas da API

Base: `http://localhost:3000`

| Método | Rota | Descrição |
| --- | --- | --- |
| GET | `/services` | Lista os serviços |
| GET | `/testimonials` | Lista os depoimentos |
| GET | `/appointments` | Lista os agendamentos |
| POST | `/appointments` | Cria um agendamento |
| GET | `/messages` | Lista as mensagens |
| POST | `/messages` | Cria uma mensagem |

## 🗄️ Modelos (Prisma / SQLite)

- **Service** — `id`, `name`, `description`, `price`
- **Appointment** — `id`, `name`, `phone`, `service`, `date`, `createdAt`
- **Message** — `id`, `name`, `phone`, `message`, `createdAt`
- **Testimonial** — `id`, `author`, `content`, `rating`

A modelagem segue a disciplina de Modelagem e Desenvolvimento Orientado a Objetos: cada modelo corresponde a uma entidade do problema real, com atributos e responsabilidades próprios. Os quatro pilares da POO orientam o desenho — encapsulamento (dados protegidos e acessados por métodos/controladores), herança e polimorfismo (reaproveitamento e comportamento por rota/controlador) e abstração (a API esconde a complexidade do banco atrás das rotas). Referência da disciplina: https://github.com/luiscarlosjunior/aulas-graduacao/tree/master/02-programacao/java/03-POO

## ✅ Correções aplicadas (22:50, 07/12/2026)

O código original do Drive foi corrigido nesta entrega, sem mudar a ideia do projeto:

1. **Import do Prisma corrigido:** os 4 controladores agora importam `../banco_de_dados/prisma`, que é onde o cliente Prisma realmente está. Antes importavam `../database/prisma`, e o backend não subia.
2. **Mensagens corrigidas:** `messages.controller.js` agora cria e lista `Message` (`name`, `phone`, `message`), e não mais `Appointment` como no original.
3. **Validação e erros:** `POST /appointments` e `POST /messages` agora devolvem 400 quando falta campo obrigatório e 500 com mensagem quando algo falha no banco, em vez de quebrar. As listagens agora têm ordenação.
4. **`package.json` ajustado:** Express 4.21.2 (estável), scripts `postinstall` (gera o Prisma Client), `db:push` e `start`/`dev`, e Node >= 18.
5. **Servidor:** rota `GET /` de saúde da API e resposta 404 em JSON para rotas inexistentes.

## ⚠️ Limitações que ainda ficam

1. O número de WhatsApp no site (`5511999999999`) é provisório e precisa ser trocado pelo número real do estúdio.
2. O agendamento pelo site ainda depende da integração do frontend com a API (hoje os botões apontam para o WhatsApp).
3. Não há autenticação, pagamento online, painel administrativo nem notificações automáticas — são trabalhos futuros previstos no relatório do projeto.

## 📊 Status

🔴 Em entrega — repositório criado, código corrigido e documentação organizada a partir do Drive, aguardando upload dos arquivos corrigidos, envio do formulário e do banner.

## 📚 Referências

- Guia rápido da disciplina de projetos (GitHub, templates, avaliação 40% GitHub + 30% apresentação + 30% projeto): https://github.com/luiscarlosjunior/aulas-graduacao/blob/master/05-engenharia-software/disciplina-projetos/guia-rapido.md
- Material de POO em Java: https://github.com/luiscarlosjunior/aulas-graduacao/tree/master/02-programacao/java/03-POO
- Site da disciplina de Modelagem e POO: https://luiscarlosjunior.github.io/academic-hub/disciplinas/modelagem-poo/index.html

## 🖼️ Imagens

As imagens em `img/` são ilustrativas, vindas do projeto-base do Drive. Não são fotos de clientes reais e não devem ser apresentadas como resultado de antes/depois.
