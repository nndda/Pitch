import Home from "../pages/home.svelte";

export function unselectSidebarPage(): void {
  const
    currentPageList = document.querySelector(`input[name="page-view"]:checked`) as HTMLInputElement | null
  ;

  if (currentPageList) {
    currentPageList.checked = false;
  }
}

const homeData: PageData = {
  title: "Home",
  content: async () => Home,
  icon: "fa-solid fa-house",
}

export const currentPage: PageData = $state({
  ...homeData,
});

export function goToHome() {
  currentPage.title = homeData.title;
  currentPage.content = homeData.content;
  currentPage.icon = homeData.icon;
}

export function goToPage(page: PageData) {
  currentPage.title = page.title;
  currentPage.content = page.content;
  currentPage.componentData = page.componentData;
  currentPage.icon = page.icon;
  currentPage.attr = page.attr;
}

export const tocHeadings: Element[] = $state([]);

const
  selHeadings = "h1, h2, h3, h4, h5, h6"
, selHeadingsWhere = ":where(" + selHeadings + ")"
, selPageSpellbook = "#page .spellbook"

, querySpellbookTocHeadings = [

    `:where(`,
      selPageSpellbook, " > ", selHeadingsWhere,
      `,`,
      selPageSpellbook, ` .custom-steps > li > `, selHeadingsWhere,
    `)`,

  ].join("")
;

export function generateToC() {
  tocHeadings.length = 0;

  tocHeadings.push(
    ... (
      document.querySelector(selPageSpellbook)
        ?
          Array.from(
            document.querySelectorAll(querySpellbookTocHeadings),
          )
        :
          // TODO: prob. should be merged
          [
            ...Array.from(
              document.querySelectorAll(`:where(#page, #page > article) > ` + selHeadingsWhere),
            ),

            ...Array.from(
              document.querySelectorAll(`#page [data-toc]`),
            ),
          ]
    ),
  );
}
