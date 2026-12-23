// Froobaloo kit: shared pieces every Froobaloo game loads from the hub.
//   <froobaloo-badge></froobaloo-badge>                 the F tile + "froobaloo", links home
//   <froobaloo-next current="wordsummit"></froobaloo-next> "Next up" card for the end of a game
//   (the hub home page builds its cards from GAMES: name, path, blurb, tag, homeArt,
//   sorted by home; the next-game cycle uses the list order)
//   <froobaloo-signup game="hub"></froobaloo-signup>    email signup box; tags the signup with the game id
//   Froobaloo.markPlayed('wordsummit')                  call when today's game is done
//   Froobaloo.playedToday()                             ids played today (New York day)
//   Froobaloo.streak('wordsummit')                      current daily streak (0 if none), for the hub cards
// Games are one origin (froobaloo.com), so "played today" is shared through localStorage.
// Clicking a Next up link fires a bubbling "froobaloo:next" event (detail: {from, to})
// so each game can log it in its own analytics. Adding a game: add it to GAMES.
(function () {
  if (window.Froobaloo) return;

  var GAMES = [
    { id: 'wordsummit', home: 5, name: "Wordsummit", path: '/wordsummit/', blurb: "Trace words through a grid of letter tiles. Find the day's top-scoring word in five tries.", homeArt: "<svg viewBox=\"0 0 200 144\" role=\"img\" aria-label=\"A 5 by 5 letter grid with the word SUMMIT traced through it\"><polyline points=\"76,24 100,24 100,48 100,72 76,72 76,96\" fill=\"none\" stroke=\"#60a5fa\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"42\" y=\"14\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#fef3c7\"/><text x=\"52\" y=\"28.5\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#292524\">Q</text><rect x=\"66\" y=\"14\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#60a5fa\"/><text x=\"76\" y=\"28.5\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#ffffff\">S</text><rect x=\"90\" y=\"14\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#60a5fa\"/><text x=\"100\" y=\"28.5\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#ffffff\">U</text><rect x=\"114\" y=\"14\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#fef3c7\"/><text x=\"124\" y=\"28.5\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#292524\">L</text><rect x=\"138\" y=\"14\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#fef3c7\"/><text x=\"148\" y=\"28.5\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#292524\">E</text><rect x=\"42\" y=\"38\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#fef3c7\"/><text x=\"52\" y=\"52.5\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#292524\">R</text><rect x=\"66\" y=\"38\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#fef3c7\"/><text x=\"76\" y=\"52.5\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#292524\">A</text><rect x=\"90\" y=\"38\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#60a5fa\"/><text x=\"100\" y=\"52.5\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#ffffff\">M</text><rect x=\"114\" y=\"38\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#fef3c7\"/><text x=\"124\" y=\"52.5\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#292524\">P</text><rect x=\"138\" y=\"38\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#a855f7\"/><text x=\"148\" y=\"52.5\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#ffffff\">O</text><rect x=\"42\" y=\"62\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#fef3c7\"/><text x=\"52\" y=\"76.5\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#292524\">T</text><rect x=\"66\" y=\"62\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#60a5fa\"/><text x=\"76\" y=\"76.5\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#ffffff\">I</text><rect x=\"90\" y=\"62\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#60a5fa\"/><text x=\"100\" y=\"76.5\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#ffffff\">M</text><rect x=\"114\" y=\"62\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#fef3c7\"/><text x=\"124\" y=\"76.5\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#292524\">N</text><rect x=\"138\" y=\"62\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#fef3c7\"/><text x=\"148\" y=\"76.5\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#292524\">D</text><rect x=\"42\" y=\"86\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#fef3c7\"/><text x=\"52\" y=\"100.5\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#292524\">K</text><rect x=\"66\" y=\"86\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#60a5fa\"/><text x=\"76\" y=\"100.5\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#ffffff\">T</text><rect x=\"90\" y=\"86\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#fef3c7\"/><text x=\"100\" y=\"100.5\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#292524\">E</text><rect x=\"114\" y=\"86\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#7e22ce\"/><text x=\"124\" y=\"100.5\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#ffffff\">W</text><rect x=\"138\" y=\"86\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#fef3c7\"/><text x=\"148\" y=\"100.5\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#292524\">B</text><rect x=\"42\" y=\"110\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#fef3c7\"/><text x=\"52\" y=\"124.5\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#292524\">H</text><rect x=\"66\" y=\"110\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#fef3c7\"/><text x=\"76\" y=\"124.5\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#292524\">O</text><rect x=\"90\" y=\"110\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#fef3c7\"/><text x=\"100\" y=\"124.5\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#292524\">C</text><rect x=\"114\" y=\"110\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#fef3c7\"/><text x=\"124\" y=\"124.5\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#292524\">A</text><rect x=\"138\" y=\"110\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#c2410c\"/><text x=\"148\" y=\"124.5\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#ffffff\">G</text></svg>",
      card: '#1c1917', ink: '#fef3c7', soft: '#a8a29e', edge: '#57534e', art: "<svg viewBox=\"0 0 200 144\" role=\"img\" aria-label=\"A 5 by 5 letter grid with the word SUMMIT traced through it\"><polyline points=\"76,24 100,24 100,48 100,72 76,72 76,96\" fill=\"none\" stroke=\"#60a5fa\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"42\" y=\"14\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#fef3c7\"/><text x=\"52\" y=\"28.5\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#292524\">Q</text><rect x=\"66\" y=\"14\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#60a5fa\"/><text x=\"76\" y=\"28.5\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#ffffff\">S</text><rect x=\"90\" y=\"14\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#60a5fa\"/><text x=\"100\" y=\"28.5\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#ffffff\">U</text><rect x=\"114\" y=\"14\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#fef3c7\"/><text x=\"124\" y=\"28.5\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#292524\">L</text><rect x=\"138\" y=\"14\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#fef3c7\"/><text x=\"148\" y=\"28.5\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#292524\">E</text><rect x=\"42\" y=\"38\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#fef3c7\"/><text x=\"52\" y=\"52.5\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#292524\">R</text><rect x=\"66\" y=\"38\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#fef3c7\"/><text x=\"76\" y=\"52.5\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#292524\">A</text><rect x=\"90\" y=\"38\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#60a5fa\"/><text x=\"100\" y=\"52.5\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#ffffff\">M</text><rect x=\"114\" y=\"38\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#fef3c7\"/><text x=\"124\" y=\"52.5\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#292524\">P</text><rect x=\"138\" y=\"38\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#a855f7\"/><text x=\"148\" y=\"52.5\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#ffffff\">O</text><rect x=\"42\" y=\"62\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#fef3c7\"/><text x=\"52\" y=\"76.5\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#292524\">T</text><rect x=\"66\" y=\"62\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#60a5fa\"/><text x=\"76\" y=\"76.5\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#ffffff\">I</text><rect x=\"90\" y=\"62\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#60a5fa\"/><text x=\"100\" y=\"76.5\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#ffffff\">M</text><rect x=\"114\" y=\"62\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#fef3c7\"/><text x=\"124\" y=\"76.5\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#292524\">N</text><rect x=\"138\" y=\"62\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#fef3c7\"/><text x=\"148\" y=\"76.5\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#292524\">D</text><rect x=\"42\" y=\"86\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#fef3c7\"/><text x=\"52\" y=\"100.5\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#292524\">K</text><rect x=\"66\" y=\"86\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#60a5fa\"/><text x=\"76\" y=\"100.5\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#ffffff\">T</text><rect x=\"90\" y=\"86\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#fef3c7\"/><text x=\"100\" y=\"100.5\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#292524\">E</text><rect x=\"114\" y=\"86\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#7e22ce\"/><text x=\"124\" y=\"100.5\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#ffffff\">W</text><rect x=\"138\" y=\"86\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#fef3c7\"/><text x=\"148\" y=\"100.5\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#292524\">B</text><rect x=\"42\" y=\"110\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#fef3c7\"/><text x=\"52\" y=\"124.5\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#292524\">H</text><rect x=\"66\" y=\"110\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#fef3c7\"/><text x=\"76\" y=\"124.5\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#292524\">O</text><rect x=\"90\" y=\"110\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#fef3c7\"/><text x=\"100\" y=\"124.5\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#292524\">C</text><rect x=\"114\" y=\"110\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#fef3c7\"/><text x=\"124\" y=\"124.5\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#292524\">A</text><rect x=\"138\" y=\"110\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#c2410c\"/><text x=\"148\" y=\"124.5\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#ffffff\">G</text></svg>" },
    { id: 'caseboard', home: 1, name: "Caseboard", path: '/caseboard/', tag: "Most Popular!", blurb: "Follow the clues to find eight hidden words on the board. Watch out for red herrings.", homeArt: "<svg viewBox=\"0 0 200 144\" role=\"img\" aria-label=\"A 5 by 5 board of word cards, some marked as found\"><rect x=\"15\" y=\"15\" width=\"30\" height=\"18\" rx=\"3\" fill=\"#fcfcf8\" stroke=\"#c7cdb9\"/><rect x=\"24.0\" y=\"22.5\" width=\"12\" height=\"3\" rx=\"1.5\" fill=\"#8b9689\" opacity=\".7\"/><rect x=\"50\" y=\"15\" width=\"30\" height=\"18\" rx=\"3\" fill=\"#d9a44e\" stroke=\"#a8752f\"/><rect x=\"54.5\" y=\"22.5\" width=\"21\" height=\"3\" rx=\"1.5\" fill=\"#221704\" opacity=\".7\"/><rect x=\"85\" y=\"15\" width=\"30\" height=\"18\" rx=\"3\" fill=\"#fcfcf8\" stroke=\"#c7cdb9\"/><rect x=\"91.0\" y=\"22.5\" width=\"18\" height=\"3\" rx=\"1.5\" fill=\"#8b9689\" opacity=\".7\"/><rect x=\"120\" y=\"15\" width=\"30\" height=\"18\" rx=\"3\" fill=\"#fcfcf8\" stroke=\"#c7cdb9\"/><rect x=\"127.5\" y=\"22.5\" width=\"15\" height=\"3\" rx=\"1.5\" fill=\"#8b9689\" opacity=\".7\"/><rect x=\"155\" y=\"15\" width=\"30\" height=\"18\" rx=\"3\" fill=\"#fcfcf8\" stroke=\"#c7cdb9\"/><rect x=\"164.0\" y=\"22.5\" width=\"12\" height=\"3\" rx=\"1.5\" fill=\"#8b9689\" opacity=\".7\"/><rect x=\"15\" y=\"39\" width=\"30\" height=\"18\" rx=\"3\" fill=\"#8f4468\" stroke=\"#6b2a4a\"/><rect x=\"19.5\" y=\"46.5\" width=\"21\" height=\"3\" rx=\"1.5\" fill=\"#fbeef4\" opacity=\".7\"/><rect x=\"50\" y=\"39\" width=\"30\" height=\"18\" rx=\"3\" fill=\"#fcfcf8\" stroke=\"#c7cdb9\"/><rect x=\"56.0\" y=\"46.5\" width=\"18\" height=\"3\" rx=\"1.5\" fill=\"#8b9689\" opacity=\".7\"/><rect x=\"85\" y=\"39\" width=\"30\" height=\"18\" rx=\"3\" fill=\"#fcfcf8\" stroke=\"#c7cdb9\"/><rect x=\"92.5\" y=\"46.5\" width=\"15\" height=\"3\" rx=\"1.5\" fill=\"#8b9689\" opacity=\".7\"/><rect x=\"120\" y=\"39\" width=\"30\" height=\"18\" rx=\"3\" fill=\"#d9a44e\" stroke=\"#a8752f\"/><rect x=\"129.0\" y=\"46.5\" width=\"12\" height=\"3\" rx=\"1.5\" fill=\"#221704\" opacity=\".7\"/><rect x=\"155\" y=\"39\" width=\"30\" height=\"18\" rx=\"3\" fill=\"#fcfcf8\" stroke=\"#c7cdb9\"/><rect x=\"159.5\" y=\"46.5\" width=\"21\" height=\"3\" rx=\"1.5\" fill=\"#8b9689\" opacity=\".7\"/><rect x=\"15\" y=\"63\" width=\"30\" height=\"18\" rx=\"3\" fill=\"#d9a44e\" stroke=\"#a8752f\"/><rect x=\"21.0\" y=\"70.5\" width=\"18\" height=\"3\" rx=\"1.5\" fill=\"#221704\" opacity=\".7\"/><rect x=\"50\" y=\"63\" width=\"30\" height=\"18\" rx=\"3\" fill=\"#fcfcf8\" stroke=\"#c7cdb9\"/><rect x=\"57.5\" y=\"70.5\" width=\"15\" height=\"3\" rx=\"1.5\" fill=\"#8b9689\" opacity=\".7\"/><rect x=\"85\" y=\"63\" width=\"30\" height=\"18\" rx=\"3\" fill=\"#fcfcf8\" stroke=\"#c7cdb9\"/><rect x=\"94.0\" y=\"70.5\" width=\"12\" height=\"3\" rx=\"1.5\" fill=\"#8b9689\" opacity=\".7\"/><rect x=\"120\" y=\"63\" width=\"30\" height=\"18\" rx=\"3\" fill=\"#c26e5c\" stroke=\"#93372c\"/><rect x=\"124.5\" y=\"70.5\" width=\"21\" height=\"3\" rx=\"1.5\" fill=\"#fdf3ee\" opacity=\".7\"/><rect x=\"155\" y=\"63\" width=\"30\" height=\"18\" rx=\"3\" fill=\"#fcfcf8\" stroke=\"#c7cdb9\"/><rect x=\"161.0\" y=\"70.5\" width=\"18\" height=\"3\" rx=\"1.5\" fill=\"#8b9689\" opacity=\".7\"/><rect x=\"15\" y=\"87\" width=\"30\" height=\"18\" rx=\"3\" fill=\"#fcfcf8\" stroke=\"#c7cdb9\"/><rect x=\"22.5\" y=\"94.5\" width=\"15\" height=\"3\" rx=\"1.5\" fill=\"#8b9689\" opacity=\".7\"/><rect x=\"50\" y=\"87\" width=\"30\" height=\"18\" rx=\"3\" fill=\"#fcfcf8\" stroke=\"#c7cdb9\"/><rect x=\"59.0\" y=\"94.5\" width=\"12\" height=\"3\" rx=\"1.5\" fill=\"#8b9689\" opacity=\".7\"/><rect x=\"85\" y=\"87\" width=\"30\" height=\"18\" rx=\"3\" fill=\"#d9a44e\" stroke=\"#a8752f\"/><rect x=\"89.5\" y=\"94.5\" width=\"21\" height=\"3\" rx=\"1.5\" fill=\"#221704\" opacity=\".7\"/><rect x=\"120\" y=\"87\" width=\"30\" height=\"18\" rx=\"3\" fill=\"#fcfcf8\" stroke=\"#c7cdb9\"/><rect x=\"126.0\" y=\"94.5\" width=\"18\" height=\"3\" rx=\"1.5\" fill=\"#8b9689\" opacity=\".7\"/><rect x=\"155\" y=\"87\" width=\"30\" height=\"18\" rx=\"3\" fill=\"#fcfcf8\" stroke=\"#c7cdb9\"/><rect x=\"162.5\" y=\"94.5\" width=\"15\" height=\"3\" rx=\"1.5\" fill=\"#8b9689\" opacity=\".7\"/><rect x=\"15\" y=\"111\" width=\"30\" height=\"18\" rx=\"3\" fill=\"#fcfcf8\" stroke=\"#c7cdb9\"/><rect x=\"24.0\" y=\"118.5\" width=\"12\" height=\"3\" rx=\"1.5\" fill=\"#8b9689\" opacity=\".7\"/><rect x=\"50\" y=\"111\" width=\"30\" height=\"18\" rx=\"3\" fill=\"#fcfcf8\" stroke=\"#c7cdb9\"/><rect x=\"54.5\" y=\"118.5\" width=\"21\" height=\"3\" rx=\"1.5\" fill=\"#8b9689\" opacity=\".7\"/><rect x=\"85\" y=\"111\" width=\"30\" height=\"18\" rx=\"3\" fill=\"#fcfcf8\" stroke=\"#c7cdb9\"/><rect x=\"91.0\" y=\"118.5\" width=\"18\" height=\"3\" rx=\"1.5\" fill=\"#8b9689\" opacity=\".7\"/><rect x=\"120\" y=\"111\" width=\"30\" height=\"18\" rx=\"3\" fill=\"#fcfcf8\" stroke=\"#c7cdb9\"/><rect x=\"127.5\" y=\"118.5\" width=\"15\" height=\"3\" rx=\"1.5\" fill=\"#8b9689\" opacity=\".7\"/><rect x=\"155\" y=\"111\" width=\"30\" height=\"18\" rx=\"3\" fill=\"#d9a44e\" stroke=\"#a8752f\"/><rect x=\"164.0\" y=\"118.5\" width=\"12\" height=\"3\" rx=\"1.5\" fill=\"#221704\" opacity=\".7\"/></svg>",
      card: '#e8ebe1', ink: '#1c2430', soft: '#5c6a63', edge: '#a9b3a1', art: "<svg viewBox=\"0 0 200 144\" role=\"img\" aria-label=\"A 5 by 5 board of word cards, some marked as found\"><rect x=\"15\" y=\"15\" width=\"30\" height=\"18\" rx=\"3\" fill=\"#fcfcf8\" stroke=\"#c7cdb9\"/><rect x=\"24.0\" y=\"22.5\" width=\"12\" height=\"3\" rx=\"1.5\" fill=\"#8b9689\" opacity=\".7\"/><rect x=\"50\" y=\"15\" width=\"30\" height=\"18\" rx=\"3\" fill=\"#d9a44e\" stroke=\"#a8752f\"/><rect x=\"54.5\" y=\"22.5\" width=\"21\" height=\"3\" rx=\"1.5\" fill=\"#221704\" opacity=\".7\"/><rect x=\"85\" y=\"15\" width=\"30\" height=\"18\" rx=\"3\" fill=\"#fcfcf8\" stroke=\"#c7cdb9\"/><rect x=\"91.0\" y=\"22.5\" width=\"18\" height=\"3\" rx=\"1.5\" fill=\"#8b9689\" opacity=\".7\"/><rect x=\"120\" y=\"15\" width=\"30\" height=\"18\" rx=\"3\" fill=\"#fcfcf8\" stroke=\"#c7cdb9\"/><rect x=\"127.5\" y=\"22.5\" width=\"15\" height=\"3\" rx=\"1.5\" fill=\"#8b9689\" opacity=\".7\"/><rect x=\"155\" y=\"15\" width=\"30\" height=\"18\" rx=\"3\" fill=\"#fcfcf8\" stroke=\"#c7cdb9\"/><rect x=\"164.0\" y=\"22.5\" width=\"12\" height=\"3\" rx=\"1.5\" fill=\"#8b9689\" opacity=\".7\"/><rect x=\"15\" y=\"39\" width=\"30\" height=\"18\" rx=\"3\" fill=\"#8f4468\" stroke=\"#6b2a4a\"/><rect x=\"19.5\" y=\"46.5\" width=\"21\" height=\"3\" rx=\"1.5\" fill=\"#fbeef4\" opacity=\".7\"/><rect x=\"50\" y=\"39\" width=\"30\" height=\"18\" rx=\"3\" fill=\"#fcfcf8\" stroke=\"#c7cdb9\"/><rect x=\"56.0\" y=\"46.5\" width=\"18\" height=\"3\" rx=\"1.5\" fill=\"#8b9689\" opacity=\".7\"/><rect x=\"85\" y=\"39\" width=\"30\" height=\"18\" rx=\"3\" fill=\"#fcfcf8\" stroke=\"#c7cdb9\"/><rect x=\"92.5\" y=\"46.5\" width=\"15\" height=\"3\" rx=\"1.5\" fill=\"#8b9689\" opacity=\".7\"/><rect x=\"120\" y=\"39\" width=\"30\" height=\"18\" rx=\"3\" fill=\"#d9a44e\" stroke=\"#a8752f\"/><rect x=\"129.0\" y=\"46.5\" width=\"12\" height=\"3\" rx=\"1.5\" fill=\"#221704\" opacity=\".7\"/><rect x=\"155\" y=\"39\" width=\"30\" height=\"18\" rx=\"3\" fill=\"#fcfcf8\" stroke=\"#c7cdb9\"/><rect x=\"159.5\" y=\"46.5\" width=\"21\" height=\"3\" rx=\"1.5\" fill=\"#8b9689\" opacity=\".7\"/><rect x=\"15\" y=\"63\" width=\"30\" height=\"18\" rx=\"3\" fill=\"#d9a44e\" stroke=\"#a8752f\"/><rect x=\"21.0\" y=\"70.5\" width=\"18\" height=\"3\" rx=\"1.5\" fill=\"#221704\" opacity=\".7\"/><rect x=\"50\" y=\"63\" width=\"30\" height=\"18\" rx=\"3\" fill=\"#fcfcf8\" stroke=\"#c7cdb9\"/><rect x=\"57.5\" y=\"70.5\" width=\"15\" height=\"3\" rx=\"1.5\" fill=\"#8b9689\" opacity=\".7\"/><rect x=\"85\" y=\"63\" width=\"30\" height=\"18\" rx=\"3\" fill=\"#fcfcf8\" stroke=\"#c7cdb9\"/><rect x=\"94.0\" y=\"70.5\" width=\"12\" height=\"3\" rx=\"1.5\" fill=\"#8b9689\" opacity=\".7\"/><rect x=\"120\" y=\"63\" width=\"30\" height=\"18\" rx=\"3\" fill=\"#c26e5c\" stroke=\"#93372c\"/><rect x=\"124.5\" y=\"70.5\" width=\"21\" height=\"3\" rx=\"1.5\" fill=\"#fdf3ee\" opacity=\".7\"/><rect x=\"155\" y=\"63\" width=\"30\" height=\"18\" rx=\"3\" fill=\"#fcfcf8\" stroke=\"#c7cdb9\"/><rect x=\"161.0\" y=\"70.5\" width=\"18\" height=\"3\" rx=\"1.5\" fill=\"#8b9689\" opacity=\".7\"/><rect x=\"15\" y=\"87\" width=\"30\" height=\"18\" rx=\"3\" fill=\"#fcfcf8\" stroke=\"#c7cdb9\"/><rect x=\"22.5\" y=\"94.5\" width=\"15\" height=\"3\" rx=\"1.5\" fill=\"#8b9689\" opacity=\".7\"/><rect x=\"50\" y=\"87\" width=\"30\" height=\"18\" rx=\"3\" fill=\"#fcfcf8\" stroke=\"#c7cdb9\"/><rect x=\"59.0\" y=\"94.5\" width=\"12\" height=\"3\" rx=\"1.5\" fill=\"#8b9689\" opacity=\".7\"/><rect x=\"85\" y=\"87\" width=\"30\" height=\"18\" rx=\"3\" fill=\"#d9a44e\" stroke=\"#a8752f\"/><rect x=\"89.5\" y=\"94.5\" width=\"21\" height=\"3\" rx=\"1.5\" fill=\"#221704\" opacity=\".7\"/><rect x=\"120\" y=\"87\" width=\"30\" height=\"18\" rx=\"3\" fill=\"#fcfcf8\" stroke=\"#c7cdb9\"/><rect x=\"126.0\" y=\"94.5\" width=\"18\" height=\"3\" rx=\"1.5\" fill=\"#8b9689\" opacity=\".7\"/><rect x=\"155\" y=\"87\" width=\"30\" height=\"18\" rx=\"3\" fill=\"#fcfcf8\" stroke=\"#c7cdb9\"/><rect x=\"162.5\" y=\"94.5\" width=\"15\" height=\"3\" rx=\"1.5\" fill=\"#8b9689\" opacity=\".7\"/><rect x=\"15\" y=\"111\" width=\"30\" height=\"18\" rx=\"3\" fill=\"#fcfcf8\" stroke=\"#c7cdb9\"/><rect x=\"24.0\" y=\"118.5\" width=\"12\" height=\"3\" rx=\"1.5\" fill=\"#8b9689\" opacity=\".7\"/><rect x=\"50\" y=\"111\" width=\"30\" height=\"18\" rx=\"3\" fill=\"#fcfcf8\" stroke=\"#c7cdb9\"/><rect x=\"54.5\" y=\"118.5\" width=\"21\" height=\"3\" rx=\"1.5\" fill=\"#8b9689\" opacity=\".7\"/><rect x=\"85\" y=\"111\" width=\"30\" height=\"18\" rx=\"3\" fill=\"#fcfcf8\" stroke=\"#c7cdb9\"/><rect x=\"91.0\" y=\"118.5\" width=\"18\" height=\"3\" rx=\"1.5\" fill=\"#8b9689\" opacity=\".7\"/><rect x=\"120\" y=\"111\" width=\"30\" height=\"18\" rx=\"3\" fill=\"#fcfcf8\" stroke=\"#c7cdb9\"/><rect x=\"127.5\" y=\"118.5\" width=\"15\" height=\"3\" rx=\"1.5\" fill=\"#8b9689\" opacity=\".7\"/><rect x=\"155\" y=\"111\" width=\"30\" height=\"18\" rx=\"3\" fill=\"#d9a44e\" stroke=\"#a8752f\"/><rect x=\"164.0\" y=\"118.5\" width=\"12\" height=\"3\" rx=\"1.5\" fill=\"#221704\" opacity=\".7\"/></svg>" },
    { id: 'movieleague', home: 6, name: "The Movie League", path: '/movieleague/', tag: "Now testing", blurb: "Pick a movie for today's theme, bet your chips on the top five, and climb the leaderboard.", homeArt: "<svg viewBox=\"0 0 200 144\" role=\"img\" aria-label=\"Five movie posters with stacks of voting chips under them\"><rect x=\"19\" y=\"12\" width=\"26\" height=\"54\" rx=\"3\" fill=\"#4b5563\" stroke=\"#fbbf24\" stroke-width=\"2\"/><rect x=\"24\" y=\"55\" width=\"16\" height=\"3\" rx=\"1.5\" fill=\"#9ca3af\" opacity=\".6\"/><ellipse cx=\"32\" cy=\"116\" rx=\"9\" ry=\"3.6\" fill=\"#fbbf24\" stroke=\"#b45309\" stroke-width=\"1\"/><ellipse cx=\"32\" cy=\"109\" rx=\"9\" ry=\"3.6\" fill=\"#fbbf24\" stroke=\"#b45309\" stroke-width=\"1\"/><ellipse cx=\"32\" cy=\"102\" rx=\"9\" ry=\"3.6\" fill=\"#fbbf24\" stroke=\"#b45309\" stroke-width=\"1\"/><ellipse cx=\"32\" cy=\"95\" rx=\"9\" ry=\"3.6\" fill=\"#fbbf24\" stroke=\"#b45309\" stroke-width=\"1\"/><ellipse cx=\"32\" cy=\"88\" rx=\"9\" ry=\"3.6\" fill=\"#fbbf24\" stroke=\"#b45309\" stroke-width=\"1\"/><rect x=\"53\" y=\"12\" width=\"26\" height=\"54\" rx=\"3\" fill=\"#374151\"/><rect x=\"58\" y=\"55\" width=\"16\" height=\"3\" rx=\"1.5\" fill=\"#9ca3af\" opacity=\".6\"/><ellipse cx=\"66\" cy=\"116\" rx=\"9\" ry=\"3.6\" fill=\"#fbbf24\" stroke=\"#b45309\" stroke-width=\"1\"/><ellipse cx=\"66\" cy=\"109\" rx=\"9\" ry=\"3.6\" fill=\"#fbbf24\" stroke=\"#b45309\" stroke-width=\"1\"/><ellipse cx=\"66\" cy=\"102\" rx=\"9\" ry=\"3.6\" fill=\"#fbbf24\" stroke=\"#b45309\" stroke-width=\"1\"/><rect x=\"87\" y=\"12\" width=\"26\" height=\"54\" rx=\"3\" fill=\"#52525b\"/><rect x=\"92\" y=\"55\" width=\"16\" height=\"3\" rx=\"1.5\" fill=\"#9ca3af\" opacity=\".6\"/><ellipse cx=\"100\" cy=\"116\" rx=\"9\" ry=\"3.6\" fill=\"#fbbf24\" stroke=\"#b45309\" stroke-width=\"1\"/><rect x=\"121\" y=\"12\" width=\"26\" height=\"54\" rx=\"3\" fill=\"#3f3f46\"/><rect x=\"126\" y=\"55\" width=\"16\" height=\"3\" rx=\"1.5\" fill=\"#9ca3af\" opacity=\".6\"/><ellipse cx=\"134\" cy=\"116\" rx=\"9\" ry=\"3.6\" fill=\"#fbbf24\" stroke=\"#b45309\" stroke-width=\"1\"/><rect x=\"155\" y=\"12\" width=\"26\" height=\"54\" rx=\"3\" fill=\"#334155\"/><rect x=\"160\" y=\"55\" width=\"16\" height=\"3\" rx=\"1.5\" fill=\"#9ca3af\" opacity=\".6\"/><line x1=\"12\" y1=\"122\" x2=\"188\" y2=\"122\" stroke=\"#374151\" stroke-width=\"2\" stroke-linecap=\"round\"/></svg>",
      card: '#111827', ink: '#f9fafb', soft: '#9ca3af', edge: '#4b5563', art: "<svg viewBox=\"0 0 200 144\" role=\"img\" aria-label=\"Five movie posters with stacks of voting chips under them\"><rect x=\"19\" y=\"12\" width=\"26\" height=\"54\" rx=\"3\" fill=\"#4b5563\" stroke=\"#fbbf24\" stroke-width=\"2\"/><rect x=\"24\" y=\"55\" width=\"16\" height=\"3\" rx=\"1.5\" fill=\"#9ca3af\" opacity=\".6\"/><ellipse cx=\"32\" cy=\"116\" rx=\"9\" ry=\"3.6\" fill=\"#fbbf24\" stroke=\"#b45309\" stroke-width=\"1\"/><ellipse cx=\"32\" cy=\"109\" rx=\"9\" ry=\"3.6\" fill=\"#fbbf24\" stroke=\"#b45309\" stroke-width=\"1\"/><ellipse cx=\"32\" cy=\"102\" rx=\"9\" ry=\"3.6\" fill=\"#fbbf24\" stroke=\"#b45309\" stroke-width=\"1\"/><ellipse cx=\"32\" cy=\"95\" rx=\"9\" ry=\"3.6\" fill=\"#fbbf24\" stroke=\"#b45309\" stroke-width=\"1\"/><ellipse cx=\"32\" cy=\"88\" rx=\"9\" ry=\"3.6\" fill=\"#fbbf24\" stroke=\"#b45309\" stroke-width=\"1\"/><rect x=\"53\" y=\"12\" width=\"26\" height=\"54\" rx=\"3\" fill=\"#374151\"/><rect x=\"58\" y=\"55\" width=\"16\" height=\"3\" rx=\"1.5\" fill=\"#9ca3af\" opacity=\".6\"/><ellipse cx=\"66\" cy=\"116\" rx=\"9\" ry=\"3.6\" fill=\"#fbbf24\" stroke=\"#b45309\" stroke-width=\"1\"/><ellipse cx=\"66\" cy=\"109\" rx=\"9\" ry=\"3.6\" fill=\"#fbbf24\" stroke=\"#b45309\" stroke-width=\"1\"/><ellipse cx=\"66\" cy=\"102\" rx=\"9\" ry=\"3.6\" fill=\"#fbbf24\" stroke=\"#b45309\" stroke-width=\"1\"/><rect x=\"87\" y=\"12\" width=\"26\" height=\"54\" rx=\"3\" fill=\"#52525b\"/><rect x=\"92\" y=\"55\" width=\"16\" height=\"3\" rx=\"1.5\" fill=\"#9ca3af\" opacity=\".6\"/><ellipse cx=\"100\" cy=\"116\" rx=\"9\" ry=\"3.6\" fill=\"#fbbf24\" stroke=\"#b45309\" stroke-width=\"1\"/><rect x=\"121\" y=\"12\" width=\"26\" height=\"54\" rx=\"3\" fill=\"#3f3f46\"/><rect x=\"126\" y=\"55\" width=\"16\" height=\"3\" rx=\"1.5\" fill=\"#9ca3af\" opacity=\".6\"/><ellipse cx=\"134\" cy=\"116\" rx=\"9\" ry=\"3.6\" fill=\"#fbbf24\" stroke=\"#b45309\" stroke-width=\"1\"/><rect x=\"155\" y=\"12\" width=\"26\" height=\"54\" rx=\"3\" fill=\"#334155\"/><rect x=\"160\" y=\"55\" width=\"16\" height=\"3\" rx=\"1.5\" fill=\"#9ca3af\" opacity=\".6\"/><line x1=\"12\" y1=\"122\" x2=\"188\" y2=\"122\" stroke=\"#374151\" stroke-width=\"2\" stroke-linecap=\"round\"/></svg>" },
    { id: 'sourceword', home: 2, name: "Sourceword", path: '/sourceword/', tag: "Now testing", blurb: "Build as many words as you can from today's source word.", homeArt: "<svg viewBox=\"0 0 200 144\" role=\"img\" aria-label=\"The source word GARDEN on top, with smaller word tiles built from its letters below\"><rect x=\"16\" y=\"12\" width=\"24\" height=\"26\" rx=\"4\" fill=\"#F5B82E\"/><text x=\"28\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"#17142A\">G</text><rect x=\"44\" y=\"12\" width=\"24\" height=\"26\" rx=\"4\" fill=\"#F5B82E\"/><text x=\"56\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"#17142A\">A</text><rect x=\"72\" y=\"12\" width=\"24\" height=\"26\" rx=\"4\" fill=\"#F5B82E\"/><text x=\"84\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"#17142A\">R</text><rect x=\"100\" y=\"12\" width=\"24\" height=\"26\" rx=\"4\" fill=\"#F5B82E\"/><text x=\"112\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"#17142A\">D</text><rect x=\"128\" y=\"12\" width=\"24\" height=\"26\" rx=\"4\" fill=\"#F5B82E\"/><text x=\"140\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"#17142A\">E</text><rect x=\"156\" y=\"12\" width=\"24\" height=\"26\" rx=\"4\" fill=\"#F5B82E\"/><text x=\"168\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"#17142A\">N</text><rect x=\"16\" y=\"50\" width=\"18\" height=\"18\" rx=\"3\" fill=\"#FFFBEA\"/><text x=\"25\" y=\"63\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#1E1B2E\">R</text><rect x=\"37\" y=\"50\" width=\"18\" height=\"18\" rx=\"3\" fill=\"#FFFBEA\"/><text x=\"46\" y=\"63\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#1E1B2E\">A</text><rect x=\"58\" y=\"50\" width=\"18\" height=\"18\" rx=\"3\" fill=\"#FFFBEA\"/><text x=\"67\" y=\"63\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#1E1B2E\">G</text><rect x=\"79\" y=\"50\" width=\"18\" height=\"18\" rx=\"3\" fill=\"#FFFBEA\"/><text x=\"88\" y=\"63\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#1E1B2E\">E</text><rect x=\"16\" y=\"72\" width=\"18\" height=\"18\" rx=\"3\" fill=\"#FFFBEA\"/><text x=\"25\" y=\"85\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#1E1B2E\">D</text><rect x=\"37\" y=\"72\" width=\"18\" height=\"18\" rx=\"3\" fill=\"#FFFBEA\"/><text x=\"46\" y=\"85\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#1E1B2E\">A</text><rect x=\"58\" y=\"72\" width=\"18\" height=\"18\" rx=\"3\" fill=\"#FFFBEA\"/><text x=\"67\" y=\"85\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#1E1B2E\">R</text><rect x=\"79\" y=\"72\" width=\"18\" height=\"18\" rx=\"3\" fill=\"#FFFBEA\"/><text x=\"88\" y=\"85\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#1E1B2E\">N</text><rect x=\"16\" y=\"94\" width=\"18\" height=\"18\" rx=\"3\" fill=\"#FFFBEA\"/><text x=\"25\" y=\"107\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#1E1B2E\">E</text><rect x=\"37\" y=\"94\" width=\"18\" height=\"18\" rx=\"3\" fill=\"#FFFBEA\"/><text x=\"46\" y=\"107\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#1E1B2E\">A</text><rect x=\"58\" y=\"94\" width=\"18\" height=\"18\" rx=\"3\" fill=\"#FFFBEA\"/><text x=\"67\" y=\"107\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#1E1B2E\">R</text><rect x=\"79\" y=\"94\" width=\"18\" height=\"18\" rx=\"3\" fill=\"#FFFBEA\"/><text x=\"88\" y=\"107\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#1E1B2E\">N</text><rect x=\"16\" y=\"116\" width=\"18\" height=\"18\" rx=\"3\" fill=\"#FFFBEA\"/><text x=\"25\" y=\"129\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#1E1B2E\">G</text><rect x=\"37\" y=\"116\" width=\"18\" height=\"18\" rx=\"3\" fill=\"#FFFBEA\"/><text x=\"46\" y=\"129\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#1E1B2E\">R</text><rect x=\"58\" y=\"116\" width=\"18\" height=\"18\" rx=\"3\" fill=\"#FFFBEA\"/><text x=\"67\" y=\"129\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#1E1B2E\">A</text><rect x=\"79\" y=\"116\" width=\"18\" height=\"18\" rx=\"3\" fill=\"#FFFBEA\"/><text x=\"88\" y=\"129\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#1E1B2E\">D</text><rect x=\"100\" y=\"116\" width=\"18\" height=\"18\" rx=\"3\" fill=\"#FFFBEA\"/><text x=\"109\" y=\"129\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#1E1B2E\">E</text><circle cx=\"158\" cy=\"60\" r=\"7\" fill=\"none\" stroke=\"#F5B82E\" stroke-width=\"1.5\"/><circle cx=\"176\" cy=\"60\" r=\"7\" fill=\"none\" stroke=\"#F5B82E\" stroke-width=\"1.5\"/><circle cx=\"194\" cy=\"60\" r=\"7\" fill=\"none\" stroke=\"#F5B82E\" stroke-width=\"1.5\"/></svg>",
      card: '#17142A', ink: '#F2EFE6', soft: '#A29DBE', edge: '#3A3560', art: "<svg viewBox=\"0 0 200 144\" role=\"img\" aria-label=\"The source word GARDEN on top, with smaller word tiles built from its letters below\"><rect x=\"16\" y=\"12\" width=\"24\" height=\"26\" rx=\"4\" fill=\"#F5B82E\"/><text x=\"28\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"#17142A\">G</text><rect x=\"44\" y=\"12\" width=\"24\" height=\"26\" rx=\"4\" fill=\"#F5B82E\"/><text x=\"56\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"#17142A\">A</text><rect x=\"72\" y=\"12\" width=\"24\" height=\"26\" rx=\"4\" fill=\"#F5B82E\"/><text x=\"84\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"#17142A\">R</text><rect x=\"100\" y=\"12\" width=\"24\" height=\"26\" rx=\"4\" fill=\"#F5B82E\"/><text x=\"112\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"#17142A\">D</text><rect x=\"128\" y=\"12\" width=\"24\" height=\"26\" rx=\"4\" fill=\"#F5B82E\"/><text x=\"140\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"#17142A\">E</text><rect x=\"156\" y=\"12\" width=\"24\" height=\"26\" rx=\"4\" fill=\"#F5B82E\"/><text x=\"168\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"#17142A\">N</text><rect x=\"16\" y=\"50\" width=\"18\" height=\"18\" rx=\"3\" fill=\"#FFFBEA\"/><text x=\"25\" y=\"63\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#1E1B2E\">R</text><rect x=\"37\" y=\"50\" width=\"18\" height=\"18\" rx=\"3\" fill=\"#FFFBEA\"/><text x=\"46\" y=\"63\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#1E1B2E\">A</text><rect x=\"58\" y=\"50\" width=\"18\" height=\"18\" rx=\"3\" fill=\"#FFFBEA\"/><text x=\"67\" y=\"63\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#1E1B2E\">G</text><rect x=\"79\" y=\"50\" width=\"18\" height=\"18\" rx=\"3\" fill=\"#FFFBEA\"/><text x=\"88\" y=\"63\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#1E1B2E\">E</text><rect x=\"16\" y=\"72\" width=\"18\" height=\"18\" rx=\"3\" fill=\"#FFFBEA\"/><text x=\"25\" y=\"85\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#1E1B2E\">D</text><rect x=\"37\" y=\"72\" width=\"18\" height=\"18\" rx=\"3\" fill=\"#FFFBEA\"/><text x=\"46\" y=\"85\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#1E1B2E\">A</text><rect x=\"58\" y=\"72\" width=\"18\" height=\"18\" rx=\"3\" fill=\"#FFFBEA\"/><text x=\"67\" y=\"85\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#1E1B2E\">R</text><rect x=\"79\" y=\"72\" width=\"18\" height=\"18\" rx=\"3\" fill=\"#FFFBEA\"/><text x=\"88\" y=\"85\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#1E1B2E\">N</text><rect x=\"16\" y=\"94\" width=\"18\" height=\"18\" rx=\"3\" fill=\"#FFFBEA\"/><text x=\"25\" y=\"107\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#1E1B2E\">E</text><rect x=\"37\" y=\"94\" width=\"18\" height=\"18\" rx=\"3\" fill=\"#FFFBEA\"/><text x=\"46\" y=\"107\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#1E1B2E\">A</text><rect x=\"58\" y=\"94\" width=\"18\" height=\"18\" rx=\"3\" fill=\"#FFFBEA\"/><text x=\"67\" y=\"107\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#1E1B2E\">R</text><rect x=\"79\" y=\"94\" width=\"18\" height=\"18\" rx=\"3\" fill=\"#FFFBEA\"/><text x=\"88\" y=\"107\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#1E1B2E\">N</text><rect x=\"16\" y=\"116\" width=\"18\" height=\"18\" rx=\"3\" fill=\"#FFFBEA\"/><text x=\"25\" y=\"129\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#1E1B2E\">G</text><rect x=\"37\" y=\"116\" width=\"18\" height=\"18\" rx=\"3\" fill=\"#FFFBEA\"/><text x=\"46\" y=\"129\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#1E1B2E\">R</text><rect x=\"58\" y=\"116\" width=\"18\" height=\"18\" rx=\"3\" fill=\"#FFFBEA\"/><text x=\"67\" y=\"129\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#1E1B2E\">A</text><rect x=\"79\" y=\"116\" width=\"18\" height=\"18\" rx=\"3\" fill=\"#FFFBEA\"/><text x=\"88\" y=\"129\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#1E1B2E\">D</text><rect x=\"100\" y=\"116\" width=\"18\" height=\"18\" rx=\"3\" fill=\"#FFFBEA\"/><text x=\"109\" y=\"129\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#1E1B2E\">E</text><circle cx=\"158\" cy=\"60\" r=\"7\" fill=\"none\" stroke=\"#F5B82E\" stroke-width=\"1.5\"/><circle cx=\"176\" cy=\"60\" r=\"7\" fill=\"none\" stroke=\"#F5B82E\" stroke-width=\"1.5\"/><circle cx=\"194\" cy=\"60\" r=\"7\" fill=\"none\" stroke=\"#F5B82E\" stroke-width=\"1.5\"/></svg>" },
    { id: 'cryptadoodle', home: 4, name: "Cryptadoodle", path: '/cryptadoodle/', tag: "In prototype", blurb: "Crack a famous quote one letter at a time. Rare letters are worth more.", homeArt: "<svg viewBox='0 0 200 144' role='img' aria-label='Letter tiles from a quote, one code letter selected'><rect x=\"14\" y=\"18\" width=\"28\" height=\"28\" rx=\"5\" fill=\"#211a2c\" stroke=\"#33283f\"/><text x=\"28\" y=\"37\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"monospace\" fill=\"#84779a\">W</text><rect x=\"50\" y=\"18\" width=\"28\" height=\"28\" rx=\"5\" fill=\"#211a2c\" stroke=\"#33283f\"/><text x=\"64\" y=\"37\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"monospace\" fill=\"#84779a\">P</text><rect x=\"86\" y=\"18\" width=\"28\" height=\"28\" rx=\"5\" fill=\"#fae8ff\" stroke=\"#fae8ff\"/><text x=\"100\" y=\"37\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"monospace\" fill=\"#0f141c\">E</text><rect x=\"122\" y=\"18\" width=\"28\" height=\"28\" rx=\"5\" fill=\"#211a2c\" stroke=\"#33283f\"/><text x=\"136\" y=\"37\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"monospace\" fill=\"#84779a\">A</text><rect x=\"158\" y=\"18\" width=\"28\" height=\"28\" rx=\"5\" fill=\"#211a2c\" stroke=\"#33283f\"/><text x=\"172\" y=\"37\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"monospace\" fill=\"#84779a\">F</text><rect x=\"14\" y=\"56\" width=\"28\" height=\"28\" rx=\"5\" fill=\"#fae8ff\" stroke=\"#fae8ff\"/><text x=\"28\" y=\"75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"monospace\" fill=\"#0f141c\">E</text><rect x=\"50\" y=\"56\" width=\"28\" height=\"28\" rx=\"5\" fill=\"#211a2c\" stroke=\"#33283f\"/><text x=\"64\" y=\"75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"monospace\" fill=\"#84779a\">Z</text><rect x=\"86\" y=\"56\" width=\"28\" height=\"28\" rx=\"5\" fill=\"#211a2c\" stroke=\"#e879f9\" stroke-width=\"2\"/><text x=\"100\" y=\"75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"monospace\" fill=\"#e879f9\">B</text><rect x=\"122\" y=\"56\" width=\"28\" height=\"28\" rx=\"5\" fill=\"#fae8ff\" stroke=\"#fae8ff\"/><text x=\"136\" y=\"75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"monospace\" fill=\"#0f141c\">E</text><rect x=\"158\" y=\"56\" width=\"28\" height=\"28\" rx=\"5\" fill=\"#211a2c\" stroke=\"#33283f\"/><text x=\"172\" y=\"75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"monospace\" fill=\"#84779a\">H</text><rect x=\"14\" y=\"94\" width=\"28\" height=\"28\" rx=\"5\" fill=\"#211a2c\" stroke=\"#33283f\"/><text x=\"28\" y=\"113\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"monospace\" fill=\"#84779a\">X</text><rect x=\"50\" y=\"94\" width=\"28\" height=\"28\" rx=\"5\" fill=\"#fae8ff\" stroke=\"#fae8ff\"/><text x=\"64\" y=\"113\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"monospace\" fill=\"#0f141c\">I</text><rect x=\"86\" y=\"94\" width=\"28\" height=\"28\" rx=\"5\" fill=\"#fae8ff\" stroke=\"#fae8ff\"/><text x=\"100\" y=\"113\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"monospace\" fill=\"#0f141c\">S</text><rect x=\"122\" y=\"94\" width=\"28\" height=\"28\" rx=\"5\" fill=\"#211a2c\" stroke=\"#33283f\"/><text x=\"136\" y=\"113\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"monospace\" fill=\"#84779a\">O</text><rect x=\"158\" y=\"94\" width=\"28\" height=\"28\" rx=\"5\" fill=\"#211a2c\" stroke=\"#33283f\"/><text x=\"172\" y=\"113\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"monospace\" fill=\"#84779a\">N</text></svg>",
      card: '#0f141c', ink: '#f1eaf7', soft: '#b3a4c2', edge: '#33283f', art: "<svg viewBox='0 0 200 144' role='img' aria-label='Letter tiles from a quote, one code letter selected'><rect x='14' y='18' width='28' height='28' rx='5' fill='#211a2c' stroke='#33283f'/><text x='28' y='37' text-anchor='middle' font-size='15' font-weight='700' font-family='monospace' fill='#84779a'>W</text><rect x='50' y='18' width='28' height='28' rx='5' fill='#211a2c' stroke='#33283f'/><text x='64' y='37' text-anchor='middle' font-size='15' font-weight='700' font-family='monospace' fill='#84779a'>P</text><rect x='86' y='18' width='28' height='28' rx='5' fill='#fae8ff' stroke='#fae8ff'/><text x='100' y='37' text-anchor='middle' font-size='15' font-weight='700' font-family='monospace' fill='#0f141c'>E</text><rect x='122' y='18' width='28' height='28' rx='5' fill='#211a2c' stroke='#33283f'/><text x='136' y='37' text-anchor='middle' font-size='15' font-weight='700' font-family='monospace' fill='#84779a'>A</text><rect x='158' y='18' width='28' height='28' rx='5' fill='#211a2c' stroke='#33283f'/><text x='172' y='37' text-anchor='middle' font-size='15' font-weight='700' font-family='monospace' fill='#84779a'>F</text><rect x='14' y='56' width='28' height='28' rx='5' fill='#fae8ff' stroke='#fae8ff'/><text x='28' y='75' text-anchor='middle' font-size='15' font-weight='700' font-family='monospace' fill='#0f141c'>E</text><rect x='50' y='56' width='28' height='28' rx='5' fill='#211a2c' stroke='#33283f'/><text x='64' y='75' text-anchor='middle' font-size='15' font-weight='700' font-family='monospace' fill='#84779a'>Z</text><rect x='86' y='56' width='28' height='28' rx='5' fill='#211a2c' stroke='#e879f9' stroke-width='2'/><text x='100' y='75' text-anchor='middle' font-size='15' font-weight='700' font-family='monospace' fill='#e879f9'>B</text><rect x='122' y='56' width='28' height='28' rx='5' fill='#fae8ff' stroke='#fae8ff'/><text x='136' y='75' text-anchor='middle' font-size='15' font-weight='700' font-family='monospace' fill='#0f141c'>E</text><rect x='158' y='56' width='28' height='28' rx='5' fill='#211a2c' stroke='#33283f'/><text x='172' y='75' text-anchor='middle' font-size='15' font-weight='700' font-family='monospace' fill='#84779a'>H</text><rect x='14' y='94' width='28' height='28' rx='5' fill='#211a2c' stroke='#33283f'/><text x='28' y='113' text-anchor='middle' font-size='15' font-weight='700' font-family='monospace' fill='#84779a'>X</text><rect x='50' y='94' width='28' height='28' rx='5' fill='#fae8ff' stroke='#fae8ff'/><text x='64' y='113' text-anchor='middle' font-size='15' font-weight='700' font-family='monospace' fill='#0f141c'>I</text><rect x='86' y='94' width='28' height='28' rx='5' fill='#fae8ff' stroke='#fae8ff'/><text x='100' y='113' text-anchor='middle' font-size='15' font-weight='700' font-family='monospace' fill='#0f141c'>S</text><rect x='122' y='94' width='28' height='28' rx='5' fill='#211a2c' stroke='#33283f'/><text x='136' y='113' text-anchor='middle' font-size='15' font-weight='700' font-family='monospace' fill='#84779a'>O</text><rect x='158' y='94' width='28' height='28' rx='5' fill='#211a2c' stroke='#33283f'/><text x='172' y='113' text-anchor='middle' font-size='15' font-weight='700' font-family='monospace' fill='#84779a'>N</text></svg>" },
    { id: 'glint', home: 3, name: "Glint", path: '/glint/', tag: "In prototype", blurb: "Match three, but every tile takes more than one hit.", homeArt: "<svg viewBox='0 0 200 144' role='img' aria-label='Colored tiles with numbers, three red ones lined up'><rect x='13' y='20' width='30' height='30' rx='6' fill='#2ee66b'/><text x='28' y='41' text-anchor='middle' font-size='16' font-weight='800' fill='#14062a'>2</text><rect x='49' y='20' width='30' height='30' rx='6' fill='#1ea7ff'/><text x='64' y='41' text-anchor='middle' font-size='16' font-weight='800' fill='#14062a'>1</text><rect x='85' y='20' width='30' height='30' rx='6' fill='#ffe14d'/><text x='100' y='41' text-anchor='middle' font-size='16' font-weight='800' fill='#14062a'>5</text><rect x='121' y='20' width='30' height='30' rx='6' fill='#ff922b'/><text x='136' y='41' text-anchor='middle' font-size='16' font-weight='800' fill='#14062a'>3</text><rect x='157' y='20' width='30' height='30' rx='6' fill='#b45cff'/><text x='172' y='41' text-anchor='middle' font-size='16' font-weight='800' fill='#14062a'>4</text><rect x='13' y='56' width='30' height='30' rx='6' fill='#ff922b'/><text x='28' y='77' text-anchor='middle' font-size='16' font-weight='800' fill='#14062a'>2</text><rect x='49' y='56' width='30' height='30' rx='6' fill='#ff3b5c'/><text x='64' y='77' text-anchor='middle' font-size='16' font-weight='800' fill='#14062a'>1</text><rect x='85' y='56' width='30' height='30' rx='6' fill='#ff3b5c'/><text x='100' y='77' text-anchor='middle' font-size='16' font-weight='800' fill='#14062a'>1</text><rect x='121' y='56' width='30' height='30' rx='6' fill='#ff3b5c'/><text x='136' y='77' text-anchor='middle' font-size='16' font-weight='800' fill='#14062a'>1</text><rect x='157' y='56' width='30' height='30' rx='6' fill='#1ea7ff'/><text x='172' y='77' text-anchor='middle' font-size='16' font-weight='800' fill='#14062a'>6</text><rect x='13' y='92' width='30' height='30' rx='6' fill='#2ee66b'/><text x='28' y='113' text-anchor='middle' font-size='16' font-weight='800' fill='#14062a'>1</text><rect x='49' y='92' width='30' height='30' rx='6' fill='#b45cff'/><text x='64' y='113' text-anchor='middle' font-size='16' font-weight='800' fill='#14062a'>3</text><rect x='85' y='92' width='30' height='30' rx='6' fill='#ffe14d'/><text x='100' y='113' text-anchor='middle' font-size='16' font-weight='800' fill='#14062a'>4</text><rect x='121' y='92' width='30' height='30' rx='6' fill='#1ea7ff'/><text x='136' y='113' text-anchor='middle' font-size='16' font-weight='800' fill='#14062a'>2</text><rect x='157' y='92' width='30' height='30' rx='6' fill='#ffe14d'/><text x='172' y='113' text-anchor='middle' font-size='16' font-weight='800' fill='#14062a'>1</text></svg>",
      card: '#1b0b33', ink: '#ffffff', soft: '#c9b3e8', edge: '#4a2a75', art: "<svg viewBox='0 0 200 144' role='img' aria-label='Colored tiles with numbers, three red ones lined up'><rect x='13' y='20' width='30' height='30' rx='6' fill='#2ee66b'/><text x='28' y='41' text-anchor='middle' font-size='16' font-weight='800' fill='#14062a'>2</text><rect x='49' y='20' width='30' height='30' rx='6' fill='#1ea7ff'/><text x='64' y='41' text-anchor='middle' font-size='16' font-weight='800' fill='#14062a'>1</text><rect x='85' y='20' width='30' height='30' rx='6' fill='#ffe14d'/><text x='100' y='41' text-anchor='middle' font-size='16' font-weight='800' fill='#14062a'>5</text><rect x='121' y='20' width='30' height='30' rx='6' fill='#ff922b'/><text x='136' y='41' text-anchor='middle' font-size='16' font-weight='800' fill='#14062a'>3</text><rect x='157' y='20' width='30' height='30' rx='6' fill='#b45cff'/><text x='172' y='41' text-anchor='middle' font-size='16' font-weight='800' fill='#14062a'>4</text><rect x='13' y='56' width='30' height='30' rx='6' fill='#ff922b'/><text x='28' y='77' text-anchor='middle' font-size='16' font-weight='800' fill='#14062a'>2</text><rect x='49' y='56' width='30' height='30' rx='6' fill='#ff3b5c'/><text x='64' y='77' text-anchor='middle' font-size='16' font-weight='800' fill='#14062a'>1</text><rect x='85' y='56' width='30' height='30' rx='6' fill='#ff3b5c'/><text x='100' y='77' text-anchor='middle' font-size='16' font-weight='800' fill='#14062a'>1</text><rect x='121' y='56' width='30' height='30' rx='6' fill='#ff3b5c'/><text x='136' y='77' text-anchor='middle' font-size='16' font-weight='800' fill='#14062a'>1</text><rect x='157' y='56' width='30' height='30' rx='6' fill='#1ea7ff'/><text x='172' y='77' text-anchor='middle' font-size='16' font-weight='800' fill='#14062a'>6</text><rect x='13' y='92' width='30' height='30' rx='6' fill='#2ee66b'/><text x='28' y='113' text-anchor='middle' font-size='16' font-weight='800' fill='#14062a'>1</text><rect x='49' y='92' width='30' height='30' rx='6' fill='#b45cff'/><text x='64' y='113' text-anchor='middle' font-size='16' font-weight='800' fill='#14062a'>3</text><rect x='85' y='92' width='30' height='30' rx='6' fill='#ffe14d'/><text x='100' y='113' text-anchor='middle' font-size='16' font-weight='800' fill='#14062a'>4</text><rect x='121' y='92' width='30' height='30' rx='6' fill='#1ea7ff'/><text x='136' y='113' text-anchor='middle' font-size='16' font-weight='800' fill='#14062a'>2</text><rect x='157' y='92' width='30' height='30' rx='6' fill='#ffe14d'/><text x='172' y='113' text-anchor='middle' font-size='16' font-weight='800' fill='#14062a'>1</text></svg>" },
    { id: 'goat', home: 7, noNext: true, name: "The GOAT", path: '/goat/', tag: "In prototype", blurb: "Pick the better one, head to head, until one champion is left.", homeArt: "<svg viewBox=\"0 0 200 144\" role=\"img\" aria-label=\"Apple and orange fighter plates face off across a red and blue slash, The GOAT\"><defs><radialGradient id=\"goat-bg\" cx=\"50%\" cy=\"35%\" r=\"75%\"><stop offset=\"0\" stop-color=\"#1d2752\"/><stop offset=\".55\" stop-color=\"#0b1024\"/><stop offset=\"1\" stop-color=\"#05070f\"/></radialGradient></defs><rect width=\"200\" height=\"144\" fill=\"url(#goat-bg)\"/><polygon points=\"0,0 112,0 88,144 0,144\" fill=\"#1b2a5c\"/><polygon points=\"112,0 200,0 200,144 88,144\" fill=\"#2b1d33\"/><line x1=\"112\" y1=\"0\" x2=\"88\" y2=\"144\" stroke=\"#000\" stroke-width=\"11\"/><line x1=\"109\" y1=\"0\" x2=\"85\" y2=\"144\" stroke=\"#2aa4ff\" stroke-width=\"4\"/><line x1=\"115\" y1=\"0\" x2=\"91\" y2=\"144\" stroke=\"#ff2a1a\" stroke-width=\"4\"/><g transform=\"translate(34,54)\"><polygon points=\"0,20 0,6 10,13 20,0 30,13 40,6 40,20\" fill=\"#ffd23f\" stroke=\"#000\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/></g><polygon points=\"16,104 98,104 92,128 10,128\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"3\"/><polygon points=\"106,104 188,104 194,128 112,128\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"3\"/><text x=\"54\" y=\"122\" text-anchor=\"middle\" font-family=\"Impact,Haettenschweiler,sans-serif\" font-size=\"15\" fill=\"#0b0b0b\">APPLE</text><text x=\"150\" y=\"122\" text-anchor=\"middle\" font-family=\"Impact,Haettenschweiler,sans-serif\" font-size=\"15\" fill=\"#0b0b0b\">ORANGE</text><polygon points=\"84,46 116,46 112,70 88,70\" fill=\"#ffd23f\" stroke=\"#000\" stroke-width=\"2.5\"/><text x=\"100\" y=\"63\" text-anchor=\"middle\" font-family=\"Impact,Haettenschweiler,sans-serif\" font-size=\"16\" fill=\"#111\">VS</text><polygon points=\"8,8 74,8 68,28 2,28\" fill=\"#ffd23f\" stroke=\"#000\" stroke-width=\"2\"/><text x=\"38\" y=\"23\" text-anchor=\"middle\" font-family=\"Impact,Haettenschweiler,sans-serif\" font-size=\"12\" fill=\"#111\">THE GOAT</text></svg>",
      card: '#0b0d14', ink: '#f5f5f5', soft: '#9aa3b8', edge: '#2a3142', art: '<svg viewBox="0 0 200 144" role="img" aria-label="Apple and orange fighter plates face off across a red and blue slash, The GOAT"><defs><radialGradient id="goat-bg" cx="50%" cy="35%" r="75%"><stop offset="0" stop-color="#1d2752"/><stop offset=".55" stop-color="#0b1024"/><stop offset="1" stop-color="#05070f"/></radialGradient></defs><rect width="200" height="144" fill="url(#goat-bg)"/><polygon points="0,0 112,0 88,144 0,144" fill="#1b2a5c"/><polygon points="112,0 200,0 200,144 88,144" fill="#2b1d33"/><line x1="112" y1="0" x2="88" y2="144" stroke="#000" stroke-width="11"/><line x1="109" y1="0" x2="85" y2="144" stroke="#2aa4ff" stroke-width="4"/><line x1="115" y1="0" x2="91" y2="144" stroke="#ff2a1a" stroke-width="4"/><g transform="translate(34,54)"><polygon points="0,20 0,6 10,13 20,0 30,13 40,6 40,20" fill="#ffd23f" stroke="#000" stroke-width="2.5" stroke-linejoin="round"/></g><polygon points="16,104 98,104 92,128 10,128" fill="#fff" stroke="#000" stroke-width="3"/><polygon points="106,104 188,104 194,128 112,128" fill="#fff" stroke="#000" stroke-width="3"/><text x="54" y="122" text-anchor="middle" font-family="Impact,Haettenschweiler,sans-serif" font-size="15" fill="#0b0b0b">APPLE</text><text x="150" y="122" text-anchor="middle" font-family="Impact,Haettenschweiler,sans-serif" font-size="15" fill="#0b0b0b">ORANGE</text><polygon points="84,46 116,46 112,70 88,70" fill="#ffd23f" stroke="#000" stroke-width="2.5"/><text x="100" y="63" text-anchor="middle" font-family="Impact,Haettenschweiler,sans-serif" font-size="16" fill="#111">VS</text><polygon points="8,8 74,8 68,28 2,28" fill="#ffd23f" stroke="#000" stroke-width="2"/><text x="38" y="23" text-anchor="middle" font-family="Impact,Haettenschweiler,sans-serif" font-size="12" fill="#111">THE GOAT</text></svg>' },
  ];
  var ICON = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\"><rect x=\"4\" y=\"6\" width=\"56\" height=\"56\" rx=\"12\" fill=\"#221D3D\"/><rect x=\"4\" y=\"2\" width=\"56\" height=\"56\" rx=\"12\" fill=\"#6C63E0\"/><text x=\"30\" y=\"44\" text-anchor=\"middle\" font-family=\"Arial Rounded MT Bold, Arial, sans-serif\" font-weight=\"800\" font-size=\"38\" fill=\"#fff\">F</text><text x=\"49\" y=\"52\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"700\" font-size=\"11\" fill=\"#fff\" fill-opacity=\".8\">4</text></svg>";
  var KEY = 'froobaloo-played-v1';

  // Today's date in New York, where every Froobaloo day starts.
  function today() {
    try {
      return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(new Date());
    } catch (e) {
      return new Date().toISOString().slice(0, 10);
    }
  }
  function read() {
    try {
      var v = JSON.parse(localStorage.getItem(KEY) || 'null');
      return v && v.day === today() ? v.games : [];
    } catch (e) {
      return [];
    }
  }
  function playedToday() { return read().slice(); }
  function markPlayed(id) {
    var games = read();
    if (games.indexOf(id) === -1) games.push(id);
    try { localStorage.setItem(KEY, JSON.stringify({ day: today(), games: games })); } catch (e) { /* storage off */ }
    rememberDay(id);
    document.querySelectorAll('froobaloo-next').forEach(function (el) { el.render(); });
  }
  // ---- Streaks for the hub cards ----
  // Every markPlayed day is kept per game (last 400 days) in DAYS_KEY. Games that
  // already kept their own history on this device are read too, so streaks from
  // before this list existed still count. A streak is alive through yesterday, so
  // it doesn't vanish in the morning before today's game is played.
  var DAYS_KEY = 'froobaloo-days-v1';
  var DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
  function storeGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function parse(k) { try { return JSON.parse(storeGet(k) || 'null'); } catch (e) { return null; } }
  function storeKeys() {
    var out = [];
    try { for (var i = 0; i < localStorage.length; i++) out.push(localStorage.key(i)); } catch (e) { /* storage off */ }
    return out;
  }
  function addDays(day, n) {
    var p = day.split('-').map(Number);
    return new Date(Date.UTC(p[0], p[1] - 1, p[2] + n)).toISOString().slice(0, 10);
  }
  function rememberDay(id) {
    var all = parse(DAYS_KEY) || {};
    var list = Array.isArray(all[id]) ? all[id] : [];
    var d = today();
    if (list.indexOf(d) === -1) list.push(d);
    all[id] = list.sort().slice(-400);
    try { localStorage.setItem(DAYS_KEY, JSON.stringify(all)); } catch (e) { /* storage off */ }
  }
  // Each game's own saved history, as a list of finished days. Read only; keys belong to the games.
  var OWN_DAYS = {
    wordsummit: function () {
      // wordsummit_YYYY-MM-DD, finished once `won` is set (true or false).
      return storeKeys().filter(function (k) {
        if (!/^wordsummit_\d{4}-\d{2}-\d{2}$/.test(k)) return false;
        var v = parse(k);
        return v && typeof v.won === 'boolean';
      }).map(function (k) { return k.slice(11); });
    },
    caseboard: function () {
      // caseboard_streak_v1 = { current, lastDate }: rebuild the run of days it stands for.
      var v = parse('caseboard_streak_v1');
      if (!v || !v.lastDate || !DATE_RE.test(v.lastDate)) return [];
      var out = [];
      for (var i = 0; i < Math.min(v.current || 0, 400); i++) out.push(addDays(v.lastDate, -i));
      return out;
    },
    sourceword: function () {
      // sourceword:play:YYYY-MM-DD, finished when done is true.
      return storeKeys().filter(function (k) {
        if (k.indexOf('sourceword:play:') !== 0) return false;
        var v = parse(k);
        return v && v.done;
      }).map(function (k) { return k.slice(16); });
    },
    cryptadoodle: function () {
      // cryptadoodle.days = { 'YYYY-MM-DD': { solved } }
      var v = parse('cryptadoodle.days') || {};
      return Object.keys(v).filter(function (k) { return v[k] && v[k].solved; });
    }
  };
  function streak(id) {
    var set = {};
    var mine = (parse(DAYS_KEY) || {})[id];
    if (Array.isArray(mine)) mine.forEach(function (d) { set[d] = 1; });
    try { if (OWN_DAYS[id]) OWN_DAYS[id]().forEach(function (d) { if (DATE_RE.test(d)) set[d] = 1; }); } catch (e) { /* odd data: skip it */ }
    var d = today();
    if (!set[d]) d = addDays(d, -1);
    var n = 0;
    while (set[d]) { n++; d = addDays(d, -1); }
    return n;
  }

  // The next game after `current` in the list that hasn't been played today.
  function nextGame(current) {
    var played = read();
    var start = 0;
    GAMES.forEach(function (g, i) { if (g.id === current) start = i + 1; });
    for (var k = 0; k < GAMES.length; k++) {
      var g = GAMES[(start + k) % GAMES.length];
      if (g.id !== current && !g.noNext && played.indexOf(g.id) === -1) return g;
    }
    return null;
  }

  var FONT = 'font-family: "Atkinson Hyperlegible", system-ui, -apple-system, sans-serif;';

  class Badge extends HTMLElement {
    connectedCallback() {
      if (this.shadowRoot) return;
      var root = this.attachShadow({ mode: 'open' });
      root.innerHTML =
        '<style>' +
        ':host { display: inline-flex; }' +
        'a { display: inline-flex; align-items: center; gap: 6px; color: inherit; text-decoration: none; ' + FONT + ' font-weight: 700; font-size: 13px; line-height: 1; opacity: .85; }' +
        'a:hover { opacity: 1; }' +
        'svg { width: 20px; height: 20px; flex: none; }' +
        '</style>' +
        '<a href="/" aria-label="More games on Froobaloo">' + ICON + '<span>froobaloo</span></a>';
    }
  }

  class Next extends HTMLElement {
    connectedCallback() {
      if (!this.shadowRoot) this.attachShadow({ mode: 'open' });
      this.render();
    }
    render() {
      if (!this.shadowRoot) return;
      var current = this.getAttribute('current');
      var g = nextGame(current);
      var style =
        '<style>' +
        ':host { display: block; ' + FONT + ' }' +
        '.card { display: flex; align-items: center; gap: 12px; padding: 10px 12px; border-radius: 14px; text-decoration: none; border: 2px solid; }' +
        '.card:active { transform: translateY(1px); }' +
        '.art { flex: none; width: 64px; }' +
        '.art svg { display: block; width: 100%; height: auto; }' +
        '.txt { min-width: 0; flex: 1; }' +
        '.label { font-size: 11px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; opacity: .75; }' +
        '.name { font-size: 16px; font-weight: 700; line-height: 1.2; }' +
        '.blurb { font-size: 13px; line-height: 1.3; margin-top: 2px; }' +
        '.chev { flex: none; font-size: 22px; line-height: 1; }' +
        '.done { display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 14px; border: 2px dashed currentColor; opacity: .8; font-size: 14px; line-height: 1.35; }' +
        '.done svg { width: 28px; height: 28px; flex: none; }' +
        '.done a { color: inherit; }' +
        '</style>';
      if (!g) {
        this.shadowRoot.innerHTML = style +
          '<div class="done">' + ICON + '<span>🎉 You’ve played every Froobaloo game today. New puzzles at midnight ET. <a href="/">See all games</a></span></div>';
        return;
      }
      var href = g.path + '?from=' + encodeURIComponent(current || '');
      this.shadowRoot.innerHTML = style +
        '<a class="card" href="' + href + '" style="background:' + g.card + ';color:' + g.ink + ';border-color:' + g.edge + '">' +
        '<div class="art" aria-hidden="true">' + g.art + '</div>' +
        '<div class="txt"><div class="label">Next up</div><div class="name">' + g.name + '</div>' +
        '<div class="blurb" style="color:' + g.soft + '">' + g.blurb + '</div></div>' +
        '<div class="chev" style="color:' + g.soft + '" aria-hidden="true">›</div></a>';
      var self = this;
      this.shadowRoot.querySelector('a').addEventListener('click', function () {
        self.dispatchEvent(new CustomEvent('froobaloo:next', { bubbles: true, composed: true, detail: { from: current, to: g.id } }));
      });
    }
  }

  // ---- Analytics consent: one choice per browser, shared by the hub and every game ----
  // 'yes', 'no', or null (not asked yet). Analytics must not load or send anything
  // unless consentGet() === 'yes'. Saying no never limits play.
  var CONSENT_KEY = 'froobaloo_analytics_consent_v1';
  function consentGet() {
    try {
      var v = localStorage.getItem(CONSENT_KEY);
      return v === 'yes' || v === 'no' ? v : null;
    } catch (e) {
      return null;
    }
  }
  function consentSet(value) {
    try { localStorage.setItem(CONSENT_KEY, value); } catch (e) { /* storage off: the choice lasts this visit */ }
    window.dispatchEvent(new CustomEvent('froobaloo:consent', { detail: { value: value } }));
  }
  var CONSENT_CSS =
    ':host { position: fixed; left: 0; right: 0; bottom: 0; z-index: 9000; display: block; ' + FONT + ' }' +
    '.panel { max-width: 430px; margin: 0 auto; padding: 14px 16px calc(14px + env(safe-area-inset-bottom)); box-sizing: border-box; background: #1c1917; color: #fef3c7; border-radius: 16px 16px 0 0; box-shadow: 0 -6px 24px rgba(0,0,0,.25); }' +
    'p { margin: 0 0 12px; font-size: 15px; line-height: 1.4; }' +
    '.row { display: flex; gap: 10px; }' +
    'button { flex: 1; min-height: 44px; border-radius: 12px; font: inherit; font-size: 15px; font-weight: 700; cursor: pointer; border: 2px solid #a8a29e; background: transparent; color: inherit; }' +
    'button.yes { background: #fef3c7; border-color: #fef3c7; color: #1c1917; }' +
    'button:focus-visible { outline: 3px solid #60a5fa; outline-offset: 2px; }';
  var consentHost = null;
  // Shows the Allow / No thanks banner. Shown once unless force is true (the "Analytics choice" link).
  function showConsent(force) {
    if (consentHost) return;
    if (!force && consentGet() !== null) return;
    consentHost = document.createElement('div');
    var root = consentHost.attachShadow({ mode: 'open' });
    root.innerHTML =
      '<style>' + CONSENT_CSS + '</style>' +
      '<div class="panel" role="region" aria-label="Analytics choice">' +
      '<p>Help us see which games people enjoy? With your OK, we measure how the games are played. We don’t ask for your name or email. Saying no doesn’t limit play.</p>' +
      '<div class="row"><button type="button" class="yes">Allow</button><button type="button" class="no">No thanks</button></div>' +
      '</div>';
    function answer(value) {
      consentSet(value);
      consentHost.remove();
      consentHost = null;
    }
    root.querySelector('.yes').addEventListener('click', function () { answer('yes'); });
    root.querySelector('.no').addEventListener('click', function () { answer('no'); });
    document.body.appendChild(consentHost);
  }

  // ---- Email signup: <froobaloo-signup game="hub"></froobaloo-signup> ----
  // One box, one email field. Posts to the Froobaloo email Worker (the Kit key stays there),
  // tagged with the game id. After a signup it says so, then stays hidden on later visits.
  // Only a "done" flag is stored on the device, never the email. A signup fires a bubbling
  // "froobaloo:signup" event (detail: {game, location}, never the email) so the page can
  // log it in its own analytics, which must stay silent until the visitor allows analytics.
  var SIGNUP_API = 'https://froobaloo-email.jeremy-86d.workers.dev/subscribe';
  var TURNSTILE_SITEKEY = '0x4AAAAAAGZ2-hAugeNysQuw';
  var SIGNUP_KEY = 'froobaloo_email_signup_v1';
  var turnstileWaiting = [];
  var turnstileLoading = false;
  function withTurnstile(cb) {
    if (window.turnstile && window.turnstile.render) { cb(); return; }
    turnstileWaiting.push(cb);
    if (turnstileLoading) return;
    turnstileLoading = true;
    window.froobalooTurnstileReady = function () {
      var q = turnstileWaiting; turnstileWaiting = [];
      q.forEach(function (fn) { fn(); });
    };
    var s = document.createElement('script');
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=froobalooTurnstileReady';
    s.async = true;
    document.head.appendChild(s);
  }
  function signupDone() {
    try { return localStorage.getItem(SIGNUP_KEY) === 'done'; } catch (e) { return false; }
  }
  var SIGNUP_CSS =
    ':host { display: block; ' + FONT + ' color: var(--ink, #221D3D); }' +
    ':host([hidden]) { display: none; }' +
    '.box { padding: 24px 22px; border-radius: 18px; background: var(--panel, #FFFFFF); box-shadow: 0 5px 0 var(--tile-shadow, #221D3D); text-align: center; }' +
    'h2 { margin: 0; font-family: "Baloo 2", system-ui, sans-serif; font-weight: 800; font-size: 1.5rem; line-height: 1.15; }' +
    'form { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; margin-top: 16px; }' +
    'input[type=email] { box-sizing: border-box; flex: 1 1 220px; min-width: 0; min-height: 44px; padding: 10px 14px; border: 2px solid var(--line, #D6D1E6); border-radius: 12px; background: var(--page, #F1EEF8); color: inherit; font: inherit; }' +
    'input::placeholder { color: var(--ink-soft, #5E5880); }' +
    '.vh { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }' +
    '.hp { position: absolute; left: -9999px; width: 1px; height: 1px; overflow: hidden; }' +
    'button { flex: 0 0 auto; min-height: 44px; padding: 10px 20px; border: 0; border-radius: 12px; background: var(--violet, #6C63E0); color: #fff; font: 700 1rem/1.2 "Atkinson Hyperlegible", system-ui, sans-serif; box-shadow: 0 4px 0 var(--tile-shadow, #221D3D); cursor: pointer; }' +
    'button:active { transform: translateY(2px); box-shadow: 0 2px 0 var(--tile-shadow, #221D3D); }' +
    'button:disabled { opacity: .6; cursor: default; }' +
    'input:focus-visible, button:focus-visible, a:focus-visible { outline: 3px solid var(--focus, #6C63E0); outline-offset: 3px; }' +
    '.ts { display: flex; justify-content: center; }' +
    '.note { margin: 12px 0 0; font-size: .8125rem; line-height: 1.4; color: var(--ink-soft, #5E5880); }' +
    '.note a { color: inherit; }' +
    '.status { min-height: 1.5em; margin: 8px 0 0; font-size: .9375rem; }' +
    '.thanks { margin: 0; font-size: 1.125rem; font-weight: 700; }' +
    '@media (prefers-reduced-motion: reduce) { button { transition: none; } button:active { transform: none; } }';

  class Signup extends HTMLElement {
    connectedCallback() {
      if (this.shadowRoot) return;
      if (signupDone()) { this.hidden = true; return; }
      var game = this.getAttribute('game') || 'hub';
      var where = this.getAttribute('location') || game;
      var self = this;
      var root = this.attachShadow({ mode: 'open' });
      root.innerHTML =
        '<style>' + SIGNUP_CSS + '</style>' +
        '<section class="box" aria-labelledby="t">' +
        '<h2 id="t">Get tomorrow’s puzzles in your inbox.</h2>' +
        '<form novalidate>' +
        '<label for="e" class="vh">Email address</label>' +
        '<input id="e" type="email" name="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required>' +
        '<input class="hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">' +
        '<button type="submit">Remind me</button>' +
        '</form>' +
        '<div class="ts"></div>' +
        '<p class="status" role="status" aria-live="polite"></p>' +
        '<p class="note">One email a day. Unsubscribe any time. <a href="/privacy/">Privacy policy</a></p>' +
        '</section>';
      var form = root.querySelector('form');
      var email = root.getElementById('e');
      var honey = root.querySelector('input[name=website]');
      var button = root.querySelector('button');
      var status = root.querySelector('.status');
      var tsBox = root.querySelector('.ts');
      var token = null, widget = null;
      function startCheck() {
        if (widget !== null) return;
        widget = -1;
        withTurnstile(function () {
          widget = window.turnstile.render(tsBox, {
            sitekey: TURNSTILE_SITEKEY,
            appearance: 'interaction-only',
            callback: function (t) { token = t; },
            'expired-callback': function () { token = null; },
            'error-callback': function () { token = null; }
          });
        });
      }
      function freshCheck() {
        token = null;
        if (widget !== null && widget !== -1 && window.turnstile) window.turnstile.reset(widget);
      }
      email.addEventListener('focus', startCheck, { once: true });
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var value = email.value.trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
          status.textContent = 'That email address doesn’t look right.';
          email.focus();
          return;
        }
        if (!token) {
          status.textContent = 'One moment, finishing a quick check. Try again in a few seconds.';
          startCheck();
          return;
        }
        button.disabled = true;
        status.textContent = 'Adding you…';
        fetch(SIGNUP_API, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: value, token: token, website: honey.value, tag: game })
        }).then(function (r) { return r.json(); }).then(function (j) {
          if (j && j.ok) {
            try { localStorage.setItem(SIGNUP_KEY, 'done'); } catch (e2) { /* storage off: it shows again next visit */ }
            root.querySelector('.box').innerHTML = '<p class="thanks" role="status">You’re in. See you tomorrow.</p>';
            self.dispatchEvent(new CustomEvent('froobaloo:signup', { bubbles: true, composed: true, detail: { game: game, location: where } }));
            return;
          }
          status.textContent = j && j.error === 'bot_check'
            ? 'The quick check didn’t pass. Please try again.'
            : 'Something went wrong. Please try again later.';
          freshCheck();
          button.disabled = false;
        }).catch(function () {
          status.textContent = 'Network problem. Please try again.';
          freshCheck();
          button.disabled = false;
        });
      });
    }
  }

  window.Froobaloo = {
    games: GAMES, markPlayed: markPlayed, playedToday: playedToday, streak: streak, nextGame: nextGame,
    consent: { get: consentGet, set: consentSet },
    showConsent: showConsent
  };
  if (!customElements.get('froobaloo-badge')) customElements.define('froobaloo-badge', Badge);
  if (!customElements.get('froobaloo-next')) customElements.define('froobaloo-next', Next);
  if (!customElements.get('froobaloo-signup')) customElements.define('froobaloo-signup', Signup);
})();
