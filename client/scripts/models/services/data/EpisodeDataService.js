export class EpisodeDataService {
    static get_dottable({ episode_data }) {
        const episode_data_dottable = {
            afterword: episode_data["afterword"],
            episode_source_link: episode_data["episode-source-link"],
            episode_title: episode_data["episode-title"],
            honbun: episode_data["honbun"],
            preface: episode_data["preface"]
        };
        return episode_data_dottable;
    }
}
