<script>
    import Footer from './Footer.svelte';
    import Highlight from './Links.svelte';
    import Projects from './Projects.svelte';

    let { data } = $props();
    const rows = $derived(data.rows)
</script>


<div class="g-content-wrapper">
    <Footer />
    <Projects {rows}/>
</div>

<style>
    :global(*) {
        font-family: monospace;
        --background-color: rgb(25, 25, 25);
    }

    .g-content-wrapper {
        height: 100%;
        overflow: hidden;
        overflow-y: hidden;
        background-color: var(--background-color);
    }

</style>