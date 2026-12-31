/*
  MUSIC SETTINGS - the only file you edit to change songs.
  1) Upload your mp3 files into this same "music" folder on GitHub.
  2) Write the exact file name below (spelling and capital letters must match).
  3) Commit changes. The page updates in 1-2 minutes.

  Only ONE song plays at a time. Tapping a different section, or a song in
  "Her Songs", pauses whatever else was playing.
  Leave file as "" for no song in that section.
*/
window.SONGS_CONFIG = {

  folder: "music/",

  /* Chapter 1 - starts when she taps the empty chair in the Manali scene */
  manali: { file: "", volume: 0.6, loop: true },     // example: "manali-song.mp3"

  /* Chapter 3 - starts when she taps the sky and makes a wish */
  sky:    { file: "", volume: 0.6, loop: true },     // example: "sky-song.mp3"

  /* "Her Songs" section: her favourites, shown as play/pause cards in this order.
     The section hides itself if this list is empty. note is optional. */
  herSongs: [
    // { file: "song1.mp3", title: "Song name", artist: "Artist", note: "Why this one is hers" },
    // { file: "song2.mp3", title: "Song name", artist: "Artist", note: "" },
  ]
};
