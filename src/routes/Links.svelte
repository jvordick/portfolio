<script>
   
    const { project } = $props();
    const links = $derived(project.link.split(','))
    const linkTitles = $derived(project.linkTitles.split(','))

</script>

<div class="g-links">   
    {#each links as link, i}
        <a href="link">{linkTitles[i]}</a>
    {/each}
</div>

<style>
    .g-links a {
        color: black !important;
        text-transform: uppercase;
        font-size: 13px;
    }
</style>