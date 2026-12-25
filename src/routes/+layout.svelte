<script>
  import '../app.css';
  import { resolve } from '$app/paths';
  import { page } from '$app/state';
  import { email, github, linkedIn } from '$lib/site';

  let { children } = $props();
</script>

<a class="skip-link" href="#main">Skip to content</a>
<header class="wrap">
  <a href={resolve('/')} aria-label="Morgan McEntire home"><img src={resolve('/logo.svg')} alt="" width="58" height="39" /></a>
  <nav aria-label="Main navigation">
    <a href={resolve('/work/')} aria-current={page.route.id === '/work' ? 'page' : undefined}>Work</a>
    <a href="{resolve('/')}#products">Projects</a>
    <a href="{resolve('/')}#about">About</a>
  </nav>
</header>

{@render children()}

<footer class="wrap">
  <span>© {new Date().getFullYear()} Morgan McEntire</span>
  <nav aria-label="Footer">
    <a href="mailto:{email}">{email}</a>
    <a href={github}>GitHub</a>
    <a href={linkedIn}>LinkedIn</a>
    <a href={resolve('/work/')}>Work</a>
  </nav>
</footer>
