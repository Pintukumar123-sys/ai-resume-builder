/* ============================================
   Simple Hash-Based SPA Router
   ============================================ */

export class Router {
  constructor(appElement) {
    this.app = appElement;
    this.routes = {};
    this.currentRoute = null;

    window.addEventListener('hashchange', () => this.resolve());
    window.addEventListener('load', () => this.resolve());
  }

  /** Register a route handler: path → render function */
  on(path, handler) {
    this.routes[path] = handler;
    return this; // allow chaining
  }

  /** Navigate to a path */
  navigate(path) {
    window.location.hash = path;
  }

  /** Resolve the current hash to a route */
  resolve() {
    const hash = window.location.hash.slice(1) || '/';
    const route = this.routes[hash];

    if (route) {
      this.currentRoute = hash;

      // Fade-out → render → fade-in
      this.app.classList.remove('page-enter');
      // Force reflow
      void this.app.offsetWidth;

      this.app.innerHTML = '';
      route(this.app);

      this.app.classList.add('page-enter');

      // Scroll to top
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else {
      // Default to landing
      this.navigate('/');
    }
  }

  /** Get current route */
  getCurrent() {
    return this.currentRoute;
  }
}
