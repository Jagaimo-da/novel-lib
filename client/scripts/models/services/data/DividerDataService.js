export class DividerDataService {
    static get_dottable({ divider_data }) {
        const divider_data_dottable = {
            divider_name: divider_data["divider-name"]
        };
        return divider_data_dottable;
    }
}
