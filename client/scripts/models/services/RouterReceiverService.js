export default class RouterReceiverService {
    static get_routed({ router }) {
        const routed = router.decoded_href.searchParams.get(
        /* name= */ "routed");
        if (!routed) {
            throw new TypeError("failed to get parameter 'routed' from URL");
        }
        return routed;
    }
    static get_display_url({ router }) {
        let display_url = router.origin_root_dirURL;
        const params = [
            ...router.decoded_href.searchParams.entries()
        ];
        for (const [key, value] of params) {
            if (key != "routed") {
                display_url.searchParams.append(
                /* name= */ key, 
                /* value= */ value);
            }
        }
        if (router.mode === 'browser-history') {
            const routed = RouterReceiverService.get_routed(
            /* {}= */ {
                router: router
            });
            display_url = new URL(
            /* url= */ routed || "", 
            /* base= */ router.origin_root_dirURL);
            display_url.hash = router.decoded_href.hash;
        }
        else {
            display_url = new URL(
            /* url= */ router.decoded_href.origin);
            display_url.hash = router.decoded_href.hash;
        }
        return display_url;
    }
    static update_history({ display_url, router }) {
        if (router.mode === 'browser-history') {
            history.replaceState(
            /* data= */ null, 
            /* unused= */ null, 
            /* url= */ display_url);
        }
        else {
            window.location.href = display_url.toString();
        }
        return router;
    }
}
