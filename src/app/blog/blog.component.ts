import { Component, computed, signal } from '@angular/core';

import { BLOG_HIGHLIGHTS, ROCK_PAPER_SCIENCE_URL } from '../_data/blog-highlights';

@Component({
  selector: 'app-hmr-blog',
  templateUrl: './blog.component.html',
  styleUrls: ['./blog.component.css']
})
export class BlogComponent {
  readonly blogUrl = `${ROCK_PAPER_SCIENCE_URL}/meta`;
  readonly articles = BLOG_HIGHLIGHTS;
  readonly activeTheme = signal<string>('all');

  readonly themes = computed(() => [...new Set(this.articles.map((article) => article.theme))].sort());
  readonly filteredArticles = computed(() =>
    this.activeTheme() === 'all'
      ? this.articles
      : this.articles.filter((article) => article.theme === this.activeTheme())
  );

  setTheme(theme: string): void {
    this.activeTheme.set(theme);
  }

  themeLabel(theme: string): string {
    const labels: Record<string, string> = {
      'computing-and-code': 'Computing & Code'
    };
    return labels[theme] ?? theme.replace(/-/g, ' ');
  }
}
