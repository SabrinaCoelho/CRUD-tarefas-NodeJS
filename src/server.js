import http from "node:http";
import { json } from "./middlewares/json.js";
import { routes } from "./routes.js";
import { extractQueryParams } from "./utils/extract-query-params.js";

const server = http.createServer(async(req, res) => {
    /* res.writeHead(200, "Naisu!", {
        "Content-type": "application/json"
    })

    res.end("Hello world!!") */
    
    const {method, url} = req;

    await json(req, res);

    const route = routes.find(
        route => route.method === method && route.path.test(url)
    );
    
    if(route){
        const routeParams = url.match(route.path);
        console.log(routeParams.groups)
        const {query, ...params} = routeParams.groups;

        req.params = params;
        console.log(req.params)
        req.query = query ? extractQueryParams(query) : {};

        route.handler(req, res);
    }

});

server.listen(3334);