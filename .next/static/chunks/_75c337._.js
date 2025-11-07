(globalThis.TURBOPACK = globalThis.TURBOPACK || []).push(["static/chunks/_75c337._.js", {

"[project]/assets/lottie/blob.json (json)": (() => {{

throw new Error("An error occurred while generating the chunk item [project]/assets/lottie/blob.json (json)\n\nCaused by:\n- JSON file not found: [project]/assets/lottie/blob.json (json)\n\nDebug info:\n- An error occurred while generating the chunk item [project]/assets/lottie/blob.json (json)\n- Execution of EcmascriptChunkItemContent::module_factory failed\n- Execution of <JsonChunkItem as EcmascriptChunkItem>::content failed\n- JSON file not found: [project]/assets/lottie/blob.json (json)");

}}),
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
"[project]/components/AnimatedBlob.tsx [app-client] (ecmascript)": (({ r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, g: global, __dirname, k: __turbopack_refresh__ }) => (() => {
"use strict";

__turbopack_esm__({
    "default": ()=>AnimatedBlob
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$dom$2f$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/framer-motion/dist/es/render/dom/motion.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lottie$2d$react$2f$build$2f$index$2e$umd$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/lottie-react/build/index.umd.js [app-client] (ecmascript)");
(()=>{
    const e = new Error("Cannot find module '@/assets/lottie/blob.json'");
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
;
function AnimatedBlob({ className = "" }) {
    _s();
    const { mood, pointer } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$BlobAssistant$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useBlob"])();
    const amp = mood === "idle" ? 10 : mood === "hide" ? 6 : 12;
    const dur = mood === "idle" ? 6 : mood === "hide" ? 7 : 5.5;
    const scale = mood === "success" || mood === "smile" ? 1.06 : mood === "hide" ? 0.92 : 1;
    const opacity = mood === "hide" ? 0.7 : 1;
    const swayX = mood === "looking" || mood === "curious" ? (pointer.x - 0.5) * 8 : 0;
    const glow = mood === "success" || mood === "smile" ? 0.5 : 0.35;
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [vw, setVw] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [vh, setVh] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const onResize = ()=>{
            setVw(window.innerWidth);
            setVh(window.innerHeight);
        };
        onResize();
        window.addEventListener("resize", onResize);
        return ()=>window.removeEventListener("resize", onResize);
    }, []);
    const rect = ref.current?.getBoundingClientRect();
    const size = rect?.width ?? 160;
    const eyeSpread = size * 0.22;
    const eyeSize = Math.max(12, size * 0.12);
    const pupilSize = Math.max(8, eyeSize * 0.55);
    const eyeY = -size * 0.02;
    const [blink, setBlink] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        let id;
        function loop() {
            const t = 2200 + Math.random() * 2400;
            id = setTimeout(()=>{
                setBlink(true);
                setTimeout(()=>setBlink(false), 120);
                loop();
            }, t);
        }
        loop();
        return ()=>clearTimeout(id);
    }, []);
    const px = pointer.x * vw;
    const py = pointer.y * vh;
    const cx = (rect?.left ?? 0) + (rect?.width ?? 0) / 2;
    const cy = (rect?.top ?? 0) + (rect?.height ?? 0) / 2;
    const dx = px - cx;
    const dy = py - cy;
    const len = Math.hypot(dx, dy) || 1;
    const maxShift = Math.max(6, size * 0.04);
    const nxLook = dx / len * maxShift;
    const nyLook = dy / len * maxShift;
    const mouthColor = "#23324d";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$dom$2f$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
        "aria-hidden": true,
        className: `pointer-events-none absolute bottom-6 right-4 md:bottom-12 md:right-12 w-28 md:w-40 ${className}`,
        style: {
            filter: `drop-shadow(0 8px 24px rgba(59,130,246,${glow}))`
        },
        animate: {
            y: [
                0,
                -amp,
                0
            ],
            x: swayX,
            scale,
            opacity
        },
        transition: {
            y: {
                duration: dur,
                repeat: Infinity,
                ease: "easeInOut"
            },
            x: {
                type: "spring",
                stiffness: 80,
                damping: 14
            },
            scale: {
                type: "spring",
                stiffness: 200,
                damping: 16
            }
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            ref: ref,
            className: "relative",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lottie$2d$react$2f$build$2f$index$2e$umd$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    animationData: blobAnimation,
                    loop: true,
                    className: "relative z-10"
                }, void 0, false, {
                    fileName: "[project]/components/AnimatedBlob.tsx",
                    lineNumber: 67,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                    className: "absolute inset-0 z-0",
                    viewBox: "0 0 200 200",
                    preserveAspectRatio: "xMidYMid meet",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("defs", {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("radialGradient", {
                                id: "blobGrad",
                                cx: "35%",
                                cy: "30%",
                                r: "85%",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                        offset: "0%",
                                        stopColor: "#cfe9ff"
                                    }, void 0, false, {
                                        fileName: "[project]/components/AnimatedBlob.tsx",
                                        lineNumber: 71,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                        offset: "55%",
                                        stopColor: "#8ec5ff"
                                    }, void 0, false, {
                                        fileName: "[project]/components/AnimatedBlob.tsx",
                                        lineNumber: 72,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                        offset: "100%",
                                        stopColor: "#5aa9ff"
                                    }, void 0, false, {
                                        fileName: "[project]/components/AnimatedBlob.tsx",
                                        lineNumber: 73,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/AnimatedBlob.tsx",
                                lineNumber: 70,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/AnimatedBlob.tsx",
                            lineNumber: 69,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                            cx: "100",
                            cy: "104",
                            r: "78",
                            fill: "url(#blobGrad)"
                        }, void 0, false, {
                            fileName: "[project]/components/AnimatedBlob.tsx",
                            lineNumber: 76,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/AnimatedBlob.tsx",
                    lineNumber: 68,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$dom$2f$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                            style: {
                                position: "absolute",
                                width: eyeSize,
                                height: eyeSize,
                                left: -eyeSpread,
                                top: eyeY,
                                transform: "translate(-50%,-50%)",
                                borderRadius: 9999,
                                background: "white",
                                boxShadow: `0 0 0 ${Math.max(2, eyeSize * 0.06)}px rgba(20,32,60,0.65)`
                            },
                            animate: {
                                scaleY: blink || mood === "hide" ? 0.1 : 1
                            },
                            transition: {
                                duration: 0.1
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        position: "absolute",
                                        width: eyeSize * 0.82,
                                        height: eyeSize * 0.82,
                                        left: "50%",
                                        top: "50%",
                                        transform: "translate(-50%,-50%)",
                                        borderRadius: 9999,
                                        background: `radial-gradient(circle at 40% 35%, #ffffff 0%, #cfe9ff 35%, #5aa9ff 80%)`
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/components/AnimatedBlob.tsx",
                                    lineNumber: 80,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        position: "absolute",
                                        width: pupilSize,
                                        height: pupilSize,
                                        left: "50%",
                                        top: "50%",
                                        transform: `translate(-50%,-50%) translate(${nxLook}px, ${nyLook}px)`,
                                        borderRadius: 9999,
                                        background: "black"
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/components/AnimatedBlob.tsx",
                                    lineNumber: 81,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        position: "absolute",
                                        width: pupilSize * 0.36,
                                        height: pupilSize * 0.36,
                                        left: "56%",
                                        top: "42%",
                                        transform: "translate(-50%,-50%)",
                                        borderRadius: 9999,
                                        background: "white",
                                        opacity: 0.9
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/components/AnimatedBlob.tsx",
                                    lineNumber: 82,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/AnimatedBlob.tsx",
                            lineNumber: 79,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$dom$2f$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                            style: {
                                position: "absolute",
                                width: eyeSize,
                                height: eyeSize,
                                left: eyeSpread,
                                top: eyeY,
                                transform: "translate(-50%,-50%)",
                                borderRadius: 9999,
                                background: "white",
                                boxShadow: `0 0 0 ${Math.max(2, eyeSize * 0.06)}px rgba(20,32,60,0.65)`
                            },
                            animate: {
                                scaleY: blink || mood === "hide" ? 0.1 : 1
                            },
                            transition: {
                                duration: 0.1
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        position: "absolute",
                                        width: eyeSize * 0.82,
                                        height: eyeSize * 0.82,
                                        left: "50%",
                                        top: "50%",
                                        transform: "translate(-50%,-50%)",
                                        borderRadius: 9999,
                                        background: `radial-gradient(circle at 40% 35%, #ffffff 0%, #cfe9ff 35%, #5aa9ff 80%)`
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/components/AnimatedBlob.tsx",
                                    lineNumber: 85,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        position: "absolute",
                                        width: pupilSize,
                                        height: pupilSize,
                                        left: "50%",
                                        top: "50%",
                                        transform: `translate(-50%,-50%) translate(${nxLook}px, ${nyLook}px)`,
                                        borderRadius: 9999,
                                        background: "black"
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/components/AnimatedBlob.tsx",
                                    lineNumber: 86,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        position: "absolute",
                                        width: pupilSize * 0.36,
                                        height: pupilSize * 0.36,
                                        left: "56%",
                                        top: "42%",
                                        transform: "translate(-50%,-50%)",
                                        borderRadius: 9999,
                                        background: "white",
                                        opacity: 0.9
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/components/AnimatedBlob.tsx",
                                    lineNumber: 87,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/AnimatedBlob.tsx",
                            lineNumber: 84,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                            width: Math.max(48, size * 0.4),
                            height: Math.max(44, size * 0.3),
                            viewBox: "0 0 120 80",
                            style: {
                                position: "absolute",
                                left: "50%",
                                top: eyeY + eyeSize * 1.02,
                                transform: "translate(-50%,-50%)"
                            },
                            children: mood === "curious" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                cx: 60,
                                cy: 45,
                                r: 14,
                                fill: "none",
                                stroke: mouthColor,
                                strokeWidth: 2
                            }, void 0, false, {
                                fileName: "[project]/components/AnimatedBlob.tsx",
                                lineNumber: 91,
                                columnNumber: 15
                            }, this) : mood === "success" || mood === "smile" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        d: "M30,30 Q60,15 90,30 Q90,60 60,60 Q30,60 30,30 Z",
                                        fill: "#e25577",
                                        stroke: mouthColor,
                                        strokeWidth: 2
                                    }, void 0, false, {
                                        fileName: "[project]/components/AnimatedBlob.tsx",
                                        lineNumber: 94,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ellipse", {
                                        cx: 60,
                                        cy: 52,
                                        rx: 16,
                                        ry: 8,
                                        fill: "#ffa0b5"
                                    }, void 0, false, {
                                        fileName: "[project]/components/AnimatedBlob.tsx",
                                        lineNumber: 95,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/AnimatedBlob.tsx",
                                lineNumber: 93,
                                columnNumber: 15
                            }, this) : mood === "error" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M20 50 Q60 36 100 50",
                                fill: "transparent",
                                stroke: mouthColor,
                                strokeWidth: 2,
                                strokeLinecap: "round"
                            }, void 0, false, {
                                fileName: "[project]/components/AnimatedBlob.tsx",
                                lineNumber: 98,
                                columnNumber: 15
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M20 40 Q60 26 100 40",
                                fill: "transparent",
                                stroke: mouthColor,
                                strokeWidth: 2,
                                strokeLinecap: "round"
                            }, void 0, false, {
                                fileName: "[project]/components/AnimatedBlob.tsx",
                                lineNumber: 100,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/AnimatedBlob.tsx",
                            lineNumber: 89,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/AnimatedBlob.tsx",
                    lineNumber: 78,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/AnimatedBlob.tsx",
            lineNumber: 66,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/AnimatedBlob.tsx",
        lineNumber: 55,
        columnNumber: 5
    }, this);
}
_s(AnimatedBlob, "IZjfYhCqqtvLCgCqUFXW+fkQS9U=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$BlobAssistant$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useBlob"]
    ];
});
_c = AnimatedBlob;
var _c;
__turbopack_refresh__.register(_c, "AnimatedBlob");

})()),
}]);

//# sourceMappingURL=_75c337._.js.map