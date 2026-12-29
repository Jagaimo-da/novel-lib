import { RouterV2 } from "../models/services/RouterV2.js";
export class RouterControllerV2 {
    static go_to_deadend() {
        RouterV2.go_to_deadend();
    }
    static receive() {
        RouterV2.receive();
    }
    static route({ keys_and_urls, root_path_segment_count }) {
        RouterV2.route(
        /* {}= */ {
            keys_and_urls: keys_and_urls,
            root_path_segment_count: root_path_segment_count
        });
    }
}
