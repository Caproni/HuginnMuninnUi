import { Component } from '@angular/core';

import { BLOG_HIGHLIGHTS, ROCK_PAPER_SCIENCE_URL } from '../_data/blog-highlights';

@Component({
  selector: 'app-hmr-blog',
  templateUrl: './blog.component.html',
  styleUrls: ['./blog.component.css']
})
export class BlogComponent {
  readonly blogUrl = `${ROCK_PAPER_SCIENCE_URL}/meta`;
  readonly articles = BLOG_HIGHLIGHTS;

  themeLabel(theme: string): string {
    const labels: Record<string, string> = {
      'computing-and-code': 'Computing & Code'
    };
    return labels[theme] ?? theme.replace(/-/g, ' ');
  }
}
