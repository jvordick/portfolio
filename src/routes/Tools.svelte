<script>
    import { highlight } from "../state.svelte";

   
    const { project } = $props();
    const tools = $derived(project.skills.split(','))

</script>

<div class="g-tools" style="flex-direction: {highlight.open ? 'row' : 'column'}">   
    {#each tools as tool, i}
        <span>{tool}</span>
    {/each}
</div>

<style>
    .g-tools {
        color: rgba(169, 169, 169, 0.417) !important;
        text-transform: uppercase;
        font-size: 10px;
        display: flex;
        mix-blend-mode: color-dodge;
    }

    .g-tools span {
        background-color: rgb(32, 32, 32);
        padding: 5px;
        border-radius: 0.7em;
        mix-blend-mode: color-dodge;
        width: max-content;
        display: inline-block;
        margin-top: 3px;
        margin-right: 3px;
    }
</style>