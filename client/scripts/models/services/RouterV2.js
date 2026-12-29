export class RouterV2 {
    static go_to_deadend() {
        const url = new URL(
        /* url= */ window.location.href);
        const routeThis = url.searchParams.get(
        /* name= */ "routeThis");
        if (!routeThis) {
            const url__pathname_decoded = decodeURIComponent(
            /* encodedURIComponent= */ url.pathname);
            url.searchParams.append(
            /* name= */ "routeThis", 
            /* value= */ url__pathname_decoded);
        }
        const url__search_decoded = decodeURIComponent(
        /* encodedURIComponent= */ url.search);
        const url__hash_decoded = decodeURIComponent(
        /* encodedURIComponent= */ url.hash);
        window.location.assign(
        /* url= */ `./404-dead-end.html${url__search_decoded}${url__hash_decoded}`);
    }
    static receive() {
        const url = new URL(
        /* url= */ window.location.href);
        const routeThis = url.searchParams.get(
        /* name= */ "routeThis");
        if (routeThis) {
            const routeThis_decoded = decodeURIComponent(
            /* encodedURIComponent= */ routeThis);
            url.searchParams.delete(
            /* name= */ "routeThis");
            url.pathname = routeThis_decoded;
            history.pushState(
            /* data= */ history.state, 
            /* unused= */ "", 
            /* url?= */ url.href);
        }
        else {
            throw new Error(
            /* message?= */ "expected parameter 'routeThis' in url.searchParams, but does not exist");
        }
    }
    static route({ keys_and_urls, root_path_segment_count }) {
        const url = new URL(
        /* url= */ window.location.href);
        const routeThis = url.searchParams.get(
        /* name= */ "routeThis");
        if (routeThis) {
            const routeThis_decoded = decodeURIComponent(
            /* encodedURIComponent= */ routeThis);
            const split_routeThis = routeThis_decoded.split(
            /* separator= */ "/");
            const split_root_removed = split_routeThis.slice(
            /* start?= */ root_path_segment_count + 1
            /* end?= */
            );
            const root_removed = split_root_removed.join(
            /* separator?= */ "/");
            console.log(keys_and_urls.length);
            keys_and_urls.push({
                key: "",
                url: new URL(
                /* url= */ window.location.href)
            });
            const buffer_key_and_url = keys_and_urls.at(
            /* index= */ -1);
            for (const key_and_url of keys_and_urls) {
                if (key_and_url == buffer_key_and_url) {
                    RouterV2.go_to_deadend();
                }
                const match = root_removed.match(
                /* regexp= */ key_and_url.key);
                console.log([
                    root_removed,
                    key_and_url.key,
                    match
                ].join("\n"));
                if (match) {
                    key_and_url.url.search = decodeURIComponent(
                    /* encodedURIComponent= */ url.search);
                    key_and_url.url.hash = decodeURIComponent(
                    /* encodedURIComponent= */ url.hash);
                    console.log(key_and_url.url);
                    window.location.assign(
                    /* url= */ key_and_url.url);
                    break;
                }
            }
        }
    }
}
