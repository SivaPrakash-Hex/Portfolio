(globalThis.TURBOPACK = globalThis.TURBOPACK || []).push(["static/chunks/components_e0deb3._.js", {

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
"[project]/components/LottiePanda.tsx [app-client] (ecmascript)": (({ r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, g: global, __dirname, k: __turbopack_refresh__ }) => (() => {
"use strict";

__turbopack_esm__({
    "default": ()=>LottiePanda
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$dom$2f$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/framer-motion/dist/es/render/dom/motion.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lottie$2d$react$2f$build$2f$index$2e$umd$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/lottie-react/build/index.umd.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$assets$2f$lottie$2f$cute$2f$panda$2e$json__$28$json$29$__ = __turbopack_import__("[project]/assets/lottie/cute/panda.json (json)");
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
function LottiePanda({ className = "", positionClassName }) {
    _s();
    const { pointer, mood, hoverTarget } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$BlobAssistant$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useBlob"])();
    const lottieRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const wrapRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [vw, setVw] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [vh, setVh] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [markers, setMarkers] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    const lastSeg = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])("");
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const onResize = ()=>{
            setVw(window.innerWidth);
            setVh(window.innerHeight);
        };
        onResize();
        window.addEventListener("resize", onResize);
        return ()=>window.removeEventListener("resize", onResize);
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const item = lottieRef.current?.animationItem;
        if (!item) return;
        const mk = item.markers || [];
        const map = {};
        for(let i = 0; i < mk.length; i++){
            const cur = mk[i];
            const next = mk[i + 1];
            if (cur && typeof cur.tm === "number") {
                const start = cur.tm;
                const end = next && typeof next.tm === "number" ? next.tm - 1 : item.getDuration(true);
                map[String(cur.cm || cur.name || `m${i}`)] = [
                    start,
                    end
                ];
            }
        }
        setMarkers(map);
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
        if (mood === "success" || mood === "smile") play("smile");
        else if (mood === "curious" || mood === "looking") play("look");
        else if (mood === "hide") play("hide");
        else if (mood === "error") play("error");
        else play("idle");
    }, [
        mood,
        markers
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
    const tilt = (pointer.x - 0.5) * 2.5;
    const scale = mood === "success" || mood === "smile" ? 1.05 : mood === "hide" ? 0.96 : 1;
    const opacity = mood === "hide" ? 0.9 : 1;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$dom$2f$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
        ref: wrapRef,
        "aria-hidden": true,
        className: `pointer-events-none ${positionClassName ?? "absolute right-6 bottom-8"} w-32 md:w-48 ${className}`,
        animate: {
            y: [
                0,
                -8,
                0
            ],
            rotate: tilt,
            scale,
            opacity
        },
        transition: {
            y: {
                duration: 7,
                repeat: Infinity,
                ease: "easeInOut"
            }
        },
        style: {
            filter: "drop-shadow(0 8px 24px rgba(0,0,0,0.25))"
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lottie$2d$react$2f$build$2f$index$2e$umd$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            lottieRef: lottieRef,
            animationData: __TURBOPACK__imported__module__$5b$project$5d2f$assets$2f$lottie$2f$cute$2f$panda$2e$json__$28$json$29$__["default"],
            loop: false,
            autoplay: false
        }, void 0, false, {
            fileName: "[project]/components/LottiePanda.tsx",
            lineNumber: 106,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/LottiePanda.tsx",
        lineNumber: 98,
        columnNumber: 5
    }, this);
}
_s(LottiePanda, "pWW1Nkf/PXhUJMuYugOqJyWH3Xc=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$BlobAssistant$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useBlob"]
    ];
});
_c = LottiePanda;
var _c;
__turbopack_refresh__.register(_c, "LottiePanda");

})()),
}]);

//# sourceMappingURL=components_e0deb3._.js.map