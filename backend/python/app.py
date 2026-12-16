# Arkham Systems — backend Python (Flask)
# Recebe os pedidos de orçamento do formulário de contato.html
# Uso: pip install -r requirements.txt && python app.py
import json
from datetime import datetime, timezone
from pathlib import Path

from flask import Flask, jsonify, request, send_from_directory

ROOT = Path(__file__).resolve().parents[2]
app = Flask(__name__)


@app.get("/")
def index():
    return send_from_directory(ROOT, "index.html")


@app.get("/<path:arquivo>")
def arquivos(arquivo):
    return send_from_directory(ROOT, arquivo)


@app.post("/api/orcamento")
def orcamento():
    dados = request.get_json(silent=True) or {}
    if dados.get("website"):  # honeypot anti-spam
        return "", 204
    if not all(dados.get(c) for c in ("nome", "contato", "servico")):
        return jsonify(erro="Preencha nome, contato e serviço."), 400
    pedido = {**{c: dados.get(c, "") for c in ("nome", "contato", "servico", "mensagem")},
              "recebidoEm": datetime.now(timezone.utc).isoformat()}
    with open(Path(__file__).with_name("orcamentos.jsonl"), "a", encoding="utf-8") as f:
        f.write(json.dumps(pedido, ensure_ascii=False) + "\n")
    # TODO: enviar e-mail/WhatsApp de aviso aqui (ex.: smtplib com SMTP da empresa)
    return jsonify(ok=True, mensagem="Pedido recebido. A Arkham Systems retorna em breve."), 201


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
