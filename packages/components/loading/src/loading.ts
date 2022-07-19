import createLoadingComponent, {LoadingOptions} from "./service";
import directive from "./directive";


export default {
    name: "Loading",
    service: (options?: LoadingOptions) => createLoadingComponent(options, false),
    directive
};

