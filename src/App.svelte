<script lang="ts">
    import { Router, Link, Route } from "svelte-navigator";
    import About from "./routes/About.svelte";
    import Projects from "./routes/Projects.svelte";
    import Privacy from "./routes/Privacy.svelte";
    import Home from "./routes/Home.svelte";
</script>

<Router>
    <header>
        <nav>
            <Link to="/">Home</Link>
            <Link to="projects">Projects</Link>
            <Link to="about">About</Link>
            <Link to="privacy">Privacy</Link>
        </nav>
    </header>

    <main>
        <Route path="/" component={Home} />
        <Route path="projects" component={Projects} />
        <Route path="privacy" component={Privacy} />
        <Route path="about" component={About} />

        <Route>
            <h3>Default</h3>
            <p>No Route could be matched.</p>
        </Route>
    </main>


    <footer>
        <p>Dewaeq 2026</p>
    </footer>
</Router>