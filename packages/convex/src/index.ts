import { api } from "@repo/convex";
import { ConvexHttpClient } from "convex/browser";
import { ConvexReactClient } from "convex/react";

export function createConvexClient(url: string) {
    return new ConvexReactClient(url);
}

export function createHttpConvexClient(url: string) {
    return new ConvexHttpClient(url);
}

export {
    ConvexProvider,
    useQuery,
    useMutation,
    useAction,
    useConvex,
} from "convex/react";

export { api };
