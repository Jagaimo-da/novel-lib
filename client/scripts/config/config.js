import { URLController } from "../controllers/URLController.js";
export const filenames = {
    bc_data_fileName: "bookcase-data.json",
    nv_data_fileName: "novel-data.json",
    ep_data_fileName: "episode-data.json",
    bc_core_fileName: "bookcase-core.json",
    nv_raw_fileName: "nv-raw.json",
    nv_core_fileName: "nv-core.json",
    nv_synopsis_fileName: "nv-synopsis.csv",
    ep_raw_fileName: "ep-raw.json",
    ep_core_fileName: "ep-core.json",
    ep_preface_fileName: "ep-preface.csv",
    ep_honbun_fileName: "ep-honbun.csv",
    ep_afterword_fileName: "ep-afterword.csv"
};
export const url_regExps = {
    index: '',
    novel_episode: /^novel\/(.+)\/(\d+)$/,
    novel_overview: /^novel\/(.+)$/,
    non_router_404: /.*/
};
export const root_path_segment_count = 1;
export const url_path_root = "novel-lib";
export const bookcase_dirName = "bookcase";
export const bookcase_dirURL = URLController.make_URL_from_site_root(
/* {}= */ {
    nonroot_path_segments: [
        "bookcases",
        bookcase_dirName
    ],
    root_path_segment_count: root_path_segment_count
});
