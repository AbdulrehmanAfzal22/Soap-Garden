const posts = [
  ['Dfh9yrkkfF4', 'reel-Dfh9yrkkfF4'],
  ['Dfh9krdEQem', 'reel-Dfh9krdEQem'],
  ['Dfh9XDzR_hU', 'reel-Dfh9XDzR_hU'],
  ['Dfh89WWkcNc', 'reel-Dfh89WWkcNc'],
  ['Dfh8Xc0kZmy', 'reel-Dfh8Xc0kZmy'],
  ['Dfh8CjBEfR9', 'reel-Dfh8CjBEfR9'],
  ['Dfh7ulGkdnh', 'reel-Dfh7ulGkdnh'],
  ['Dfh6fBFxJ40', 'reel-Dfh6fBFxJ40'],
];

export const instagramPosts = posts.map(([id, cover]) => ({
  url: `https://www.instagram.com/p/${id}/`,
  cover,
}));

export const instagramProfile = 'https://www.instagram.com/soapgarden.pk/';
