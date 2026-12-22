<script lang="ts">
    import { Link } from "@elements";
</script>

<style lang="scss">
  @use "../../../styles/variables" as *;

  .custom-accrd {
    --accordion-close: "+";
    --accordion-open: "-";

    &:has(> details[open]) {
      & > details {
        opacity: .5;
      }
    }

    & > details {
      &[open] {
        opacity: 1 !important;

        & > summary {
          font-weight: bold;
          text-decoration: underline;
          color: $primary;
        }
      }

      & > summary {
        color: $text-col;
      }
    }
  }
</style>

<article class="spellbook">
  <h2>Stuck on something?? found a bug??</h2>

  <p>
    Are you opening Pitch in its itch.io page? or within the itch app?? Unfortunately, the Pitch version on there is kinda buggy atm.
  </p>

  <p>
    Go visit the official app instead at <Link h="https://pitch.nnda.dev">pitch.nnda.dev</Link>, and see if your issue still persist there.
  </p>

  <br>

  <!-- TODO: headings in-accordion is not being recognized in the ToC -->

  <div class="custom-accrd">
    <h2>
      Pitch app-related issues
    </h2>

    <details>
      <summary>How do I get access to custom CSS in my game page?</summary>
      <p>
        Contact itch.io support to enable the custom CSS feature.
      </p>
      <p>
        It'll usually take ~2 weeks for the custom CSS access enabled in your account.
      </p>
    </details>

    <details>
      <summary>I'm unable to copy the CSS/HTML codes!</summary>
      <p>
        Are you using Pitch on itch.io or in the itch app?
      </p>

      <p>
        If so, that's unfortunately what'll happen. The copying feature won't work there, and there's nothing I can do about it.
      </p>

      <p>
        You can still select the codes manually and copy them.
      </p>

      <p>
        For a better experience, try Pitch at <Link h="https://pitch.nnda.dev">pitch.nnda.dev</Link>.
      </p>
    </details>
  </div>

  <br>

  <div class="custom-accrd">
    <h2>
      CSS components-related issues
    </h2>

    <details>
      <summary>The component isn't working on my page</summary>
      <p>
        Make sure that your page's scope is compatible with the component's scope.
      </p>
      <p>
        If its still not working, try copying the component's CSS from the <button><i class="fa-solid fa-code"></i> Source code</button> on its documentation page.
      </p>
      <p>
        Please report the component in Pitch's <Link h="https://nnda.itch.io/pitch">itch.io comment</Link> page or <Link h="https://github.com/nndda/Pitch/issues">GitHub issues</Link> page.
      </p>
    </details>

    <!-- <details>
      <summary>I'm having issue with [COMPONENT NAME]</summary>
      <p>

      </p>
    </details> -->
  </div>

</article>
