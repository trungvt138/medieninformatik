# Logistische Regression lokal starten

Wechsle im Terminal in den geklonten Ordner `05-2_Logistic-Regression`, in dem [Notebook 01](../01_logistic_regression.ipynb) liegt. Wähle einen der beiden Startwege.

## Python mit venv

Verwende Python 3.12 oder 3.13. Die virtuelle Umgebung `venv` enthält JupyterLab und die für die Übung benötigte Version von scikit-learn. [Paketliste](requirements.txt)

**Windows (PowerShell)**

```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1
python -m pip install -r local/requirements.txt
```

**macOS oder Linux**

```sh
python3 -m venv venv
source venv/bin/activate
python -m pip install -r local/requirements.txt
```

Für den **Browser** startest du JupyterLab aus der aktivierten Umgebung.

```sh
python -m jupyterlab --no-browser
```

In **VS Code** (Erweiterungen Python und Jupyter) oder **PyCharm** öffnest du den Projektordner und wählst für das Notebook den Python-Interpreter aus `venv`. Er liegt unter Windows in `venv/Scripts/python.exe`, unter macOS und Linux in `venv/bin/python`.

## Docker Compose

Starte Docker Desktop oder Docker Engine mit Compose. Mit diesem Befehl startest du JupyterLab aus dem Repository-Ordner.

```sh
docker compose -f local/compose.yaml up --build
```

Der Container enthält Python und JupyterLab. Der Projektordner ist unter `/workspace` eingebunden, sodass bearbeitete Notebooks auf deinem Rechner bleiben.

## Notebook im Browser öffnen

Öffne die im Terminal ausgegebene Adresse mit `127.0.0.1` und Token. Öffne [Notebook 01](../01_logistic_regression.ipynb) oder die [Erweiterung in Notebook 02](../02_imbalanced_reviews.ipynb). Lass das Terminal während der Übung offen. Mit Strg+C beendest du JupyterLab oder Docker Compose.
