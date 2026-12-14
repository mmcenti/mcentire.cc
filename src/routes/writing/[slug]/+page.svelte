<script>
  import { resolve } from '$app/paths';

  let { data } = $props();
</script>

<svelte:head>
  <title>{data.title} | Morgan McEntire</title>
</svelte:head>

<div class="writing-layout">
<nav aria-label="Site" class="mb-8 font-mono text-sm">
  <a href={resolve('/')}>Morgan McEntire</a>
</nav>

<main>
  <article class="border-t border-rule pt-5">
    <h1 class="text-3xl leading-tight font-bold tracking-tight sm:text-4xl">{data.title}</h1>
    <div class="note mt-5 text-muted">
      {@html data.html}
    </div>
  </article>
</main>

</div>
