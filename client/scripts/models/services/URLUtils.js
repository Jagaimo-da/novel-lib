export class URLUtils {
    static compose_url({ as_directoryURL = false, base, segments }) {
        const base_is_string = typeof base == "string";
        let current_url = base_is_string
            ? new URL(base)
            : base;
        for (const [index, segment] of Array.from(segments).entries()) {
            const slashed_url = URLUtils.ensure_endsWithSlash(
            /* {}= */ {
                url: current_url
            });
            current_url = new URL(
            /* url= */ segment, 
            /* base= */ slashed_url);
        }
        if (as_directoryURL) {
            current_url = URLUtils.ensure_endsWithSlash(
            /* {}= */ {
                url: current_url
            });
        }
        return current_url;
    }
    static ensure_endsWithSlash({ url }) {
        const url_as_string = url.toString();
        const last_char_index = url_as_string.length - 1;
        const last_char = url_as_string[last_char_index];
        const slashed_url = (last_char == "/")
            ? url
            : new URL(
            /* url= */ `${url_as_string}/`);
        return slashed_url;
    }
    static get_pathnameless_URL() {
        const url = new URL(
        /* url= */ window.location.href);
        url.pathname = "";
        return url;
    }
    static make_URL_from_site_root({ nonroot_path_segments, root_path_segment_count }) {
        const url = new URL(
        /* url= */ window.location.href);
        const split_pathname = url.pathname.split(
        /* separator= */ "/");
        const root_path_segments = split_pathname.slice(
        /* start?= */ 0, 
        /* end?= */ root_path_segment_count + 1);
        url.pathname = [
            ...root_path_segments,
            ...nonroot_path_segments
        ].join(
        /* separator?= */ "/");
        return url;
    }
    static remove_final_emptyString({ pathname_array }) {
        if (!pathname_array.at(-1)) {
            pathname_array = pathname_array.slice(
            /* start?= */ 0, 
            /* end?= */ -1);
        }
        return pathname_array;
    }
    /**
     * doesn't modify the existing url, creates a new url
     */
    static add_pathSegments_to_URL({ path_segments, url }) {
        const new_url = new URL(
        /* url= */ url);
        const split_pathname = new_url.pathname.split(
        /* separator= */ "/");
        new_url.pathname = [
            ...URLUtils.remove_final_emptyString(
            /* {}= */ {
                pathname_array: split_pathname
            }),
            ...path_segments
        ].join(
        /* separator?= */ "/");
        return new_url;
    }
}
