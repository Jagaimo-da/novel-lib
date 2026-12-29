import { BookcaseDataService } from "../data/BookcaseDataService.js";
import { NovelDataService } from "../data/NovelDataService.js";
import { URLUtils } from "../URLUtils.js";
import { ChapterService } from "./ChapterService.js";
export class NovelService {
    static async create_novel__fromNovelInUrl({ bookcase, filename_collection, novel_from_url }) {
        const dottable_bookcase_data = BookcaseDataService.get_dottable(
        /* {}= */ {
            bookcase_data: bookcase.bookcase_data
        });
        const novel_dirName = dottable_bookcase_data.novelInUrl_dirname_dict[novel_from_url];
        if (novel_dirName) {
            NovelService.create_novel(
            /* {}= */ {
                bookcase: bookcase,
                filename_collection: filename_collection,
                novel_dirName: novel_dirName
            });
        }
        else {
            throw new Error("novel_dirName is not truthy");
        }
    }
    static async create_novel({ bookcase, filename_collection, novel_dirName }) {
        const novel_dirURL = URLUtils.add_pathSegments_to_URL(
        /* {}= */ {
            path_segments: [
                "novels",
                novel_dirName
            ],
            url: bookcase.bookcase_dirURL,
        });
        const nv_data_fileURL = URLUtils.add_pathSegments_to_URL(
        /* {}= */ {
            path_segments: [
                filename_collection.nv_data_fileName
            ],
            url: novel_dirURL,
        });
        const nv_raw_fileURL = URLUtils.add_pathSegments_to_URL(
        /* {}= */ {
            path_segments: [
                filename_collection.nv_raw_fileName
            ],
            url: novel_dirURL,
        });
        const nv_core_fileURL = URLUtils.add_pathSegments_to_URL(
        /* {}= */ {
            path_segments: [
                filename_collection.nv_core_fileName
            ],
            url: novel_dirURL,
        });
        const nv_synopsis_fileURL = URLUtils.add_pathSegments_to_URL(
        /* {}= */ {
            path_segments: [
                filename_collection.nv_synopsis_fileName
            ],
            url: novel_dirURL,
        });
        const novel_component_fileURLs = [
            nv_data_fileURL,
            nv_raw_fileURL,
            nv_core_fileURL,
            nv_synopsis_fileURL
        ];
        const fetch_prms_holder = [];
        for (const component_fileURL of novel_component_fileURLs) {
            const prms = fetch(
            /* input= */ component_fileURL)
                .catch(
            /* onrejected= */ (reason) => {
                return null;
            });
            fetch_prms_holder.push(prms);
        }
        const response_holder = await Promise.all(fetch_prms_holder);
        const [nv_data_res, nv_raw_res, nv_core_res, nv_synopsis_res] = response_holder;
        const nv_data_resText = await nv_data_res.text();
        const nv_data = JSON.parse(
        /* text= */ nv_data_resText);
        const nv_data_index = novel_component_fileURLs.indexOf(
        /* searchElement= */ nv_data_fileURL);
        const response_holderーーnv_data_removed = response_holder.toSpliced(
        /* start= */ nv_data_index, 
        /* deleteCount= */ 1);
        let lastModded = null;
        const valid_res = [];
        for (const rsp of response_holderーーnv_data_removed) {
            if (rsp) {
                valid_res.push(rsp);
            }
        }
        for (const rsp of valid_res) {
            const rsp_modded = rsp.headers.get('Last-Modified');
            if (rsp_modded) {
                if (lastModded) {
                    const new_date = new Date(
                    /* value= */ rsp_modded);
                    if (new_date > lastModded) {
                        lastModded = new_date;
                    }
                }
                else {
                    lastModded = new Date(
                    /* value= */ rsp_modded);
                }
            }
        }
        const new_novel = {
            bookcase: bookcase,
            chapters: null,
            lastModded: lastModded,
            novel_data: nv_data,
            novel_dirURL: novel_dirURL
        };
        return new_novel;
    }
    static async populate_novel({ novel }) {
        if (!novel.chapters) {
            novel.chapters = [];
        }
        const novel_data_dottable = NovelDataService.get_dottable(
        /* {}= */ {
            novel_data: novel.novel_data
        });
        const ascending_chapters = novel_data_dottable.chapters.toReversed();
        for (const [index, chapterData] of Array.from(ascending_chapters).entries()) {
            const new_chapter = ChapterService.create_chapter(
            /* {}= */ {
                chapter_data: chapterData,
                novel: novel
            });
            novel.chapters.push(new_chapter);
        }
    }
}
