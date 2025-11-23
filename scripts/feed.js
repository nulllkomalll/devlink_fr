document.addEventListener('DOMContentLoaded', () => {
  renderFeed();
  renderSidebar();
  setupPostForm();
});

function renderFeed() {
  const container = document.getElementById('posts-container');
  const posts = DataManager.getPosts();
  container.innerHTML = posts.map(p => createPostHTML(p)).join('');
  attachLikeHandlers();
}

function attachLikeHandlers() {
  document.querySelectorAll('.like-btn').forEach(btn => {
    btn.removeEventListener('click', likeHandler);
    btn.addEventListener('click', likeHandler);
  });
}

function likeHandler(e) {
  const id = parseInt(e.currentTarget.dataset.id, 10);
  const updated = DataManager.toggleLike(id);
  if (updated) {
    renderFeed();
    renderSidebar();
  }
}

function createPostHTML(post) {
  const time = getTimeAgo(new Date(post.timestamp));
  const likedClass = post.likedByMe ? 'liked' : '';
  const tagsHtml = (post.tags || []).map(t => `<span class="tag">#${escapeHTML(t)}</span>`).join(' ');
  const streakHtml = post.streak ? `<span class="tag" style="background:linear-gradient(90deg,#ffb86b,#ff7a7a);color:white">🔥 Day ${post.streak}</span>` : '';
  return `
    <article class="card post">
      <div class="post-header">
        <div class="user-info">
          <div class="avatar">${escapeHTML(post.avatar || (post.name||'').slice(0,2))}</div>
          <div class="user-meta">
            <h3>${escapeHTML(post.name)}</h3>
            <span>${escapeHTML(post.handle)} • ${time}</span>
          </div>
        </div>
      </div>

      <div class="post-content"><p>${escapeHTML(post.content)}</p></div>

      <div class="tags">${tagsHtml} ${streakHtml}</div>

      <div class="post-actions">
        <button class="like-btn ${likedClass}" data-id="${post.id}" aria-label="Like">
          <svg width="18" height="18" viewBox="0 0 24 24" ${post.likedByMe ? 'fill="currentColor"' : 'fill="none"'} stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          <span>${post.likes}</span>
        </button>
      </div>
    </article>
  `;
}

function renderSidebar() {
  const user = DataManager.getUser();
  const posts = DataManager.getPosts();
  const myPostsCount = posts.filter(p => p.userId === 'current_user').length;
  const myLikesTotal = posts.filter(p => p.userId === 'current_user').reduce((s, p) => s + p.likes, 0);

  document.getElementById('sidebar-avatar').textContent = user.avatar || user.name.slice(0,2);
  document.getElementById('sidebar-name').textContent = user.name;
  document.getElementById('sidebar-handle').textContent = user.handle;
  document.getElementById('sidebar-bio').textContent = user.bio || '';
  document.getElementById('streak-display').textContent = `Day ${user.streak || 0}`;
  document.getElementById('stat-posts').textContent = myPostsCount;
  document.getElementById('stat-likes').textContent = myLikesTotal;
}

function setupPostForm() {
  const btn = document.getElementById('post-btn');
  const contentEl = document.getElementById('post-content');
  const tagsEl = document.getElementById('post-tags');

  btn.addEventListener('click', () => {
    const content = contentEl.value.trim();
    if (!content) { contentEl.focus(); return; }

    const rawTags = tagsEl.value.split(',').map(t => t.trim()).filter(Boolean);
    let streak = null;
    const tags = [];
    rawTags.forEach(t => {
      const m = t.match(/^streak:(\d+)$/i);
      if (m) streak = Number(m[1]);
      else tags.push(t);
    });

    const newPost = DataManager.addPost(content, tags);
    if (streak) {
      newPost.streak = streak;
      const posts = DataManager.getPosts();
      posts[0] = newPost;
      localStorage.setItem('devlink_posts', JSON.stringify(posts));
    }

    contentEl.value = '';
    tagsEl.value = '';
    renderFeed();
    renderSidebar();
  });
}
