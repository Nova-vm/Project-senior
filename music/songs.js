/*
  MUSIC SETTINGS - this is the only file you need to edit to change songs.
  1) Upload your mp3 files into this same "music" folder on GitHub.
  2) Write the exact file name below (spelling and capital letters must match).
  3) Commit. The page updates in 1-2 minutes.
*/
window.SONGS_CONFIG = {

  folder: "music/",

  /* Plays softly in the background once she taps the stars in Chapter 3.
     Leave file as "" to have no background song. */
  skyTap: {
    file: "",            // example: "sky-song.mp3"
    volume: 0.6,         // 0.0 (silent) to 1.0 (full)
    loop: true
  },

  /* "Her Songs" section. One block per song, in the order shown on the page.
     The whole section hides itself if this list is empty.
     title and artist are shown on the card. note is an optional short line. */
  herSongs: [
    // { file: "song1.mp3", title: "Song name", artist: "Artist", note: "Why this one is hers" },
    // { file: "song2.mp3", title: "Song name", artist: "Artist", note: "" },
  ]
};
