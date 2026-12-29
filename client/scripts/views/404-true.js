import { root_path_segment_count, url_regExps } from "../config/config.js";
import { RouterControllerV2 } from "../controllers/RouterControllerV2.js";
import { URLController } from "../controllers/URLController.js";
class F04TrueView {
    static main({ root_path_segment_count }) {
        const overview_url = URLController.make_URL_from_site_root(
        /* {}= */ {
            nonroot_path_segments: [
                "client",
                "novel-overview.html"
            ],
            root_path_segment_count: root_path_segment_count
        });
        const episode_url = URLController.make_URL_from_site_root(
        /* {}= */ {
            nonroot_path_segments: [
                "client",
                "novel-episode.html"
            ],
            root_path_segment_count: root_path_segment_count
        });
        RouterControllerV2.route(
        /* {}= */ {
            keys_and_urls: [
                {
                    key: url_regExps.novel_episode,
                    url: episode_url
                },
                {
                    key: url_regExps.novel_overview,
                    url: overview_url
                }
            ],
            root_path_segment_count: root_path_segment_count
        });
    }
    static redirect_receive(root_fragment_count, callback) {
        const bem = {
            "url__path--rootRemoved": ""
        };
        const url = new URL(
        /* url= */ window.location.href);
        const routeThis = url.searchParams.get(
        /* name= */ "routeThis");
        if (!routeThis) {
        }
        else {
            const split_path = (routeThis
                .split(
            /* separator= */ "/"));
            const root_removed = split_path.slice(
            /* start= */ root_fragment_count + 1);
            bem["url__path--rootRemoved"] = "/".concat(
            /* ...strings= */ ...root_removed);
        }
        if (callback) {
            callback(
            /* url_path_rootRemoved= */ bem["url__path--rootRemoved"]);
        }
    }
}
F04TrueView.main(
/* {}= */ {
    root_path_segment_count: root_path_segment_count
});
