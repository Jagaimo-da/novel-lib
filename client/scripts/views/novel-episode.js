import { bookcase_dirURL, filenames, root_path_segment_count as rpsc, url_regExps } from "../config/config.js";
import { DottableController } from "../controllers/DottableController.js";
import { PartController } from "../controllers/PartController.js";
import { RouterControllerV2 } from "../controllers/RouterControllerV2.js";
import { URLController } from "../controllers/URLController.js";
import { TemplateUtils } from "./utils/TemplateUtils.js";
import { TOCUtils } from "./utils/TOCUtils.js";
class NovelEpisodeViewService {
    static async main() {
        RouterControllerV2.receive();
        await NovelEpisodeViewService.populate_page(
        /* {}= */ {
            bookcase_dirURL: bookcase_dirURL,
            filename_collection: filenames,
            regexp_episode: url_regExps.novel_episode,
            root_path_segment_count: rpsc
        });
        NovelEpisodeViewService.rig();
        const node_workInfo__closeButton = document.querySelector(".workInfo__closeButton");
        //clean_whitespaceOnlyNodes(
        //    /* node= */ node_workInfo__closeButton,
        //    /* recursive= */ true
        //);
        //clean_edgeWhitespace_in_textNodes(
        //    /* node= */ body,
        //    /* recursive= */ true
        //);
    }
    static get_elem_from_novelEpisode() {
        const aside_btn = document.querySelector(
        /* selectors= */ ".tools__btn.--episodes");
        const elems = {
            aside_btn: aside_btn
        };
        return elems;
    }
    static rig() {
        const elems = NovelEpisodeViewService.get_elem_from_novelEpisode();
        NovelEpisodeViewService.rig__aside_btn(
        /* {}= */ {
            aside_btn: elems.aside_btn
        });
    }
    static rig__aside_btn({ aside_btn }) {
        const affectedElems = document.querySelectorAll(
        /* selectors= */ "[asideAffected]");
        aside_btn.addEventListener(
        /* type= */ "click", 
        /* listener= */ function () {
            for (const [index, ele] of Array.from(affectedElems).entries()) {
                const classes = ele.classList;
                const result = classes.toggle(
                /* token= */ "--showAside");
            }
        });
    }
    static async populate_page({ bookcase_dirURL, filename_collection, regexp_episode, root_path_segment_count }) {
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
        /* separator= */ "/");
        const match = root_removed.match(
        /* regexp= */ regexp_episode);
        if (!match) {
            throw new Error("failed to match regexp for episode");
        }
        const [idk, url_novel, url_index_str] = match;
        const url_index_base1 = parseInt(url_index_str);
        const url_index_base0 = url_index_base1 - 1;
        const novel = bookcase.url_to_novel.get(
        /* key= */ url_novel);
        console.log(bookcase.url_to_novel);
        if (!novel) {
            throw new Error(
            /* ?message= */ "Failed to get novel based on url.");
        }
        PartController.populate_novel(
        /* {}=  */ {
            novel: novel
        });
        const episodes = [];
        const populate_chapter_prms_array = [];
        for (const chapter of novel.chapters) {
            const populate_chapter_prms = PartController.populate_chapter(
            /* {}= */ {
                chapter: chapter,
                filename_collection: filename_collection
            });
            populate_chapter_prms_array.push(
            /* ...items= */ ...[
                populate_chapter_prms
            ]);
        }
        await Promise.all(
        /* values= */ populate_chapter_prms_array);
        for (const chapter of novel.chapters) {
            for (const [index, chapterPart] of chapter.chapter_parts.entries()) {
                if (chapterPart.type == "episode") {
                    episodes.push(
                    /* ...items= */ ...[
                        chapterPart.data
                    ]);
                }
            }
        }
        if (url_index_base1 > episodes.length) {
            const non_router_404_fileURL = URLController.make_URL_from_site_root(
            /* {}= */ {
                nonroot_path_segments: [
                    "client",
                    "404-non-router.html"
                ],
                root_path_segment_count: root_path_segment_count
            });
            RouterControllerV2.go_to_deadend();
            return;
        }
        const currentEpisode = episodes[url_index_base0];
        const prevEpisode = ((url_index_base0 > 0)
            ? episodes[url_index_base0 - 1]
            : null);
        const nextEpisode = ((url_index_base1 > episodes.length)
            ? null
            : episodes[url_index_base0 + 1]);
        const template_filename = "episode-templates.html";
        const template_fileURL = URLController.make_URL_from_site_root(
        /* {}= */ {
            nonroot_path_segments: [
                "client",
                "templates",
                template_filename
            ],
            root_path_segment_count: root_path_segment_count
        });
        const template_holder = await TemplateUtils.get_template_holder(
        /* {}= */ {
            template_fileURL: template_fileURL
        });
        const template_p = TemplateUtils.get_template_from_holder(
        /* {}= */ {
            querySelector: ".template.--linePart-ep-pg",
            template_holder: template_holder
        });
        const template_speaker = TemplateUtils.get_template_from_holder(
        /* {}= */ {
            querySelector: ".template.--linePart-ep-pg__speakerName",
            template_holder: template_holder
        });
        const template_noteTrigger = TemplateUtils.get_template_from_holder(
        /* {}= */ {
            querySelector: ".template.--linePart-ep-pg__noteTrigger",
            template_holder: template_holder
        });
        const template_note = TemplateUtils.get_template_from_holder(
        /* {}= */ {
            querySelector: ".template.--linePart-tlNote",
            template_holder: template_holder
        });
        const elems = {
            contentMain_elem_article: document.querySelector(
            /* selectors= */ ".contentMain"),
            contentAside_elem_aside: document.querySelector(
            /* selectors= */ ".contentAside")
        };
        NovelEpisodeViewService.configure_document_title(
        /* novel= */ novel, 
        /* currentEpisode= */ currentEpisode);
        NovelEpisodeViewService.populate_page__contentMain(
        /* {}= */ {
            contentMain_elem_article: elems.contentMain_elem_article,
            currentEpisode: currentEpisode,
            episode_next: nextEpisode,
            episode_prev: prevEpisode,
            episodes: episodes,
            novel: novel,
            root_path_segment_count: root_path_segment_count,
            template_note: template_note,
            template_noteTrigger: template_noteTrigger,
            template_p: template_p,
            template_speaker: template_speaker,
            url_index_base0: url_index_base0,
            url_index_base1: url_index_base1,
            url_novel: url_novel
        });
        NovelEpisodeViewService.populate_page__contentAside(
        /* {}= */ {
            contentAside_elem_aside: elems.contentAside_elem_aside,
            currentEpisode: currentEpisode,
            episodes: episodes,
            novel: novel,
            root_path_segment_count: root_path_segment_count,
            url_index_base0: url_index_base0,
            url_novel: url_novel
        });
    }
    static async populate_page__contentMain({ contentMain_elem_article, currentEpisode, episode_next, episode_prev, episodes, novel, root_path_segment_count, template_note, template_noteTrigger, template_p, template_speaker, url_index_base0, url_index_base1, url_novel }) {
        const elems = {
            episodePreview_prev_elem: contentMain_elem_article.querySelector(
            /* selectors= */ ".episodePreview.--prev"),
            episodePreview_next_elem: contentMain_elem_article.querySelector(
            /* selectors= */ ".episodePreview.--next"),
            episodeCurrent_elem_section: contentMain_elem_article.querySelector(
            /* selectors= */ ".episodeCurrent")
        };
        NovelEpisodeViewService.populate_contentMain__previews(
        /* {}= */ {
            episode_next: episode_next,
            episode_prev: episode_prev,
            preview_next_elem: elems.episodePreview_next_elem,
            preview_prev_elem: elems.episodePreview_prev_elem
        });
        NovelEpisodeViewService.populate_contentMain__current(
        /* {}= */ {
            currentEpisode: currentEpisode,
            episodeCurrent_elem_section: elems.episodeCurrent_elem_section,
            episodes: episodes,
            novel: novel,
            root_path_segment_count: root_path_segment_count,
            template_note: template_note,
            template_noteTrigger: template_noteTrigger,
            template_p: template_p,
            template_speaker: template_speaker,
            url_index_base0: url_index_base0,
            url_index_base1: url_index_base1,
            url_novel: url_novel
        });
    }
    static populate_contentMain__previews({ episode_prev, episode_next, preview_prev_elem, preview_next_elem, }) {
        const elems = {
            prev_episodeTitle_elem: preview_prev_elem.querySelector(
            /* selectors= */ ".--episodeTitle"),
            next_episodeTitle_elem: preview_next_elem.querySelector(
            /* selectors= */ ".--episodeTitle")
        };
        try {
            const episode_data_dottable = DottableController.get_dottable(
            /* {}= */ {
                episode_data: episode_prev.episode_data
            });
            elems.prev_episodeTitle_elem.textContent = `${episode_data_dottable.episode_title}`;
        }
        catch (error) {
            elems.prev_episodeTitle_elem.classList.toggle(
            /* token= */ "--hide", 
            /* force= */ true);
        }
        try {
            const episode_data_dottable = DottableController.get_dottable(
            /* {}= */ {
                episode_data: episode_next.episode_data
            });
            elems.next_episodeTitle_elem.textContent = `${episode_data_dottable?.episode_title}`;
        }
        catch (error) {
            elems.next_episodeTitle_elem.classList.toggle(
            /* token= */ "--hide", 
            /* force= */ true);
        }
    }
    static populate_contentMain__current({ currentEpisode, episodes, episodeCurrent_elem_section, novel, root_path_segment_count, template_p, template_speaker, template_noteTrigger, template_note, url_index_base0, url_index_base1, url_novel }) {
        const elems = {
            header_elem: episodeCurrent_elem_section.querySelector(
            /* selectors= */ ".episodeCurrent__header"),
            adjacentNav_head_elem: episodeCurrent_elem_section.querySelector(
            /* selectors= */ ".episodeCurrent__adjacentNav.--head"),
            indexNumber_elem: episodeCurrent_elem_section.querySelector(
            /* selectors= */ ".episodeCurrent__indexNumber"),
            episodeTitle_elem: episodeCurrent_elem_section.querySelector(
            /* selectors= */ ".episodeCurrent__episodeTitle"),
            adjacentNav_tail_elem: episodeCurrent_elem_section.querySelector(
            /* selectors= */ ".episodeCurrent__adjacentNav.--tail"),
            linePartHolder_preface_elem: episodeCurrent_elem_section.querySelector(
            /* selectors= */ ".episodeCurrent__linePartHolder.--preface"),
            linePartHolder_honbun_elem: episodeCurrent_elem_section.querySelector(
            /* selectors= */ ".episodeCurrent__linePartHolder.--honbun"),
            linePartHolder_afterword_elem: episodeCurrent_elem_section.querySelector(
            /* selectors= */ ".episodeCurrent__linePartHolder.--afterword")
        };
        NovelEpisodeViewService.populate_current__header(
        /* {}= */ {
            currentEpisode: currentEpisode,
            header_elem_header: elems.header_elem,
            novel: novel
        });
        NovelEpisodeViewService.populate_current__adjacentNavs(
        /* {}= */ {
            adjacentNav_head_elem: elems.adjacentNav_head_elem,
            adjacentNav_tail_elem: elems.adjacentNav_tail_elem,
            episodes: episodes,
            root_path_segment_count: root_path_segment_count,
            url_index_base0: url_index_base0,
            url_index_base1: url_index_base1,
            url_novel: url_novel
        });
        NovelEpisodeViewService.populate_current__indexNumber(
        /* {}= */ {
            episodes: episodes,
            indexNumber_elem: elems.indexNumber_elem,
            url_index_base1: url_index_base1
        });
        NovelEpisodeViewService.populate_current__episodeTitle(
        /* {}= */ {
            currentEpisode: currentEpisode,
            episodeTitle_elem: elems.episodeTitle_elem
        });
        NovelEpisodeViewService.populate_current__linePartHolders(
        /* {}= */ {
            currentEpisode: currentEpisode,
            lph_afterword_elem_footer: elems.linePartHolder_afterword_elem,
            lph_honbun_elem_main: elems.linePartHolder_honbun_elem,
            lph_preface_elem: elems.linePartHolder_preface_elem,
            template_note: template_note,
            template_noteTrigger: template_noteTrigger,
            template_p: template_p,
            template_speaker: template_speaker
        });
    }
    static populate_current__header({ currentEpisode, header_elem_header, novel }) {
        const novel_data_dottable = DottableController.get_dottable(
        /* {}= */ {
            novel_data: novel.novel_data
        });
        const chapter_data_dottable = DottableController.get_dottable(
        /* {}= */ {
            chapter_data: currentEpisode.chapter.chapter_data
        });
        const elems = {
            novelTitle_elem: header_elem_header.querySelector(
            /* selectors= */ ".episodeHeader__item.--novelTitle"),
            novelAuthor_elem: header_elem_header.querySelector(
            /* selectors= */ ".episodeHeader__item.--novelAuthor"),
            chapterTitle_elem: header_elem_header.querySelector(
            /* selectors= */ ".episodeHeader__item.--chapterTitle"),
        };
        elems.novelTitle_elem.textContent = novel_data_dottable.reference_novelName;
        elems.novelAuthor_elem.textContent = novel_data_dottable.author;
        if (novel_data_dottable.uses_chapters) {
            elems.chapterTitle_elem.textContent = chapter_data_dottable.chapterName;
        }
        else {
            elems.chapterTitle_elem.classList.toggle(
            /* token= */ "--empty", 
            /* force= */ true);
        }
    }
    static populate_current__adjacentNavs({ adjacentNav_head_elem, adjacentNav_tail_elem, episodes, root_path_segment_count, url_index_base0, url_index_base1, url_novel }) {
        NovelEpisodeViewService.populate_adjacentNav(
        /* {}= */ {
            adjacentNav_elem: adjacentNav_head_elem,
            episodes: episodes,
            root_path_segment_count: root_path_segment_count,
            url_index_base0: url_index_base0,
            url_index_base1: url_index_base1,
            url_novel: url_novel
        });
        NovelEpisodeViewService.populate_adjacentNav(
        /* {}= */ {
            adjacentNav_elem: adjacentNav_tail_elem,
            episodes: episodes,
            root_path_segment_count: root_path_segment_count,
            url_index_base0: url_index_base0,
            url_index_base1: url_index_base1,
            url_novel: url_novel
        });
    }
    static populate_adjacentNav({ adjacentNav_elem, episodes, root_path_segment_count, url_index_base0, url_index_base1, url_novel }) {
        const elems = {
            link_prev_elem: adjacentNav_elem.querySelector(
            /* selectors= */ ".--prev"),
            link_next_elem: adjacentNav_elem.querySelector(
            /* selectors= */ ".--next")
        };
        const overview_url = URLController.make_URL_from_site_root(
        /* {}= */ {
            nonroot_path_segments: [
                "novel",
                url_novel
            ],
            root_path_segment_count: root_path_segment_count
        });
        if (url_index_base0 == 0) {
            elems.link_prev_elem.classList.add(
            /* ...tokens= */ ...[
                "--disabled"
            ]);
        }
        else {
            const prev_episode_url = URLController.add_pathSegments_to_URL(
            /* {}= */ {
                path_segments: [
                    String(url_index_base1 - 1)
                ],
                url: overview_url
            });
            elems.link_prev_elem.href = prev_episode_url.toString();
        }
        if (url_index_base1 + 1 > episodes.length) {
            elems.link_next_elem.classList.add(
            /* ...tokens= */ ...[
                "--disabled"
            ]);
        }
        else {
            const next_episode_url = URLController.add_pathSegments_to_URL(
            /* {}= */ {
                path_segments: [
                    String(url_index_base1 + 1)
                ],
                url: overview_url
            });
            elems.link_next_elem.href = next_episode_url.toString();
        }
    }
    static populate_current__indexNumber({ episodes, indexNumber_elem, url_index_base1 }) {
        indexNumber_elem.textContent = `${url_index_base1}/${episodes.length}`;
    }
    static populate_current__episodeTitle({ currentEpisode, episodeTitle_elem }) {
        const episode_data_dottable = DottableController.get_dottable(
        /* {}= */ {
            episode_data: currentEpisode.episode_data
        });
        episodeTitle_elem.textContent = `${episode_data_dottable.episode_title}`;
    }
    static populate_current__linePartHolders({ currentEpisode, lph_afterword_elem_footer, lph_honbun_elem_main, lph_preface_elem, template_p, template_speaker, template_noteTrigger, template_note }) {
        const episode_data_dottable = DottableController.get_dottable(
        /* {}= */ {
            episode_data: currentEpisode.episode_data
        });
        if (episode_data_dottable.preface) {
            NovelEpisodeViewService.populate_linePartHolder(
            /* {}= */ {
                linePartHolder_elem: lph_preface_elem,
                linePartHolder_type: "preface",
                paragraphDatas: episode_data_dottable.preface,
                template_note: template_note,
                template_noteTrigger: template_noteTrigger,
                template_p: template_p,
                template_speaker: template_speaker
            });
        }
        else {
            lph_preface_elem.classList.add(
            /* tokens= */ "--empty");
        }
        if (episode_data_dottable.honbun) {
            NovelEpisodeViewService.populate_linePartHolder(
            /* {}= */ {
                linePartHolder_elem: lph_honbun_elem_main,
                linePartHolder_type: "honbun",
                paragraphDatas: episode_data_dottable.honbun,
                template_note: template_note,
                template_noteTrigger: template_noteTrigger,
                template_p: template_p,
                template_speaker: template_speaker
            });
        }
        if (episode_data_dottable.afterword) {
            NovelEpisodeViewService.populate_linePartHolder(
            /* {}= */ {
                linePartHolder_elem: lph_afterword_elem_footer,
                linePartHolder_type: "afterword",
                paragraphDatas: episode_data_dottable.afterword,
                template_note: template_note,
                template_noteTrigger: template_noteTrigger,
                template_p: template_p,
                template_speaker: template_speaker
            });
        }
        else {
            lph_afterword_elem_footer.classList.add(
            /* tokens= */ "--empty");
        }
    }
    static populate_linePartHolder({ linePartHolder_elem, linePartHolder_type, paragraphDatas, template_p, template_speaker, template_noteTrigger, template_note }) {
        const linePart_collector = [];
        for (const [index, paraData] of paragraphDatas.entries()) {
            const lineParts = NovelEpisodeViewService.create_lineParts_from_paragraphData(
            /* {}= */ {
                index: index,
                paragraphData: paraData,
                section: linePartHolder_type,
                template_note: template_note,
                template_noteTrigger: template_noteTrigger,
                template_p: template_p,
                template_speaker: template_speaker
            });
            const to_push = ((lineParts.note_elem)
                ? [
                    lineParts.para_elem,
                    lineParts.note_elem
                ]
                : [
                    lineParts.para_elem
                ]);
            linePart_collector.push(
            /* ...items= */ ...to_push);
        }
        linePartHolder_elem.replaceChildren(
        /* nodes= */ ...linePart_collector);
    }
    static create_lineParts_from_paragraphData({ index, paragraphData, section, template_note, template_noteTrigger, template_p, template_speaker }) {
        const newPara_id = `${section}-${index + 1}`;
        const newPara = NovelEpisodeViewService.create_linePart__paragraph(
        /* {}= */ {
            newPara_id: newPara_id,
            paragraphData: paragraphData,
            template_noteTrigger: template_noteTrigger,
            template_p: template_p,
            template_speaker: template_speaker
        });
        const maybe_note = ((paragraphData
            && paragraphData.notes)
            ? NovelEpisodeViewService.create_linePart__note(
            /* {}= */ {
                newPara_id: newPara_id,
                paragraphData: paragraphData,
                template_note: template_note
            })
            : null);
        const returnValue = {
            para_elem: newPara,
            note_elem: maybe_note
        };
        if (returnValue.note_elem) {
            const trigger_elem = newPara.querySelector(".linePart-ep-pg__noteTrigger");
            trigger_elem.addEventListener(
            /* type= */ "click", 
            /* listener= */ function (l_event, l_note_elem = returnValue.note_elem) {
                const classes = l_note_elem.firstElementChild.classList;
                const result = classes.toggle(
                /* token= */ "--hidden");
            });
        }
        return returnValue;
    }
    static create_linePart__paragraph({ newPara_id, paragraphData, template_noteTrigger, template_p, template_speaker }) {
        const newPara = TemplateUtils.get_node_from_template(
        /* template= */ template_p);
        const episodeCurrent__p = newPara.querySelector(".linePartHolder__linePart.--ep-pg");
        episodeCurrent__p.setAttribute(
        /* qualifiedName= */ "id", 
        /* value= */ newPara_id);
        if (!paragraphData) {
            episodeCurrent__p.innerHTML = "<br>";
            episodeCurrent__p.classList.add(
            /* token= */ "--empty");
        }
        else {
            episodeCurrent__p.textContent = (paragraphData.rubyAnnotations
                ? paragraphData.rubyAnnotations
                : paragraphData.tl);
            if (paragraphData.speaker) {
                const newSpeaker = TemplateUtils.get_node_from_template(
                /* template= */ template_speaker);
                const elem_speakerName = newSpeaker.querySelector(".linePart-ep-pg__speakerName");
                elem_speakerName.textContent = `[${paragraphData.speaker}]`;
                episodeCurrent__p.appendChild(
                /* node= */ newSpeaker);
                episodeCurrent__p.classList.add(
                /* token= */ "--speech");
            }
            if (paragraphData.notes) {
                const newTrigger = TemplateUtils.get_node_from_template(
                /* template= */ template_noteTrigger);
                episodeCurrent__p.appendChild(
                /* node= */ newTrigger);
                episodeCurrent__p.classList.add(
                /* tokens= */ "--note");
            }
        }
        return newPara;
    }
    static create_linePart__note({ newPara_id, paragraphData, template_note, }) {
        const newNote = TemplateUtils.get_node_from_template(
        /* template= */ template_note);
        const episodeCurrent__tlNote = newNote.querySelector(".linePartHolder__linePart.--tlNote");
        episodeCurrent__tlNote.setAttribute(
        /* qualifiedName= */ "note-for", 
        /* value= */ newPara_id);
        const elem_tlNote__content = episodeCurrent__tlNote.querySelector(".linePart-tlNote__content");
        elem_tlNote__content.innerHTML = "";
        const broken_notes = paragraphData.notes.split(
        /* splitter= */ "\n");
        for (const broken_note of broken_notes) {
            const newNotePara = document.createElement("p");
            newNotePara.classList.add("tlNote__p");
            newNotePara.innerHTML = broken_note;
            elem_tlNote__content.appendChild(
            /* node= */ newNotePara);
        }
        return newNote;
    }
    static populate_page__contentAside({ contentAside_elem_aside, currentEpisode, episodes, novel, root_path_segment_count, url_index_base0, url_novel }) {
        const elems = {
            quickOverview_elem: contentAside_elem_aside.querySelector(
            /* selectors= */ ".quickOverview"),
            toc_elem_section: contentAside_elem_aside.querySelector(
            /* selectors= */ ".toc")
        };
        NovelEpisodeViewService.populate_contentAside__quickOverview(
        /* {}= */ {
            currentEpisode: currentEpisode,
            novel: novel,
            root_path_segment_count: root_path_segment_count,
            quickOverview_elem: elems.quickOverview_elem,
            url_novel: url_novel
        });
        NovelEpisodeViewService.populate_contentAside__toc(
        /* {}= */ {
            episodes: episodes,
            novel: novel,
            root_path_segment_count: root_path_segment_count,
            toc_elem_section: elems.toc_elem_section,
            url_index_base0: url_index_base0,
            url_novel: url_novel
        });
    }
    static populate_contentAside__quickOverview({ currentEpisode, novel, root_path_segment_count, quickOverview_elem, url_novel }) {
        const elems = {
            author_elem: quickOverview_elem.querySelector(
            /* selectors= */ ".quickOverview__author"),
            episodeSourceLink_elem: quickOverview_elem.querySelector(
            /* selectors= */ ".quickOverview__episodeSourceLink"),
            novelTitle_elem: quickOverview_elem.querySelector(
            /* selectors= */ ".quickOverview__novelTitle")
        };
        const url_to_novelOverview = URLController.make_URL_from_site_root(
        /* {}= */ {
            nonroot_path_segments: [
                url_novel
            ],
            root_path_segment_count: root_path_segment_count
        });
        elems.novelTitle_elem.href = url_to_novelOverview.toString();
        const novel_data_dottable = DottableController.get_dottable(
        /* {}= */ {
            novel_data: novel.novel_data
        });
        elems.novelTitle_elem.textContent = novel_data_dottable.reference_novelName;
        elems.author_elem.textContent = novel_data_dottable.author;
        try {
            const episode_data_dottable = DottableController.get_dottable(
            /* {}= */ {
                episode_data: currentEpisode.episode_data
            });
            elems.episodeSourceLink_elem.href = episode_data_dottable.episode_source_link;
            elems.episodeSourceLink_elem.textContent = episode_data_dottable.episode_source_link;
        }
        catch (error) {
            elems.episodeSourceLink_elem.textContent = "<episode source link missing in episode data>";
        }
    }
    static async populate_contentAside__toc({ episodes, novel, root_path_segment_count, toc_elem_section, url_index_base0, url_novel }) {
        const elems = {
            actual_count_elem: toc_elem_section.querySelector(
            /* selectors= */ ".toc__episodeCountActual"),
            toc_elem: toc_elem_section.querySelector(
            /* selectors= */ ".toc__episodes")
        };
        elems.actual_count_elem.textContent = (episodes.length == 1
            ? `${episodes.length} episode`
            : `${episodes.length} episodes`);
        const potate = await TOCUtils.populate_toc(
        /* {}= */ {
            novel: novel,
            toc_elem: elems.toc_elem,
            root_path_segment_count: root_path_segment_count,
            url_novel: url_novel
        });
        const episodeElems = elems.toc_elem.querySelectorAll(
        /* selectors= */ ".toc__item.--episode");
        const relevant_episodeElem = episodeElems[url_index_base0];
        const elem_episodeLink = relevant_episodeElem.querySelector(
        /* selectors= */ ".toc__episodeLink");
        elem_episodeLink.classList.add(
        /* ...tokens= */ ...[
            "--currentlyReading"
        ]);
    }
    static configure_document_title(novel, currentEpisode) {
        const novel_data_dottable = DottableController.get_dottable(
        /* {}= */ {
            novel_data: novel.novel_data
        });
        const episode_data_dottable = DottableController.get_dottable(
        /* {}= */ {
            episode_data: currentEpisode.episode_data
        });
        document.title = [
            novel_data_dottable.reference_novelName,
            " - ",
            episode_data_dottable?.episode_title
        ].join();
    }
}
NovelEpisodeViewService.main();
