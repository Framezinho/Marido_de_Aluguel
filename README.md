# Marido de Aluguel — Front-end

Interface responsiva em HTML, CSS e JavaScript puro, com servidor local Node.js sem dependências adicionais. Não substitui a API existente e não altera as tabelas MySQL.

## Executar com seu projeto (Windows / PowerShell)

1. Extraia o ZIP. Copie a pasta `frontend` para `C:\xampp\htdocs\Marido_de_Aluguel\frontend`.
2. Inicie o MySQL no XAMPP e confirme que sua API utiliza o banco `marido_aluguel`.
3. Terminal 1:

```powershell
cd C:\xampp\htdocs\Marido_de_Aluguel
npm run dev
```

Se o projeto não tiver o script dev, use `npm start` ou `node app.js`, conforme seu arquivo inicial. A API deve estar na porta 3000.

4. Terminal 2:

```powershell
cd C:\xampp\htdocs\Marido_de_Aluguel
node frontend/server.js
```

5. Abra http://localhost:5500 no navegador. Não é necessário instalar pacotes para o front-end. Não abra o HTML diretamente pelo explorador: use o servidor local, que encaminha as requisições à API e evita CORS.

Se a API possuir prefixo `/api`, use no terminal 2 antes de iniciar:

```powershell
$env:API_URL='http://127.0.0.1:3000/api'
node frontend/server.js
```

Se a porta 5500 estiver ocupada, defina `$env:FRONT_PORT='5501'` e abra a porta alternativa.

## Demonstração sem MySQL

Inicie apenas `node frontend/server.js`. Quando aparecer API indisponível, clique em “Ver demonstração”. Dados fictícios podem ser cadastrados e alterados; permanecem no localStorage deste navegador, separados dos dados reais. Clique em “Conectar à API” para voltar ao modo real. Não há sincronização automática entre os dois modos.

## Contrato da API

O front usa as rotas abaixo com JSON. Elas foram baseadas no esquema e nos exemplos da conversa; o código completo da API atual não estava disponível para teste. Ajuste `app.js` (função request e formulários) se suas rotas/campos forem diferentes. O proxy encaminha somente os cinco recursos listados.

| Método | Rota | Finalidade |
| --- | --- | --- |
| GET | /prestadores, /clientes, /categorias, /agendamentos, /avaliacoes | Listar registros |
| POST | /prestadores, /clientes, /categorias | Cadastrar |
| PUT | /prestadores/:id, /clientes/:id, /categorias/:id | Editar, inclusive disponibilidade |
| POST | /agendamentos | Criar atendimento |
| PUT | /agendamentos/:id | Alterar status |
| POST | /avaliacoes | Registrar avaliação |

Campos utilizados: prestadores (`id`, `nome`, `cidade`, `preco_hora`, `avaliacao`, `disponivel`, `categorias`); clientes (`id`, `nome`, `telefone`, `cidade`); categorias (`id`, `nome`); agendamentos (`id`, `cliente_id`, `prestador_id`, `endereco`, `data_hora`, `modalidade`, `valor`, `status`); avaliações (`id`, `agendamento_id` quando suportado, `cliente_id`, `prestador_id`, `nota`, `comentario`).

Para categorias de um prestador, aceita leitura de `categorias`, `Categorias`, `Categoria`, `categoria_ids`, `categorias_ids` ou `especialidades`. Ao salvar envia `categorias` como lista de IDs. A API precisa devolver e persistir a relação N:N (por exemplo, via `setCategorias`). Caso o GET de prestadores não inclua as categorias, o filtro de especialidade não funcionará corretamente.

O agendamento envia data no formato `YYYY-MM-DD HH:mm:ss`, modalidade `imediato` ou `agendado`. A estimativa de uma hora com taxa de 20% é exibida no front, mas o valor efetivo deve ser calculado pelo servidor. A API deve validar disponibilidade, horários e concorrência. A tabela original não tinha categoria do agendamento; por isso não é enviada uma categoria específica.

Os botões concluir e cancelar enviam `PUT /agendamentos/:id` com `status`. O esquema original aceita apenas `pendente` e `concluido`; para cancelar, é necessário ampliar o enum e implementar a rota. Avaliações só são exibidas para atendimento concluído no front, mas o servidor precisa validar propriedade, duplicidade, nota e recalcular a média. O esquema inicial não possuía `agendamento_id`; o campo precisa ser adicionado para garantir uma avaliação por atendimento. `GET /avaliacoes` pode não existir na API inicial; nesse caso, haverá conexão parcial.

## Limitações / segurança

- Seleção de cliente não é login; não há autenticação ou autorização real. Área Gerenciar é apenas um painel de demonstração. Não publique este sistema com dados reais sem implementar autenticação, RBAC e controles de acesso no servidor.
- Não há exclusão física de prestadores para evitar perda de histórico e erros de chaves estrangeiras. Alterar disponibilidade não equivale a desativar uma conta.
- A lista prioriza avaliação, preço ou nome e filtra cidade; não calcula distância por GPS, nem atualiza disponibilidade por WebSocket. Atualize a lista para consultar a API novamente.
- Rotas adicionais (edição, status, avaliações e associações) dependem do back-end existente. Erros são exibidos em vez de simular sucesso no modo API.
- A interface não inclui pagamento, envio de e-mail, login JWT ou painel de prestador autenticado. Esses recursos ficam para uma etapa posterior.
