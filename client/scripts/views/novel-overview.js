import { bookcase_dirURL, filenames, root_path_segment_count as rpsc, url_regExps } from "../config/config.js";
import { DottableController } from "../controllers/DottableController.js";
import { PartController } from "../controllers/PartController.js";
import { RouterControllerV2 } from "../controllers/RouterControllerV2.js";
import { TOCUtils } from "./utils/TOCUtils.js";
class NovelOverviewViewService {
    static async main() {
        RouterControllerV2.receive();
        await NovelOverviewViewService.populate_page(
        /* {}= */ {
            bookcase_dirURL: bookcase_dirURL,
            filename_collection: filenames,
            regexp_overview: url_regExps.novel_overview,
            root_path_segment_count: rpsc
        });
        NovelOverviewViewService.show_body();
    }
    static testWhack(performTest) {
        const whackChapterElem = document.querySelector("[whackChapter]");
        const whackEpisode = document.querySelector("[whackParentChapter]");
        if (performTest == false) {
            whackChapterElem.remove();
            whackEpisode.remove();
            return;
        }
        const whackChapterTitleElem = whackChapterElem.querySelector(".chapterBtn__chapterTitle");
        const whackTitle = whackChapterTitleElem.textContent;
        whackChapterElem.setAttribute("chapter", whackTitle);
        whackEpisode.setAttribute("parentChapter", whackTitle);
    }
    static rig__possibleTabs() {
        const possibleTab_ul = document.querySelector(".possibleTabs");
        const possibleTab_btns = possibleTab_ul.querySelectorAll(".possibleTabs__btn");
        for (const [index, possibleTab_btn] of Array.from(possibleTab_btns).entries()) {
            if (index == 0) {
                const btnClassList = possibleTab_btn.classList;
                const firstElem = btnClassList[0];
                btnClassList.toggle(
                /* token= */ "--selected");
            }
            possibleTab_btn.addEventListener(
            /* type= */ "click", 
            /* listener= */ () => {
                for (const btn of Array.from(possibleTab_btns)) {
                    const btnClassList = btn.classList;
                    const firstElem = btnClassList[0];
                    btnClassList.toggle(
                    /* token= */ "--selected", 
                    /* force= */ false);
                }
                const btnClassList = possibleTab_btn.classList;
                const firstElem = btnClassList[0];
                btnClassList.toggle(
                /* token= */ "--selected");
            });
        }
    }
    static async populate_page({ bookcase_dirURL, filename_collection, regexp_overview, root_path_segment_count }) {
        const bookcase = await PartController.create_bookcase(
        /* {}= */ {
            bookcase_dirURL: bookcase_dirURL,
            filename_collection: filename_collection,
            populate: true
        });
        const url = new URL(
        /* url= */ window.location.href);
        const split_pathname = url.pathname.split(
        /* separator= */ "/");
        const split_root_removed = split_pathname.slice(
        /* start?= */ root_path_segment_count + 1);
        const root_removed = split_root_removed.join(
        /* separator?= */ "/");
        const match = root_removed.match(
        /* regexp= */ regexp_overview);
        if (!match) {
            throw new Error("failed to match regexp for overview");
        }
        const [idk, url_novel] = match;
        console.log(bookcase.url_to_novel);
        const novel = bookcase.url_to_novel.get(
        /* key= */ url_novel);
        if (!novel) {
            throw new Error(
            /* ?message= */ "failed to get novel");
        }
        const novel_data_dottable = DottableController.get_dottable(
        /* {}= */ {
            novel_data: novel.novel_data
        });
        await PartController.populate_novel(
        /* {}= */ {
            novel: novel
        });
        const prms_collector = [];
        for (const [index, chapter] of novel.chapters.entries()) {
            const prms = PartController.populate_chapter(
            /* {}= */ {
                chapter: chapter,
                filename_collection: filename_collection
            });
            prms_collector.push(
            /* ...items= */ ...[
                prms
            ]);
        }
        await Promise.all(
        /* values= */ prms_collector);
        const elems = {
            overviewMain_elem_main: document.querySelector(
            /* selectors= */ ".overviewMain"),
            overviewAside_elem_aside: document.querySelector(
            /* selectors= */ ".overviewAside")
        };
        NovelOverviewViewService.populate_page__overviewMain(
        /* {}= */ {
            novel_data_dottable: novel_data_dottable,
            overviewMain_elem_main: elems.overviewMain_elem_main
        });
        await NovelOverviewViewService.populate_page__overviewAside(
        /* {}= */ {
            novel: novel,
            novel_data_dottable: novel_data_dottable,
            overviewAside_elem_aside: elems.overviewAside_elem_aside,
            root_path_segment_count: root_path_segment_count,
            url_novel: url_novel
        });
    }
    static populate_page__overviewMain({ novel_data_dottable, overviewMain_elem_main }) {
        const elems = {
            colorBar_elem: overviewMain_elem_main.querySelector(
            /* selectors= */ ".overviewMain__colorBar"),
            front_elem_hgroup: overviewMain_elem_main.querySelector(
            /* selectors= */ ".overviewMain__front"),
            back_elem_section: overviewMain_elem_main.querySelector(
            /* selectors= */ ".overviewMain__back")
        };
        elems.colorBar_elem.setAttribute(
        /* qualifiedName= */ "style", 
        /* value= */ `background-color: ${novel_data_dottable.color}`);
        NovelOverviewViewService.populate_overviewMain__front(
        /* {}= */ {
            front_elem_hgroup: elems.front_elem_hgroup,
            novel_data_dottable: novel_data_dottable
        });
        NovelOverviewViewService.populate_overviewMain__back(
        /* {}= */ {
            back_elem_section: elems.back_elem_section,
            novel_data_dottable: novel_data_dottable
        });
    }
    static populate_overviewMain__front({ front_elem_hgroup, novel_data_dottable }) {
        const elems = {
            novelTitle_elem: front_elem_hgroup.querySelector(
            /* selectors= */ ".front__novelTitle"),
            novelAuthor_elem: front_elem_hgroup.querySelector(
            /* selectors= */ ".front__novelAuthor")
        };
        elems.novelTitle_elem.textContent = novel_data_dottable.reference_novelName;
        elems.novelAuthor_elem.textContent = novel_data_dottable.author;
    }
    static populate_overviewMain__back({ back_elem_section, novel_data_dottable }) {
        const elems = {
            tagline_elem: back_elem_section.querySelector(
            /* selectors=*/ ".tabContent__tagline"),
            synopsis_elem: back_elem_section.querySelector(
            /* selectors=*/ ".tabContent__synopsis")
        };
        elems.tagline_elem.textContent = novel_data_dottable.tagline;
        elems.tagline_elem.setAttribute(
        /* qualifiedName= */ "style", 
        /* value= */ `color: ${novel_data_dottable.color}`);
        NovelOverviewViewService.populate_back__synopsis(
        /* {}= */ {
            novel_data_dottable: novel_data_dottable,
            synopsis_elem: elems.synopsis_elem
        });
    }
    static populate_back__synopsis({ novel_data_dottable, synopsis_elem }) {
        const newPara_holder = [];
        for (const [index, elem] of novel_data_dottable.synopsis.entries()) {
            const newPara = document.createElement(
            /* tagname= */ "p");
            if (!elem) {
                const linebreak = document.createElement(
                /* tagname= */ "br");
                newPara.appendChild(
                /* node= */ linebreak);
            }
            else {
                newPara.textContent = elem;
            }
            newPara_holder.push(
            /* ...items= */ ...[
                newPara
            ]);
        }
        synopsis_elem.replaceChildren(
        /* nodes= */ ...newPara_holder);
    }
    static async populate_page__overviewAside({ novel, novel_data_dottable, overviewAside_elem_aside, root_path_segment_count, url_novel }) {
        const elems = {
            toc_elem: overviewAside_elem_aside.querySelector(
            /* selectors= */ ".overviewAside__item.--toc"),
            toggleAllElem: overviewAside_elem_aside.querySelector(
            /* selectors= */ ".overviewAside__item.--toggleChapters")
        };
        const potate = await TOCUtils.populate_toc(
        /* {}= */ {
            novel: novel,
            toc_elem: elems.toc_elem,
            root_path_segment_count: root_path_segment_count,
            url_novel: url_novel
        });
        if (novel_data_dottable.uses_chapters) {
            TOCUtils.rig__toggleAllChapters(
            /* {}= */ {
                toc_elem: elems.toc_elem,
                toggleAllElem: elems.toggleAllElem
            });
        }
    }
    static show_body() {
        const elem_body = document.querySelector("body");
        elem_body.classList.toggle(
        /* token= */ "--js-unfinished", 
        /* force= */ false);
        console.log("js finished");
    }
}
NovelOverviewViewService.main();
