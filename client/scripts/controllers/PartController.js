import { BookcaseService } from "../models/services/parts/BookcaseService.js";
import { ChapterService } from "../models/services/parts/ChapterService.js";
import { NovelService } from "../models/services/parts/NovelService.js";
export class PartController {
    static async create_bookcase({ bookcase_dirURL, filename_collection, populate = false }) {
        const bookcase = await BookcaseService.create_bookcase(
        /* ()= */ {
            bookcase_dirURL: bookcase_dirURL,
            filename_collection: filename_collection
        });
        if (populate) {
            await BookcaseService.populate_bookcase(
            /* {}= */ {
                bookcase: bookcase,
                filename_collection: filename_collection
            });
        }
        return bookcase;
    }
    static async populate_novel({ novel }) {
        await NovelService.populate_novel(
        /* {}= */ {
            novel: novel
        });
    }
    static async populate_chapter({ chapter, filename_collection }) {
        await ChapterService.populate_chapter(
        /* {}= */ {
            chapter: chapter,
            filename_collection: filename_collection
        });
    }
}
