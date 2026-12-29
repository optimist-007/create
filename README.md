# Creative side

Rooms: Home (index.html), Reviews (reviews.html, only the reviews), Travel (travel.html, with each trip on trip.html), Podcast (podcast.html), Kitchen (kitchen.html) and Thoughts (thoughts.html, the short lines from the reels). The Gallery (gallery.html) is hidden for now: its file is kept, but no menu links to it. To bring it back, add <a href="gallery.html">Gallery</a> to the menus again and remove the "noindex" line at the top of gallery.html.

The front page shows each thing once: the three picture cards lead to Reviews, Travel and Kitchen, and there are no previews of those pages further down. "Surprise me" opens any one review. The "About me" words are in index.html and use only what the author has written elsewhere on the site. The small "Latest" spot shows the two newest things by their "added" date, so give every new review, trip, recipe, episode and thought one: "added": "2026-12-29".

Links shared in chats show assets/share.jpg (share-travel.jpg and share-kitchen.jpg for those pages), set by the og: lines at the top of each page.
Text sizes for every page are in assets/readable.css, and the Menu button on phones is assets/menu.js.
The words live in content/*.json and the pictures in assets/.

## Adding a trip

Add one more entry to the "trips" list in content/travel.json:

```json
{
  "slug": "short-name-for-the-link",
  "title": "Title of the trip",
  "year": "2027",
  "cover": "assets/your-cover-photo.jpg",
  "summary": "One or two sentences for the trip's card.",
  "intro": ["Opening paragraph."],
  "stops": [
    { "place": "Place name", "photos": ["assets/photo-1.jpg", "assets/photo-2.jpg"], "text": ["Paragraph one.", "Paragraph two."] }
  ],
  "souvenir": { "image": "assets/souvenir.jpg", "caption": "a few words" },
  "favourite": { "title": "Place", "location": "Where", "note": "Why it is worth returning to." },
  "tips": ["A small tip."]
}
```

"souvenir", "favourite" and "tips" are optional. Add "greeting" (for example "Palakkad, Kerala") to choose the big "Greetings from" words on the postcard; without it the stop names are listed. The new trip shows on the Travel page by itself.

## Adding a review
Add an entry to content/reviews.json with type ("Movie" or "Book"), title, year, excerpt and review (quote is optional). No picture is needed: the page draws a matching cover for it, so no film posters or book covers are used.

## Adding a thought
Add { "text": "The line.", "added": "2026-12-29" } to the end of the list in content/thoughts.json.

"lately" and "nowPlaying" in content/reviews.json hold the notes from the front page's old "A few things, lately" section. They are kept, but no page shows them now.

## Podcast corner and Kitchen stories
- Podcast: edit content/podcasts.json. Each episode has title, category (Daily life, Motivation or Random), topics, description, show (optional), kind ("song" shows an audio file as a singing card; delete the entry to take it away), length (optional), and one of spotify (a Spotify episode link), youtube (a YouTube link) or audio (a file in assets/). Set demo to false for real episodes. The moods list sets the topics people can pick.
- Kitchen: edit content/kitchen.json. Each recipe has title, shelf (sweets, snacks, everyday, baking or experiments), time (total), summary, ingredients, method, and an optional tip. Optional extras: prep, cook, rest, serves, level, before (a "before you start" note), tools, points (points to remember), mistakes (pairs of [problem, fix]), swaps, serve, storage, nutrition ({per, kcal, protein, carbs, fat, fibre}, shown as an estimate) and video_note. A method step can be plain text or {"step": "...", "time": "5 min"}. Use art (pasta, cake, pancake or soup) for a drawn picture, photo with a file in assets/ for your own photo, or video with an .mp4 in assets/ (plus an optional poster image) to show the recipe video. Set demo to false for real recipes. When you swap in a re-edited video or poster, save it under a new file name (for example with a short code at the end, like sooji-halwa-8250fd1.mp4) and update kitchen.json, so browsers that kept the old file show the new one.
