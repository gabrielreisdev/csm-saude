import { onRequestGet as __api_comments_js_onRequestGet } from "C:\\Users\\Gabriel Reis\\Desktop\\csm-saude\\functions\\api\\comments.js"
import { onRequestOptions as __api_comments_js_onRequestOptions } from "C:\\Users\\Gabriel Reis\\Desktop\\csm-saude\\functions\\api\\comments.js"
import { onRequestPut as __api_comments_js_onRequestPut } from "C:\\Users\\Gabriel Reis\\Desktop\\csm-saude\\functions\\api\\comments.js"

export const routes = [
    {
      routePath: "/api/comments",
      mountPath: "/api",
      method: "GET",
      middlewares: [],
      modules: [__api_comments_js_onRequestGet],
    },
  {
      routePath: "/api/comments",
      mountPath: "/api",
      method: "OPTIONS",
      middlewares: [],
      modules: [__api_comments_js_onRequestOptions],
    },
  {
      routePath: "/api/comments",
      mountPath: "/api",
      method: "PUT",
      middlewares: [],
      modules: [__api_comments_js_onRequestPut],
    },
  ]