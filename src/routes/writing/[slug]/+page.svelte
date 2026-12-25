<script>
  let { data } = $props();
</script>

<svelte:head>
  <title>{data.title} | Morgan McEntire</title>
</svelte:head>

<div class="writing-layout">
<main id="main">
  <article class="border-t border-rule pt-5">
    <h1 class="text-3xl leading-tight font-bold tracking-tight sm:text-4xl">{data.title}</h1>
    <div class="note mt-5 text-muted">
      {@html data.html}
    </div>
  </article>
</main>

</div>
