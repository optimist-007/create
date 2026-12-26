# Creative side

Rooms: Reviews (index.html), Travel (travel.html, with each trip on trip.html), and Kitchen (kitchen.html). The Gallery (gallery.html) and the Podcast (podcast.html) are hidden for now: their files are kept, but no menu links to them. To bring one back, add <a href="gallery.html">Gallery</a> or <a href="podcast.html">Podcast</a> to the menus again and remove the "noindex" line at the top of its page.

The front page also shows the two newest trips and the four newest recipes that have a front_photo.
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

"souvenir", "favourite" and "tips" are optional. The new trip shows on the Travel page by itself.

## Adding a review
Add an entry to content/reviews.json with type ("Movie" or "Book"), title, year, excerpt and review (quote is optional). No picture is needed: the page draws a matching cover for it, so no film posters or book covers are used.

## Podcast corner and Kitchen stories
The podcast page is hidden until there is a real episode; its entries are samples, marked "demo".
- Podcast: edit content/podcasts.json. Each episode has title, category (Daily life, Motivation or Random), topics, description, and either youtube (a YouTube link) or audio (a file in assets/). Set demo to false for real episodes. The moods list sets the topics people can pick.
- Kitchen: edit content/kitchen.json. Each recipe has title, shelf (sweets, snacks, everyday, baking or experiments), time (total), summary, ingredients, method, and an optional tip. Optional extras: prep, cook, rest, serves, level, before (a "before you start" note), tools, points (points to remember), mistakes (pairs of [problem, fix]), swaps, serve, storage, nutrition ({per, kcal, protein, carbs, fat, fibre}, shown as an estimate) and video_note. A method step can be plain text or {"step": "...", "time": "5 min"}. Use art (pasta, cake, pancake or soup) for a drawn picture, photo with a file in assets/ for your own photo, front_photo with a wide picture (4:3) in assets/ to show the recipe on the front page, or video with an .mp4 in assets/ (plus an optional poster image) to show the recipe video. Set demo to false for real recipes.
