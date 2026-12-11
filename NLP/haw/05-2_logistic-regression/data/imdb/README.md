# IMDb-Filmreviews

Jede UTF-8-Datei enthält eine englische Filmreview. Der Ordnername gibt die tatsächliche Klasse an: `pos` für positiv und `neg` für negativ. Die Dateinummer legt die Reihenfolge fest. Die Modelle erhalten nur den Reviewtext.

| Split | Dateien | Notebook 01 (pos / neg) |
| --- | --- | ---: |
| [Training](train/) | 001–500 | 250 / 250 |
| [Validierung](validation/) | 501–600 | 50 / 50 |
| [Test](test/) | 601–700 | 50 / 50 |

Notebook 02 verwendet [eigene CSV-Dateien mit seltenen positiven Reviews](../imdb_imbalanced/README.md).

Die 700 Texte und ihre Zuordnung entsprechen der [Kursauswahl aus TF-IDF](https://git.haw-hamburg.de/nlp-wise-26/students/05-1_tfidf/-/tree/37e56bc252b50e3b0a1e9d2d3a7f439504a0492b/data/imdb). Sie stammen aus dem *Large Movie Review Dataset* v1.0. Training und Validierung stammen aus dem Stanford-Trainingsbestand, der Kurstest aus dem Stanford-Testbestand. In den Kurstexten stehen Leerzeichen anstelle der ursprünglichen HTML-Zeilenumbrüche.

Die Autoren bitten bei Verwendung um Zitation ihres Papers. Die Datensatzbeschreibung nennt keine ausdrückliche Lizenz. [Maas et al. (2011), *Learning Word Vectors for Sentiment Analysis*](https://aclanthology.org/P11-1015/) · [Datensatzbeschreibung der Autoren](https://ai.stanford.edu/~amaas/data/sentiment/)
