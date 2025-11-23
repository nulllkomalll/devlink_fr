const DEFAULT_USER = {
  name: "Alex Dev",
  handle: "@alexcodes",
  bio: "Frontend enthusiast learning React and Node.js. Building cool things!",
  avatar: "AD",
  streak: 12,
  skills: ["HTML", "CSS", "JavaScript"],
  socials: { github: "github.com/alexdev", twitter: "twitter.com/alexdev" },
  goals: "Build a portfolio site this month"
};

const DEFAULT_POSTS = [
  {
    id: 1,
    userId: "user_1",
    name: "Sarah Tech",
    handle: "@sarahtech",
    avatar: "ST",
    content: "Just finished building my first REST API with Express! 🚀 Understanding middleware changed everything.",
    tags: ["Node.js", "Express", "Backend"],
    likes: 24,
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    likedByMe: false
  },
  {
    id: 2,
    userId: "current_user",
    name: "Alex Dev",
    handle: "@alexcodes",
    avatar: "AD",
    content: "Day 12 of #100DaysOfCode. Finally wrapped my head around CSS Grid. So powerful! 🎨",
    tags: ["CSS", "Learning"],
    likes: 8,
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    likedByMe: true
  },
  {
    id: 3,
    userId: "user_2",
    name: "Mike Code",
    handle: "@mikecode",
    avatar: "MC",
    content: "Anyone have good resources for TypeScript generics? I'm hitting a wall. 😅",
    tags: ["TypeScript", "Help"],
    likes: 15,
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    likedByMe: false
  }
];

const DataManager = {
  init() {
    if (!localStorage.getItem('devlink_user')) localStorage.setItem('devlink_user', JSON.stringify(DEFAULT_USER));
    if (!localStorage.getItem('devlink_posts')) localStorage.setItem('devlink_posts', JSON.stringify(DEFAULT_POSTS));
  },

  getUser() { return JSON.parse(localStorage.getItem('devlink_user')) || DEFAULT_USER; },

  updateUser(updates) {
    const user = this.getUser();
    const updated = Object.assign({}, user, updates);
    localStorage.setItem('devlink_user', JSON.stringify(updated));
    return updated;
  },

  getPosts() { return JSON.parse(localStorage.getItem('devlink_posts')) || DEFAULT_POSTS; },

  addPost(content, tags = []) {
    const posts = this.getPosts();
    const user = this.getUser();
    const newPost = {
      id: Date.now(),
      userId: "current_user",
      name: user.name,
      handle: user.handle,
      avatar: user.avatar,
      content,
      tags,
      likes: 0,
      timestamp: new Date().toISOString(),
      likedByMe: false
    };
    posts.unshift(newPost);
    localStorage.setItem('devlink_posts', JSON.stringify(posts));
    return newPost;
  },

  toggleLike(postId) {
    const posts = this.getPosts();
    const i = posts.findIndex(p => p.id === postId);
    if (i === -1) return null;
    const post = posts[i];
    post.likedByMe = !post.likedByMe;
    post.likes = post.likedByMe ? post.likes + 1 : Math.max(0, post.likes - 1);
    posts[i] = post;
    localStorage.setItem('devlink_posts', JSON.stringify(posts));
    return post;
  }
};

DataManager.init();
