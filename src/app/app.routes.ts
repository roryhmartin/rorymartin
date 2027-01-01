import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { NotFound } from './pages/not-found/not-found';

export const routes: Routes = [
  { path: '', component: Home },
  // A fixed path so the build can prerender the page; Netlify serves it for missing URLs.
  { path: '404', component: NotFound, title: 'Page not found | Rory Martin' },
  { path: '**', component: NotFound, title: 'Page not found | Rory Martin' },
];
