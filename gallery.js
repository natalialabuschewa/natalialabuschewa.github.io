
(function(){
  const cfg = window.SITE_CONFIG || {};
  // Instagram Embeds (optional)
  const igContainer = document.querySelector('[data-ig-embeds]');
  if (igContainer && Array.isArray(cfg.instagramPosts)) {
    cfg.instagramPosts.forEach(url => {
      const block = document.createElement('blockquote');
      block.className = 'instagram-media';
      block.setAttribute('data-instgrm-permalink', url);
      block.style.background = '#fff';
      block.style.margin = '0 0 16px';
      igContainer.appendChild(block);
    });
    if (cfg.instagramPosts.length) {
      const s = document.createElement('script');
      s.async = true;
      s.src = 'https://www.instagram.com/embed.js';
      document.body.appendChild(s);
    }
  }
  // YouTube Embeds
  const ytContainer = document.querySelector('[data-yt-embeds]');
  if (ytContainer && Array.isArray(cfg.youtubeVideos)) {
    cfg.youtubeVideos.forEach(id => {
      const iframe = document.createElement('iframe');
      iframe.loading = 'lazy';
      iframe.allow =
        'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      iframe.allowFullscreen = true;
      iframe.src = 'https://www.youtube.com/embed/' + encodeURIComponent(id);
      ytContainer.appendChild(iframe);
    });
  }
})();


// Дополнительно: если указан плейлист загрузок канала, вставляем как один плеер
(function(){
  const cfg = window.SITE_CONFIG || {};
  const ytContainer = document.querySelector('[data-yt-embeds]');
  if (ytContainer && cfg.youtubeUploadsPlaylist) {
    const iframe = document.createElement('iframe');
    iframe.loading = 'lazy';
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.allowFullscreen = true;
    iframe.src = 'https://www.youtube.com/embed/videoseries?list=' + encodeURIComponent(cfg.youtubeUploadsPlaylist);
    ytContainer.prepend(iframe);
  }
})();
