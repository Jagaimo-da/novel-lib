import { ChapterDataService } from "../data/ChapterDataService.js";
import { URLUtils } from "../URLUtils.js";
export class ChapterPartService {
    static async create_chapterPart__episode({ chapter, episode_dirName, filename_collection }) {
        const chapter_data_dottable = ChapterDataService.get_dottable(
        /* {}= */ {
            chapter_data: chapter.chapter_data
        });
        const episode_dirURL = URLUtils.add_pathSegments_to_URL(
        /* {}= */ {
            path_segments: [
                "chapters",
                chapter_data_dottable.dirName,
                "episodes",
                episode_dirName
            ],
            url: chapter.novel.novel_dirURL
        });
        const ep_data_fileURL = URLUtils.add_pathSegments_to_URL(
        /* {}= */ {
            path_segments: [
                filename_collection.ep_data_fileName
            ],
            url: episode_dirURL
        });
        const ep_raw_fileURL = URLUtils.add_pathSegments_to_URL(
        /* {}= */ {
            path_segments: [
                filename_collection.ep_raw_fileName
            ],
            url: episode_dirURL
        });
        const ep_core_fileURL = URLUtils.add_pathSegments_to_URL(
        /* {}= */ {
            path_segments: [
                filename_collection.ep_core_fileName
            ],
            url: episode_dirURL
        });
        const ep_preface_fileURL = URLUtils.add_pathSegments_to_URL(
        /* {}= */ {
            path_segments: [
                filename_collection.ep_preface_fileName
            ],
            url: episode_dirURL
        });
        const ep_honbun_fileURL = URLUtils.add_pathSegments_to_URL(
        /* {}= */ {
            path_segments: [
                filename_collection.ep_honbun_fileName
            ],
            url: episode_dirURL
        });
        const ep_afterword_fileURL = URLUtils.add_pathSegments_to_URL(
        /* {}= */ {
            path_segments: [
                filename_collection.ep_afterword_fileName
            ],
            url: episode_dirURL
        });
        const ep_component_fileURLs = [
            ep_data_fileURL,
            ep_raw_fileURL,
            ep_core_fileURL,
            ep_preface_fileURL,
            ep_honbun_fileURL,
            ep_afterword_fileURL
        ];
        const fetch_prms_holder = [];
        for (const component_fileURL of ep_component_fileURLs) {
            const prms = fetch(
            /* input= */ component_fileURL)
                .catch(
            /* onrejected= */ (reason) => {
                return null;
            });
            fetch_prms_holder.push(prms);
        }
        const response_holder = await Promise.all(fetch_prms_holder);
        const [ep_data_res, ep_raw_res, ep_core_res, ep_preface_res, ep_honbun_res, ep_afterword_res] = response_holder;
        let ep_data = null;
        if (ep_data_res) {
            const ep_data_resText = await ep_data_res.text();
            ep_data = JSON.parse(
            /* text= */ ep_data_resText);
        }
        const ep_data_index = ep_component_fileURLs.indexOf(ep_data_fileURL);
        const response_holderーーep_data_removed = response_holder.toSpliced(
        /* start= */ ep_data_index, 
        /* deleteCount= */ 1);
        const valid_res = [];
        for (const rsp of response_holderーーep_data_removed) {
            if (rsp) {
                valid_res.push(rsp);
            }
        }
        let lastModded = null;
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
        const newEpisode = {
            chapter: chapter,
            episode_data: ep_data,
            episode_dirURL: episode_dirURL,
            lastModded: lastModded
        };
        const chapterPart = {
            "type": "episode",
            "data": newEpisode
        };
        return chapterPart;
    }
    static create_chapterPart__divider({ chapter, divider_data }) {
        const new_divider = {
            chapter: chapter,
            divider_data: divider_data
        };
        const chapter_part = {
            "type": "divider",
            "data": new_divider
        };
        return chapter_part;
    }
}
