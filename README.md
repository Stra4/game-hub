# 🎮 Game Hub

Δέκα μικρά παιχνίδια στα ελληνικά, για υπολογιστή και κινητό. Καθαρό HTML, CSS και JavaScript, χωρίς εγκατάσταση και χωρίς build.

| Παιχνίδι | Αρχείο |
| --- | --- |
| Κρεμάλα | `games/hangman.html` |
| Παζλ | `games/puzzle.html` |
| Τρίλιζα | `games/tictactoe.html` |
| Memory Game | `games/memory.html` |
| Λαβύρινθος | `games/maze.html` |
| Μπερδεμένες Λέξεις | `games/scramble.html` |
| Κρυπτόλεξο | `games/wordsearch.html` |
| Κουίζ Γνώσεων | `games/quiz.html` |
| 2048 | `games/2048.html` |
| Σκορ 4 | `games/connect4.html` |

## Εκτέλεση

Άνοιξε το `index.html` στον browser.

Το Παζλ κατεβάζει φωτογραφίες από το [picsum.photos](https://picsum.photos). Χωρίς σύνδεση χρησιμοποιεί εικόνα που σχεδιάζεται τοπικά. Τα υπόλοιπα παιχνίδια δεν χρειάζονται δίκτυο.

## Δομή

- `index.html`: αρχική σελίδα με τα παιχνίδια και τα ρεκόρ
- `games/`: ένα αρχείο ανά παιχνίδι
- `assets/common.js`: κοινό φωτεινό/σκοτεινό θέμα, αποθήκευση, ανακάτεμα
- `assets/common.css`: κοινά στοιχεία εμφάνισης
- `assets/game.css`: βασική εμφάνιση για κρυπτόλεξο, κουίζ, 2048 και σκορ 4
- `assets/words.js`: λεξιλόγιο για κρεμάλα και κρυπτόλεξο

Τα ρεκόρ και το θέμα αποθηκεύονται μόνο στον browser σου (`localStorage`).
