<script>
  import '../app.css';

  let { children } = $props();
</script>

<div class="mx-auto max-w-[720px] px-6 pt-12 pb-18 sm:px-10 sm:pt-20 sm:pb-24">
  {@render children()}
</div>
