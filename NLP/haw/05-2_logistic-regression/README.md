# Filmreviews mit logistischer Regression klassifizieren

| Notebook | Arbeitsauftrag | Musterlösung mit Ausgaben |
| --- | --- | --- |
| [01 · Logistische Regression auf IMDb](01_logistic_regression.ipynb) | Implementiere Training, Vorhersage und Auswertung in einer Zelle. Vergleiche Modelleinstellungen auf der Validierung und teste die gewählte Konfiguration einmal. | [Modellwahl und Abschlusstest](solutions/01_logistic_regression.ipynb) |
| [02 · Erweiterung: Seltene positive Filmreviews finden](02_imbalanced_reviews.ipynb) | Stelle eine Leseliste positiver Stimmen zusammen. Vergleiche zwei Klassengewichtungen anhand von Precision, Recall und F1 für `pos`. | [Klassengewichtung und F1](solutions/02_imbalanced_reviews.ipynb) |

Jedes Notebook lässt sich in einem frischen Python-3-Kernel starten und lädt seine eigenen Daten. Notebook 01 verwendet die [700 bekannten Reviews](data/imdb/README.md), Notebook 02 die [drei CSV-Dateien für die Leseliste](data/imdb_imbalanced/README.md). Führe die Zellen von oben nach unten aus. Die Arbeitsaufträge zeigen, welche Zelle du für mehrere Versuche wiederholst und wo du deine Modellwahl einträgst.

## Start

Öffne im [HAW-JupyterHub](https://jupyterhub.informatik.haw-hamburg.de) ein Terminal und klone das Projekt. Auf dem eigenen Rechner verwendest du denselben Befehl.

```sh
git clone git@git.haw-hamburg.de:nlp-wise-26/students/05-2_Logistic-Regression.git
```

- **Im JupyterHub** öffnest du den Ordner `05-2_Logistic-Regression` im Dateibrowser und beginnst mit [Notebook 01](01_logistic_regression.ipynb). Die erste Codezelle installiert scikit-learn im gewählten Kernel.
- **Auf dem eigenen Rechner** folgst du der [Startanleitung für venv oder Docker Compose](local/README.md).
