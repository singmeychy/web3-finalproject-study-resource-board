// Media helper for detecting and embedding video and document links

export function getMediaType(url) {
  if (!url) return 'document';
  const u = String(url).toLowerCase();
  if (
    u.includes('youtube.com') ||
    u.includes('youtu.be') ||
    u.includes('vimeo.com') ||
    u.endsWith('.mp4') ||
    u.includes('ted.com/talks')
  ) {
    return 'video';
  }
  return 'document';
}

export function getYouTubeVideoId(url) {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes('youtu.be')) {
      return parsed.pathname.slice(1).split('?')[0];
    }
    if (parsed.hostname.includes('youtube.com')) {
      if (parsed.pathname.startsWith('/embed/')) {
        return parsed.pathname.split('/')[2];
      }
      return parsed.searchParams.get('v');
    }
  } catch (_) {
    const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/);
    return match ? match[1] : null;
  }
  return null;
}

export function getEmbedInfo(url) {
  const type = getMediaType(url);
  if (type === 'video') {
    const ytId = getYouTubeVideoId(url);
    if (ytId) {
      return {
        type: 'video',
        isYouTube: true,
        embedUrl: `https://www.youtube-nocookie.com/embed/${ytId}?autoplay=1&rel=0`,
        standardUrl: `https://www.youtube.com/watch?v=ytId`,
        videoId: ytId
      };
    }
    return {
      type: 'video',
      isYouTube: false,
      embedUrl: url,
      standardUrl: url
    };
  }

  // Document link
  return {
    type: 'document',
    isPdf: String(url).toLowerCase().endsWith('.pdf'),
    embedUrl: url,
    googleViewerUrl: `https://docs.google.com/viewer?url=${encodeURIComponent(url)}&embedded=true`,
    standardUrl: url
  };
}

