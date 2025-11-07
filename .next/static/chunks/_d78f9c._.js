(globalThis.TURBOPACK = globalThis.TURBOPACK || []).push(["static/chunks/_d78f9c._.js", {

"[project]/assets/lottie/fox.json (json)": (() => {{

throw new Error("An error occurred while generating the chunk item [project]/assets/lottie/fox.json (json)\n\nCaused by:\n- JSON file not found: [project]/assets/lottie/fox.json (json)\n\nDebug info:\n- An error occurred while generating the chunk item [project]/assets/lottie/fox.json (json)\n- Execution of EcmascriptChunkItemContent::module_factory failed\n- Execution of <JsonChunkItem as EcmascriptChunkItem>::content failed\n- JSON file not found: [project]/assets/lottie/fox.json (json)");

}}),
"[project]/components/FoxSpirit.tsx [app-client] (ecmascript)": (({ r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, g: global, __dirname, k: __turbopack_refresh__ }) => (() => {
"use strict";

__turbopack_esm__({
    "default": ()=>FoxSpirit
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$dom$2f$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/framer-motion/dist/es/render/dom/motion.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lottie$2d$react$2f$build$2f$index$2e$umd$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/lottie-react/build/index.umd.js [app-client] (ecmascript)");
(()=>{
    const e = new Error("Cannot find module '@/assets/lottie/fox.json'");
    e.code = 'MODULE_NOT_FOUND';
    throw e;
})();
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$BlobAssistant$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/components/BlobAssistant.tsx [app-client] (ecmascript)");
"__TURBOPACK__ecmascript__hoisting__location__";
;
var _s = __turbopack_refresh__.signature();
"use client";
;
;
;
;
function FoxSpirit({ className = "", positionClassName }) {
    _s();
    const { mood, pointer } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$BlobAssistant$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useBlob"])();
    const glow = mood === "success" || mood === "smile" ? 0.45 : mood === "hide" ? 0.18 : 0.3;
    const opacity = mood === "hide" ? 0.8 : 1;
    const scale = mood === "success" || mood === "smile" ? 1.05 : 1;
    const parallaxX = (pointer.x - 0.5) * 8;
    const parallaxY = (pointer.y - 0.5) * 6;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$dom$2f$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
        "aria-hidden": true,
        className: `pointer-events-none ${positionClassName ?? "absolute right-6 top-4 md:right-16 md:top-10"} w-40 md:w-64 z-[5] ${className}`,
        initial: {
            opacity: 0,
            y: -12
        },
        animate: {
            opacity,
            y: 0,
            x: parallaxX * 0.25
        },
        transition: {
            duration: 0.9,
            ease: "easeOut"
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$dom$2f$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
            className: "relative",
            animate: {
                scale: [
                    1,
                    1.02 * scale,
                    1
                ],
                filter: [
                    `drop-shadow(0 0 0 rgba(255,140,248,0))`,
                    `drop-shadow(0 0 24px rgba(255,140,248,${glow}))`,
                    `drop-shadow(0 0 0 rgba(255,140,248,0))`
                ],
                x: parallaxX,
                y: parallaxY
            },
            transition: {
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut"
            },
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lottie$2d$react$2f$build$2f$index$2e$umd$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    animationData: foxAnimation,
                    loop: true,
                    className: "relative z-10"
                }, void 0, false, {
                    fileName: "[project]/components/FoxSpirit.tsx",
                    lineNumber: 37,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                    className: "absolute inset-0 z-0",
                    viewBox: "0 0 300 220",
                    preserveAspectRatio: "xMidYMid meet",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("defs", {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("linearGradient", {
                                id: "foxg",
                                x1: "0",
                                x2: "1",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                        offset: "0%",
                                        stopColor: "#ff87d0"
                                    }, void 0, false, {
                                        fileName: "[project]/components/FoxSpirit.tsx",
                                        lineNumber: 42,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                        offset: "100%",
                                        stopColor: "#a78bfa"
                                    }, void 0, false, {
                                        fileName: "[project]/components/FoxSpirit.tsx",
                                        lineNumber: 43,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/FoxSpirit.tsx",
                                lineNumber: 41,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/FoxSpirit.tsx",
                            lineNumber: 40,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                            opacity: "0.9",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    d: "M40,180 C70,120 120,100 160,120 C190,88 220,86 260,110 C238,140 210,160 190,168 C168,178 130,190 90,188 C70,186 56,184 40,180 Z",
                                    fill: "url(#foxg)"
                                }, void 0, false, {
                                    fileName: "[project]/components/FoxSpirit.tsx",
                                    lineNumber: 47,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                    cx: "120",
                                    cy: "110",
                                    r: "10",
                                    fill: "#fff",
                                    opacity: "0.85"
                                }, void 0, false, {
                                    fileName: "[project]/components/FoxSpirit.tsx",
                                    lineNumber: 48,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/FoxSpirit.tsx",
                            lineNumber: 46,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/FoxSpirit.tsx",
                    lineNumber: 39,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/FoxSpirit.tsx",
            lineNumber: 23,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/FoxSpirit.tsx",
        lineNumber: 16,
        columnNumber: 5
    }, this);
}
_s(FoxSpirit, "nD8Jqu+kvgE04Cngi3hciUuWY3g=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$BlobAssistant$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useBlob"]
    ];
});
_c = FoxSpirit;
var _c;
__turbopack_refresh__.register(_c, "FoxSpirit");

})()),
}]);

//# sourceMappingURL=_d78f9c._.js.map