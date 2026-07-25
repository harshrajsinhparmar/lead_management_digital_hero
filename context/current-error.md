
C:\Users\Hirensinh\Downloads\ASS_DIGITAL_HERO>npm run dev

> temp-app@0.1.0 dev
> next dev

  ▲ Next.js 14.2.35
  - Local:        http://localhost:3000
  - Environments: .env

 ✓ Starting...
 ✓ Ready in 12s
 ○ Compiling /middleware ...
 ✓ Compiled /middleware in 1514ms (199 modules)
 ○ Compiling / ...
 ✓ Compiled / in 6.2s (815 modules)
 ✓ Compiled in 1258ms (389 modules)
 GET / 200 in 7583ms
 GET /?name=Harshrajsinh+Parmar&email=haphap1978%40gmail.com&phone=07046842427&company=jyryryj&message=Vadodara%0D%0ASivassa 200 in 285ms
 ○ Compiling /dashboard ...
 ✓ Compiled /dashboard in 2.4s (1039 modules)
 ✓ Compiled in 918ms (421 modules)
 GET /dashboard?_rsc=tu1zy 200 in 3625ms
 GET /dashboard?_rsc=16jui 200 in 5040ms
 ✓ Compiled /api/leads in 300ms (622 modules)
 GET /api/leads?page=1&limit=10 200 in 1609ms
 GET /api/leads?page=1&limit=10 200 in 1142ms
 ○ Compiling /dashboard/leads/[id] ...
 ✓ Compiled /dashboard/leads/[id] in 584ms (1053 modules)
 GET /dashboard/leads/cms046zez000a12iozy9kue39?_rsc=mkohw 200 in 3757ms
 ✓ Compiled /api/leads/[id] in 258ms (642 modules)
[PATCH /api/leads/[id]] PrismaClientKnownRequestError:
Invalid `prisma.activityLog.create()` invocation:


Foreign key constraint violated: `ActivityLog_userId_fkey (index)`
    at $n.handleRequestError (C:\Users\Hirensinh\Downloads\ASS_DIGITAL_HERO\node_modules\@prisma\client\runtime\library.js:121:7315)
    at $n.handleAndLogRequestError (C:\Users\Hirensinh\Downloads\ASS_DIGITAL_HERO\node_modules\@prisma\client\runtime\library.js:121:6623)
    at $n.request (C:\Users\Hirensinh\Downloads\ASS_DIGITAL_HERO\node_modules\@prisma\client\runtime\library.js:121:6307)
    at async l (C:\Users\Hirensinh\Downloads\ASS_DIGITAL_HERO\node_modules\@prisma\client\runtime\library.js:130:9633)
    at async eval (webpack-internal:///(rsc)/./app/api/leads/[id]/route.ts:205:17)
    at async Proxy._transactionWithCallback (C:\Users\Hirensinh\Downloads\ASS_DIGITAL_HERO\node_modules\@prisma\client\runtime\library.js:130:8000)
    at async PATCH (webpack-internal:///(rsc)/./app/api/leads/[id]/route.ts:147:29)
    at async C:\Users\Hirensinh\Downloads\ASS_DIGITAL_HERO\node_modules\next\dist\compiled\next-server\app-route.runtime.dev.js:6:57228
    at async eT.execute (C:\Users\Hirensinh\Downloads\ASS_DIGITAL_HERO\node_modules\next\dist\compiled\next-server\app-route.runtime.dev.js:6:46851)
    at async eT.handle (C:\Users\Hirensinh\Downloads\ASS_DIGITAL_HERO\node_modules\next\dist\compiled\next-server\app-route.runtime.dev.js:6:58760)
    at async doRender (C:\Users\Hirensinh\Downloads\ASS_DIGITAL_HERO\node_modules\next\dist\server\base-server.js:1366:42)
    at async cacheEntry.responseCache.get.routeKind (C:\Users\Hirensinh\Downloads\ASS_DIGITAL_HERO\node_modules\next\dist\server\base-server.js:1576:40)
    at async DevServer.renderToResponseWithComponentsImpl (C:\Users\Hirensinh\Downloads\ASS_DIGITAL_HERO\node_modules\next\dist\server\base-server.js:1496:28)
    at async DevServer.renderPageComponent (C:\Users\Hirensinh\Downloads\ASS_DIGITAL_HERO\node_modules\next\dist\server\base-server.js:1924:24)
    at async DevServer.renderToResponseImpl (C:\Users\Hirensinh\Downloads\ASS_DIGITAL_HERO\node_modules\next\dist\server\base-server.js:1962:32)
    at async DevServer.pipeImpl (C:\Users\Hirensinh\Downloads\ASS_DIGITAL_HERO\node_modules\next\dist\server\base-server.js:922:25)
    at async NextNodeServer.handleCatchallRenderRequest (C:\Users\Hirensinh\Downloads\ASS_DIGITAL_HERO\node_modules\next\dist\server\next-server.js:272:17)
    at async DevServer.handleRequestImpl (C:\Users\Hirensinh\Downloads\ASS_DIGITAL_HERO\node_modules\next\dist\server\base-server.js:818:17)
    at async C:\Users\Hirensinh\Downloads\ASS_DIGITAL_HERO\node_modules\next\dist\server\dev\next-dev-server.js:339:20
    at async Span.traceAsyncFn (C:\Users\Hirensinh\Downloads\ASS_DIGITAL_HERO\node_modules\next\dist\trace\trace.js:154:20)
    at async DevServer.handleRequest (C:\Users\Hirensinh\Downloads\ASS_DIGITAL_HERO\node_modules\next\dist\server\dev\next-dev-server.js:336:24)
    at async invokeRender (C:\Users\Hirensinh\Downloads\ASS_DIGITAL_HERO\node_modules\next\dist\server\lib\router-server.js:179:21)
    at async handleRequest (C:\Users\Hirensinh\Downloads\ASS_DIGITAL_HERO\node_modules\next\dist\server\lib\router-server.js:359:24)
    at async requestHandlerImpl (C:\Users\Hirensinh\Downloads\ASS_DIGITAL_HERO\node_modules\next\dist\server\lib\router-server.js:383:13)
    at async Server.requestListener (C:\Users\Hirensinh\Downloads\ASS_DIGITAL_HERO\node_modules\next\dist\server\lib\start-server.js:141:13) {
  code: 'P2003',
  clientVersion: '5.22.0',
  meta: {
    modelName: 'ActivityLog',
    field_name: 'ActivityLog_userId_fkey (index)'
  }
}
 PATCH /api/leads/cms046zez000a12iozy9kue39 500 in 5063ms
 ✓ Compiled /api/leads/[id]/notes in 417ms (640 modules)
[POST /api/leads/[id]/notes] PrismaClientKnownRequestError:
Invalid `prisma.note.create()` invocation:


Foreign key constraint violated: `Note_authorId_fkey (index)`
    at $n.handleRequestError (C:\Users\Hirensinh\Downloads\ASS_DIGITAL_HERO\node_modules\@prisma\client\runtime\library.js:121:7315)
    at $n.handleAndLogRequestError (C:\Users\Hirensinh\Downloads\ASS_DIGITAL_HERO\node_modules\@prisma\client\runtime\library.js:121:6623)
    at $n.request (C:\Users\Hirensinh\Downloads\ASS_DIGITAL_HERO\node_modules\@prisma\client\runtime\library.js:121:6307)
    at async l (C:\Users\Hirensinh\Downloads\ASS_DIGITAL_HERO\node_modules\@prisma\client\runtime\library.js:130:9633)
    at async eval (webpack-internal:///(rsc)/./app/api/leads/[id]/notes/route.ts:46:26)
    at async Proxy._transactionWithCallback (C:\Users\Hirensinh\Downloads\ASS_DIGITAL_HERO\node_modules\@prisma\client\runtime\library.js:130:8000)
    at async POST (webpack-internal:///(rsc)/./app/api/leads/[id]/notes/route.ts:45:25)
    at async C:\Users\Hirensinh\Downloads\ASS_DIGITAL_HERO\node_modules\next\dist\compiled\next-server\app-route.runtime.dev.js:6:57228
    at async eT.execute (C:\Users\Hirensinh\Downloads\ASS_DIGITAL_HERO\node_modules\next\dist\compiled\next-server\app-route.runtime.dev.js:6:46851)
    at async eT.handle (C:\Users\Hirensinh\Downloads\ASS_DIGITAL_HERO\node_modules\next\dist\compiled\next-server\app-route.runtime.dev.js:6:58760)
    at async doRender (C:\Users\Hirensinh\Downloads\ASS_DIGITAL_HERO\node_modules\next\dist\server\base-server.js:1366:42)
    at async cacheEntry.responseCache.get.routeKind (C:\Users\Hirensinh\Downloads\ASS_DIGITAL_HERO\node_modules\next\dist\server\base-server.js:1576:40)
    at async DevServer.renderToResponseWithComponentsImpl (C:\Users\Hirensinh\Downloads\ASS_DIGITAL_HERO\node_modules\next\dist\server\base-server.js:1496:28)
    at async DevServer.renderPageComponent (C:\Users\Hirensinh\Downloads\ASS_DIGITAL_HERO\node_modules\next\dist\server\base-server.js:1924:24)
    at async DevServer.renderToResponseImpl (C:\Users\Hirensinh\Downloads\ASS_DIGITAL_HERO\node_modules\next\dist\server\base-server.js:1962:32)
    at async DevServer.pipeImpl (C:\Users\Hirensinh\Downloads\ASS_DIGITAL_HERO\node_modules\next\dist\server\base-server.js:922:25)
    at async NextNodeServer.handleCatchallRenderRequest (C:\Users\Hirensinh\Downloads\ASS_DIGITAL_HERO\node_modules\next\dist\server\next-server.js:272:17)
    at async DevServer.handleRequestImpl (C:\Users\Hirensinh\Downloads\ASS_DIGITAL_HERO\node_modules\next\dist\server\base-server.js:818:17)
    at async C:\Users\Hirensinh\Downloads\ASS_DIGITAL_HERO\node_modules\next\dist\server\dev\next-dev-server.js:339:20
    at async Span.traceAsyncFn (C:\Users\Hirensinh\Downloads\ASS_DIGITAL_HERO\node_modules\next\dist\trace\trace.js:154:20)
    at async DevServer.handleRequest (C:\Users\Hirensinh\Downloads\ASS_DIGITAL_HERO\node_modules\next\dist\server\dev\next-dev-server.js:336:24)
    at async invokeRender (C:\Users\Hirensinh\Downloads\ASS_DIGITAL_HERO\node_modules\next\dist\server\lib\router-server.js:179:21)
    at async handleRequest (C:\Users\Hirensinh\Downloads\ASS_DIGITAL_HERO\node_modules\next\dist\server\lib\router-server.js:359:24)
    at async requestHandlerImpl (C:\Users\Hirensinh\Downloads\ASS_DIGITAL_HERO\node_modules\next\dist\server\lib\router-server.js:383:13)
    at async Server.requestListener (C:\Users\Hirensinh\Downloads\ASS_DIGITAL_HERO\node_modules\next\dist\server\lib\start-server.js:141:13) {
  code: 'P2003',
  clientVersion: '5.22.0',
  meta: { modelName: 'Note', field_name: 'Note_authorId_fkey (index)' }
}
 POST /api/leads/cms046zez000a12iozy9kue39/notes 500 in 2921ms
