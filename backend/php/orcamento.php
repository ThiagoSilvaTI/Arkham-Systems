<?php
// Arkham Systems — backend PHP
// Recebe os pedidos de orçamento do formulário de contato.html.
// Numa hospedagem PHP, aponte a rota /api/orcamento para este arquivo
// (ex.: regra de rewrite no .htaccess) ou ajuste o fetch em script.js.
header('Content-Type: application/json; charset=utf-8');

$dados = json_decode(file_get_contents('php://input'), true) ?? [];

if (!empty($dados['website'])) { http_response_code(204); exit; } // honeypot anti-spam

foreach (['nome', 'contato', 'servico'] as $campo) {
    if (empty(trim($dados[$campo] ?? ''))) {
        http_response_code(400);
        echo json_encode(['erro' => 'Preencha nome, contato e serviço.']);
        exit;
    }
}

$pedido = [
    'nome'       => trim($dados['nome']),
    'contato'    => trim($dados['contato']),
    'servico'    => trim($dados['servico']),
    'mensagem'   => trim($dados['mensagem'] ?? ''),
    'recebidoEm' => date('c'),
];

file_put_contents(__DIR__ . '/orcamentos.jsonl', json_encode($pedido, JSON_UNESCAPED_UNICODE) . PHP_EOL, FILE_APPEND | LOCK_EX);

// TODO: enviar e-mail de aviso aqui (ex.: mail() ou PHPMailer com SMTP da empresa)

http_response_code(201);
echo json_encode(['ok' => true, 'mensagem' => 'Pedido recebido. A Arkham Systems retorna em breve.']);
