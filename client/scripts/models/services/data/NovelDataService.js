export class NovelDataService {
    static get_dottable({ novel_data }) {
        const novel_data_dottable = {
            alt_novelNames: novel_data["alt-novelNames"],
            author: novel_data["author"],
            chapters: novel_data["chapters"],
            color: novel_data["color"],
            reference_novelName: novel_data["reference-novelName"],
            synopsis: novel_data["synopsis"],
            tagline: novel_data["tagline"],
            uses_chapters: novel_data["uses-chapters"]
        };
        return novel_data_dottable;
    }
}
