(globalThis.TURBOPACK = globalThis.TURBOPACK || []).push(["static/chunks/components_216b96._.js", {

"[project]/components/BlobAssistant.tsx [app-client] (ecmascript)": (({ r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, g: global, __dirname, k: __turbopack_refresh__ }) => (() => {
"use strict";

__turbopack_esm__({
    "BlobProvider": ()=>BlobProvider,
    "useBlob": ()=>useBlob
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$themes$2f$dist$2f$index$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next-themes/dist/index.module.js [app-client] (ecmascript)");
"__TURBOPACK__ecmascript__hoisting__location__";
;
var _s = __turbopack_refresh__.signature(), _s1 = __turbopack_refresh__.signature();
"use client";
;
;
const BlobContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(null);
function useBlob() {
    _s();
    const ctx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(BlobContext);
    if (!ctx) throw new Error("useBlob must be used within BlobProvider");
    return ctx;
}
_s(useBlob, "/dMy7t63NXD4eYACoT93CePwGrg=");
function BlobProvider({ children }) {
    _s1();
    const [mood, setMood] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("idle");
    const [pointer, setPointer] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        x: 0.5,
        y: 0.4
    });
    const [hoverTarget, setHoverTargetState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        function onMove(e) {
            const x = e.clientX / window.innerWidth;
            const y = e.clientY / window.innerHeight;
            setPointer({
                x,
                y
            });
        }
        window.addEventListener("mousemove", onMove, {
            passive: true
        });
        return ()=>window.removeEventListener("mousemove", onMove);
    }, []);
    function transient(target, ms = 1200) {
        setMood(target);
        const id = setTimeout(()=>setMood("idle"), ms);
        return ()=>clearTimeout(id);
    }
    const value = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])(()=>({
            mood,
            pointer,
            focusInput: ()=>setMood("looking"),
            passwordFocus: ()=>setMood("hide"),
            idle: ()=>setMood("idle"),
            submit: (ok)=>transient(ok ? "success" : "error"),
            hoverProject: ()=>setMood("looking"),
            smile: ()=>transient("smile", 1200),
            curious: ()=>setMood("curious"),
            hoverTarget,
            setHoverTarget: (x, y)=>setHoverTargetState({
                    x,
                    y
                }),
            clearHoverTarget: ()=>setHoverTargetState(null)
        }), [
        mood,
        pointer,
        hoverTarget
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$themes$2f$dist$2f$index$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ThemeProvider"], {
        attribute: "class",
        defaultTheme: "dark",
        enableSystem: true,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(BlobContext.Provider, {
            value: value,
            children: children
        }, void 0, false, {
            fileName: "[project]/components/BlobAssistant.tsx",
            lineNumber: 69,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/BlobAssistant.tsx",
        lineNumber: 68,
        columnNumber: 5
    }, this);
}
_s1(BlobProvider, "xs8wN/msc91e3EZL+8tjRTC30VE=");
_c = BlobProvider;
var _c;
__turbopack_refresh__.register(_c, "BlobProvider");

})()),
"[project]/components/MascotEyes.tsx [app-client] (ecmascript)": (({ r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, g: global, __dirname, k: __turbopack_refresh__ }) => (() => {
"use strict";

__turbopack_esm__({
    "default": ()=>MascotEyes
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$dom$2f$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/framer-motion/dist/es/render/dom/motion.mjs [app-client] (ecmascript)");
"__TURBOPACK__ecmascript__hoisting__location__";
;
var _s = __turbopack_refresh__.signature();
"use client";
;
;
function MascotEyes({ targetX, targetY, mascotRect, eyeColor = "#ffffff", pupilColor = "#1a1a1a", size = 18, spread = 24, mood = "idle" }) {
    _s();
    const [blink, setBlink] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        let id;
        function loop() {
            const t = 2200 + Math.random() * 2800;
            id = setTimeout(()=>{
                setBlink(true);
                setTimeout(()=>setBlink(false), 120);
                loop();
            }, t);
        }
        loop();
        return ()=>clearTimeout(id);
    }, []);
    if (!mascotRect) return null;
    const cx = mascotRect.left + mascotRect.width / 2;
    const cy = mascotRect.top + mascotRect.height / 2;
    const dx = targetX - cx;
    const dy = targetY - cy;
    const len = Math.hypot(dx, dy) || 1;
    const maxShift = size * 0.35;
    const lookX = dx / len * maxShift;
    const lookY = dy / len * maxShift;
    const eyeScaleY = blink || mood === "hide" ? 0.1 : 1;
    const pupilSize = size * 0.6;
    const highlightSize = pupilSize * 0.35;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "absolute inset-0 pointer-events-none flex items-center justify-center",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$dom$2f$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                className: "absolute",
                style: {
                    width: size,
                    height: size,
                    borderRadius: "50%",
                    backgroundColor: eyeColor,
                    boxShadow: `0 0 0 2.5px ${pupilColor}30, inset 0 2px 4px rgba(0,0,0,0.1)`,
                    left: `calc(50% - ${spread}px)`,
                    top: "50%",
                    transform: "translate(-50%, -50%)"
                },
                animate: {
                    scaleY: eyeScaleY
                },
                transition: {
                    duration: 0.1
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute",
                        style: {
                            width: size * 0.9,
                            height: size * 0.9,
                            borderRadius: "50%",
                            backgroundColor: eyeColor,
                            left: "50%",
                            top: "50%",
                            transform: "translate(-50%, -50%)"
                        }
                    }, void 0, false, {
                        fileName: "[project]/components/MascotEyes.tsx",
                        lineNumber: 76,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$dom$2f$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                        className: "absolute",
                        style: {
                            width: pupilSize,
                            height: pupilSize,
                            borderRadius: "50%",
                            backgroundColor: pupilColor,
                            boxShadow: "0 1px 3px rgba(0,0,0,0.3)",
                            left: "50%",
                            top: "50%",
                            transform: "translate(-50%, -50%)"
                        },
                        animate: {
                            x: lookX,
                            y: lookY
                        },
                        transition: {
                            type: "spring",
                            stiffness: 300,
                            damping: 20
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "absolute",
                            style: {
                                width: highlightSize,
                                height: highlightSize,
                                borderRadius: "50%",
                                backgroundColor: "white",
                                opacity: 0.9,
                                left: "56%",
                                top: "42%",
                                transform: "translate(-50%, -50%)"
                            }
                        }, void 0, false, {
                            fileName: "[project]/components/MascotEyes.tsx",
                            lineNumber: 103,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/MascotEyes.tsx",
                        lineNumber: 88,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/MascotEyes.tsx",
                lineNumber: 61,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$dom$2f$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                className: "absolute",
                style: {
                    width: size,
                    height: size,
                    borderRadius: "50%",
                    backgroundColor: eyeColor,
                    boxShadow: `0 0 0 2.5px ${pupilColor}30, inset 0 2px 4px rgba(0,0,0,0.1)`,
                    left: `calc(50% + ${spread}px)`,
                    top: "50%",
                    transform: "translate(-50%, -50%)"
                },
                animate: {
                    scaleY: eyeScaleY
                },
                transition: {
                    duration: 0.1
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute",
                        style: {
                            width: size * 0.9,
                            height: size * 0.9,
                            borderRadius: "50%",
                            backgroundColor: eyeColor,
                            left: "50%",
                            top: "50%",
                            transform: "translate(-50%, -50%)"
                        }
                    }, void 0, false, {
                        fileName: "[project]/components/MascotEyes.tsx",
                        lineNumber: 135,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$dom$2f$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                        className: "absolute",
                        style: {
                            width: pupilSize,
                            height: pupilSize,
                            borderRadius: "50%",
                            backgroundColor: pupilColor,
                            boxShadow: "0 1px 3px rgba(0,0,0,0.3)",
                            left: "50%",
                            top: "50%",
                            transform: "translate(-50%, -50%)"
                        },
                        animate: {
                            x: lookX,
                            y: lookY
                        },
                        transition: {
                            type: "spring",
                            stiffness: 300,
                            damping: 20
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "absolute",
                            style: {
                                width: highlightSize,
                                height: highlightSize,
                                borderRadius: "50%",
                                backgroundColor: "white",
                                opacity: 0.9,
                                left: "56%",
                                top: "42%",
                                transform: "translate(-50%, -50%)"
                            }
                        }, void 0, false, {
                            fileName: "[project]/components/MascotEyes.tsx",
                            lineNumber: 162,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/MascotEyes.tsx",
                        lineNumber: 147,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/MascotEyes.tsx",
                lineNumber: 120,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/MascotEyes.tsx",
        lineNumber: 59,
        columnNumber: 5
    }, this);
}
_s(MascotEyes, "DK8Zv1FLd4VHuGVyD6ryLFgv9+o=");
_c = MascotEyes;
var _c;
__turbopack_refresh__.register(_c, "MascotEyes");

})()),
"[project]/components/MascotParticles.tsx [app-client] (ecmascript)": (({ r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, g: global, __dirname, k: __turbopack_refresh__ }) => (() => {
"use strict";

__turbopack_esm__({
    "default": ()=>MascotParticles
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$dom$2f$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/framer-motion/dist/es/render/dom/motion.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-client] (ecmascript)");
"__TURBOPACK__ecmascript__hoisting__location__";
;
var _s = __turbopack_refresh__.signature();
"use client";
;
;
function MascotParticles({ mood, trigger }) {
    _s();
    const [particles, setParticles] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (trigger === 0) return;
        const type = mood === "success" || mood === "smile" ? Math.random() > 0.5 ? "heart" : "sparkle" : mood === "error" ? "sweat" : mood === "curious" ? "question" : null;
        if (!type) return;
        const count = type === "sparkle" ? 6 : type === "heart" ? 3 : 2;
        const newParticles = [];
        for(let i = 0; i < count; i++){
            newParticles.push({
                id: Date.now() + i,
                x: (Math.random() - 0.5) * 60,
                y: (Math.random() - 0.5) * 40,
                type
            });
        }
        setParticles(newParticles);
        const timer = setTimeout(()=>setParticles([]), 1200);
        return ()=>clearTimeout(timer);
    }, [
        trigger,
        mood
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "absolute inset-0 pointer-events-none overflow-visible",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
            children: particles.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$dom$2f$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                    className: "absolute",
                    initial: {
                        x: 0,
                        y: 0,
                        scale: 0,
                        opacity: 0
                    },
                    animate: {
                        x: p.x,
                        y: p.y - 40,
                        scale: [
                            0,
                            1.2,
                            1
                        ],
                        opacity: [
                            0,
                            1,
                            0
                        ],
                        rotate: p.type === "sparkle" ? [
                            0,
                            180
                        ] : 0
                    },
                    exit: {
                        opacity: 0,
                        scale: 0
                    },
                    transition: {
                        duration: 1,
                        ease: "easeOut"
                    },
                    style: {
                        left: "50%",
                        top: "30%",
                        fontSize: p.type === "sparkle" ? "14px" : "20px"
                    },
                    children: [
                        p.type === "heart" && "💖",
                        p.type === "sparkle" && "✨",
                        p.type === "sweat" && "💧",
                        p.type === "question" && "❓"
                    ]
                }, p.id, true, {
                    fileName: "[project]/components/MascotParticles.tsx",
                    lineNumber: 55,
                    columnNumber: 11
                }, this))
        }, void 0, false, {
            fileName: "[project]/components/MascotParticles.tsx",
            lineNumber: 53,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/MascotParticles.tsx",
        lineNumber: 52,
        columnNumber: 5
    }, this);
}
_s(MascotParticles, "n2oV9J0JxRF0n1eg4nXLNJcP/RY=");
_c = MascotParticles;
var _c;
__turbopack_refresh__.register(_c, "MascotParticles");

})()),
"[project]/components/LottiePuppy.tsx [app-client] (ecmascript)": (({ r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, g: global, __dirname, k: __turbopack_refresh__ }) => (() => {
"use strict";

__turbopack_esm__({
    "default": ()=>LottiePuppy
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$dom$2f$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/framer-motion/dist/es/render/dom/motion.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lottie$2d$react$2f$build$2f$index$2e$umd$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/lottie-react/build/index.umd.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$assets$2f$lottie$2f$cute$2f$fox$2e$json__$28$json$29$__ = __turbopack_import__("[project]/assets/lottie/cute/fox.json (json)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$BlobAssistant$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/components/BlobAssistant.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$MascotEyes$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/components/MascotEyes.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$MascotParticles$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/components/MascotParticles.tsx [app-client] (ecmascript)");
"__TURBOPACK__ecmascript__hoisting__location__";
;
var _s = __turbopack_refresh__.signature();
"use client";
;
;
;
;
;
;
;
function LottiePuppy({ className = "", positionClassName }) {
    _s();
    const { pointer, mood, hoverTarget } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$BlobAssistant$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useBlob"])();
    const lottieRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const wrapRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [vw, setVw] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [vh, setVh] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [markers, setMarkers] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    const lastSeg = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])("");
    const [mascotRect, setMascotRect] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])();
    const [particleTrigger, setParticleTrigger] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [idleVariety, setIdleVariety] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const onResize = ()=>{
            setVw(window.innerWidth);
            setVh(window.innerHeight);
            if (wrapRef.current) setMascotRect(wrapRef.current.getBoundingClientRect());
        };
        onResize();
        window.addEventListener("resize", onResize);
        return ()=>window.removeEventListener("resize", onResize);
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const onScroll = ()=>{
            if (wrapRef.current) setMascotRect(wrapRef.current.getBoundingClientRect());
        };
        window.addEventListener("scroll", onScroll, {
            passive: true
        });
        return ()=>window.removeEventListener("scroll", onScroll);
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        function build() {
            const item = lottieRef.current?.animationItem;
            if (!item) return;
            const mk = item.markers || [];
            const raw = {};
            for(let i = 0; i < mk.length; i++){
                const cur = mk[i];
                const next = mk[i + 1];
                if (cur && typeof cur.tm === "number") {
                    const start = cur.tm;
                    const end = next && typeof next.tm === "number" ? next.tm - 1 : item.getDuration(true);
                    const key = String(cur.cm || cur.name || `m${i}`);
                    raw[key] = [
                        start,
                        end
                    ];
                }
            }
            const norm = Object.fromEntries(Object.entries(raw).map(([k, v])=>[
                    k.toLowerCase(),
                    v
                ]));
            const pick = (...names)=>names.map((n)=>n.toLowerCase()).find((n)=>norm[n]);
            const map = {};
            const idle = pick("idle", "loop", "idle_loop", "breath", "blink");
            if (idle) map.idle = norm[idle];
            const smile = pick("smile", "happy", "joy", "grin", "smiling");
            if (smile) map.smile = norm[smile];
            const hide = pick("hide", "shy", "squint", "cover", "duck", "peek");
            if (hide) map.hide = norm[hide];
            const error = pick("error", "sad", "frown", "angry", "nope", "oops");
            if (error) map.error = norm[error];
            const look = pick("look", "glance", "peek");
            if (look) map.look = norm[look];
            const lookl = pick("lookl", "look_l", "lookleft", "look left", "left");
            if (lookl) map.lookL = norm[lookl];
            const lookr = pick("lookr", "look_r", "lookright", "look right", "right");
            if (lookr) map.lookR = norm[lookr];
            const looku = pick("looku", "look_u", "lookup", "look up", "up");
            if (looku) map.lookU = norm[looku];
            const lookd = pick("lookd", "look_d", "lookdown", "look down", "down");
            if (lookd) map.lookD = norm[lookd];
            // Heuristic fallback segmentation
            const total = Math.floor(item.getDuration(true) || 0);
            if (total > 0) {
                const seg = (a, b)=>[
                        Math.floor(total * a),
                        Math.floor(total * b)
                    ];
                const ensure = (k, v)=>{
                    if (!map[k]) map[k] = v;
                };
                ensure("idle", seg(0.0, 0.25));
                ensure("lookL", seg(0.25, 0.30));
                ensure("lookR", seg(0.30, 0.35));
                ensure("lookU", seg(0.35, 0.40));
                ensure("lookD", seg(0.40, 0.45));
                ensure("look", seg(0.25, 0.35));
                ensure("smile", seg(0.45, 0.60));
                ensure("hide", seg(0.60, 0.75));
                ensure("error", seg(0.75, 0.90));
            }
            if (Object.keys(map).length === 0) {
                console.warn("LottiePuppy: No markers detected. Available:", Object.keys(raw));
            } else {
                console.info("LottiePuppy markers:", Object.keys(map));
            }
            setMarkers(map);
        }
        build();
        const item = lottieRef.current?.animationItem;
        if (item) {
            item.addEventListener("DOMLoaded", build);
            item.addEventListener("data_ready", build);
            return ()=>{
                item.removeEventListener("DOMLoaded", build);
                item.removeEventListener("data_ready", build);
            };
        }
    }, []);
    function play(name) {
        const seg = markers[name];
        const item = lottieRef.current?.animationItem;
        if (!item) return;
        if (seg) {
            item.loop = name === "idle";
            item.playSegments(seg, true);
            lastSeg.current = name;
        } else {
            item.loop = true;
            if (item.isPaused) item.play();
            lastSeg.current = "idle";
        }
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (mood === "success" || mood === "smile") {
            play("smile");
            setParticleTrigger(Date.now());
        } else if (mood === "curious" || mood === "looking") {
            play("look");
        } else if (mood === "hide") {
            play("hide");
        } else if (mood === "error") {
            play("error");
            setParticleTrigger(Date.now());
        } else {
            play("idle");
        }
    }, [
        mood,
        markers
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (mood !== "idle") return;
        const timer = setTimeout(()=>{
            setIdleVariety(Math.random());
        }, 4000 + Math.random() * 6000);
        return ()=>clearTimeout(timer);
    }, [
        mood,
        idleVariety
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const item = lottieRef.current?.animationItem;
        if (!item) return;
        function onComplete() {
            if (mood === "idle") play("idle");
        }
        item.addEventListener("complete", onComplete);
        return ()=>item.removeEventListener("complete", onComplete);
    }, [
        mood,
        markers
    ]);
    // Directional look
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!(mood === "curious" || mood === "looking")) return;
        const item = lottieRef.current?.animationItem;
        if (!item) return;
        const el = wrapRef.current;
        const r = el?.getBoundingClientRect();
        if (!r) return;
        const tx = hoverTarget ? hoverTarget.x : pointer.x * vw;
        const ty = hoverTarget ? hoverTarget.y : pointer.y * vh;
        const dx = tx - (r.left + r.width / 2);
        const dy = ty - (r.top + r.height / 2);
        let dir = "";
        if (Math.abs(dx) > Math.abs(dy)) dir = dx > 0 ? "R" : "L";
        else dir = dy > 0 ? "D" : "U";
        const candidates = [
            `look${dir}`,
            "look",
            dir.toLowerCase()
        ];
        const name = candidates.find((c)=>markers[c]);
        if (name && lastSeg.current !== name) play(name);
    }, [
        pointer.x,
        pointer.y,
        hoverTarget,
        mood,
        markers,
        vw,
        vh
    ]);
    const tilt = (pointer.x - 0.5) * 3;
    const scaleBase = mood === "success" || mood === "smile" ? 1.05 : mood === "hide" ? 0.96 : 1;
    const opacity = mood === "hide" ? 0.9 : 1;
    // Markerless fallback effects
    function fallbackAnim() {
        const has = (k)=>!!markers[k];
        let x = 0;
        let scale = scaleBase;
        let extraFilter = "";
        if ((mood === "curious" || mood === "looking") && !has("look") && !has("lookL") && !has("lookR") && !has("lookU") && !has("lookD")) {
            const r = wrapRef.current?.getBoundingClientRect();
            if (r) {
                const tx = hoverTarget ? hoverTarget.x : pointer.x * vw;
                const dx = tx - (r.left + r.width / 2);
                x = Math.max(-8, Math.min(8, dx * 0.05));
            }
        }
        if ((mood === "success" || mood === "smile") && !has("smile")) {
            scale = [
                scaleBase,
                scaleBase * 1.08,
                scaleBase
            ];
        }
        if (mood === "error" && !has("error")) {
            x = [
                0,
                -8,
                8,
                -6,
                6,
                0
            ];
        }
        if (mood === "hide" && !has("hide")) {
            extraFilter = " blur(2px) saturate(0.85)";
        }
        return {
            x,
            scale,
            extraFilter
        };
    }
    const fb = fallbackAnim();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$dom$2f$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
        ref: wrapRef,
        "aria-hidden": true,
        className: `pointer-events-none ${positionClassName ?? "absolute left-3 md:left-10 top-[42%] -translate-y-1/2"} w-36 md:w-56 ${className}`,
        animate: {
            y: [
                0,
                -8,
                0
            ],
            rotate: tilt,
            scale: fb.scale,
            opacity,
            x: fb.x
        },
        transition: {
            y: {
                duration: 7,
                repeat: Infinity,
                ease: "easeInOut"
            },
            scale: Array.isArray(fb.scale) ? {
                duration: 0.45
            } : undefined,
            x: Array.isArray(fb.x) ? {
                duration: 0.45
            } : undefined
        },
        style: {
            filter: `drop-shadow(0 8px 24px rgba(255,255,255,0.25))${fb.extraFilter}`
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lottie$2d$react$2f$build$2f$index$2e$umd$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                lottieRef: lottieRef,
                animationData: __TURBOPACK__imported__module__$5b$project$5d2f$assets$2f$lottie$2f$cute$2f$fox$2e$json__$28$json$29$__["default"],
                loop: false,
                autoplay: false
            }, void 0, false, {
                fileName: "[project]/components/LottiePuppy.tsx",
                lineNumber: 218,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$MascotEyes$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                targetX: hoverTarget ? hoverTarget.x : pointer.x * vw,
                targetY: hoverTarget ? hoverTarget.y : pointer.y * vh,
                mascotRect: mascotRect,
                eyeColor: "#ffffff",
                pupilColor: "#2a2a2a",
                size: 20,
                spread: 28,
                mood: mood
            }, void 0, false, {
                fileName: "[project]/components/LottiePuppy.tsx",
                lineNumber: 219,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$MascotParticles$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                mood: mood,
                trigger: particleTrigger
            }, void 0, false, {
                fileName: "[project]/components/LottiePuppy.tsx",
                lineNumber: 229,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/LottiePuppy.tsx",
        lineNumber: 210,
        columnNumber: 5
    }, this);
}
_s(LottiePuppy, "9IWTNC+rCdOeqIEBN4CT19wHFpw=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$BlobAssistant$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useBlob"]
    ];
});
_c = LottiePuppy;
var _c;
__turbopack_refresh__.register(_c, "LottiePuppy");

})()),
}]);

//# sourceMappingURL=components_216b96._.js.map