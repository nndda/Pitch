<script lang="ts">
  import { ComponentRef, PageRef, Profile } from "@elements";

  import ExamplesInfoLs from "@pitch/components/list/info-list/examples";
</script>

<style lang="scss">
  .steps-list {
    counter-reset: step;
    position: relative;

    & > li {
      position: relative;
      counter-increment: step;
      list-style: none;
      padding-bottom: 1em;

      &::before {
        position: absolute;
        top: -.2em;
        left: -1em;
        content: counter(step);
        font-size: 2.5em;
        font-family: Ubuntu;
      }
      /* &::marker {
      } */
    }
  }
</style>

<article class="spellbook">

  <p>This page contains step-by-step walkthrough on how to use the app, and apply the components to your page.</p>

  <br>

  <h2>Requirements</h2>

  <ul class="custom-ul">
    <li>
      <h3>
        Some CSS + HTML knowledge.
      </h3>
      <p>
        Make sure you're comfortable working with HTML and CSS.
      </p>
    </li>

    <li>
      <h3>
        Custom CSS access on your itch.io account.
      </h3>
      <ul>
        <li>
          <p>
            Contact <a href="https://itch.io/docs/creators/design#the-itchio-theme-editor/custom-css" target="_blank" rel="nofollow noopener noreferrer" referrerpolicy="no-referrer">itch.io support</a> to request the CSS access.
            <br>
            And don't forget to read the <a href="https://itch.io/docs/creators/css-guide" target="_blank" rel="nofollow noopener noreferrer" referrerpolicy="no-referrer">CSS Customization Guide</a> first before proceeding.
          </p>
        </li>
      </ul>
    </li>
  </ul>

  <br>
  <hr>
  <br>

  <h2>Setting up Pitch for your page</h2>

  <p>
    Met all the requirements above? great! but first... itch.io pages are categorized to three type:
  </p>

  <ul>
    <li>Project page</li>
    <li>Profile page</li>
    <li>Jam page</li>
  </ul>

  <p>
    You'd want to set up your Pitch's project according to the type of itch.io page you want to customize.
    <!-- or as we call it here: the <strong>scope</strong>. -->
  <!-- </p>
  <p> -->
    You can do that in the <button aria-label="Edit Project"><i class="fa-solid fa-pencil"></i>Edit project</button> page, on the <strong>top right corner</strong> section of the app.
  </p>

  <p>
    I've cloned that section below, for your convenience ;)
  </p>

  <Profile actionsOnly={true}/>

  <p>
    There, you can set your Pitch's project name, and most importantly, the scope of the project.
  </p>
  <p>
    If you're working on customizing your profile page, then select the scope to <q>Profile page</q>, and so on.
  </p>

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
          If you're using <kbd>Right click</kbd> > <kbd>Paste</kbd> instead, the changes to your page's content might not registered when you clicked the <kbd>Save</kbd> button.
        </p>
      </blockquote>
    </li>

    <li>
      <h3>Pick your components</h3>
      <p>
        Back to Pitch, tick the checkboxes besides the component's names that you want to add.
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
        Go to your project/profile/jam page, click the <kbd>Edit theme</kbd> button, and scroll down in the theme editor. Paste the CSS you copied to the <kbd>Custom CSS</kbd> field, and press <kbd>Save</kbd>.
      </p>
    </li>
  </ol>

  <br>

  <h2>Best Practices & Tips</h2>
  <ul class="custom-ul">
    <li> Always back up and save your HTML &amp; CSS codes to a file, everytime you make changes. </li>
    <li>Utilize your browser's developer tools.</li>
    <li> Use external code editor, like Neovim, Sublime Text, or Visual Studio Code to get the advantages like syntax highlighting, autocompletion, etc. </li>
    <li> Test your project's page against multiple screen sizes, and on multiple browsers, including the <a href="https://itch.io/app" target="_blank" rel="nofollow noopener noreferrer" referrerpolicy="no-referrer">itch app</a> before publishing it. </li>
  </ul>

</article>
