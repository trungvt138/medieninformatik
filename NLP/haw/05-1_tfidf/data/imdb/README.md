# IMDb-Filmreviews

Jede UTF-8-Datei enthält eine vollständige englische Filmreview. Der Ordnername liefert das Label, `pos` für positiv und `neg` für negativ. Die Dateinummer dient dazu, dieselbe Review in verschiedenen Modellläufen zu finden. Texte sind die einzige Eingabe für die Modelle. HTML-Zeilenumbrüche der Originaltexte wurden durch Leerzeichen ersetzt.

| Teilmenge | Umfang | Verwendung |
| --- | ---: | --- |
| [Training](train/) | 250 positive und 250 negative Reviews, 001–500 | Vokabular, IDF und Modellparameter lernen |
| [Validierung](validation/) | 50 positive und 50 negative Reviews, 501–600 | TF-IDF- und kNN-Einstellungen auswählen |
| [Test](test/) | 50 positive und 50 negative Reviews, 601–700 | Beide festgelegten Modelle am Ende vergleichen |

Die drei Teilmengen entsprechen der kNN-Übung vom 26. November. Training und Validierung stammen aus dem Stanford-Trainingsbestand des *Large Movie Review Dataset* v1.0, der Kurstest aus dem Stanford-Testbestand. [Kursauswahl im kNN-Repository](https://git.haw-hamburg.de/nlp-wise-26/students/04-1_knn-evaluation/-/blob/main/data/imdb/README.md) Die Datenbeschreibung nennt keine ausdrückliche Lizenz und bittet bei Verwendung um Zitation des Papers. [Datensatzbeschreibung von Andrew Maas](https://ai.stanford.edu/~amaas/data/sentiment/) · [Maas et al. (2011), *Learning Word Vectors for Sentiment Analysis*](https://aclanthology.org/P11-1015/)
