import { DottableController } from "../../controllers/DottableController.js";
import { URLController } from "../../controllers/URLController.js";
import { TemplateUtils } from "./TemplateUtils.js";
export class TOCUtils {
    static async populate_toc({ toc_elem, novel, root_path_segment_count, url_novel }) {
        const toc_templates_filename = "toc-templates.html";
        const toc_templates_fileURL = URLController.make_URL_from_site_root(
        /* {}= */ {
            nonroot_path_segments: [
                "client",
                "templates",
                toc_templates_filename
            ],
            root_path_segment_count: root_path_segment_count
        });
        const template_holder = await TemplateUtils.get_template_holder(
        /* {}= */ {
            template_fileURL: toc_templates_fileURL
        });
        const template_chapter = TemplateUtils.get_template_from_holder(
        /* {}= */ {
            querySelector: ".template.--chapter",
            template_holder: template_holder
        });
        const template_episode = TemplateUtils.get_template_from_holder(
        /* {}= */ {
            querySelector: ".template.--episode",
            template_holder: template_holder
        });
        const template_buoy = TemplateUtils.get_template_from_holder(
        /* {}= */ {
            querySelector: ".template.--buoy",
            template_holder: template_holder
        });
        const template_divider = TemplateUtils.get_template_from_holder(
        /* {}= */ {
            querySelector: ".template.--divider",
            template_holder: template_holder
        });
        const novel_tocItem_holder = [];
        let episodes_in_novel_counter = 0;
        const novel_data_dottable = DottableController.get_dottable(
        /* {}= */ {
            novel_data: novel.novel_data
        });
        for (const [index, chapter] of novel.chapters.entries()) {
            if (!chapter.chapter_parts) {
                throw new Error("chapter.chapter_parts is null/empty");
            }
            const chapter_tocItem_holder = [];
            const chapter_data_dottable = DottableController.get_dottable(
            /* {}= */ {
                chapter_data: chapter.chapter_data
            });
            if (novel_data_dottable.uses_chapters) {
                const new_toc_chapter = TemplateUtils.get_node_from_template(
                /* template= */ template_chapter);
                TOCUtils.populate_tocItem__chapter(
                /* {}= */ {
                    chapter: chapter,
                    chapter_data_dottable: chapter_data_dottable,
                    tocItem_chapter_elem: new_toc_chapter
                });
                chapter_tocItem_holder.push(
                /* ...items= */ ...[
                    new_toc_chapter
                ]);
            }
            let episodes_in_chapter_counter = 0;
            for (const [index, chapter_part] of chapter.chapter_parts.entries()) {
                if (chapter_part.type == "episode") {
                    const episode = chapter_part.data;
                    episodes_in_novel_counter += 1;
                    episodes_in_chapter_counter += 1;
                    const new_toc_episode = TemplateUtils.get_node_from_template(
                    /* template= */ template_episode);
                    TOCUtils.populate_tocItem__episode(
                    /* {}= */ {
                        chapter_data_dottable: chapter_data_dottable,
                        episode: episode,
                        episodes_in_novel_counter: episodes_in_novel_counter,
                        root_path_segment_count: root_path_segment_count,
                        tocItem_episode_elem: new_toc_episode,
                        url_novel: url_novel,
                        uses_chapters: novel_data_dottable.uses_chapters
                    });
                    chapter_tocItem_holder.push(
                    /* ...items= */ ...[
                        new_toc_episode
                    ]);
                }
                else if (chapter_part.type == "divider") {
                    const divider = chapter_part.data;
                    const new_toc_divider = TemplateUtils.get_node_from_template(
                    /* template= */ template_divider);
                    TOCUtils.populate_tocItem__divider(
                    /* {}= */ {
                        chapter_data_dottable: chapter_data_dottable,
                        divider: divider,
                        tocItem_divider_elem: new_toc_divider,
                        uses_chapters: novel_data_dottable.uses_chapters
                    });
                    chapter_tocItem_holder.push(
                    /* ...items= */ ...[
                        new_toc_divider
                    ]);
                }
            }
            const buoy_applicable = (episodes_in_chapter_counter >= 10
                && novel_data_dottable.uses_chapters);
            if (buoy_applicable) {
                const new_toc_buoy = TemplateUtils.get_node_from_template(
                /* template= */ template_buoy);
                TOCUtils.populate_tocItem__buoy(
                /* {}= */ {
                    chapter_data_dottable: chapter_data_dottable,
                    tocItem_buoy_elem: new_toc_buoy
                });
                TOCUtils.rig_chapterBuoying(
                /* {}= */ {
                    buoy_toc_item: new_toc_buoy,
                    chapter_toc_item: chapter_tocItem_holder[0]
                });
                chapter_tocItem_holder.push(
                /* ...items= */ ...[
                    new_toc_buoy
                ]);
            }
            if (novel_data_dottable.uses_chapters) {
                TOCUtils.rig_chapterCollapse(
                /* {}= */ {
                    chapter_tocItem_holder: chapter_tocItem_holder
                });
            }
            novel_tocItem_holder.push(
            /* ...items= */ ...chapter_tocItem_holder);
        }
        toc_elem.replaceChildren(
        /* ...nodes= */ ...novel_tocItem_holder);
    }
    static populate_tocItem__chapter({ chapter, chapter_data_dottable, tocItem_chapter_elem }) {
        const elems = {
            chapter_li_elem: tocItem_chapter_elem.querySelector(
            /* selectors= */ ".toc__item.--chapter"),
            chapterTitle_elem: tocItem_chapter_elem.querySelector(
            /* selectors= */ ".chapterBtn__chapterTitle"),
            episodesInChapter_elem: tocItem_chapter_elem.querySelector(
            /* selectors= */ ".chapterBtn__episodesInChapter")
        };
        elems.chapter_li_elem.setAttribute(
        /* qualifiedName= */ "chapter", 
        /* value= */ chapter_data_dottable.chapterName);
        elems.chapterTitle_elem.textContent = chapter_data_dottable.chapterName;
        const chPartEps_in_chapter = chapter.chapter_parts.filter(
        /* predicate= */ function (chapter_part) {
            return chapter_part.type == "episode";
        });
        const eps_in_chapter_string = (chPartEps_in_chapter.length == 1
            ? "1 ep"
            : `${chPartEps_in_chapter.length} eps`);
        elems.episodesInChapter_elem.textContent = eps_in_chapter_string;
    }
    static populate_tocItem__episode({ chapter_data_dottable, episode, episodes_in_novel_counter, root_path_segment_count, tocItem_episode_elem, url_novel, uses_chapters }) {
        const elems = {
            episode_li_elem: tocItem_episode_elem.querySelector(
            /* selectors= */ ".toc__item.--episode"),
            episodeLink_elem: tocItem_episode_elem.querySelector(
            /* selectors= */ ".toc__episodeLink"),
            episodeTitle_elem: tocItem_episode_elem.querySelector(
            /* selectors= */ ".episodeLink__episodeTitle"),
            episodeTime_elem: tocItem_episode_elem.querySelector(
            /* selectors= */ ".episodeLink__episodeTime")
        };
        if (uses_chapters) {
            elems.episode_li_elem.setAttribute(
            /* qualifiedName= */ "parentChapter", 
            /* value= */ chapter_data_dottable.chapterName);
        }
        const url_to_episode = URLController.make_URL_from_site_root(
        /* {}= */ {
            nonroot_path_segments: [
                "novel",
                url_novel,
                episodes_in_novel_counter.toString()
            ],
            root_path_segment_count: root_path_segment_count
        });
        elems.episodeLink_elem.href = url_to_episode.toString();
        let episodeTitle;
        try {
            const episode_data_dottable = DottableController.get_dottable(
            /* {}= */ {
                episode_data: episode.episode_data
            });
            episodeTitle = episode_data_dottable.episode_title;
        }
        catch (error) {
            episodeTitle = "<episode title unavailable>";
        }
        elems.episodeTitle_elem.textContent = episodeTitle;
        const episodeTime = (episode.lastModded
            ? `Modified ${episode.lastModded}`
            : `Modified -`);
        elems.episodeTime_elem.textContent = episodeTime;
    }
    static populate_tocItem__divider({ chapter_data_dottable, divider, tocItem_divider_elem, uses_chapters }) {
        const elems = {
            divider_li_elem: tocItem_divider_elem.querySelector(
            /* selectors= */ ".toc__item.--divider"),
            chapterDivider_elem: tocItem_divider_elem.querySelector(
            /* selectors= */ ".toc__chapterDivider")
        };
        if (uses_chapters) {
            elems.divider_li_elem.setAttribute(
            /* qualifiedName= */ "parentChapter", 
            /* value= */ chapter_data_dottable.chapterName);
        }
        const divider_data_dottable = DottableController.get_dottable(
        /* {}= */ {
            divider_data: divider.divider_data
        });
        const divider_name = divider_data_dottable.divider_name;
        elems.chapterDivider_elem.textContent = divider_name;
    }
    static populate_tocItem__buoy({ chapter_data_dottable, tocItem_buoy_elem }) {
        const elems = {
            buoy_li_elem: tocItem_buoy_elem.querySelector(
            /* selectors= */ ".toc__item.--buoy"),
            buoy_btn_elem: tocItem_buoy_elem.querySelector(
            /* selectors= */ ".toc__buoyBtn")
        };
        elems.buoy_li_elem.setAttribute(
        /* qualifiedName= */ "parentChapter", 
        /* value= */ chapter_data_dottable.chapterName);
        elems.buoy_btn_elem.setAttribute(
        /* qualifiedName= */ "buoyChapter", 
        /* value= */ chapter_data_dottable.chapterName);
    }
    static rig() {
    }
    static rig_chapterCollapse({ chapter_tocItem_holder }) {
        const chapter_tocItem = chapter_tocItem_holder[0];
        const non_chapter_tocItems = chapter_tocItem_holder.slice(
        /* ?start= */ 1);
        const elems = {
            chapterBtn: chapter_tocItem.querySelector(
            /* selectors= */ ".toc__chapterBtn"),
            chapterElem: chapter_tocItem.firstElementChild
        };
        elems.chapterElem.setAttribute(
        /* qualifiedName= */ "chapterIsOpen", 
        /* value= */ "true");
        if (!non_chapter_tocItems) {
            return;
        }
        elems.chapterBtn.addEventListener(
        /* type= */ "click", 
        /* listener= */ function (l_event, l_chapterBtn = elems.chapterBtn, l_chapterElem = elems.chapterElem, l_non_chapter_tocItems = non_chapter_tocItems) {
            const elems = {
                svg: l_chapterBtn.querySelector(
                /* selectors= */ ".chapterBtn__graphic")
            };
            const chapterIsOpenValue = l_chapterElem.getAttribute(
            /* qualifiedName= */ "chapterIsOpen");
            switch (chapterIsOpenValue) {
                case "true":
                    l_chapterElem.setAttribute(
                    /* qualifiedName= */ "chapterIsOpen", 
                    /* value= */ "false");
                    break;
                case "false":
                    l_chapterElem.setAttribute(
                    /* qualifiedName= */ "chapterIsOpen", 
                    /* value= */ "true");
                    break;
            }
            const svgClasses = elems.svg.classList;
            svgClasses.toggle(
            /* token= */ "--chapterOpen");
            for (const [index, non_chapter_tocItem] of Array.from(l_non_chapter_tocItems).entries()) {
                const ele = non_chapter_tocItem.firstElementChild;
                const classes = ele.classList;
                const result = classes.toggle(
                /* token= */ "--hidden");
            }
        });
    }
    static rig_chapterBuoying({ buoy_toc_item, chapter_toc_item }) {
        const elems = {
            buoy_btn: buoy_toc_item.querySelector(
            /* selectors= */ ".toc__buoyBtn"),
            chapter_elem: chapter_toc_item.firstElementChild
        };
        elems.buoy_btn.addEventListener(
        /* type= */ 'click', 
        /* listener= */ function (l_event, l_chapter_elem = elems.chapter_elem) {
            l_chapter_elem.scrollIntoView(
            /* arg= */ {
                behavior: "smooth",
                // https://stackoverflow.com/questions/11039885/scrollintoview-causing-the-whole-page-to-move
                block: 'nearest'
            });
        });
    }
    static rig__toggleAllChapters({ toc_elem, toggleAllElem }) {
        // https://stackoverflow.com/questions/2705583/how-to-simulate-a-click-with-javascript
        toggleAllElem.textContent = "Close All Chapters";
        toggleAllElem.setAttribute(
        /* qualifiedName= */ "closeOnClick", 
        /* value= */ "true");
        toggleAllElem.addEventListener(
        /* type= */ "click", 
        /* listener= */ function () {
            const closeOnClickValue = toggleAllElem.getAttribute(
            /* qualifiedName= */ "closeOnClick");
            const chapterElems = toc_elem.querySelectorAll(
            /* selectors= */ ".toc__item.--chapter");
            for (const [index, chapterElem] of Array.from(chapterElems).entries()) {
                const chapterIsOpenValue = chapterElem.getAttribute(
                /* qualifiedName= */ "chapterIsOpen");
                switch (closeOnClickValue) {
                    case null:
                    case "false":
                        if (chapterIsOpenValue == "true") {
                            continue;
                        }
                        break;
                    case "true":
                        if (chapterIsOpenValue == "false") {
                            continue;
                        }
                        break;
                }
                const chapterBtn = chapterElem.querySelector(
                /* selectors= */ ".toc__chapterBtn");
                const event = new Event(
                /* type= */ "click", 
                /* eventInitDict= */ {
                    bubbles: true
                });
                chapterBtn.dispatchEvent(
                /* event= */ event);
            }
            switch (closeOnClickValue) {
                case "true":
                    toggleAllElem.textContent = "Open All Chapters";
                    toggleAllElem.setAttribute(
                    /* qualifiedName= */ "closeOnClick", 
                    /* value= */ "false");
                    break;
                case "false":
                    toggleAllElem.textContent = "Close All Chapters";
                    toggleAllElem.setAttribute(
                    /* qualifiedName= */ "closeOnClick", 
                    /* value= */ "true");
                    break;
            }
        });
    }
}
