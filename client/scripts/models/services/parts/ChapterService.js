import { ChapterDataService } from "../data/ChapterDataService.js";
import { ChapterPartService } from "./ChapterPartService.js";
export class ChapterService {
    static create_chapter({ chapter_data, novel }) {
        const new_chapter = {
            chapter_data: chapter_data,
            chapter_parts: null,
            novel: novel
        };
        return new_chapter;
    }
    static async populate_chapter({ chapter, filename_collection }) {
        const chapter_data_dottable = ChapterDataService.get_dottable(
        /* {}= */ {
            chapter_data: chapter.chapter_data
        });
        const ascending_chapterPart_datas = chapter_data_dottable.episode_order.toReversed();
        const chapterPart_prms_holder = [];
        for (const [index, chapterPart_data] of Array.from(ascending_chapterPart_datas).entries()) {
            let prms;
            if (typeof chapterPart_data == 'string') {
                prms = ChapterPartService.create_chapterPart__episode(
                /* {}= */ {
                    chapter: chapter,
                    episode_dirName: chapterPart_data,
                    filename_collection: filename_collection
                });
            }
            else {
                const new_chapterPart = ChapterPartService.create_chapterPart__divider(
                /* {}= */ {
                    chapter: chapter,
                    divider_data: chapterPart_data
                });
                prms = Promise.resolve(new_chapterPart);
            }
            chapterPart_prms_holder.push(
            /* items= */ prms);
        }
        chapter.chapter_parts = await Promise.all(chapterPart_prms_holder);
    }
}
