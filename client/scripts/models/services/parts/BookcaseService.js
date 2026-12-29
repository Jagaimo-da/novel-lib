import { BookcaseDataService } from "../data/BookcaseDataService.js";
import { URLUtils } from "../URLUtils.js";
import { NovelService } from "./NovelService.js";
export class BookcaseService {
    static async create_bookcase({ bookcase_dirURL, filename_collection }) {
        const bc_data_fileURL = URLUtils.add_pathSegments_to_URL(
        /* {}= */ {
            path_segments: [
                filename_collection.bc_data_fileName
            ],
            url: bookcase_dirURL
        });
        const bc_core_fileURL = URLUtils.add_pathSegments_to_URL(
        /* {}= */ {
            path_segments: [
                filename_collection.bc_core_fileName
            ],
            url: bookcase_dirURL
        });
        const bookcase_component_fileURLs = [
            bc_data_fileURL,
            bc_core_fileURL
        ];
        const fetch_prms_holder = [];
        for (const component_fileURL of bookcase_component_fileURLs) {
            const prms = fetch(component_fileURL);
            fetch_prms_holder.push(prms);
        }
        const response_holder = await Promise.all(fetch_prms_holder);
        const [bc_data_res, bc_core_res] = response_holder;
        const bc_data_resText = await bc_data_res.text();
        const bookcase_data = JSON.parse(
        /* text= */ bc_data_resText);
        const core_modded = bc_core_res.headers.get('Last-Modified');
        let lastModded = null;
        if (core_modded) {
            lastModded = new Date(
            /* value= */ core_modded);
        }
        const bookcase = {
            bookcase_data: bookcase_data,
            bookcase_dirURL: bookcase_dirURL,
            lastModded: lastModded,
            url_to_novel: null
        };
        return bookcase;
    }
    static async populate_bookcase({ bookcase, filename_collection }) {
        if (!bookcase.url_to_novel) {
            bookcase.url_to_novel = new Map();
        }
        const novel_prms_holder = [];
        const bookcase_data_dottable = BookcaseDataService.get_dottable(
        /* {}= */ {
            bookcase_data: bookcase.bookcase_data
        });
        const url_to_dirname_as_array = Array.from(
        /* o= */ Object.entries(
        /* o= */ bookcase_data_dottable.novelInUrl_dirname_dict));
        for (const [index, [url_novel, novel_dirname]] of url_to_dirname_as_array.entries()) {
            const prms = NovelService.create_novel(
            /* {}= */ {
                bookcase: bookcase,
                filename_collection: filename_collection,
                novel_dirName: novel_dirname
            });
            novel_prms_holder.push(
            /* items= */ prms);
        }
        const novel_holder = await Promise.all(
        /* values= */ novel_prms_holder);
        for (const [index, [url_novel, novel_dirname]] of url_to_dirname_as_array.entries()) {
            const relevant_novel = novel_holder[index];
            bookcase.url_to_novel.set(
            /* key= */ url_novel, 
            /* value= */ relevant_novel);
        }
    }
}
