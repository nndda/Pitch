<script lang="ts">
  import { ComponentRef, Link, PageRef, Profile } from "@elements";
  import ExamplesInfoLs from "@pitch/components/list/info-list/examples";
</script>

<style lang="scss">
  .checklists {
    list-style: none;

    & h3 {
    // & :is(h3, h4) {
      margin-left: -1.75em;

      & .icon {
        margin-right: .25em;
      }
    }
  }
</style>

<article class="spellbook">

  <p>This page contains step-by-step walkthrough on how to use the app, and apply the components to your page.</p>

  <br>

  <h2>Requirements</h2>

  <ul class="custom-ul checklists">
    <li>
      <h3>
        <i class="icon fa-solid fa-square-check"></i>
        Some CSS + HTML knowledge
      </h3>
      <p>
        Make sure you're comfortable working with HTML and CSS.
      </p>
    </li>

    <li>
      <h3>
        <i class="icon fa-solid fa-square-check"></i>
        Custom CSS access on your itch.io account
      </h3>
      <ul>
        <li>
          <p>
            Contact <Link h="https://itch.io/docs/creators/design#the-itchio-theme-editor/custom-css">itch.io support</Link> to request the CSS access.
            <br>
            And don't forget to read the <Link h="https://itch.io/docs/creators/css-guide">CSS Customization Guide</Link> first before proceeding.
          </p>
        </li>
      </ul>
    </li>

    <!-- <li>
      <h3>
        <i class="icon fa-regular fa-square-check"></i>
        Additional, optional stuff
      </h3>
      <p>
        These are not required, but will greatly help you.
      </p>
      <ul class="custom-ul checklists"> -->
        <li>
          <h3>
            <i class="icon fa-solid fa-square-check"></i>
            A text editor or <Link h="https://en.wikipedia.org/wiki/Integrated_development_environment">IDE</Link> software <small>(recommended)</small>
          </h3>
          <p>
            Use external code editor software when editing your HTML/CSS source code, instead of using the itch.io's built-in text editor to get the advantages like syntax highlighting, autocompletion, etc.
          </p>
        </li>
      <!-- </ul>
    </li> -->
  </ul>

  <br>
  <hr>
  <br>

  <h2>Setting up Pitch for your page</h2>

  <p>
    Met all the requirements above? great! but first, lets set up Pitch for your page.
  </p>

  <p>
    Create a new project, by clicking the <button aria-hidden="true" class="icon-only"><i class="fa-solid fa-plus"></i></button> button on the top-right corner section of the app.
  </p>

  <p>
    I've cloned that section below, for your convenience ;) Try it here! 👇️
  </p>

  <Profile actionsOnly={true}/>

  <p>
    In there, you can set your Pitch's project name, to organize between different kind of pages that you're working on. And most importantly: setting the <strong>scope</strong> of the project.
  </p>

  <p>
    There are 3 scopes: <b>project</b> page, <b>profile</b> page, and <b>jam</b> page.
    <br>
    If you're working on customizing your profile page, then choose the scope <b><q>Profile page</q></b>, and so on.
  </p>

  <blockquote class="custom-callout" style="--col: #eca20e;">
    <h4>
      <i class="fa-solid fa-warning"></i>
      Remember your scope!
    </h4>

    <p>
      Always set your scope accordingly. Some components will only works on certain scope.
    </p>
  </blockquote>

  <br>
  <hr>
  <br>

  <h2>Getting The Components</h2>

  <br>

  <ol class="custom-steps">
    <li>
      <h3>
        Browse the components
      </h3>

      <p>
        On the right sidebar, click the component's name to see its documentation page.
      </p>

      <p>
        View and grab the HTML codes on one of the component preview, by clicking <button aria-label="Edit HTML button"><i class="fa-solid fa-code"></i></button>.
        <br>
        Here, you can also edit and experiment around with the HTML directly.
      </p>

      <hr>

      <p>
        Don't know which components to pick yet?
        <br>
        How about this nice little <ComponentRef comp="Info List"/> component.
      </p>

      <ExamplesInfoLs.basic/>

    </li>

    <li>
      <h3>Paste the HTML to your page's description content</h3>

      <p>
        Go to your project's edit page, scroll down to the project's description section.
        And switch to HTML mode before pasting the code.
      </p>

      <blockquote class="custom-callout" style="--col: #eca20e;">
        <h4>
          <i class="fa-solid fa-warning"></i>
          Note on pasting
        </h4>

        <p>
          Paste using <kbd>Ctrl</kbd> + <kbd>V</kbd>.
          If you're using <kbd>Right click</kbd> > <kbd>Paste</kbd> instead, the changes to your page's content might not register when you click the <kbd>Save</kbd> button.
        </p>
      </blockquote>
    </li>

    <li>
      <h3>Pick your components</h3>

      <p>
        Back to Pitch, tick the checkbox besides the component's names that you want to add.
      </p>

      <p>
        After that, click the <button><i class="fa-solid fa-copy icon"></i>Copy</button> button at the left bottom corner.
      </p>

      <blockquote class="custom-callout" style="--col: #3ad2fc;">
        <h4>
          <i class="fa-solid fa-question-circle"></i>
          Unable to copy?
        </h4>
        <p>
          Click the <button><i class="fa-solid fa-eye icon"></i>View</button> button, and select and copy the CSS codes manually.
        </p>
      </blockquote>
    </li>

    <li>
      <h3>Paste the CSS to your page's theme</h3>
      <p>
        Go to your page, click the <kbd>Edit theme</kbd> button, and scroll down in the theme editor. Paste the CSS you copied to the <kbd>Custom CSS</kbd> field, and press <kbd>Save</kbd>.
      </p>
    </li>
  </ol>

  <p>
    And that's it!
  </p>

  <p>
    Stuck on something? consult the <PageRef name="Having Problem??"/> page.
    <br>
    Still stuck on something?? feel free to leave a comment on the <Link h="https://nnda.itch.io/pitch/comments">itch.io page!</Link>
  </p>

  <br>

  <h2>Best Practices & Tips</h2>
  <ul class="custom-ul">
    <li>
      Always back up and save your HTML &amp; CSS codes to a file, everytime you make changes.
    </li>
    <li>
      Utilize your browser's developer tools.
    </li>
    <li>
      Use external code editor, like Neovim, Sublime Text, or Visual Studio Code to get the advantages like syntax highlighting, autocompletion, etc.
    </li>
    <li>
      Test your project's page against multiple screen sizes, and on multiple browsers, including the <Link h="https://itch.io/app">itch app</Link> before publishing it.
    </li>
  </ul>

</article>
