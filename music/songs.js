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
  manali: { file: "tum-se-hi.mp3", volume: 0.6, loop: true },

  /* Chapter 3 - starts when she taps the sky and makes a wish */
  sky:    { file: "teri-meri-prem-kahani.mp3", volume: 0.6, loop: true },

  /* "Her Songs" section: her favourites, shown as play/pause cards in this order.
     The section hides itself if this list is empty. artist and note are optional. */
  herSongs: [
    { file: "mann-mera.mp3",      title: "Mann Mera",      artist: "From Table No. 21", note: "" },
    { file: "saiyaara.mp3",       title: "Saiyaara",       artist: "From Saiyaara",     note: "" },
    { file: "tera-hone-laga.mp3", title: "Tera Hone Laga", artist: "Atif Aslam", note: "" },
    { file: "tum-se-hi.mp3", title: "Tum Se Hi", artist: "From Jab We Met", note: "" },
    { file: "teri-meri-prem-kahani.mp3", title: "Teri Meri Prem Kahani", artist: "From Bodyguard", note: "" }
  ]
};
