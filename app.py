from flask import Flask, render_template, jsonify

app = Flask(__name__)

PHOTOS = [
    {"file": "foto_01.jpg", "caption": "Um dia especial para guardar."},
    {"file": "foto_02.jpg", "caption": "Gosto muito de dividir a vida com você."},
    {"file": "foto_03.jpg", "caption": "Mais uma lembrança nossa."},
    {"file": "foto_04.webp", "caption": "A gente e nossas histórias."},
    {"file": "foto_05.jpg", "caption": "Desde pequenos, cada um com sua história."},
    {"file": "foto_06.jpg", "caption": "Um registro que merece ficar aqui."},
    {"file": "foto_07.webp", "caption": "Meu lugar favorito também é ao seu lado."},
    {"file": "foto_08.webp", "caption": "Mais um momento que é nosso."},
    {"file": "foto_09.jpg", "caption": "Que venham muitas outras lembranças."},
    {"file": "foto_10.webp", "caption": "Eu gosto de nós."},
]

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/historia")
def historia():
    return render_template("historia.html")

@app.route("/album")
def album():
    return render_template("album.html", photos=PHOTOS)

@app.route("/jogo")
def jogo():
    return render_template("jogo.html")

@app.route("/final")
def final():
    return render_template("final.html")

@app.route("/health")
def health():
    return jsonify(ok=True)

if __name__ == "__main__":
    app.run(debug=True)
