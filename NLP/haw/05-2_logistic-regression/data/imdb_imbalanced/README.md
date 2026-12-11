# IMDb-Reviews für die Leseliste

Notebook 02 liest drei UTF-8-CSV-Dateien. Die Klasse `pos` bezeichnet positive Reviews, `neg` negative. Das Verhältnis von einer positiven zu zehn negativen Reviews ist für den Filmclub konstruiert.

| Datei | Positiv | Negativ | Größe |
| --- | ---: | ---: | ---: |
| [train.csv](train.csv) | 500 | 5.000 | 7,32 MB |
| [validation.csv](validation.csv) | 100 | 1.000 | 1,51 MB |
| [test.csv](test.csv) | 100 | 1.000 | 1,48 MB |

`review_id` ist die Kennung in der Kursauswahl. `source_path` ist der Pfad zur Originalreview, `label` die tatsächliche Klasse und `text` die englische Review. Nur der Text geht in TF-IDF ein.

Training und Validierung stammen aus dem gelabelten Stanford-Trainingsbestand. Vor der Stichprobenziehung wurden die Filme mithilfe der IMDb-Kennungen in getrennte Gruppen eingeteilt. Der Test stammt aus dem Stanford-Testbestand. Jeder Film kommt nur in einer der drei Teilmengen vor. Jede Review kommt nur einmal vor, auch nach Bereinigung von HTML-Zeilenumbrüchen, Groß-/Kleinschreibung und Leerraum. In den ausgelieferten Texten wurden HTML-Zeilenumbrüche durch Leerzeichen ersetzt.

**Herkunft:** Stanford Large Movie Review Dataset v1.0, Archiv `aclImdb_v1.tar.gz`. Die Autoren bitten um Zitation ihres Papers. Die Originalbeschreibung nennt keine ausdrückliche Lizenz. [Maas et al. (2011), *Learning Word Vectors for Sentiment Analysis*](https://aclanthology.org/P11-1015/) · [Datensatzbeschreibung der Autoren](https://ai.stanford.edu/~amaas/data/sentiment/).
