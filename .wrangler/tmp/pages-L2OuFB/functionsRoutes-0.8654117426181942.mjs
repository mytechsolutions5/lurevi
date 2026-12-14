import { onRequestPost as __api_auth_login_ts_onRequestPost } from "/Users/arppitmkanotra/Documents/site/lurevi/functions/api/auth/login.ts"
import { onRequestPost as __api_auth_logout_ts_onRequestPost } from "/Users/arppitmkanotra/Documents/site/lurevi/functions/api/auth/logout.ts"
import { onRequestGet as __api_auth_me_ts_onRequestGet } from "/Users/arppitmkanotra/Documents/site/lurevi/functions/api/auth/me.ts"
import { onRequestPost as __api_auth_otp_session_ts_onRequestPost } from "/Users/arppitmkanotra/Documents/site/lurevi/functions/api/auth/otp-session.ts"
import { onRequestPost as __api_auth_signup_ts_onRequestPost } from "/Users/arppitmkanotra/Documents/site/lurevi/functions/api/auth/signup.ts"
import { onRequestDelete as __api_db__table__ts_onRequestDelete } from "/Users/arppitmkanotra/Documents/site/lurevi/functions/api/db/[table].ts"
import { onRequestGet as __api_db__table__ts_onRequestGet } from "/Users/arppitmkanotra/Documents/site/lurevi/functions/api/db/[table].ts"
import { onRequestPatch as __api_db__table__ts_onRequestPatch } from "/Users/arppitmkanotra/Documents/site/lurevi/functions/api/db/[table].ts"
import { onRequestPost as __api_db__table__ts_onRequestPost } from "/Users/arppitmkanotra/Documents/site/lurevi/functions/api/db/[table].ts"
import { onRequestDelete as __api_storage__bucket__ts_onRequestDelete } from "/Users/arppitmkanotra/Documents/site/lurevi/functions/api/storage/[bucket].ts"
import { onRequestGet as __api_storage__bucket__ts_onRequestGet } from "/Users/arppitmkanotra/Documents/site/lurevi/functions/api/storage/[bucket].ts"
import { onRequestPost as __api_storage__bucket__ts_onRequestPost } from "/Users/arppitmkanotra/Documents/site/lurevi/functions/api/storage/[bucket].ts"
import { onRequestGet as __api_image_proxy_ts_onRequestGet } from "/Users/arppitmkanotra/Documents/site/lurevi/functions/api/image-proxy.ts"

export const routes = [
    {
      routePath: "/api/auth/login",
      mountPath: "/api/auth",
      method: "POST",
      middlewares: [],
      modules: [__api_auth_login_ts_onRequestPost],
    },
  {
      routePath: "/api/auth/logout",
      mountPath: "/api/auth",
      method: "POST",
      middlewares: [],
      modules: [__api_auth_logout_ts_onRequestPost],
    },
  {
      routePath: "/api/auth/me",
      mountPath: "/api/auth",
      method: "GET",
      middlewares: [],
      modules: [__api_auth_me_ts_onRequestGet],
    },
  {
      routePath: "/api/auth/otp-session",
      mountPath: "/api/auth",
      method: "POST",
      middlewares: [],
      modules: [__api_auth_otp_session_ts_onRequestPost],
    },
  {
      routePath: "/api/auth/signup",
      mountPath: "/api/auth",
      method: "POST",
      middlewares: [],
      modules: [__api_auth_signup_ts_onRequestPost],
    },
  {
      routePath: "/api/db/:table",
      mountPath: "/api/db",
      method: "DELETE",
      middlewares: [],
      modules: [__api_db__table__ts_onRequestDelete],
    },
  {
      routePath: "/api/db/:table",
      mountPath: "/api/db",
      method: "GET",
      middlewares: [],
      modules: [__api_db__table__ts_onRequestGet],
    },
  {
      routePath: "/api/db/:table",
      mountPath: "/api/db",
      method: "PATCH",
      middlewares: [],
      modules: [__api_db__table__ts_onRequestPatch],
    },
  {
      routePath: "/api/db/:table",
      mountPath: "/api/db",
      method: "POST",
      middlewares: [],
      modules: [__api_db__table__ts_onRequestPost],
    },
  {
      routePath: "/api/storage/:bucket",
      mountPath: "/api/storage",
      method: "DELETE",
      middlewares: [],
      modules: [__api_storage__bucket__ts_onRequestDelete],
    },
  {
      routePath: "/api/storage/:bucket",
      mountPath: "/api/storage",
      method: "GET",
      middlewares: [],
      modules: [__api_storage__bucket__ts_onRequestGet],
    },
  {
      routePath: "/api/storage/:bucket",
      mountPath: "/api/storage",
      method: "POST",
      middlewares: [],
      modules: [__api_storage__bucket__ts_onRequestPost],
    },
  {
      routePath: "/api/image-proxy",
      mountPath: "/api",
      method: "GET",
      middlewares: [],
      modules: [__api_image_proxy_ts_onRequestGet],
    },
  ]