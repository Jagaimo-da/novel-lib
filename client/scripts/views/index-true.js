import { bookcase_dirURL, filenames, root_path_segment_count } from "../config/config.js";
import { DottableController } from "../controllers/DottableController.js";
import { PartController } from "../controllers/PartController.js";
import { RouterControllerV2 } from "../controllers/RouterControllerV2.js";
import { URLController } from "../controllers/URLController.js";
import { NovelListNovelUtils } from "./utils/NovelListNovelUtils.js";
import { TemplateUtils } from "./utils/TemplateUtils.js";
class IndexTrueViewService {
    static async main() {
        RouterControllerV2.receive();
        const elems = IndexTrueViewService.get_elems_from_index();
        await IndexTrueViewService.populate_novelList_elem(
        /* {}= */ {
            bookcase_dirURL: bookcase_dirURL,
            filename_collection: filenames,
            novelList_elem: elems.novelList_elem,
            root_path_segment_count: root_path_segment_count
        });
    }
    static get_elems_from_index() {
        const novelList_elem = document.querySelector(
        /* selectors= */ ".bookcase__novelList");
        const elems = {
            novelList_elem: novelList_elem
        };
        return elems;
    }
    static async populate_novelList_elem({ bookcase_dirURL, filename_collection, novelList_elem, root_path_segment_count }) {
        const bookcase = await PartController.create_bookcase(
        /* {}= */ {
            bookcase_dirURL: bookcase_dirURL,
            filename_collection: filename_collection,
            populate: true
        });
        const template_filename = "index-templates.html";
        const template_fileURL = URLController.make_URL_from_site_root(
        /* {}= */ {
            nonroot_path_segments: [
                "client",
                "templates",
                template_filename
            ],
            root_path_segment_count: root_path_segment_count
        });
        const index_template_holder = await TemplateUtils.get_template_holder(
        /* {}= */ {
            template_fileURL: template_fileURL
        });
        const template_novelList__novel = TemplateUtils.get_template_from_holder(
        /* {}= */ {
            querySelector: ".template.--novelList__novel",
            template_holder: index_template_holder
        });
        const novelMap_as_array = Array.from(bookcase.url_to_novel.entries());
        const li_collector = [];
        for (const [index, [novel_url, novel]] of novelMap_as_array.entries()) {
            PartController.populate_novel(
            /* {}= */ {
                novel: novel
            });
            const episode_dirNames = [];
            const novel_data_dottable = DottableController.get_dottable(
            /* {}= */ {
                novel_data: novel.novel_data
            });
            for (const chapter_data of novel_data_dottable.chapters) {
                const chapter_data_dottable = DottableController.get_dottable(
                /* {}= */ {
                    chapter_data: chapter_data
                });
                for (const chapterPart_data of chapter_data_dottable.episode_order) {
                    if (typeof chapterPart_data == "string") {
                        episode_dirNames.push(
                        /* ...items= */ chapterPart_data);
                    }
                }
            }
            const elem_newNovel = TemplateUtils.get_node_from_template(
            /* template= */ template_novelList__novel);
            NovelListNovelUtils.populate_nln_elem(
            /* {}= */ {
                episode_count: episode_dirNames.length,
                nln_elem: elem_newNovel,
                novel: novel,
                novel_in_url: novel_url,
                root_path_segment_count: root_path_segment_count
            });
            li_collector.push(
            /* ...items= */ ...[
                elem_newNovel
            ]);
        }
        novelList_elem.replaceChildren(
        /* ...nodes= */ ...li_collector);
    }
}
IndexTrueViewService.main();
