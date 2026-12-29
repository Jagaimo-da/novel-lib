export class ChapterDataService {
    static get_dottable({ chapter_data }) {
        const chapter_data_dottable = {
            chapterName: chapter_data["chapterName"],
            dirName: chapter_data["dirName"],
            episode_order: chapter_data["episode-order"]
        };
        return chapter_data_dottable;
    }
}
