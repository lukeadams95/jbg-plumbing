// Blog posts for bcsplumber.com. Newest first. Add one object per post; the
// index (/blog/), the post page (/blog/<slug>/) and sitemap.xml all read this list.
// `body` is trusted HTML written by Content (no scripts). `date` is YYYY-MM-DD (America/Chicago);
// posts dated in the future are not built, so a post cannot go live early.
export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  body: string;
}

export const POSTS: BlogPost[] = [];

const todayCT = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Chicago' }).format(new Date());

/** Posts that are due (date <= today in Central time), newest first. */
export const publishedPosts = (): BlogPost[] =>
  POSTS.filter((p) => p.date <= todayCT()).sort((a, b) => (a.date < b.date ? 1 : -1));

export const fmtDate = (d: string) =>
  new Date(d + 'T12:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
