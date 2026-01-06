export function extractQueryParams(query){
    return query.substring(1).split("&").reduce(
        (prev, curr) => {
            const [key, value] = curr.split("=");
            prev[key] = value
            return prev;
    }, {});
}