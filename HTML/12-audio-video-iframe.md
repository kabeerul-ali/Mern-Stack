# Lesson 12: Audio, Video and iframe

## 1. HTML audio

The `<audio>` element embeds sound content in a webpage.

```html
<audio controls>
  <source src="music.mp3" type="audio/mpeg">
  Your browser does not support audio.
</audio>
```

Common attributes:

| Attribute | Purpose |
|---|---|
| `controls` | Displays browser playback controls |
| `autoplay` | Requests automatic playback |
| `loop` | Repeats the audio |
| `muted` | Starts muted |
| `preload` | Hints how much media to preload |

Preload values:
- `none`: do not preload media.
- `metadata`: fetch metadata only.
- `auto`: browser may preload the media.

Autoplay may be blocked by browsers, especially for unmuted media.

## 2. HTML video

The `<video>` element embeds video content.

```html
<video controls width="600" poster="thumbnail.jpg" preload="metadata">
  <source src="movie.mp4" type="video/mp4">
  <source src="movie.webm" type="video/webm">
  Your browser does not support video.
</video>
```

Common attributes:

| Attribute | Purpose |
|---|---|
| `controls` | Displays playback controls |
| `width`, `height` | Sets the video display dimensions |
| `autoplay` | Requests automatic playback |
| `muted` | Starts the video muted |
| `loop` | Repeats playback |
| `poster` | Preview image before playback |
| `preload` | Hints how much media to preload |

Multiple `<source>` elements allow the browser to try alternative media formats.

## 3. Audio vs video

| Audio | Video |
|---|---|
| `<audio>` | `<video>` |
| Plays sound | Plays moving visuals, often with sound |
| No visual dimensions | Supports width and height |
| Supports controls and loop | Supports controls, loop and poster |

## 4. iframe

The `<iframe>` element embeds another browsing context, such as an external webpage, inside the current document.

```html
<iframe
  src="https://example.com"
  width="600"
  height="400"
  title="Example website">
</iframe>
```

Important attributes:

| Attribute | Purpose |
|---|---|
| `src` | URL of the embedded content |
| `width`, `height` | Frame dimensions |
| `title` | Accessible description |
| `loading` | Loading behavior, such as lazy |
| `allow` | Permissions for selected browser features |
| `allowfullscreen` | Allows fullscreen presentation |

## 5. Embedding a YouTube video

Use the YouTube embed URL format, not the regular watch URL.

```html
<iframe
  width="560"
  height="315"
  src="https://www.youtube.com/embed/VIDEO_ID"
  title="YouTube video player"
  allowfullscreen
  loading="lazy">
</iframe>
```

Replace `VIDEO_ID` with the actual video identifier.

## 6. iframe security

The `sandbox` attribute applies restrictions to embedded content.

```html
<iframe
  src="https://example.com"
  title="External content"
  sandbox>
</iframe>
```

Specific permissions can be added only when required:

```html
<iframe
  src="https://example.com"
  title="Embedded content"
  sandbox="allow-scripts">
</iframe>
```

Granting permissions can weaken restrictions. Review the embedded content's requirements before enabling capabilities.

## 7. Responsive media

Use external CSS to keep media within the available screen width.

HTML:

```html
<div class="media-container">
  <video controls>
    <source src="movie.mp4" type="video/mp4">
  </video>
</div>
```

CSS:

```css
.media-container {
  width: 100%;
  max-width: 800px;
  aspect-ratio: 16 / 9;
}

.media-container video,
.media-container iframe {
  width: 100%;
  height: 100%;
  border: 0;
}

.media-container video {
  object-fit: contain;
}
```

For a responsive iframe, place it inside the same aspect-ratio container.

## 8. Complete example

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Media Website</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>My Media Website</h1>

  <section>
    <h2>Listen to Audio</h2>
    <audio controls preload="metadata">
      <source src="music.mp3" type="audio/mpeg">
      Audio not supported.
    </audio>
  </section>

  <section>
    <h2>Watch Video</h2>
    <video controls poster="thumbnail.jpg" preload="metadata">
      <source src="movie.mp4" type="video/mp4">
      Video not supported.
    </video>
  </section>

  <section>
    <h2>Embedded Website</h2>
    <iframe
      src="https://example.com"
      title="Example website"
      loading="lazy">
    </iframe>
  </section>
</body>
</html>
```

## 9. Common mistakes

1. Forgetting `controls` when visible playback controls are needed.
2. Using an incorrect media file path.
3. Forgetting a meaningful `title` on an iframe.
4. Using a YouTube watch URL instead of its embed URL.
5. Using fixed dimensions without responsive CSS.
6. Granting unnecessary iframe permissions.
7. Assuming autoplay will always work.
8. Forgetting that external websites may block embedding.

## 10. Interview questions and answers

**Q1. What is the purpose of the audio element?**  
It embeds audio content in an HTML document.

**Q2. What is the purpose of the video element?**  
It embeds video content with optional playback controls.

**Q3. What is the difference between controls and autoplay?**  
Controls displays playback controls. Autoplay requests automatic playback.

**Q4. What is an iframe?**  
It embeds another browsing context, such as an external webpage, inside the current page.

**Q5. What is the purpose of poster?**  
It specifies an image displayed before video playback starts.

**Q6. What is the purpose of sandbox?**  
It restricts capabilities of embedded iframe content.

**Q7. Why use multiple source elements?**  
They provide alternative media formats for browser compatibility.

**Q8. What is lazy loading?**  
It delays loading off-screen content until it is closer to being needed.

## 11. Practice task: Media Showcase Website

Build a media showcase using HTML and external CSS.

Requirements:
- Heading: My Media Showcase.
- One audio player with controls.
- One video player with controls and a poster image.
- One YouTube embedded video using iframe.
- One embedded external webpage, if that website permits embedding.
- Use `loading="lazy"` where appropriate.
- Give every iframe a meaningful title.
- Make all media responsive using CSS.
- Test on desktop and mobile screen sizes.

## 12. Revision checklist

- Explain the purpose of audio, video and iframe.
- Identify common media attributes.
- Explain why YouTube uses an embed URL.
- Describe the purpose of iframe title and sandbox.
- Build a responsive media container.
