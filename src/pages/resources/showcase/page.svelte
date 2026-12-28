<script lang="ts">
  import { shuffle } from "lodash";
  import  { ComponentRef } from "@elements";

  interface ShowcaseEntry {
    title?: string,
    desc?: string,

    author: {
      name: string,
      username: string,
    },

    itchioSlug?: string, // user.itch.io/project, user.itch.io
    image: string,

    type: Scope,

    compsUsed: string[],
  }

  const authorNnda = {
    name: "nnda",
    username: "nnda",
  }

  // TODO: separate data to its own file
  const entries: ShowcaseEntry[] = shuffle([

    {
      author: authorNnda,
      image: "nnda.itch.io.png",

      type: "profile",

      compsUsed: [
        "Label",
        "Cat Ear Divider",
        "Profile Picture",
        "Fade Out Collection",
      ],
    },

    {
      title: "In Plain Sight",
      desc: "",
      author: authorNnda,

      itchioSlug: "nnda.itch.io/in-plain-sight",
      image: "nnda.itch.io__in-plain-sight.png",

      type: "project",

      compsUsed: [
        "Label",
        "Info List",
        "Comment Vote Icons",
        "Collapsible User Tools",
      ],
    },

    {
      title: "Paws 'n plates",
      desc: "",
      author: authorNnda,

      itchioSlug: "nnda.itch.io/paws-n-plates",
      image: "nnda.itch.io__paws-n-plates.png",

      type: "project",

      compsUsed: [
        "Callout",
        "Label",
        "Info List",
        "Input",
        "Speed Dial",
        "Comment Vote Icons",
      ],
    },

    {
      title: "Obscura",
      desc: "",

      author: authorNnda,

      itchioSlug: "nnda.itch.io/obscura",
      image: "nnda.itch.io__obscura.png",

      type: "project",

      compsUsed: [
        "Accordion",
        "Callout",
        "Label",
      ],
    },

    {
      title: "Floral Vintage",
      desc: "",

      author: authorNnda,

      itchioSlug: "nnda.itch.io/vintage-tilesets",
      image: "nnda.itch.io__vintage-tilesets.png",

      type: "project",

      compsUsed: [
        "Speed Dial",
        "Author Badge",
        "Comment Vote Icons",
      ],
    },

    {
      title: "TwistedFates:LUCAS - Episode 1",
      desc: "",

      author: {
        name: "orribu",
        username: "orribu",
      },

      itchioSlug: "orribu.itch.io/twistedfates-lucas-ep1",
      image: "orribu.itch.io__twistedfates-lucas-ep1.png",

      type: "project",

      compsUsed: [
        "In Development Sign",
        "Callout",
        "Info List",
        "Toggle",
      ],
    },

    {
      title: "Don't Slime Down",
      desc: "",

      author: {
        name: "Inaudito Studios",
        username: "inauditostudios",
      },

      itchioSlug: "inauditostudios.itch.io/dont-slime-down",
      image: "inauditostudios.itch.io__dont-slime-down.png",

      type: "project",

      compsUsed: [
        "Callout",
        "Info List",
        "Input",
        "Toggle",
        "Tooltip",
        "Author Badge",
        "Comment Vote Icons",
      ],
    },

    {
      title: "LOVE alt delete",
      desc: "",

      author: {
        name: "Jacoder23",
        username: "jacoder23",
      },

      itchioSlug: "jacoder23.itch.io/love-alt-delete",
      image: "jacoder23.itch.io__love-alt-delete.png",

      type: "project",

      compsUsed: [
        "Info List",
        "Label",
        "Read More",
        "Tooltip",
        "Collapsible User Tools",
      ],
    },
  ]);
</script>

<style lang="scss">
  @use "./styles.scss";
</style>

<article>

  <h2>Page Showcase</h2>

  <p>
    Below are some of the coolest &amp; most epic itch.io's pages that make use of Pitch to draw inspiration from!
  </p>

  <p>
    The items displayed are randomly sorted every time you open this page.
  </p>

  <br>

  <div class="showcase-grid">

  {#each entries as {title, desc, author, itchioSlug, image, type, compsUsed}}

    <div class="entry">
      <h4 class="title">

        {#if type === "project"}

          <a href="https://{itchioSlug}/" target="_blank" rel="nofollow noopener">
            {title}
          </a>

          <span class="author">
            by
            <a href="https://{author.username}.itch.io/" target="_blank" rel="nofollow noopener">
              {author.name}
            </a>
          </span>

        {:else if type === "profile"}

          <a href="https://{author.username}.itch.io/" target="_blank" rel="nofollow noopener">
            {author.name}
          </a>

          <span class="author profile-page-tag">
            {author.username}.itch.io
          </span>

        {/if}

        <div class="action">

          <button
            class={[
              "custom-tip comps-used-btn",
              {
                toggled: false/*wtf*/,
              },
            ]}

            onclick={ev => {
              ev.currentTarget.classList.toggle("toggled");
            }}
          >
            <i class="fa-solid fa-box-open"></i>
            <span class="custom-tip-content">
              Components used
            </span>
          </button>
        </div>

      </h4>

      <div class="thumb">
        <!-- TODO: -->
        <!-- i am weeping -->
        <img
          src="./assets/showcase/{image}"
          alt=""
          class="hovered"

          onload={ev => {
            ev.currentTarget.classList.remove("hovered");
            (ev.currentTarget as HTMLElement).style.setProperty(
              "--img-height",
              `-${ev.currentTarget.clientHeight}px`,
            );
          }}

          onmouseenter={ev => {
            ev.currentTarget.style.setProperty(
              "--img-height",
              `-${ev.currentTarget.clientHeight}px`,
            );
            // requestAnimationFrame(() => {
              ev.currentTarget.classList.add("hovered");
            // })
          }}

          onmouseleave={ev => {
            ev.currentTarget.classList.remove("hovered");
          }}
        >

        <p class="comps-used-list">
          {#each compsUsed as compName }
            <ComponentRef comp={compName}/>
          {/each}
        </p>
      </div>

      <div class="info">
        <div class="type">
          <i class="icon fa-solid
            {
              type === "project" ? "fa-gamepad" :
              type === "profile" ? "fa-user" :
              type === "jam" ? "fa-ranking-star" :
              ""
            }
          "></i>
          {type} page
        </div>
      </div>

    </div>

  {/each}

  </div>

  <br>
  <hr>
  <br>

  <h2>Submit Your Page!</h2>

  <p>
    Want to see your page here??
    Submit one via these channels:
  </p>

  <ul class="custom-ul">
    <li>
      <p>
        Pitch's <a href="https://nnda.itch.io/pitch/comments" target="_blank" rel="nofollow noopener">itch.io page comment</a>.
      </p>
      <p>
        Recommended. Fastest response.
      </p>
    </li>
    <li>
      <p>
        Pitch's <a href="https://github.com/nndda/Pitch/issues" target="_blank" rel="nofollow noopener">GitHub repository issues tab</a>.
      </p>
    </li>
    <li>
      Message me directly:
      <ul>
        <li>
          <p>
            <i class="fa-solid fa-envelope"></i>
            <a href="mailto:talk@nnda.dev" target="_blank" rel="nofollow noopener">talk@nnda.dev</a>
          </p>
        </li>
        <li>
          <p>
            <i class="fa-brands fa-bluesky"></i>
            <a href="https://bsky.app/profile/nnda.dev" target="_blank" rel="nofollow noopener">@nnda.dev</a>
          </p>
        </li>
      </ul>
    </li>
  </ul>

  <br>

  <h3>Submission Criteria</h3>

  <p>
    Your page must follows all of these criteria to be accepted in the showcase page:
  </p>

  <ul class="custom-ul">
    <li>
      <p>
        Your project/profile/jam page must use <em>at least</em> <strong>3 Pitch's components, tweaks, or decorations</strong>.
      </p>

      <p>
        The CSS may be modified to your liking.
      </p>
    </li>

    <li>
      <p>
        Your page must not contain nor utilize AI-generated assets.
      </p>
      <p>
        On the <q>More information</q> section of the page, the <q>Content</q> field must read <q>No generative AI was used.</q>
      </p>
    </li>

    <li>
      <p>
        Your page must follow <a href="https://itch.io/docs/creators/quality-guidelines" target="_blank" rel="nofollow noopener">itch.io Creator Guidelines.</a>
      </p>
    </li>
  </ul>

  <p>
    As Pitch uses continous deployment, once your submission got accepted, it should be up on Pitch, a few minutes after the changes got pushed.
  </p>

</article>
