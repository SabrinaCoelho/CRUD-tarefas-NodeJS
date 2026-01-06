export function buildRoutePath(path){
    //set :id pattern
    const routeParamRegex = /:([a-zA-Z]+)/g;
    //collect dynamic values
    const pathWithParams = path.replaceAll(routeParamRegex, "(?<$1>[a-z0-9\-_]+)");
    const pathRegex = new RegExp(`^${pathWithParams}(?<query>\\?(.*))?$`);

    return pathRegex;
}