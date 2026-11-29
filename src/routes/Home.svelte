<script lang="ts">
    import Repo from "../components/Repo.svelte";
    import { RepoModel } from "../models/RepoModel";

    const getRepos = async () => {
        const res = await fetch("https://api.github.com/users/dewaeq/repos?per_page=100", {
            per_page: 100,
            headers: {
                Authorization: "token " + import.meta.env.VITE_AUTH_TOKEN,
            },
        });
        const data = await res.json();

        if (!res.ok) {
            throw Error(data);
        }

        const repos = data.map((repo) => RepoModel.fromJson(repo));

        repos.sort((a, b) => b.updated.getTime() - a.updated.getTime());
        return repos;
    };

    const promise = getRepos();
</script>

<header>
    <h1>
    Welcome to my personal kingdom of unfinished projects
    </h1>
</header>

<main>
    {#await promise}
        <h1>Loading</h1>
    {:then data}
        <h3> {data.length} public repositories </h3>
        {#each data as repo}
            <Repo {repo} />
        {/each}
    {:catch error}
        <p style="color: red">{error.message}</p>
    {/await}
</main>

<footer>
    <p>Dewaeq 2026</p>
</footer>

<style>
</style>
