import { BookcaseDataService } from "../models/services/data/BookcaseDataService.js";
import { ChapterDataService } from "../models/services/data/ChapterDataService.js";
import { DividerDataService } from "../models/services/data/DividerDataService.js";
import { EpisodeDataService } from "../models/services/data/EpisodeDataService.js";
import { NovelDataService } from "../models/services/data/NovelDataService.js";
export class DottableController {
    static get_dottable({ bookcase_data = undefined, chapter_data = undefined, divider_data = undefined, episode_data = undefined, novel_data = undefined }) {
        const inputs = [
            bookcase_data,
            chapter_data,
            divider_data,
            episode_data,
            novel_data
        ];
        const truthy_inputs = inputs.filter(
        /* predicate= */ function (l_value) {
            const returnValue = ((l_value)
                ? true
                : false);
            return returnValue;
        });
        if (truthy_inputs.length > 1) {
            throw new Error(
            /* ?message= */ "DottableController.get_dottable only accepts up to one Data");
        }
        else if (truthy_inputs.length == 0) {
            throw new Error(
            /* ?message= */ "DottableController.needs at least one Data");
        }
        let dottable;
        if (bookcase_data) {
            dottable = BookcaseDataService.get_dottable(
            /* {}= */ {
                bookcase_data: bookcase_data
            });
        }
        else if (novel_data) {
            dottable = NovelDataService.get_dottable(
            /* {}= */ {
                novel_data: novel_data
            });
        }
        else if (chapter_data) {
            dottable = ChapterDataService.get_dottable(
            /* {}= */ {
                chapter_data: chapter_data
            });
        }
        else if (divider_data) {
            dottable = DividerDataService.get_dottable(
            /* {}= */ {
                divider_data: divider_data
            });
        }
        else if (episode_data) {
            dottable = EpisodeDataService.get_dottable(
            /* {}= */ {
                episode_data: episode_data
            });
        }
        return dottable;
    }
}
