import { URLUtils } from "../models/services/URLUtils.js";
export class URLController {
    static add_pathSegments_to_URL({ path_segments, url }) {
        const new_url = URLUtils.add_pathSegments_to_URL(
        /* {}= */ {
            path_segments: path_segments,
            url: url
        });
        return new_url;
    }
    static make_URL_from_site_root({ nonroot_path_segments, root_path_segment_count }) {
        const new_url = URLUtils.make_URL_from_site_root(
        /* {}= */ {
            nonroot_path_segments: nonroot_path_segments,
            root_path_segment_count: root_path_segment_count
        });
        return new_url;
    }
}
