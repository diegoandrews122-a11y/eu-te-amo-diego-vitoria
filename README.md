# Eu te amo — Diego & Vitória

Site romântico interativo em Flask para celebrar 13 meses de namoro.

## Rodar localmente

1. Instale Python 3.10 ou superior.
2. Abra um terminal nesta pasta.
3. Crie um ambiente virtual (opcional, mas recomendado):

   ```bash
   python -m venv .venv
   ```

4. Ative-o:
   - Windows: `.venv\Scripts\activate`
   - macOS/Linux: `source .venv/bin/activate`

5. Instale as dependências e rode:

   ```bash
   pip install -r requirements.txt
   python app.py
   ```

6. Abra `http://127.0.0.1:5000`.

## Personalizar

- Fotos: `static/images/`
- Textos do álbum: lista `PHOTOS` em `app.py`
- Declaração final: `static/js/final.js` (variável `DECLARACAO`)
- Música: no arquivo `templates/base.html`, localize `MUSIC_URL`. Por padrão, o player fica preparado para receber um arquivo de áudio que você tenha direito de usar. Coloque-o em `static/audio/` e ajuste a URL.

A música não toca automaticamente. O site inclui um botão de reprodução; não inclui uma cópia da gravação comercial.

## Publicação

Flask precisa de hospedagem que execute Python (por exemplo, Render ou Railway). GitHub Pages hospeda sites estáticos e não executa Flask. Suba este projeto ao GitHub e conecte o repositório a um serviço compatível com Flask. Configure o comando de inicialização conforme o serviço, por exemplo `gunicorn app:app` (adicione `gunicorn` ao `requirements.txt` se necessário).

## Observações

- A data informada foi 22/11/2025.
- A viagem a Fortaleza foi a primeira ida de vocês à praia juntos, não o primeiro encontro.
- A declaração final está em branco para Diego escrever.
