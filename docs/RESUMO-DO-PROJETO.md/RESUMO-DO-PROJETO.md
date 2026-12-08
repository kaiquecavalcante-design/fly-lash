# Resumo do Projeto — Fly Lash

**Curso:** Análise e Desenvolvimento de Sistemas — UNINOVE
**Disciplina:** Projeto de Extensão em Desenvolvimento de Sistemas — Turma 86 - VP
**Professor:** Luis Carlos dos Santos Junior
**Repositório:** https://github.com/kaiquecavalcante-design/fly-lash

## Resumo

O Fly Lash é um website para um estúdio de extensão de cílios, desenvolvido como melhoria de um projeto anterior de site para estúdio de cílios. O problema que o projeto resolve é a organização do agendamento e da comunicação com as clientes, que, quando feitos de forma manual por mensagens em aplicativos, geram conflitos de horário, informações perdidas e desorganização.

O site divulga os serviços do estúdio — Clássico (R$ 120), Volume Russo (R$ 150) e Mega Volume (R$ 180) —, permite o agendamento online, gerencia os horários disponíveis, exibe o portfólio e depoimentos de clientes e centraliza o contato por WhatsApp. O estúdio fica em Vila Prudente, São Paulo/SP, e o site informa especialistas desde 2024 e mais de 1.200 atendimentos.

O frontend foi construído em HTML5, CSS3 e JavaScript, com layout responsivo. O backend foi construído em Node.js com Express (porta 3000), com Prisma e SQLite, e expõe as rotas `/services`, `/appointments`, `/messages` e `/testimonials`, correspondentes aos modelos `Service`, `Appointment`, `Message` e `Testimonial`. A modelagem seguiu a disciplina de Modelagem e Desenvolvimento Orientado a Objetos, com as entidades do problema real transformadas em classes/modelos e os quatro pilares da POO (encapsulamento, herança, polimorfismo e abstração) orientando o desenho.

O desenvolvimento seguiu as etapas de planejamento, design, desenvolvimento, testes, publicação e divulgação, com modelagem UML e modelagem relacional do banco de dados, conforme o guia da disciplina de projetos. Como trabalhos futuros, o relatório prevê autenticação de usuários, pagamento online, notificações automáticas, painel administrativo, gestão financeira e relacionamento com clientes.

**Equipe:** Kaique Cavalcante de Santana (RA 3024105041, Gerente) e Leandro Kayan Quadra Souza (RA 3024104675, Analista de Segurança).
