import { DottableController } from "../../controllers/DottableController.js";
import { URLController } from "../../controllers/URLController.js";
export class NovelListNovelUtils {
    static get_elems_from_nln_elem({ nln_elem }) {
        const colorBar_elem = nln_elem.querySelector(
        /* selectors= */ ".novel__colorBar");
        const tagline_elem = nln_elem.querySelector(
        /* selectors= */ ".novel__tagline");
        const title_elem = nln_elem.querySelector(
        /* selectors= */ ".titleAndAuthor__item.--title");
        const author_elem = nln_elem.querySelector(".titleAndAuthor__item.--author");
        const synopsis_elem = nln_elem.querySelector(
        /* selectors= */ ".novel__synopsis");
        const episode_count_elem = nln_elem.querySelector(
        /* selectors= */ ".translationInfo__episodesTranslated");
        const last_updated_elem = nln_elem.querySelector(
        /* selectors= */ ".translationInfo__latestTranslationUploaded");
        const elems = {
            author_elem: author_elem,
            colorBar_elem: colorBar_elem,
            episode_count_elem: episode_count_elem,
            last_updated_elem: last_updated_elem,
            synopsis_elem: synopsis_elem,
            tagline_elem: tagline_elem,
            title_elem: title_elem
        };
        return elems;
    }
    static populate_nln_elem({ episode_count, nln_elem, novel, novel_in_url, root_path_segment_count }) {
        const elems = NovelListNovelUtils.get_elems_from_nln_elem(
        /* {}= */ {
            nln_elem: nln_elem
        });
        const novel_data_dottable = DottableController.get_dottable(
        /* {}= */ {
            novel_data: novel.novel_data
        });
        elems.colorBar_elem.setAttribute(
        /* qualifiedName= */ "style", 
        /* value= */ `background-color: ${novel_data_dottable.color}`);
        elems.tagline_elem.setAttribute(
        /* qualifiedName= */ "style", 
        /* value= */ `color: ${novel_data_dottable.color}`);
        elems.tagline_elem.textContent = novel_data_dottable.tagline;
        elems.title_elem.textContent = novel_data_dottable.reference_novelName;
        const url_to_novelOverview = URLController.make_URL_from_site_root(
        /* {}= */ {
            nonroot_path_segments: [
                "novel",
                novel_in_url
            ],
            root_path_segment_count: root_path_segment_count
        });
        elems.title_elem.href = url_to_novelOverview.toString();
        elems.author_elem.textContent = novel_data_dottable.author;
        const nullless_synopsis = novel_data_dottable.synopsis.filter(
        /* predicate */ function (synString) {
            return synString !== null;
        });
        elems.synopsis_elem.textContent = nullless_synopsis.join(
        /* separator= */ " ");
        const ep_tl_string = ((episode_count == 1)
            ? "1 episode translated"
            : `${episode_count} episodes translated`);
        elems.episode_count_elem.textContent = ep_tl_string;
        elems.last_updated_elem.textContent = `Updated ${novel.lastModded}`;
    }
}
