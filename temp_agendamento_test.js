const http = require('http');
const data = JSON.stringify({
  cliente_id: 1,
  prestador_id: 1,
  endereco: 'Rua das Flores, 123',
  data_hora: '2026-07-01T14:00:00',
  modalidade: 'imediato'
});

const options = {
  hostname: 'localhost',
  port: 3000,
  path: '/agendamentos',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(data)
  }
};

const req = http.request(options, (res) => {
  console.log('STATUS', res.statusCode);
  let body = '';
  res.on('data', (chunk) => body += chunk);
  res.on('end', () => console.log('BODY', body));
});

req.on('error', (err) => {
  console.error('ERR', err);
});

req.write(data);
req.end();
