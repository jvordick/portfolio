<script>
    import { highlight } from "../state.svelte";
    import Arrow from "./Arrow.svelte";
    import Links from "./Links.svelte";
    import Tools from "./Tools.svelte";

    const {rows} = $props();
    const categoryTitles = ['me', 'motion', 'web + data viz', 'static + art']
    let groups = $state(
        Object.fromEntries(categoryTitles.map(key => [key, rows.filter(d => d.category == key)]))
    )

    let topperHeight = $state(0);
    const categoryMap = {
        'me': '#c466ba',
        'motion': '#398577', 
        'web + data viz': '#82940f', 
        'static + art': '#b27212',
    }

    const resolveExpansion = (groupName) => {

        if (highlight.open) {
            highlight.open = false;
            highlight.project = '';
            groups =  Object.fromEntries(categoryTitles.map(key => [key, rows.filter(d => d.category == key)]))
        }

        if (groupName == expanded) {
            return ''
        } else return groupName
    }

    const resolveGroups = (groupName, projectTitle) => {
        groups[groupName] = new Array(rows.find(d => d.title == projectTitle))
    }

    let expanded = $state('');
    let dimensions = $state([60,40]);
    const resolveDimensions = () => {
        if (expanded == 'me') {
            // left top
            dimensions = [100, 100]
        } else if (expanded == 'motion' ) {
            dimensions = [0, 100]
        } else if (expanded == 'web + data viz') {
            dimensions = [100, 0]
        } else if (expanded == 'static + art') {
            dimensions = [0,0]
        } else dimensions = [60,40]
    }

    // $inspect(highlight)

</script>

<div class="g-projects-container" style="--left-width: {dimensions[0]}%; --top-height:{dimensions[1]}%">
    {#each Object.entries(groups) as [groupName, projects], i}
        <div class="g-group-container">
            <div class="g-sticky-top" bind:clientHeight={topperHeight} 
                style="background-color:{categoryMap[groupName]}"
            >
                <div class={{left:  groupName == 'me' || groupName == 'web + data viz', right: groupName == 'motion' || groupName == 'static + art' }}>
                    {#if groupName != 'me'}{groupName}{/if} {#if highlight.open && rows.find(d => d.title == highlight.project).category == groupName} [now viewing {highlight.project}] {/if}
                </div>
                <span class={{leftTop:  groupName == 'me', leftBottom: groupName == 'web + data viz', rightTop: groupName == 'motion', rightBottom: groupName == 'static + art' }}>
                    <button 
                        onclick={() => {expanded = resolveExpansion(groupName); resolveDimensions()}}
                    >
                        <Arrow/>
                    </button>
                </span>
            </div>
            <div class="g-group-scroll-container" 
                style="height:calc(100% - {topperHeight}px);"
            >
                <div class={{'g-group-me': groupName == 'me', 'g-group' :  groupName != 'me'}}
                    style="
                        background-color:{`${categoryMap[groupName]}35`}; 
                        min-height:calc(100% - {topperHeight}px);
                        align-content: {highlight.open ? 'center' : 'top'};
                        columns: {highlight.open || groupName == 'me' ? '200px 1' : '2 300px'};
                    "
                >
                    {#each projects as project}
                        <!-- svelte-ignore a11y_interactive_supports_focus -->
                        <!-- svelte-ignore a11y_mouse_events_have_key_events -->
                        <!-- svelte-ignore a11y_no_static_element_interactions -->
                        <!-- svelte-ignore a11y_click_events_have_key_events -->
                        <div class="g-title-img" 
                            style="
                                background-color:{highlight.open ? categoryMap[groupName] : `${categoryMap[groupName]}35`};  
                                color:{highlight.open ? 'black' : `${categoryMap[groupName]}80`};
                                cursor: {highlight.open ? 'arrow' : 'pointer'};
                                box-shadow: 0px 0px {highlight.open ? '10vw' : '0px'} black;
                                display: {highlight.open || expanded ? 'flex': 'block'}
                            "
                            onmouseover={(e) => {
                                if (!highlight.open) {
                                    e.currentTarget.style.backgroundColor = categoryMap[groupName]; 
                                    e.currentTarget.style.color='black'
                                }
                            }}
                            onmouseleave={(e) => {
                                if (!highlight.open) {
                                    e.currentTarget.style.backgroundColor = `${categoryMap[groupName]}35`; 
                                    e.currentTarget.style.color=`${categoryMap[groupName]}80`
                                }
                            }}
                            onclick={(e) => {
                                    highlight.open = true; 
                                    highlight.project = project.title; 
                                    e.currentTarget.style.backgroundColor = categoryMap[groupName]; 
                                    e.currentTarget.style.color='black';
                                    expanded = groupName;
                                    resolveDimensions();
                                    resolveGroups(groupName, project.title);
                                }
                            }
                        >
                            <div class={{flex: highlight.open, nonFlex: highlight.open == false}}>
                                <div>
                                    {project.title}
                                </div>
                                <img 
                                    src={`desktop/coverMedia/${project.coverMedia}`}
                                    alt={project.title} 
                                    class="g-project-cover-img"
                                />
                            </div>
                            {#if highlight.open}
                                <div class="g-project-desc">
                                    <div>
                                        <Links {project}/>
                                    </div>
                                    <br/>
                                    <div>{project.description}</div>
                                    <br/>
                                    <div>
                                        <Tools {project}/> 
                                    </div>
                                </div>  
                            {/if}
                            {#if expanded && !highlight.open}
                                <div class="g-project-desc">
                                    <div>
                                        <Tools {project}/> 
                                    </div>
                                </div>  
                            {/if}
                        </div>
                    {/each}  

                    {#if groupName == 'me'}
                        <div class="g-name">jillian vordick</div>
                        <div class="g-about-me">
                            I care deeply about telling stories, and I enjoy learning and using new tools to do so. 
                            <br/><br/>
                            I most recently worked as a visual journalist at The New York Times, where I built online experiences of data-driven investigations. I also enjoy creating and visualizing archives and datasets from nontraditional sources and using other multimedia storytelling tools, including video and audio.
                            <br/><br/>
                            I previously ran an award-winning podcast that investigated social and political topics through the words of students at The University of North Carolina at Chapel Hill.
                        </div>
                    {/if}
                </div>
            </div>
        </div>
    {/each}
</div>

<style>
    .g-projects-container {
        --data-hover: #82940f;
        --motion-hover: #398577;
        --static-hover: #b27212;
        --left-width: 60%;
        --top-height: 40%;
        position: absolute;
        top: 0px;
        left: 0px;
        overflow: hidden;
        width: calc(100vw - 16px);
        height: calc(100% - 60px);
        display: grid;
        grid-template-columns: var(--left-width) 1fr;
        grid-template-rows: var(--top-height) calc(100% - var(--top-height) - 8px);
        padding: 8px;
        gap: 8px;
        background-color: var(--background-color);
        transition: grid-template-columns 0.5s ease-in-out, grid-template-rows 0.5s ease-in-out;
    }

    .g-group-container {
        overflow: hidden;
        box-sizing: border-box;
    }

    .g-group-scroll-container {
        position: relative;
        overflow-y: scroll;
        background-color: var(--background-color);
    }

    .g-group {
        width: calc(100% - 20px);
        columns: 2 300px;
        column-gap: 20px;
        padding: 10px;
        overflow-y: scroll;
        overflow-x: hidden;
        
    }

    .g-group-me {
        padding: 10px;
        overflow-y: scroll;
        overflow-x: hidden;
        container-type: inline-size;
        min-height: 100%;
    }

    .g-about-me {
        color: #c466ba;
    }

    .g-name {
        font-size: 11cqi;
        color: #F57FE9;
        margin-bottom: 11px;
    }

    .g-title-img {
        max-width: 80vw;
        gap: 9px;
        break-inside: avoid; 
        padding: 9px;
        margin-bottom: 18px;
        text-transform: uppercase;
        color: white;
        font-size: 13px;
        margin-inline: auto;
        transition: background-color 0.1s ease-in-out, color 0.1s ease-in-out;
    }

    .g-title-img div {
        align-self: end;
    }

    .g-title-img .flex {
        flex: 1;
    }

    .g-title-img:not(:hover) {
        background-color: none;
    }

    .g-project-cover-img {
        width: 100%;
        height: auto;
        max-height: 70vh;
        max-width: 700px;
        break-inside: avoid; 
        color: var(--background-color);
        margin-top: 8px;
        border: solid black 2px;
        box-sizing: border-box;
    }

    .g-project-desc {
        text-transform: none;
        font-size: 13px;
        height: 100%;
        flex: 1;
    }

    .g-sticky-top {
        position: sticky;
        display: flex;
        align-items: center;
        top: 0px;
        padding: 8px;
        height: 15px;
        border-bottom: solid var(--background-color) 4px;
        user-select: none;
    }

    .g-sticky-top span {
        position: absolute;
        right: 6px;
    }

    .g-sticky-top span.rightTop {
        position: absolute;
        left: 6px;
        transform: scale(1, 1);
        transform-origin: top left;
    }

    .g-sticky-top span.rightBottom {
        position: absolute;
        left: 6px;
        transform: scale(1, -1);
        transform-origin: center;
    }

    .g-sticky-top span.leftTop {
        position: absolute;
        right: 6px;
        transform: scale(1, -1);
        transform-origin: center;
    }

    .g-sticky-top span.leftBottom {
        position: absolute;
        right: 6px;
    }

    .g-sticky-top div.right {
        position: absolute;
        right: 6px;
    }

    .g-sticky-top div.left {
        position: absolute;
        left: 6px;
    }

    .g-sticky-top span button {
        background-color: #00000020;
        transition: background-color 0.1s ease-in-out;
        border: none;
    }

    .g-sticky-top span button:hover {
        background-color: #00000040;
        cursor: pointer;
    }

</style>