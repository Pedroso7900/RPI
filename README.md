# RPI
Um dashboard interativo com diversas tecnologias e features para auxiliar nas análises de performance econômica de veículos frente ao mercado.

==-- FRONTEND STEP --==


Para entrar no frontend e inicializar o servidor do site, devemos dar um CD nessa pasta que contém os códigos do ambiente React e Node
(No caso de novos usuários - selecione a pasta frontend no caminho do seu computador)

1° cd "C:\Users\pm30149\OneDrive - Renault\Área de Trabalho\Projetos Renault Digital Finance\2027\renault-performance\frontend"

dps inicializar o servidor com:

2° npm.cmd run dev

Endereço do site: http://localhost:5173

===================================================================================================================================

==-- BACKEND STEP --==

Para acessar a pasta do backend segue esse link

1° cd "C:\Users\pm30149\OneDrive - Renault\Área de Trabalho\Projetos Renault Digital Finance\2027\renault-performance\backend"
(Mesma coisa do frontend, acesse a pasta com o seu próprio caminho)

2° Inicializar um servidor uvicorn precisando colocar:
.\.venv\Scripts\python.exe -m uvicorn app.main:app --reload --port 8000

Endereço para teste:
API: http://localhost:8000

Health Check: http://localhost:8000/api/health

Documentação Swagger: http://localhost:8000/docs
