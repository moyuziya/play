/* Packaging helper: copy audio-master/*.mp3 to <build>/assets/audio/ and load this script BEFORE audio.js
 * in Douyin / Bilibili / Web Hub builds ONLY. Never include it (or the MP3s) in the XHS offline package. */
(function (w) { 'use strict'; w.ZG_HAS_MP3_ASSETS = true; })(window);
