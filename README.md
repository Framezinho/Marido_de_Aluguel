# Marido de Aluguel — projeto corrigido

Faça backup do banco pelo phpMyAdmin antes de iniciar. Extraia em uma pasta nova. Não apague o banco existente. Se já possui um .env, copie-o da pasta antiga (não compartilhe senhas). Caso contrário, copie .env.example para .env. Inicie MySQL no XAMPP. Somente para banco novo, importe config/banco.sql pelo phpMyAdmin.

No PowerShell, dentro da pasta extraída:

    npm install
    npm start

Abra http://127.0.0.1:3000/#agendamentos . O Express entrega o site e a API juntos. Não use Live Server. Para manter a porta 5500, abra outro terminal e execute `node frontend/server.js`, então acesse http://127.0.0.1:5500/#agendamentos . Ambos os caminhos / e /frontend/index.html funcionam.

Na inicialização, a migração adiciona status se faltar, amplia o enum para pendente/concluido/cancelado e corrige status vazios, sem excluir registros. Se houver status desconhecidos, interrompe a inicialização para evitar perda de informação. Agendamentos novos começam pendentes. Concluir ou cancelar encerra o atendimento; o histórico permanece. Use o botão de conexão para selecionar API real, não demonstração.

REST Client: api.http usa porta 3000. Ajuste IDs para registros existentes. Teste criando dois agendamentos, concluindo um e cancelando outro; confira GET /agendamentos e recarregue o site. Não execute exemplos DELETE em registros importantes.

Limitações: sem autenticação real; uso acadêmico local. Avaliações ainda usam o esquema original, sem vínculo único por agendamento nem recálculo automático. Disponibilidade não é uma reserva concorrente em tempo real. Sem GPS. Não houve teste com MySQL real neste ambiente.
