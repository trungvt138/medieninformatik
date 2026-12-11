# TF-IDF für Filmreviews

Wie verändert sich das Urteil von kNN, wenn Wörter nach ihrer Häufigkeit im Korpus gewichtet werden? Im [Notebook 01](01_tfidf.ipynb) berechnest du TF-IDF zunächst für acht Kurzreviews. Danach vergleichst du Wortzählungen und TF-IDF auf den [IMDb-Kursdaten](data/imdb/README.md).

## Start

Öffne im [HAW-JupyterHub](https://jupyterhub.informatik.haw-hamburg.de) ein Terminal und klone das Projekt. Auf dem eigenen Rechner verwendest du denselben Befehl.

```sh
git clone git@git.haw-hamburg.de:nlp-wise-26/students/05-1_tfidf.git
```

- **Im JupyterHub** öffnest du im Dateibrowser den Ordner `05-1_tfidf` und darin [01_tfidf.ipynb](01_tfidf.ipynb). Wähle einen Python-3-Kernel.
- **Auf dem eigenen Rechner** folgst du der [Startanleitung für venv oder Docker Compose](local/README.md). Du kannst im Browser, in VS Code oder in PyCharm arbeiten.

Führe die Zellen von oben nach unten aus und ergänze die mit `# TODO` markierten Stellen. Die erste Zelle installiert scikit-learn im gewählten Kernel. Die 700 Reviews liegen als TXT-Dateien bei. Zur Selbstkontrolle gibt es eine [Musterlösung mit Ausgaben](solutions/01_tfidf.ipynb).
