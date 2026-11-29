<script lang="ts">
    import { highlightedProjects } from "../data/projects";
</script>

<main>
    <h2>Highlighted projects</h2>

    <div class="grid">
        {#each highlightedProjects as project (project.title)}
            <article class="card">
                <img
                    src={project.image_path}
                    alt={project.title}
                    class="thumbnail"
                />

                <div class="content">
                    <h3 class="title">
                        <a href={project.github}>{project.title}</a>
                    </h3>
                    <p class="description">{@html project.description}</p>

                    {#if project.link}
                        <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            class="link"
                        >
                            Visit project
                        </a>
                    {/if}
                </div>
            </article>
        {/each}
    </div>

    <a class="all-button" href="projects">See all (public) projects</a>
</main>

<style>
    main {
        max-width: 1200px;
        margin: 0 auto;
        padding: 2rem 1rem;
    }

    .grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
        gap: 1.5rem;
        margin-bottom: 15px;
    }

    .card {
        display: flex;
        flex-direction: column;
        border-radius: 8px;
        overflow: hidden;
        background-color: #f9f9f9;
        border: 1px solid #e5e7eb;
        /* transition: transform 0.2s ease, box-shadow 0.2s ease; */
    }

    .card:hover {
        transform: translateY(-4px);
        box-shadow: 0 10px 20px rgba(0, 0, 0, 0.08);
    }

    .thumbnail {
        width: 100%;
        aspect-ratio: 16 / 9;
        object-fit: cover;
        display: block;
        border-bottom: 1px solid #e5e7eb;
    }

    .content {
        display: flex;
        flex-direction: column;
        flex-grow: 1;
        padding: 1.25rem;
    }

    .title {
        margin: 0 0 0.5rem 0;
        font-size: 1.2rem;
    }

    .description {
        margin: 0 0 1.25rem 0;
        color: #4b5563;
        line-height: 1.5;
        flex-grow: 1;
    }

    .link {
        align-self: flex-start;
        /* text-decoration: none; */
        font-weight: 600;
        /* color: #2563eb; */
    }

    .link:hover {
        text-decoration: underline;
    }
</style>
