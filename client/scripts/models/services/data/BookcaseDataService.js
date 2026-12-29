export class BookcaseDataService {
    static get_dottable({ bookcase_data }) {
        const bookcase_data_dottable = {
            novelInUrl_dirname_dict: bookcase_data["novelInUrl-dirname-dict"]
        };
        return bookcase_data_dottable;
    }
}
