Drop your personal media files here with these exact names
(or change the paths in src/content.ts to match whatever you name them):

- tharame.mp3           -> background music played across the site (songSrc in content.ts)
- rain_sound.mp3        -> looping rain ambience, plays when the Rain toggle is on (rainSoundSrc)
- first-photo.jpg       -> shown in the Memory Timeline scene
- 1.jpg ... 5.jpg       -> Secret Gift swipeable photo gallery (add/remove
                           entries in the `giftPhotos` array in content.ts —
                           any number of photos works, any filenames too)

Any of these can be omitted; the site will just skip what's missing
(photos silently hide themselves, the song controls simply won't play).
