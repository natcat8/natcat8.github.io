document.getElementById('year').textContent = new Date().getFullYear();

const filters = document.querySelector('.filters');
const cards = [...document.querySelectorAll('.video-card')];
const videos = [...document.querySelectorAll('video')];
const status = document.getElementById('filter-status');

filters.hidden = false;
filters.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-filter]');
  if (!button) return;
  const selected = button.dataset.filter;
  filters.querySelectorAll('button').forEach((filter) => {
    const active = filter === button;
    filter.classList.toggle('active', active);
    filter.setAttribute('aria-pressed', String(active));
  });
  let visible = 0;
  cards.forEach((card) => {
    const show = selected === 'all' || card.dataset.category.split(' ').includes(selected);
    card.hidden = !show;
    if (show) visible += 1;
    else card.querySelector('video')?.pause();
  });
  status.textContent = `${visible} ${visible === 1 ? 'story' : 'stories'} shown.`;
});

videos.forEach((video) => {
  video.addEventListener('play', () => {
    videos.forEach((other) => {
      if (other !== video) other.pause();
    });
  });
  const showVideoError = () => {
    const frame = video.closest('.video-frame');
    if (frame.parentElement.querySelector('.video-error')) return;
    const message = document.createElement('p');
    message.className = 'video-error';
    message.setAttribute('role', 'alert');
    message.textContent = 'This video couldn’t load. ';
    const link = document.createElement('a');
    link.href = 'https://nataliabtorres.com/';
    link.textContent = 'Explore the original portfolio instead ↗';
    message.append(link);
    frame.after(message);
  };
  video.addEventListener('error', showVideoError);
  video.querySelector('source').addEventListener('error', showVideoError);
});

// Deep links must also reveal cards hidden by an active filter.
function revealLinkedStory() {
  const card = document.getElementById(window.location.hash.slice(1))?.closest('.video-card');
  if (card?.hidden) {
    filters.querySelector('[data-filter="all"]').click();
    card.scrollIntoView();
  }
}
window.addEventListener('hashchange', revealLinkedStory);
revealLinkedStory();

function markCurrentEpisode(episode) {
  const list = episode.closest('ol');
  list.querySelector('[aria-current="true"]')?.removeAttribute('aria-current');
  episode.setAttribute('aria-current', 'true');
  if (list.scrollWidth > list.clientWidth) {
    const item = episode.parentElement;
    list.scrollTo({ left: Math.max(0, item.offsetLeft - list.offsetLeft - (list.clientWidth - item.offsetWidth) / 2), behavior: 'smooth' });
  }
}

// Case-study cards: switch the main player between the videos in that series.
document.querySelectorAll('.episodes').forEach((picker) => {
  const card = picker.closest('.video-card');
  const video = card.querySelector('video');
  if (!video) return;
  const source = video.querySelector('source');
  const stats = [...card.querySelectorAll('.video-stats dd')];
  picker.addEventListener('click', (event) => {
    const episode = event.target.closest('.episode');
    if (!episode) return;
    event.preventDefault();
    if (episode.getAttribute('aria-current') === 'true') {
      video.play().catch(() => {});
      return;
    }
    markCurrentEpisode(episode);
    card.querySelector('.video-error')?.remove();
    video.pause();
    video.poster = episode.dataset.poster;
    video.setAttribute('aria-label', episode.dataset.label);
    source.src = episode.getAttribute('href');
    video.load();
    video.play().catch(() => {});
    const statValues = episode.dataset.stats.split('|');
    statValues.forEach((value, index) => {
      stats[index].textContent = value;
      stats[index].parentElement.hidden = !value;
    });
    card.querySelector('.video-stats').hidden = !statValues.some(Boolean);
  });
});

const welcomeVideo = document.querySelector('.mini-video a[data-video-card]');
welcomeVideo.addEventListener('click', (event) => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const card = document.getElementById(welcomeVideo.dataset.videoCard);
  const episode = [...card.querySelectorAll('.episode')].find((item) => item.href === welcomeVideo.href);
  if (!episode) return;
  event.preventDefault();
  if (card.hidden) filters.querySelector('[data-filter="all"]').click();
  episode.click();
  card.querySelector('video').focus({ preventScroll: true });
  card.scrollIntoView();
});

const dodoCard = document.getElementById('the-dodo');
const dodoDialog = document.getElementById('dodo-dialog');
if (typeof dodoDialog.showModal === 'function') {
  const preview = dodoCard.querySelector('.reel-preview');
  const frame = dodoDialog.querySelector('iframe');
  const heading = dodoDialog.querySelector('h3');
  const external = dodoDialog.querySelector('.dodo-external');
  dodoCard.querySelectorAll('[data-dodo-reel]').forEach((reel) => reel.setAttribute('aria-haspopup', 'dialog'));
  dodoCard.addEventListener('click', (event) => {
    const reel = event.target.closest('[data-dodo-reel]');
    if (!reel || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    videos.forEach((video) => video.pause());
    const title = reel.dataset.dodoReel;
    if (reel.matches('.episode')) {
      markCurrentEpisode(reel);
      preview.href = reel.href;
      preview.dataset.dodoReel = title;
      preview.setAttribute('aria-label', reel.getAttribute('aria-label'));
      preview.querySelector('img').src = reel.querySelector('img').src;
    }
    heading.textContent = title;
    external.href = reel.href;
    frame.title = `${title} — Instagram Reel`;
    frame.src = reel.href.replace('/reel/', '/p/') + 'embed/';
    dodoDialog.showModal();
  });
  dodoDialog.addEventListener('close', () => {
    if (!dodoDialog.open) frame.removeAttribute('src');
  });
}
