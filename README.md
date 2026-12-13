# Sabor da Terra Tapajós
> Primeiro Passo
>> Segundo Passo

Este **Texto** está em Negrito

Este *Texto* Está em Itálico

Este `Texto` Está Selecionado

# Sabor
Projeto integrador para cadastro, atualização, busca e remoção de produtos

> Versão do Node: 24.21.0
## Subitítulo 2
### Subitítulo 3
#### Subitítulo 4
##### Subitítulo 5

- Elemento 1
- Elemento 2

1. Elemento 3
2. Elemento 4


Comandos de console 
clear : Limpa o console atual
exit : encerra o terminal atual
git init : "ativa" o git na pasta do projeto
git branch -M main : cria uma branch "main"

CTRL + C : encerra o comando no terminal a força# sabor


---
# Deploy (Docker / Render.com)

**Local com Docker:** `docker compose up --build` → http://localhost:3000 (MySQL incluído, tabelas criadas automaticamente).

**Render:** envie o projeto ao GitHub (sem o `.env`) → *New + → Blueprint* → selecione o repositório. O `render.yaml` cria o web service (Docker) e o PostgreSQL, e injeta `DATABASE_URL`.
Para usar um Postgres já existente, crie o web service manualmente (Runtime: Docker) e defina `AMBIENTE=prod` e `DATABASE_URL` (Internal Database URL).

Imagens enviadas ficam em `/app/uploads`; no Render só persistem com um *Disk* (plano pago) — veja `render.yaml`.
