"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [1372],
  {
    51389: function (e, t, r) {
      function n() {
        return (
          (null === r.g || void 0 === r.g ? void 0 : r.g.crypto) ||
          (null === r.g || void 0 === r.g ? void 0 : r.g.msCrypto) ||
          {}
        );
      }
      function i() {
        let e = n();
        return e.subtle || e.webkitSubtle;
      }
      Object.defineProperty(t, "__esModule", { value: !0 }),
        (t.isBrowserCryptoAvailable =
          t.getSubtleCrypto =
          t.getBrowerCrypto =
            void 0),
        (t.getBrowerCrypto = n),
        (t.getSubtleCrypto = i),
        (t.isBrowserCryptoAvailable = function () {
          return !!n() && !!i();
        });
    },
    23566: function (e, t, r) {
      var n = r(58474);
      function i() {
        return (
          "undefined" == typeof document &&
          "undefined" != typeof navigator &&
          "ReactNative" === navigator.product
        );
      }
      function o() {
        return (
          void 0 !== n && void 0 !== n.versions && void 0 !== n.versions.node
        );
      }
      Object.defineProperty(t, "__esModule", { value: !0 }),
        (t.isBrowser = t.isNode = t.isReactNative = void 0),
        (t.isReactNative = i),
        (t.isNode = o),
        (t.isBrowser = function () {
          return !i() && !o();
        });
    },
    4455: function (e, t, r) {
      Object.defineProperty(t, "__esModule", { value: !0 });
      let n = r(44927);
      n.__exportStar(r(51389), t), n.__exportStar(r(23566), t);
    },
    61721: function (e, t, r) {
      r.d(t, {
        q: function () {
          return n;
        },
      });
      class n {}
    },
    77436: function (e, t, r) {
      r.d(t, {
        CA: function () {
          return i;
        },
        JV: function () {
          return a;
        },
        O4: function () {
          return n;
        },
        dQ: function () {
          return o;
        },
        xK: function () {
          return u;
        },
      });
      let n = "INTERNAL_ERROR",
        i = "SERVER_ERROR",
        o = [-32700, -32600, -32601, -32602, -32603],
        u = {
          PARSE_ERROR: { code: -32700, message: "Parse error" },
          INVALID_REQUEST: { code: -32600, message: "Invalid Request" },
          METHOD_NOT_FOUND: { code: -32601, message: "Method not found" },
          INVALID_PARAMS: { code: -32602, message: "Invalid params" },
          [n]: { code: -32603, message: "Internal error" },
          [i]: { code: -32e3, message: "Server error" },
        },
        a = i;
    },
    77137: function (e, t, r) {
      var n = r(4455);
      r.o(n, "IJsonRpcProvider") &&
        r.d(t, {
          IJsonRpcProvider: function () {
            return n.IJsonRpcProvider;
          },
        }),
        r.o(n, "formatJsonRpcError") &&
          r.d(t, {
            formatJsonRpcError: function () {
              return n.formatJsonRpcError;
            },
          }),
        r.o(n, "formatJsonRpcRequest") &&
          r.d(t, {
            formatJsonRpcRequest: function () {
              return n.formatJsonRpcRequest;
            },
          }),
        r.o(n, "formatJsonRpcResult") &&
          r.d(t, {
            formatJsonRpcResult: function () {
              return n.formatJsonRpcResult;
            },
          }),
        r.o(n, "getBigIntRpcId") &&
          r.d(t, {
            getBigIntRpcId: function () {
              return n.getBigIntRpcId;
            },
          }),
        r.o(n, "isHttpUrl") &&
          r.d(t, {
            isHttpUrl: function () {
              return n.isHttpUrl;
            },
          }),
        r.o(n, "isJsonRpcError") &&
          r.d(t, {
            isJsonRpcError: function () {
              return n.isJsonRpcError;
            },
          }),
        r.o(n, "isJsonRpcRequest") &&
          r.d(t, {
            isJsonRpcRequest: function () {
              return n.isJsonRpcRequest;
            },
          }),
        r.o(n, "isJsonRpcResponse") &&
          r.d(t, {
            isJsonRpcResponse: function () {
              return n.isJsonRpcResponse;
            },
          }),
        r.o(n, "isJsonRpcResult") &&
          r.d(t, {
            isJsonRpcResult: function () {
              return n.isJsonRpcResult;
            },
          }),
        r.o(n, "isLocalhostUrl") &&
          r.d(t, {
            isLocalhostUrl: function () {
              return n.isLocalhostUrl;
            },
          }),
        r.o(n, "isReactNative") &&
          r.d(t, {
            isReactNative: function () {
              return n.isReactNative;
            },
          }),
        r.o(n, "isWsUrl") &&
          r.d(t, {
            isWsUrl: function () {
              return n.isWsUrl;
            },
          }),
        r.o(n, "payloadId") &&
          r.d(t, {
            payloadId: function () {
              return n.payloadId;
            },
          });
    },
    936: function (e, t, r) {
      r.d(t, {
        CX: function () {
          return a;
        },
        L2: function () {
          return u;
        },
        by: function () {
          return o;
        },
        i5: function () {
          return i;
        },
      });
      var n = r(77436);
      function i(e) {
        return n.dQ.includes(e);
      }
      function o(e) {
        return Object.keys(n.xK).includes(e) ? n.xK[e] : n.xK[n.JV];
      }
      function u(e) {
        return Object.values(n.xK).find((t) => t.code === e) || n.xK[n.JV];
      }
      function a(e, t, r) {
        return e.message.includes("getaddrinfo ENOTFOUND") ||
          e.message.includes("connect ECONNREFUSED")
          ? Error("Unavailable ".concat(r, " RPC url at ").concat(t))
          : e;
      }
    },
    64496: function (e, t, r) {
      r.d(t, {
        CS: function () {
          return u;
        },
        RI: function () {
          return l;
        },
        o0: function () {
          return o;
        },
        sT: function () {
          return a;
        },
        tm: function () {
          return s;
        },
      });
      var n = r(936),
        i = r(77436);
      function o() {
        let e =
          arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 3;
        return (
          Date.now() * Math.pow(10, e) +
          Math.floor(Math.random() * Math.pow(10, e))
        );
      }
      function u() {
        let e =
          arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 6;
        return BigInt(o(e));
      }
      function a(e, t, r) {
        return { id: r || o(), jsonrpc: "2.0", method: e, params: t };
      }
      function s(e, t) {
        return { id: e, jsonrpc: "2.0", result: t };
      }
      function l(e, t, r) {
        var o;
        return {
          id: e,
          jsonrpc: "2.0",
          error:
            void 0 === (o = t)
              ? (0, n.by)(i.O4)
              : ("string" == typeof o &&
                  (o = Object.assign(Object.assign({}, (0, n.by)(i.CA)), {
                    message: o,
                  })),
                void 0 !== r && (o.data = r),
                (0, n.i5)(o.code) && (o = (0, n.L2)(o.code)),
                o),
        };
      }
    },
    59311: function (e, t, r) {
      r.d(t, {
        IJsonRpcProvider: function () {
          return u.x0;
        },
        formatJsonRpcError: function () {
          return o.RI;
        },
        formatJsonRpcRequest: function () {
          return o.sT;
        },
        formatJsonRpcResult: function () {
          return o.tm;
        },
        getBigIntRpcId: function () {
          return o.CS;
        },
        isHttpUrl: function () {
          return a.jK;
        },
        isJsonRpcError: function () {
          return s.jg;
        },
        isJsonRpcRequest: function () {
          return s.DW;
        },
        isJsonRpcResponse: function () {
          return s.u;
        },
        isJsonRpcResult: function () {
          return s.k4;
        },
        isLocalhostUrl: function () {
          return a.JF;
        },
        isWsUrl: function () {
          return a.UZ;
        },
        parseConnectionError: function () {
          return n.CX;
        },
        payloadId: function () {
          return o.o0;
        },
      }),
        r(77436);
      var n = r(936),
        i = r(77137);
      r.o(i, "IJsonRpcProvider") &&
        r.d(t, {
          IJsonRpcProvider: function () {
            return i.IJsonRpcProvider;
          },
        }),
        r.o(i, "formatJsonRpcError") &&
          r.d(t, {
            formatJsonRpcError: function () {
              return i.formatJsonRpcError;
            },
          }),
        r.o(i, "formatJsonRpcRequest") &&
          r.d(t, {
            formatJsonRpcRequest: function () {
              return i.formatJsonRpcRequest;
            },
          }),
        r.o(i, "formatJsonRpcResult") &&
          r.d(t, {
            formatJsonRpcResult: function () {
              return i.formatJsonRpcResult;
            },
          }),
        r.o(i, "getBigIntRpcId") &&
          r.d(t, {
            getBigIntRpcId: function () {
              return i.getBigIntRpcId;
            },
          }),
        r.o(i, "isHttpUrl") &&
          r.d(t, {
            isHttpUrl: function () {
              return i.isHttpUrl;
            },
          }),
        r.o(i, "isJsonRpcError") &&
          r.d(t, {
            isJsonRpcError: function () {
              return i.isJsonRpcError;
            },
          }),
        r.o(i, "isJsonRpcRequest") &&
          r.d(t, {
            isJsonRpcRequest: function () {
              return i.isJsonRpcRequest;
            },
          }),
        r.o(i, "isJsonRpcResponse") &&
          r.d(t, {
            isJsonRpcResponse: function () {
              return i.isJsonRpcResponse;
            },
          }),
        r.o(i, "isJsonRpcResult") &&
          r.d(t, {
            isJsonRpcResult: function () {
              return i.isJsonRpcResult;
            },
          }),
        r.o(i, "isLocalhostUrl") &&
          r.d(t, {
            isLocalhostUrl: function () {
              return i.isLocalhostUrl;
            },
          }),
        r.o(i, "isReactNative") &&
          r.d(t, {
            isReactNative: function () {
              return i.isReactNative;
            },
          }),
        r.o(i, "isWsUrl") &&
          r.d(t, {
            isWsUrl: function () {
              return i.isWsUrl;
            },
          }),
        r.o(i, "payloadId") &&
          r.d(t, {
            payloadId: function () {
              return i.payloadId;
            },
          });
      var o = r(64496),
        u = r(79635),
        a = r(28513),
        s = r(59662);
    },
    79635: function (e, t, r) {
      r.d(t, {
        x0: function () {
          return o;
        },
      });
      class n {}
      class i extends n {
        constructor() {
          super();
        }
      }
      class o extends i {
        constructor(e) {
          super();
        }
      }
    },
    28513: function (e, t, r) {
      function n(e, t) {
        let r = (function (e) {
          let t = e.match(RegExp(/^\w+:/, "gi"));
          if (t && t.length) return t[0];
        })(e);
        return void 0 !== r && new RegExp(t).test(r);
      }
      function i(e) {
        return n(e, "^https?:");
      }
      function o(e) {
        return n(e, "^wss?:");
      }
      function u(e) {
        return RegExp("wss?://localhost(:d{2,5})?").test(e);
      }
      r.d(t, {
        JF: function () {
          return u;
        },
        UZ: function () {
          return o;
        },
        jK: function () {
          return i;
        },
      });
    },
    59662: function (e, t, r) {
      function n(e) {
        return (
          "object" == typeof e &&
          "id" in e &&
          "jsonrpc" in e &&
          "2.0" === e.jsonrpc
        );
      }
      function i(e) {
        return n(e) && "method" in e;
      }
      function o(e) {
        return n(e) && (u(e) || a(e));
      }
      function u(e) {
        return "result" in e;
      }
      function a(e) {
        return "error" in e;
      }
      r.d(t, {
        DW: function () {
          return i;
        },
        jg: function () {
          return a;
        },
        k4: function () {
          return u;
        },
        u: function () {
          return o;
        },
      });
    },
    52300: function (e, t, r) {
      let n;
      r.d(t, {
        Z: function () {
          return R;
        },
      });
      let i =
          /"(?:_|\\u0{2}5[Ff]){2}(?:p|\\u0{2}70)(?:r|\\u0{2}72)(?:o|\\u0{2}6[Ff])(?:t|\\u0{2}74)(?:o|\\u0{2}6[Ff])(?:_|\\u0{2}5[Ff]){2}"\s*:/,
        o =
          /"(?:c|\\u0063)(?:o|\\u006[Ff])(?:n|\\u006[Ee])(?:s|\\u0073)(?:t|\\u0074)(?:r|\\u0072)(?:u|\\u0075)(?:c|\\u0063)(?:t|\\u0074)(?:o|\\u006[Ff])(?:r|\\u0072)"\s*:/,
        u = /^\s*["[{]|^\s*-?\d{1,16}(\.\d{1,17})?([Ee][+-]?\d+)?\s*$/;
      function a(e, t) {
        if (
          "__proto__" === e ||
          ("constructor" === e && t && "object" == typeof t && "prototype" in t)
        ) {
          console.warn(
            '[destr] Dropping "'.concat(
              e,
              '" key to prevent prototype pollution.'
            )
          );
          return;
        }
        return t;
      }
      function s(e) {
        let t =
          arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if ("string" != typeof e) return e;
        let r = e.trim();
        if ('"' === e[0] && e.endsWith('"') && !e.includes("\\"))
          return r.slice(1, -1);
        if (r.length <= 9) {
          let e = r.toLowerCase();
          if ("true" === e) return !0;
          if ("false" === e) return !1;
          if ("undefined" === e) return;
          if ("null" === e) return null;
          if ("nan" === e) return Number.NaN;
          if ("infinity" === e) return Number.POSITIVE_INFINITY;
          if ("-infinity" === e) return Number.NEGATIVE_INFINITY;
        }
        if (!u.test(e)) {
          if (t.strict) throw SyntaxError("[destr] Invalid JSON");
          return e;
        }
        try {
          if (i.test(e) || o.test(e)) {
            if (t.strict) throw Error("[destr] Possible prototype pollution");
            return JSON.parse(e, a);
          }
          return JSON.parse(e);
        } catch (r) {
          if (t.strict) throw r;
          return e;
        }
      }
      var l = r(31048).Buffer;
      function c(e) {
        for (
          var t, r = arguments.length, n = Array(r > 1 ? r - 1 : 0), i = 1;
          i < r;
          i++
        )
          n[i - 1] = arguments[i];
        try {
          return (t = e(...n)) && "function" == typeof t.then
            ? t
            : Promise.resolve(t);
        } catch (e) {
          return Promise.reject(e);
        }
      }
      function f(e) {
        if (
          (function (e) {
            let t = typeof e;
            return null === e || ("object" !== t && "function" !== t);
          })(e)
        )
          return String(e);
        if (
          (function (e) {
            let t = Object.getPrototypeOf(e);
            return !t || t.isPrototypeOf(Object);
          })(e) ||
          Array.isArray(e)
        )
          return JSON.stringify(e);
        if ("function" == typeof e.toJSON) return f(e.toJSON());
        throw Error("[unstorage] Cannot stringify value!");
      }
      let D = "base64:";
      function d(e) {
        var t;
        return (
          (e &&
            (null === (t = e.split("?")[0]) || void 0 === t
              ? void 0
              : t
                  .replace(/[/\\]/g, ":")
                  .replace(/:+/g, ":")
                  .replace(/^:|:$/g, ""))) ||
          ""
        );
      }
      function h(e) {
        return (e = d(e)) ? e + ":" : "";
      }
      let p = () => {
        let e = new Map();
        return {
          name: "memory",
          getInstance: () => e,
          hasItem: (t) => e.has(t),
          getItem(t) {
            var r;
            return null !== (r = e.get(t)) && void 0 !== r ? r : null;
          },
          getItemRaw(t) {
            var r;
            return null !== (r = e.get(t)) && void 0 !== r ? r : null;
          },
          setItem(t, r) {
            e.set(t, r);
          },
          setItemRaw(t, r) {
            e.set(t, r);
          },
          removeItem(t) {
            e.delete(t);
          },
          getKeys: () => [...e.keys()],
          clear() {
            e.clear();
          },
          dispose() {
            e.clear();
          },
        };
      };
      function b(e, t, r) {
        return e.watch ? e.watch((e, n) => t(e, r + n)) : () => {};
      }
      async function g(e) {
        "function" == typeof e.dispose && (await c(e.dispose));
      }
      function y(e) {
        return new Promise((t, r) => {
          (e.oncomplete = e.onsuccess = () => t(e.result)),
            (e.onabort = e.onerror = () => r(e.error));
        });
      }
      function E(e, t) {
        let r = indexedDB.open(e);
        r.onupgradeneeded = () => r.result.createObjectStore(t);
        let n = y(r);
        return (e, r) => n.then((n) => r(n.transaction(t, e).objectStore(t)));
      }
      function m() {
        return n || (n = E("keyval-store", "keyval")), n;
      }
      function v(e) {
        let t =
          arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : m();
        return t("readonly", (t) => y(t.get(e)));
      }
      var w = r(7175),
        C = function () {
          let e,
            t =
              arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : {},
            r = t.base && t.base.length > 0 ? "".concat(t.base, ":") : "",
            n = (e) => r + e;
          return (
            t.dbName && t.storeName && (e = E(t.dbName, t.storeName)),
            {
              name: "idb-keyval",
              options: t,
              hasItem: async (t) => !(typeof (await v(n(t), e)) > "u"),
              async getItem(t) {
                var r;
                return null !== (r = await v(n(t), e)) && void 0 !== r
                  ? r
                  : null;
              },
              setItem: (t, r) =>
                (function (e, t) {
                  let r =
                    arguments.length > 2 && void 0 !== arguments[2]
                      ? arguments[2]
                      : m();
                  return r("readwrite", (r) => (r.put(t, e), y(r.transaction)));
                })(n(t), r, e),
              removeItem: (t) =>
                (function (e) {
                  let t =
                    arguments.length > 1 && void 0 !== arguments[1]
                      ? arguments[1]
                      : m();
                  return t("readwrite", (t) => (t.delete(e), y(t.transaction)));
                })(n(t), e),
              getKeys: () =>
                (function () {
                  let e =
                    arguments.length > 0 && void 0 !== arguments[0]
                      ? arguments[0]
                      : m();
                  return e("readonly", (e) => {
                    var t;
                    if (e.getAllKeys) return y(e.getAllKeys());
                    let r = [];
                    return ((t = (e) => r.push(e.key)),
                    (e.openCursor().onsuccess = function () {
                      this.result && (t(this.result), this.result.continue());
                    }),
                    y(e.transaction)).then(() => r);
                  });
                })(e),
              clear: () =>
                (function () {
                  let e =
                    arguments.length > 0 && void 0 !== arguments[0]
                      ? arguments[0]
                      : m();
                  return e("readwrite", (e) => (e.clear(), y(e.transaction)));
                })(e),
            }
          );
        };
      class x {
        async getKeys() {
          return this.indexedDb.getKeys();
        }
        async getEntries() {
          return (
            await this.indexedDb.getItems(await this.indexedDb.getKeys())
          ).map((e) => [e.key, e.value]);
        }
        async getItem(e) {
          let t = await this.indexedDb.getItem(e);
          if (null !== t) return t;
        }
        async setItem(e, t) {
          await this.indexedDb.setItem(e, (0, w.u)(t));
        }
        async removeItem(e) {
          await this.indexedDb.removeItem(e);
        }
        constructor() {
          this.indexedDb = (function () {
            let e =
                arguments.length > 0 && void 0 !== arguments[0]
                  ? arguments[0]
                  : {},
              t = {
                mounts: { "": e.driver || p() },
                mountpoints: [""],
                watching: !1,
                watchListeners: [],
                unwatch: {},
              },
              r = (e) => {
                for (let r of t.mountpoints)
                  if (e.startsWith(r))
                    return {
                      base: r,
                      relativeKey: e.slice(r.length),
                      driver: t.mounts[r],
                    };
                return { base: "", relativeKey: e, driver: t.mounts[""] };
              },
              n = (e, r) =>
                t.mountpoints
                  .filter((t) => t.startsWith(e) || (r && e.startsWith(t)))
                  .map((r) => ({
                    relativeBase:
                      e.length > r.length ? e.slice(r.length) : void 0,
                    mountpoint: r,
                    driver: t.mounts[r],
                  })),
              i = (e, r) => {
                if (t.watching)
                  for (let n of ((r = d(r)), t.watchListeners)) n(e, r);
              },
              o = async () => {
                if (!t.watching)
                  for (let e in ((t.watching = !0), t.mounts))
                    t.unwatch[e] = await b(t.mounts[e], i, e);
              },
              u = async () => {
                if (t.watching) {
                  for (let e in t.unwatch) await t.unwatch[e]();
                  (t.unwatch = {}), (t.watching = !1);
                }
              },
              a = (e, t, n) => {
                let i = new Map(),
                  o = (e) => {
                    let t = i.get(e.base);
                    return (
                      t ||
                        ((t = { driver: e.driver, base: e.base, items: [] }),
                        i.set(e.base, t)),
                      t
                    );
                  };
                for (let n of e) {
                  let e = "string" == typeof n,
                    i = d(e ? n : n.key),
                    u = e ? void 0 : n.value,
                    a = e || !n.options ? t : { ...t, ...n.options },
                    s = r(i);
                  o(s).items.push({
                    key: i,
                    value: u,
                    relativeKey: s.relativeKey,
                    options: a,
                  });
                }
                return Promise.all([...i.values()].map((e) => n(e))).then((e) =>
                  e.flat()
                );
              },
              y = {
                hasItem(e) {
                  let t =
                      arguments.length > 1 && void 0 !== arguments[1]
                        ? arguments[1]
                        : {},
                    { relativeKey: n, driver: i } = r((e = d(e)));
                  return c(i.hasItem, n, t);
                },
                getItem(e) {
                  let t =
                      arguments.length > 1 && void 0 !== arguments[1]
                        ? arguments[1]
                        : {},
                    { relativeKey: n, driver: i } = r((e = d(e)));
                  return c(i.getItem, n, t).then((e) => s(e));
                },
                getItems(e) {
                  let t =
                    arguments.length > 1 && void 0 !== arguments[1]
                      ? arguments[1]
                      : {};
                  return a(e, t, (e) =>
                    e.driver.getItems
                      ? c(
                          e.driver.getItems,
                          e.items.map((e) => ({
                            key: e.relativeKey,
                            options: e.options,
                          })),
                          t
                        ).then((t) =>
                          t.map((t) => ({
                            key: (function () {
                              for (
                                var e = arguments.length, t = Array(e), r = 0;
                                r < e;
                                r++
                              )
                                t[r] = arguments[r];
                              return d(t.join(":"));
                            })(e.base, t.key),
                            value: s(t.value),
                          }))
                        )
                      : Promise.all(
                          e.items.map((t) =>
                            c(e.driver.getItem, t.relativeKey, t.options).then(
                              (e) => ({ key: t.key, value: s(e) })
                            )
                          )
                        )
                  );
                },
                getItemRaw(e) {
                  let t =
                      arguments.length > 1 && void 0 !== arguments[1]
                        ? arguments[1]
                        : {},
                    { relativeKey: n, driver: i } = r((e = d(e)));
                  return i.getItemRaw
                    ? c(i.getItemRaw, n, t)
                    : c(i.getItem, n, t).then((e) => {
                        var t;
                        return "string" == typeof e && e.startsWith(D)
                          ? ((t = e.slice(D.length)),
                            globalThis.Buffer
                              ? l.from(t, "base64")
                              : Uint8Array.from(globalThis.atob(t), (e) =>
                                  e.codePointAt(0)
                                ))
                          : e;
                      });
                },
                async setItem(e, t) {
                  let n =
                    arguments.length > 2 && void 0 !== arguments[2]
                      ? arguments[2]
                      : {};
                  if (void 0 === t) return y.removeItem(e);
                  let { relativeKey: o, driver: u } = r((e = d(e)));
                  u.setItem &&
                    (await c(u.setItem, o, f(t), n), u.watch || i("update", e));
                },
                async setItems(e, t) {
                  await a(e, t, async (e) => {
                    if (e.driver.setItems)
                      return c(
                        e.driver.setItems,
                        e.items.map((e) => ({
                          key: e.relativeKey,
                          value: f(e.value),
                          options: e.options,
                        })),
                        t
                      );
                    e.driver.setItem &&
                      (await Promise.all(
                        e.items.map((t) =>
                          c(
                            e.driver.setItem,
                            t.relativeKey,
                            f(t.value),
                            t.options
                          )
                        )
                      ));
                  });
                },
                async setItemRaw(e, t) {
                  let n =
                    arguments.length > 2 && void 0 !== arguments[2]
                      ? arguments[2]
                      : {};
                  if (void 0 === t) return y.removeItem(e, n);
                  let { relativeKey: o, driver: u } = r((e = d(e)));
                  if (u.setItemRaw) await c(u.setItemRaw, o, t, n);
                  else {
                    if (!u.setItem) return;
                    await c(
                      u.setItem,
                      o,
                      "string" == typeof t
                        ? t
                        : D +
                            (globalThis.Buffer
                              ? l.from(t).toString("base64")
                              : globalThis.btoa(String.fromCodePoint(...t))),
                      n
                    );
                  }
                  u.watch || i("update", e);
                },
                async removeItem(e) {
                  let t =
                    arguments.length > 1 && void 0 !== arguments[1]
                      ? arguments[1]
                      : {};
                  "boolean" == typeof t && (t = { removeMeta: t });
                  let { relativeKey: n, driver: o } = r((e = d(e)));
                  o.removeItem &&
                    (await c(o.removeItem, n, t),
                    (t.removeMeta || t.removeMata) &&
                      (await c(o.removeItem, n + "$", t)),
                    o.watch || i("remove", e));
                },
                async getMeta(e) {
                  let t =
                    arguments.length > 1 && void 0 !== arguments[1]
                      ? arguments[1]
                      : {};
                  "boolean" == typeof t && (t = { nativeOnly: t });
                  let { relativeKey: n, driver: i } = r((e = d(e))),
                    o = Object.create(null);
                  if (
                    (i.getMeta && Object.assign(o, await c(i.getMeta, n, t)),
                    !t.nativeOnly)
                  ) {
                    let e = await c(i.getItem, n + "$", t).then((e) => s(e));
                    e &&
                      "object" == typeof e &&
                      ("string" == typeof e.atime &&
                        (e.atime = new Date(e.atime)),
                      "string" == typeof e.mtime &&
                        (e.mtime = new Date(e.mtime)),
                      Object.assign(o, e));
                  }
                  return o;
                },
                setMeta(e, t) {
                  let r =
                    arguments.length > 2 && void 0 !== arguments[2]
                      ? arguments[2]
                      : {};
                  return this.setItem(e + "$", t, r);
                },
                removeMeta(e) {
                  let t =
                    arguments.length > 1 && void 0 !== arguments[1]
                      ? arguments[1]
                      : {};
                  return this.removeItem(e + "$", t);
                },
                async getKeys(e) {
                  let t =
                      arguments.length > 1 && void 0 !== arguments[1]
                        ? arguments[1]
                        : {},
                    r = n((e = h(e)), !0),
                    i = [],
                    o = [],
                    u = !0;
                  for (let e of r) {
                    var a;
                    for (let r of ((null === (a = e.driver.flags) ||
                    void 0 === a
                      ? void 0
                      : a.maxDepth) || (u = !1),
                    await c(e.driver.getKeys, e.relativeBase, t))) {
                      let t = e.mountpoint + d(r);
                      i.some((e) => t.startsWith(e)) || o.push(t);
                    }
                    i = [
                      e.mountpoint,
                      ...i.filter((t) => !t.startsWith(e.mountpoint)),
                    ];
                  }
                  let s = void 0 !== t.maxDepth && !u;
                  return o.filter((r) => {
                    var n;
                    return (
                      (!s ||
                        (function (e, t) {
                          if (void 0 === t) return !0;
                          let r = 0,
                            n = e.indexOf(":");
                          for (; n > -1; ) r++, (n = e.indexOf(":", n + 1));
                          return r <= t;
                        })(r, t.maxDepth)) &&
                      ((n = e)
                        ? r.startsWith(n) && "$" !== r[r.length - 1]
                        : "$" !== r[r.length - 1])
                    );
                  });
                },
                async clear(e) {
                  let t =
                    arguments.length > 1 && void 0 !== arguments[1]
                      ? arguments[1]
                      : {};
                  (e = h(e)),
                    await Promise.all(
                      n(e, !1).map(async (e) =>
                        e.driver.clear
                          ? c(e.driver.clear, e.relativeBase, t)
                          : e.driver.removeItem
                          ? Promise.all(
                              (
                                await e.driver.getKeys(e.relativeBase || "", t)
                              ).map((r) => e.driver.removeItem(r, t))
                            )
                          : void 0
                      )
                    );
                },
                async dispose() {
                  await Promise.all(Object.values(t.mounts).map((e) => g(e)));
                },
                watch: async (e) => (
                  await o(),
                  t.watchListeners.push(e),
                  async () => {
                    (t.watchListeners = t.watchListeners.filter(
                      (t) => t !== e
                    )),
                      0 === t.watchListeners.length && (await u());
                  }
                ),
                async unwatch() {
                  (t.watchListeners = []), await u();
                },
                mount(e, r) {
                  if ((e = h(e)) && t.mounts[e])
                    throw Error("already mounted at ".concat(e));
                  return (
                    e &&
                      (t.mountpoints.push(e),
                      t.mountpoints.sort((e, t) => t.length - e.length)),
                    (t.mounts[e] = r),
                    t.watching &&
                      Promise.resolve(b(r, i, e))
                        .then((r) => {
                          t.unwatch[e] = r;
                        })
                        .catch(console.error),
                    y
                  );
                },
                async unmount(e) {
                  let r =
                    !(arguments.length > 1) ||
                    void 0 === arguments[1] ||
                    arguments[1];
                  if ((e = h(e)) && t.mounts[e]) {
                    if (t.watching && e in t.unwatch) {
                      var n, i;
                      null === (n = (i = t.unwatch)[e]) ||
                        void 0 === n ||
                        n.call(i),
                        delete t.unwatch[e];
                    }
                    r && (await g(t.mounts[e])),
                      (t.mountpoints = t.mountpoints.filter((t) => t !== e)),
                      delete t.mounts[e];
                  }
                },
                getMount() {
                  let e =
                      arguments.length > 0 && void 0 !== arguments[0]
                        ? arguments[0]
                        : "",
                    t = r((e = d(e) + ":"));
                  return { driver: t.driver, base: t.base };
                },
                getMounts() {
                  let e =
                      arguments.length > 0 && void 0 !== arguments[0]
                        ? arguments[0]
                        : "",
                    t =
                      arguments.length > 1 && void 0 !== arguments[1]
                        ? arguments[1]
                        : {};
                  return n((e = d(e)), t.parents).map((e) => ({
                    driver: e.driver,
                    base: e.mountpoint,
                  }));
                },
                keys: function (e) {
                  let t =
                    arguments.length > 1 && void 0 !== arguments[1]
                      ? arguments[1]
                      : {};
                  return y.getKeys(e, t);
                },
                get: function (e) {
                  let t =
                    arguments.length > 1 && void 0 !== arguments[1]
                      ? arguments[1]
                      : {};
                  return y.getItem(e, t);
                },
                set: function (e, t) {
                  let r =
                    arguments.length > 2 && void 0 !== arguments[2]
                      ? arguments[2]
                      : {};
                  return y.setItem(e, t, r);
                },
                has: function (e) {
                  let t =
                    arguments.length > 1 && void 0 !== arguments[1]
                      ? arguments[1]
                      : {};
                  return y.hasItem(e, t);
                },
                del: function (e) {
                  let t =
                    arguments.length > 1 && void 0 !== arguments[1]
                      ? arguments[1]
                      : {};
                  return y.removeItem(e, t);
                },
                remove: function (e) {
                  let t =
                    arguments.length > 1 && void 0 !== arguments[1]
                      ? arguments[1]
                      : {};
                  return y.removeItem(e, t);
                },
              };
            return y;
          })({
            driver: C({
              dbName: "WALLET_CONNECT_V2_INDEXED_DB",
              storeName: "keyvaluestorage",
            }),
          });
        }
      }
      var _ = "u" > typeof globalThis ? globalThis : window,
        S = { exports: {} };
      function O(e) {
        var t;
        return [e[0], (0, w.D)(null != (t = e[1]) ? t : "")];
      }
      !(function () {
        function e() {}
        (e.prototype.getItem = function (e) {
          return this.hasOwnProperty(e) ? String(this[e]) : null;
        }),
          (e.prototype.setItem = function (e, t) {
            this[e] = String(t);
          }),
          (e.prototype.removeItem = function (e) {
            delete this[e];
          }),
          (e.prototype.clear = function () {
            let e = this;
            Object.keys(e).forEach(function (t) {
              (e[t] = void 0), delete e[t];
            });
          }),
          (e.prototype.key = function (e) {
            return (e = e || 0), Object.keys(this)[e];
          }),
          e.prototype.__defineGetter__("length", function () {
            return Object.keys(this).length;
          }),
          "u" > typeof _ && _.localStorage
            ? (S.exports = _.localStorage)
            : window.localStorage
            ? (S.exports = window.localStorage)
            : (S.exports = new e());
      })();
      class A {
        async getKeys() {
          return Object.keys(this.localStorage);
        }
        async getEntries() {
          return Object.entries(this.localStorage).map(O);
        }
        async getItem(e) {
          let t = this.localStorage.getItem(e);
          if (null !== t) return (0, w.D)(t);
        }
        async setItem(e, t) {
          this.localStorage.setItem(e, (0, w.u)(t));
        }
        async removeItem(e) {
          this.localStorage.removeItem(e);
        }
        constructor() {
          this.localStorage = S.exports;
        }
      }
      let I = async (e, t, r) => {
          let n = "wc_storage_version",
            i = await t.getItem(n);
          if (i && i >= 1) {
            r(t);
            return;
          }
          let o = await e.getKeys();
          if (!o.length) {
            r(t);
            return;
          }
          let u = [];
          for (; o.length; ) {
            let r = o.shift();
            if (!r) continue;
            let n = r.toLowerCase();
            if (
              n.includes("wc@") ||
              n.includes("walletconnect") ||
              n.includes("wc_") ||
              n.includes("wallet_connect")
            ) {
              let n = await e.getItem(r);
              await t.setItem(r, n), u.push(r);
            }
          }
          await t.setItem(n, 1), r(t), B(e, u);
        },
        B = async (e, t) => {
          t.length &&
            t.forEach(async (t) => {
              await e.removeItem(t);
            });
        };
      class R {
        async getKeys() {
          return await this.initialize(), this.storage.getKeys();
        }
        async getEntries() {
          return await this.initialize(), this.storage.getEntries();
        }
        async getItem(e) {
          return await this.initialize(), this.storage.getItem(e);
        }
        async setItem(e, t) {
          return await this.initialize(), this.storage.setItem(e, t);
        }
        async removeItem(e) {
          return await this.initialize(), this.storage.removeItem(e);
        }
        async initialize() {
          this.initialized ||
            (await new Promise((e) => {
              let t = setInterval(() => {
                this.initialized && (clearInterval(t), e());
              }, 20);
            }));
        }
        constructor() {
          (this.initialized = !1),
            (this.setInitialized = (e) => {
              (this.storage = e), (this.initialized = !0);
            });
          let e = new A();
          this.storage = e;
          try {
            let t = new x();
            I(e, t, this.setInitialized);
          } catch (e) {
            this.initialized = !0;
          }
        }
      }
    },
    50525: function (e, t, r) {
      r.d(t, {
        Ep: function () {
          return C;
        },
        Fd: function () {
          return w;
        },
        Rt: function () {
          return x;
        },
        gw: function () {
          return i.a;
        },
        jI: function () {
          return v;
        },
      });
      var n = r(71378),
        i = r.n(n),
        o = r(7175);
      let u = { level: "info" },
        a = "custom_context";
      class s {
        get value() {
          return this.nodeValue;
        }
        get size() {
          return this.sizeInBytes;
        }
        constructor(e) {
          (this.nodeValue = e),
            (this.sizeInBytes = new TextEncoder().encode(
              this.nodeValue
            ).length),
            (this.next = null);
        }
      }
      class l {
        append(e) {
          let t = new s(e);
          if (t.size > this.maxSizeInBytes)
            throw Error(
              "[LinkedList] Value too big to insert into list: "
                .concat(e, " with size ")
                .concat(t.size)
            );
          for (; this.size + t.size > this.maxSizeInBytes; ) this.shift();
          this.head ? this.tail && (this.tail.next = t) : (this.head = t),
            (this.tail = t),
            this.lengthInNodes++,
            (this.sizeInBytes += t.size);
        }
        shift() {
          if (!this.head) return;
          let e = this.head;
          (this.head = this.head.next),
            this.head || (this.tail = null),
            this.lengthInNodes--,
            (this.sizeInBytes -= e.size);
        }
        toArray() {
          let e = [],
            t = this.head;
          for (; null !== t; ) e.push(t.value), (t = t.next);
          return e;
        }
        get length() {
          return this.lengthInNodes;
        }
        get size() {
          return this.sizeInBytes;
        }
        toOrderedArray() {
          return Array.from(this);
        }
        [Symbol.iterator]() {
          let e = this.head;
          return {
            next: () => {
              if (!e) return { done: !0, value: null };
              let t = e.value;
              return (e = e.next), { done: !1, value: t };
            },
          };
        }
        constructor(e) {
          (this.head = null),
            (this.tail = null),
            (this.lengthInNodes = 0),
            (this.maxSizeInBytes = e),
            (this.sizeInBytes = 0);
        }
      }
      class c {
        forwardToConsole(e, t) {
          t === n.levels.values.error
            ? console.error(e)
            : t === n.levels.values.warn
            ? console.warn(e)
            : t === n.levels.values.debug
            ? console.debug(e)
            : t === n.levels.values.trace
            ? console.trace(e)
            : console.log(e);
        }
        appendToLogs(e) {
          this.logs.append(
            (0, o.u)({ timestamp: new Date().toISOString(), log: e })
          );
          let t = "string" == typeof e ? JSON.parse(e).level : e.level;
          t >= this.levelValue && this.forwardToConsole(e, t);
        }
        getLogs() {
          return this.logs;
        }
        clearLogs() {
          this.logs = new l(this.MAX_LOG_SIZE_IN_BYTES);
        }
        getLogArray() {
          return Array.from(this.logs);
        }
        logsToBlob(e) {
          let t = this.getLogArray();
          return (
            t.push((0, o.u)({ extraMetadata: e })),
            new Blob(t, { type: "application/json" })
          );
        }
        constructor(e, t = 1024e3) {
          (this.level = null != e ? e : "error"),
            (this.levelValue = n.levels.values[this.level]),
            (this.MAX_LOG_SIZE_IN_BYTES = t),
            (this.logs = new l(this.MAX_LOG_SIZE_IN_BYTES));
        }
      }
      class f {
        write(e) {
          this.baseChunkLogger.appendToLogs(e);
        }
        getLogs() {
          return this.baseChunkLogger.getLogs();
        }
        clearLogs() {
          this.baseChunkLogger.clearLogs();
        }
        getLogArray() {
          return this.baseChunkLogger.getLogArray();
        }
        logsToBlob(e) {
          return this.baseChunkLogger.logsToBlob(e);
        }
        downloadLogsBlobInBrowser(e) {
          let t = URL.createObjectURL(this.logsToBlob(e)),
            r = document.createElement("a");
          (r.href = t),
            (r.download = "walletconnect-logs-".concat(
              new Date().toISOString(),
              ".txt"
            )),
            document.body.appendChild(r),
            r.click(),
            document.body.removeChild(r),
            URL.revokeObjectURL(t);
        }
        constructor(e, t = 1024e3) {
          this.baseChunkLogger = new c(e, t);
        }
      }
      var D = Object.defineProperty,
        d = Object.defineProperties,
        h = Object.getOwnPropertyDescriptors,
        p = Object.getOwnPropertySymbols,
        b = Object.prototype.hasOwnProperty,
        g = Object.prototype.propertyIsEnumerable,
        y = (e, t, r) =>
          t in e
            ? D(e, t, {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: r,
              })
            : (e[t] = r),
        E = (e, t) => {
          for (var r in t || (t = {})) b.call(t, r) && y(e, r, t[r]);
          if (p) for (var r of p(t)) g.call(t, r) && y(e, r, t[r]);
          return e;
        },
        m = (e, t) => d(e, h(t));
      function v(e) {
        return m(E({}, e), {
          level: (null == e ? void 0 : e.level) || u.level,
        });
      }
      function w(e) {
        let t =
          arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : a;
        return typeof e.bindings > "u"
          ? (function (e) {
              let t =
                arguments.length > 1 && void 0 !== arguments[1]
                  ? arguments[1]
                  : a;
              return e[t] || "";
            })(e, t)
          : e.bindings().context || "";
      }
      function C(e, t) {
        let r =
            arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : a,
          n = (function (e, t) {
            let r =
                arguments.length > 2 && void 0 !== arguments[2]
                  ? arguments[2]
                  : a,
              n = w(e, r);
            return n.trim() ? "".concat(n, "/").concat(t) : t;
          })(e, t, r);
        return (function (e, t) {
          let r =
            arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : a;
          return (e[r] = t), e;
        })(e.child({ context: n }), n, r);
      }
      function x(e) {
        return "u" > typeof e.loggerOverride &&
          "string" != typeof e.loggerOverride
          ? { logger: e.loggerOverride, chunkLoggerController: null }
          : (function (e) {
              var t, r;
              let n = new f(
                null == (t = e.opts) ? void 0 : t.level,
                e.maxSizeInBytes
              );
              return {
                logger: i()(
                  m(E({}, e.opts), {
                    level: "trace",
                    browser: m(
                      E({}, null == (r = e.opts) ? void 0 : r.browser),
                      { write: (e) => n.write(e) }
                    ),
                  })
                ),
                chunkLoggerController: n,
              };
            })(e);
      }
    },
    12085: function (e, t, r) {
      r.d(t, {
        iO: function () {
          return n;
        },
      });
      let n = {
        waku: {
          publish: "waku_publish",
          batchPublish: "waku_batchPublish",
          subscribe: "waku_subscribe",
          batchSubscribe: "waku_batchSubscribe",
          subscription: "waku_subscription",
          unsubscribe: "waku_unsubscribe",
          batchUnsubscribe: "waku_batchUnsubscribe",
          batchFetchMessages: "waku_batchFetchMessages",
        },
        irn: {
          publish: "irn_publish",
          batchPublish: "irn_batchPublish",
          subscribe: "irn_subscribe",
          batchSubscribe: "irn_batchSubscribe",
          subscription: "irn_subscription",
          unsubscribe: "irn_unsubscribe",
          batchUnsubscribe: "irn_batchUnsubscribe",
          batchFetchMessages: "irn_batchFetchMessages",
        },
        iridium: {
          publish: "iridium_publish",
          batchPublish: "iridium_batchPublish",
          subscribe: "iridium_subscribe",
          batchSubscribe: "iridium_batchSubscribe",
          subscription: "iridium_subscription",
          unsubscribe: "iridium_unsubscribe",
          batchUnsubscribe: "iridium_batchUnsubscribe",
          batchFetchMessages: "iridium_batchFetchMessages",
        },
      };
    },
    3304: function (e, t, r) {
      r.d(t, {
        Au: function () {
          return t_;
        },
        bG: function () {
          return tC;
        },
        vf: function () {
          return tS;
        },
        xp: function () {
          return tx;
        },
      });
      var n = r(74325),
        i = r(7175);
      function o(e) {
        for (
          var t = arguments.length, r = Array(t > 1 ? t - 1 : 0), n = 1;
          n < t;
          n++
        )
          r[n - 1] = arguments[n];
        if (
          !(
            e instanceof Uint8Array ||
            (ArrayBuffer.isView(e) && "Uint8Array" === e.constructor.name)
          )
        )
          throw Error("Uint8Array expected");
        if (r.length > 0 && !r.includes(e.length))
          throw Error(
            "Uint8Array expected of length " + r + ", got length=" + e.length
          );
      }
      function u(e) {
        let t =
          !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
        if (e.destroyed) throw Error("Hash instance has been destroyed");
        if (t && e.finished)
          throw Error("Hash#digest() has already been called");
      }
      let a =
          "object" == typeof globalThis && "crypto" in globalThis
            ? globalThis.crypto
            : void 0,
        s = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength);
      /*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */ function l(
        e
      ) {
        return (
          "string" == typeof e &&
            (e = (function (e) {
              if ("string" != typeof e)
                throw Error("utf8ToBytes expected string, got " + typeof e);
              return new Uint8Array(new TextEncoder().encode(e));
            })(e)),
          o(e),
          e
        );
      }
      class c {
        clone() {
          return this._cloneInto();
        }
      }
      function f() {
        let e =
          arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 32;
        if (a && "function" == typeof a.getRandomValues)
          return a.getRandomValues(new Uint8Array(e));
        if (a && "function" == typeof a.randomBytes) return a.randomBytes(e);
        throw Error("crypto.getRandomValues must be defined");
      }
      class D extends c {
        update(e) {
          u(this);
          let { view: t, buffer: r, blockLen: n } = this,
            i = (e = l(e)).length;
          for (let o = 0; o < i; ) {
            let u = Math.min(n - this.pos, i - o);
            if (u === n) {
              let t = s(e);
              for (; n <= i - o; o += n) this.process(t, o);
              continue;
            }
            r.set(e.subarray(o, o + u), this.pos),
              (this.pos += u),
              (o += u),
              this.pos === n && (this.process(t, 0), (this.pos = 0));
          }
          return (this.length += e.length), this.roundClean(), this;
        }
        digestInto(e) {
          u(this),
            (function (e, t) {
              o(e);
              let r = t.outputLen;
              if (e.length < r)
                throw Error(
                  "digestInto() expects output buffer of length at least " + r
                );
            })(e, this),
            (this.finished = !0);
          let { buffer: t, view: r, blockLen: n, isLE: i } = this,
            { pos: a } = this;
          (t[a++] = 128),
            this.buffer.subarray(a).fill(0),
            this.padOffset > n - a && (this.process(r, 0), (a = 0));
          for (let e = a; e < n; e++) t[e] = 0;
          (function (e, t, r, n) {
            if ("function" == typeof e.setBigUint64)
              return e.setBigUint64(t, r, n);
            let i = BigInt(32),
              o = BigInt(4294967295),
              u = Number((r >> i) & o),
              a = Number(r & o),
              s = n ? 4 : 0,
              l = n ? 0 : 4;
            e.setUint32(t + s, u, n), e.setUint32(t + l, a, n);
          })(r, n - 8, BigInt(8 * this.length), i),
            this.process(r, 0);
          let l = s(e),
            c = this.outputLen;
          if (c % 4) throw Error("_sha2: outputLen should be aligned to 32bit");
          let f = c / 4,
            D = this.get();
          if (f > D.length) throw Error("_sha2: outputLen bigger than state");
          for (let e = 0; e < f; e++) l.setUint32(4 * e, D[e], i);
        }
        digest() {
          let { buffer: e, outputLen: t } = this;
          this.digestInto(e);
          let r = e.slice(0, t);
          return this.destroy(), r;
        }
        _cloneInto(e) {
          e || (e = new this.constructor()), e.set(...this.get());
          let {
            blockLen: t,
            buffer: r,
            length: n,
            finished: i,
            destroyed: o,
            pos: u,
          } = this;
          return (
            (e.length = n),
            (e.pos = u),
            (e.finished = i),
            (e.destroyed = o),
            n % t && e.buffer.set(r),
            e
          );
        }
        constructor(e, t, r, n) {
          super(),
            (this.blockLen = e),
            (this.outputLen = t),
            (this.padOffset = r),
            (this.isLE = n),
            (this.finished = !1),
            (this.length = 0),
            (this.pos = 0),
            (this.destroyed = !1),
            (this.buffer = new Uint8Array(e)),
            (this.view = s(this.buffer));
        }
      }
      let d = BigInt(4294967296 - 1),
        h = BigInt(32);
      function p(e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return t
          ? { h: Number(e & d), l: Number((e >> h) & d) }
          : { h: 0 | Number((e >> h) & d), l: 0 | Number(e & d) };
      }
      let b = {
          fromBig: p,
          split: function (e) {
            let t =
                arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              r = new Uint32Array(e.length),
              n = new Uint32Array(e.length);
            for (let i = 0; i < e.length; i++) {
              let { h: o, l: u } = p(e[i], t);
              [r[i], n[i]] = [o, u];
            }
            return [r, n];
          },
          toBig: (e, t) => (BigInt(e >>> 0) << h) | BigInt(t >>> 0),
          shrSH: (e, t, r) => e >>> r,
          shrSL: (e, t, r) => (e << (32 - r)) | (t >>> r),
          rotrSH: (e, t, r) => (e >>> r) | (t << (32 - r)),
          rotrSL: (e, t, r) => (e << (32 - r)) | (t >>> r),
          rotrBH: (e, t, r) => (e << (64 - r)) | (t >>> (r - 32)),
          rotrBL: (e, t, r) => (e >>> (r - 32)) | (t << (64 - r)),
          rotr32H: (e, t) => t,
          rotr32L: (e, t) => e,
          rotlSH: (e, t, r) => (e << r) | (t >>> (32 - r)),
          rotlSL: (e, t, r) => (t << r) | (e >>> (32 - r)),
          rotlBH: (e, t, r) => (t << (r - 32)) | (e >>> (64 - r)),
          rotlBL: (e, t, r) => (e << (r - 32)) | (t >>> (64 - r)),
          add: function (e, t, r, n) {
            let i = (t >>> 0) + (n >>> 0);
            return { h: (e + r + ((i / 4294967296) | 0)) | 0, l: 0 | i };
          },
          add3L: (e, t, r) => (e >>> 0) + (t >>> 0) + (r >>> 0),
          add3H: (e, t, r, n) => (t + r + n + ((e / 4294967296) | 0)) | 0,
          add4L: (e, t, r, n) => (e >>> 0) + (t >>> 0) + (r >>> 0) + (n >>> 0),
          add4H: (e, t, r, n, i) =>
            (t + r + n + i + ((e / 4294967296) | 0)) | 0,
          add5H: (e, t, r, n, i, o) =>
            (t + r + n + i + o + ((e / 4294967296) | 0)) | 0,
          add5L: (e, t, r, n, i) =>
            (e >>> 0) + (t >>> 0) + (r >>> 0) + (n >>> 0) + (i >>> 0),
        },
        [g, y] = b.split(
          [
            "0x428a2f98d728ae22",
            "0x7137449123ef65cd",
            "0xb5c0fbcfec4d3b2f",
            "0xe9b5dba58189dbbc",
            "0x3956c25bf348b538",
            "0x59f111f1b605d019",
            "0x923f82a4af194f9b",
            "0xab1c5ed5da6d8118",
            "0xd807aa98a3030242",
            "0x12835b0145706fbe",
            "0x243185be4ee4b28c",
            "0x550c7dc3d5ffb4e2",
            "0x72be5d74f27b896f",
            "0x80deb1fe3b1696b1",
            "0x9bdc06a725c71235",
            "0xc19bf174cf692694",
            "0xe49b69c19ef14ad2",
            "0xefbe4786384f25e3",
            "0x0fc19dc68b8cd5b5",
            "0x240ca1cc77ac9c65",
            "0x2de92c6f592b0275",
            "0x4a7484aa6ea6e483",
            "0x5cb0a9dcbd41fbd4",
            "0x76f988da831153b5",
            "0x983e5152ee66dfab",
            "0xa831c66d2db43210",
            "0xb00327c898fb213f",
            "0xbf597fc7beef0ee4",
            "0xc6e00bf33da88fc2",
            "0xd5a79147930aa725",
            "0x06ca6351e003826f",
            "0x142929670a0e6e70",
            "0x27b70a8546d22ffc",
            "0x2e1b21385c26c926",
            "0x4d2c6dfc5ac42aed",
            "0x53380d139d95b3df",
            "0x650a73548baf63de",
            "0x766a0abb3c77b2a8",
            "0x81c2c92e47edaee6",
            "0x92722c851482353b",
            "0xa2bfe8a14cf10364",
            "0xa81a664bbc423001",
            "0xc24b8b70d0f89791",
            "0xc76c51a30654be30",
            "0xd192e819d6ef5218",
            "0xd69906245565a910",
            "0xf40e35855771202a",
            "0x106aa07032bbd1b8",
            "0x19a4c116b8d2d0c8",
            "0x1e376c085141ab53",
            "0x2748774cdf8eeb99",
            "0x34b0bcb5e19b48a8",
            "0x391c0cb3c5c95a63",
            "0x4ed8aa4ae3418acb",
            "0x5b9cca4f7763e373",
            "0x682e6ff3d6b2b8a3",
            "0x748f82ee5defb2fc",
            "0x78a5636f43172f60",
            "0x84c87814a1f0ab72",
            "0x8cc702081a6439ec",
            "0x90befffa23631e28",
            "0xa4506cebde82bde9",
            "0xbef9a3f7b2c67915",
            "0xc67178f2e372532b",
            "0xca273eceea26619c",
            "0xd186b8c721c0c207",
            "0xeada7dd6cde0eb1e",
            "0xf57d4f7fee6ed178",
            "0x06f067aa72176fba",
            "0x0a637dc5a2c898a6",
            "0x113f9804bef90dae",
            "0x1b710b35131c471b",
            "0x28db77f523047d84",
            "0x32caab7b40c72493",
            "0x3c9ebe0a15c9bebc",
            "0x431d67c49c100d4c",
            "0x4cc5d4becb3e42b6",
            "0x597f299cfc657e2a",
            "0x5fcb6fab3ad6faec",
            "0x6c44198c4a475817",
          ].map((e) => BigInt(e))
        ),
        E = new Uint32Array(80),
        m = new Uint32Array(80);
      class v extends D {
        get() {
          let {
            Ah: e,
            Al: t,
            Bh: r,
            Bl: n,
            Ch: i,
            Cl: o,
            Dh: u,
            Dl: a,
            Eh: s,
            El: l,
            Fh: c,
            Fl: f,
            Gh: D,
            Gl: d,
            Hh: h,
            Hl: p,
          } = this;
          return [e, t, r, n, i, o, u, a, s, l, c, f, D, d, h, p];
        }
        set(e, t, r, n, i, o, u, a, s, l, c, f, D, d, h, p) {
          (this.Ah = 0 | e),
            (this.Al = 0 | t),
            (this.Bh = 0 | r),
            (this.Bl = 0 | n),
            (this.Ch = 0 | i),
            (this.Cl = 0 | o),
            (this.Dh = 0 | u),
            (this.Dl = 0 | a),
            (this.Eh = 0 | s),
            (this.El = 0 | l),
            (this.Fh = 0 | c),
            (this.Fl = 0 | f),
            (this.Gh = 0 | D),
            (this.Gl = 0 | d),
            (this.Hh = 0 | h),
            (this.Hl = 0 | p);
        }
        process(e, t) {
          for (let r = 0; r < 16; r++, t += 4)
            (E[r] = e.getUint32(t)), (m[r] = e.getUint32((t += 4)));
          for (let e = 16; e < 80; e++) {
            let t = 0 | E[e - 15],
              r = 0 | m[e - 15],
              n = b.rotrSH(t, r, 1) ^ b.rotrSH(t, r, 8) ^ b.shrSH(t, r, 7),
              i = b.rotrSL(t, r, 1) ^ b.rotrSL(t, r, 8) ^ b.shrSL(t, r, 7),
              o = 0 | E[e - 2],
              u = 0 | m[e - 2],
              a = b.rotrSH(o, u, 19) ^ b.rotrBH(o, u, 61) ^ b.shrSH(o, u, 6),
              s = b.rotrSL(o, u, 19) ^ b.rotrBL(o, u, 61) ^ b.shrSL(o, u, 6),
              l = b.add4L(i, s, m[e - 7], m[e - 16]),
              c = b.add4H(l, n, a, E[e - 7], E[e - 16]);
            (E[e] = 0 | c), (m[e] = 0 | l);
          }
          let {
            Ah: r,
            Al: n,
            Bh: i,
            Bl: o,
            Ch: u,
            Cl: a,
            Dh: s,
            Dl: l,
            Eh: c,
            El: f,
            Fh: D,
            Fl: d,
            Gh: h,
            Gl: p,
            Hh: v,
            Hl: w,
          } = this;
          for (let e = 0; e < 80; e++) {
            let t =
                b.rotrSH(c, f, 14) ^ b.rotrSH(c, f, 18) ^ b.rotrBH(c, f, 41),
              C = b.rotrSL(c, f, 14) ^ b.rotrSL(c, f, 18) ^ b.rotrBL(c, f, 41),
              x = (c & D) ^ (~c & h),
              _ = (f & d) ^ (~f & p),
              S = b.add5L(w, C, _, y[e], m[e]),
              O = b.add5H(S, v, t, x, g[e], E[e]),
              A = 0 | S,
              I = b.rotrSH(r, n, 28) ^ b.rotrBH(r, n, 34) ^ b.rotrBH(r, n, 39),
              B = b.rotrSL(r, n, 28) ^ b.rotrBL(r, n, 34) ^ b.rotrBL(r, n, 39),
              R = (r & i) ^ (r & u) ^ (i & u),
              N = (n & o) ^ (n & a) ^ (o & a);
            (v = 0 | h),
              (w = 0 | p),
              (h = 0 | D),
              (p = 0 | d),
              (D = 0 | c),
              (d = 0 | f),
              ({ h: c, l: f } = b.add(0 | s, 0 | l, 0 | O, 0 | A)),
              (s = 0 | u),
              (l = 0 | a),
              (u = 0 | i),
              (a = 0 | o),
              (i = 0 | r),
              (o = 0 | n);
            let F = b.add3L(A, B, N);
            (r = b.add3H(F, O, I, R)), (n = 0 | F);
          }
          ({ h: r, l: n } = b.add(0 | this.Ah, 0 | this.Al, 0 | r, 0 | n)),
            ({ h: i, l: o } = b.add(0 | this.Bh, 0 | this.Bl, 0 | i, 0 | o)),
            ({ h: u, l: a } = b.add(0 | this.Ch, 0 | this.Cl, 0 | u, 0 | a)),
            ({ h: s, l: l } = b.add(0 | this.Dh, 0 | this.Dl, 0 | s, 0 | l)),
            ({ h: c, l: f } = b.add(0 | this.Eh, 0 | this.El, 0 | c, 0 | f)),
            ({ h: D, l: d } = b.add(0 | this.Fh, 0 | this.Fl, 0 | D, 0 | d)),
            ({ h: h, l: p } = b.add(0 | this.Gh, 0 | this.Gl, 0 | h, 0 | p)),
            ({ h: v, l: w } = b.add(0 | this.Hh, 0 | this.Hl, 0 | v, 0 | w)),
            this.set(r, n, i, o, u, a, s, l, c, f, D, d, h, p, v, w);
        }
        roundClean() {
          E.fill(0), m.fill(0);
        }
        destroy() {
          this.buffer.fill(0),
            this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
        }
        constructor() {
          super(128, 64, 16, !1),
            (this.Ah = 1779033703),
            (this.Al = -205731576),
            (this.Bh = -1150833019),
            (this.Bl = -2067093701),
            (this.Ch = 1013904242),
            (this.Cl = -23791573),
            (this.Dh = -1521486534),
            (this.Dl = 1595750129),
            (this.Eh = 1359893119),
            (this.El = -1377402159),
            (this.Fh = -1694144372),
            (this.Fl = 725511199),
            (this.Gh = 528734635),
            (this.Gl = -79577749),
            (this.Hh = 1541459225),
            (this.Hl = 327033209);
        }
      }
      let w = (function (e) {
          let t = (t) => e().update(l(t)).digest(),
            r = e();
          return (
            (t.outputLen = r.outputLen),
            (t.blockLen = r.blockLen),
            (t.create = () => e()),
            t
          );
        })(() => new v()),
        C = BigInt(0),
        x = BigInt(1),
        _ = BigInt(2);
      /*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */ function S(
        e
      ) {
        return (
          e instanceof Uint8Array ||
          (ArrayBuffer.isView(e) && "Uint8Array" === e.constructor.name)
        );
      }
      function O(e) {
        if (!S(e)) throw Error("Uint8Array expected");
      }
      function A(e, t) {
        if ("boolean" != typeof t)
          throw Error(e + " boolean expected, got " + t);
      }
      let I = Array.from({ length: 256 }, (e, t) =>
        t.toString(16).padStart(2, "0")
      );
      function B(e) {
        O(e);
        let t = "";
        for (let r = 0; r < e.length; r++) t += I[e[r]];
        return t;
      }
      function R(e) {
        if ("string" != typeof e)
          throw Error("hex string expected, got " + typeof e);
        return "" === e ? C : BigInt("0x" + e);
      }
      let N = { _0: 48, _9: 57, A: 65, F: 70, a: 97, f: 102 };
      function F(e) {
        return e >= N._0 && e <= N._9
          ? e - N._0
          : e >= N.A && e <= N.F
          ? e - (N.A - 10)
          : e >= N.a && e <= N.f
          ? e - (N.a - 10)
          : void 0;
      }
      function T(e) {
        if ("string" != typeof e)
          throw Error("hex string expected, got " + typeof e);
        let t = e.length,
          r = t / 2;
        if (t % 2)
          throw Error("hex string expected, got unpadded hex of length " + t);
        let n = new Uint8Array(r);
        for (let t = 0, i = 0; t < r; t++, i += 2) {
          let r = F(e.charCodeAt(i)),
            o = F(e.charCodeAt(i + 1));
          if (void 0 === r || void 0 === o)
            throw Error(
              'hex string expected, got non-hex character "' +
                (e[i] + e[i + 1]) +
                '" at index ' +
                i
            );
          n[t] = 16 * r + o;
        }
        return n;
      }
      function U(e) {
        return O(e), R(B(Uint8Array.from(e).reverse()));
      }
      function L(e, t) {
        return T(e.toString(16).padStart(2 * t, "0"));
      }
      function P(e, t) {
        return L(e, t).reverse();
      }
      function j(e, t, r) {
        let n;
        if ("string" == typeof t)
          try {
            n = T(t);
          } catch (t) {
            throw Error(e + " must be hex string or Uint8Array, cause: " + t);
          }
        else if (S(t)) n = Uint8Array.from(t);
        else throw Error(e + " must be hex string or Uint8Array");
        let i = n.length;
        if ("number" == typeof r && i !== r)
          throw Error(e + " of length " + r + " expected, got " + i);
        return n;
      }
      function z() {
        for (var e = arguments.length, t = Array(e), r = 0; r < e; r++)
          t[r] = arguments[r];
        let n = 0;
        for (let e = 0; e < t.length; e++) {
          let r = t[e];
          O(r), (n += r.length);
        }
        let i = new Uint8Array(n);
        for (let e = 0, r = 0; e < t.length; e++) {
          let n = t[e];
          i.set(n, r), (r += n.length);
        }
        return i;
      }
      let k = (e) => "bigint" == typeof e && C <= e;
      function M(e, t, r, n) {
        if (!(k(t) && k(r) && k(n)) || !(r <= t) || !(t < n))
          throw Error(
            "expected valid " + e + ": " + r + " <= n < " + n + ", got " + t
          );
      }
      let W = (e) => (_ << BigInt(e - 1)) - x,
        H = {
          bigint: (e) => "bigint" == typeof e,
          function: (e) => "function" == typeof e,
          boolean: (e) => "boolean" == typeof e,
          string: (e) => "string" == typeof e,
          stringOrUint8Array: (e) => "string" == typeof e || S(e),
          isSafeInteger: (e) => Number.isSafeInteger(e),
          array: (e) => Array.isArray(e),
          field: (e, t) => t.Fp.isValid(e),
          hash: (e) =>
            "function" == typeof e && Number.isSafeInteger(e.outputLen),
        };
      function J(e, t) {
        let r =
            arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          n = (t, r, n) => {
            let i = H[r];
            if ("function" != typeof i)
              throw Error("invalid validator function");
            let o = e[t];
            if (!(n && void 0 === o) && !i(o, e))
              throw Error(
                "param " +
                  String(t) +
                  " is invalid. Expected " +
                  r +
                  ", got " +
                  o
              );
          };
        for (let [e, r] of Object.entries(t)) n(e, r, !1);
        for (let [e, t] of Object.entries(r)) n(e, t, !0);
        return e;
      }
      function V(e) {
        let t = new WeakMap();
        return function (r) {
          for (
            var n = arguments.length, i = Array(n > 1 ? n - 1 : 0), o = 1;
            o < n;
            o++
          )
            i[o - 1] = arguments[o];
          let u = t.get(r);
          if (void 0 !== u) return u;
          let a = e(r, ...i);
          return t.set(r, a), a;
        };
      }
      let K = BigInt(0),
        q = BigInt(1),
        Y = BigInt(2),
        G = BigInt(3),
        Z = BigInt(4),
        X = BigInt(5),
        Q = BigInt(8);
      function $(e, t) {
        let r = e % t;
        return r >= K ? r : t + r;
      }
      function ee(e, t, r) {
        let n = e;
        for (; t-- > K; ) (n *= n), (n %= r);
        return n;
      }
      function et(e, t) {
        if (e === K) throw Error("invert: expected non-zero number");
        if (t <= K) throw Error("invert: expected positive modulus, got " + t);
        let r = $(e, t),
          n = t,
          i = K,
          o = q;
        for (; r !== K; ) {
          let e = n / r,
            t = n % r,
            u = i - o * e;
          (n = r), (r = t), (i = o), (o = u);
        }
        if (n !== q) throw Error("invert: does not exist");
        return $(i, t);
      }
      let er = (e, t) => ($(e, t) & q) === q,
        en = [
          "create",
          "isValid",
          "is0",
          "neg",
          "inv",
          "sqrt",
          "sqr",
          "eql",
          "add",
          "sub",
          "mul",
          "pow",
          "div",
          "addN",
          "subN",
          "mulN",
          "sqrN",
        ];
      function ei(e, t) {
        let r = void 0 !== t ? t : e.toString(2).length;
        return { nBitLength: r, nByteLength: Math.ceil(r / 8) };
      }
      function eo(e, t) {
        let r,
          n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          i =
            arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        if (e <= K) throw Error("invalid field: expected ORDER > 0, got " + e);
        let { nBitLength: o, nByteLength: u } = ei(e, t);
        if (u > 2048)
          throw Error("invalid field: expected ORDER of <= 2048 bytes");
        let a = Object.freeze({
          ORDER: e,
          isLE: n,
          BITS: o,
          BYTES: u,
          MASK: W(o),
          ZERO: K,
          ONE: q,
          create: (t) => $(t, e),
          isValid: (t) => {
            if ("bigint" != typeof t)
              throw Error(
                "invalid field element: expected bigint, got " + typeof t
              );
            return K <= t && t < e;
          },
          is0: (e) => e === K,
          isOdd: (e) => (e & q) === q,
          neg: (t) => $(-t, e),
          eql: (e, t) => e === t,
          sqr: (t) => $(t * t, e),
          add: (t, r) => $(t + r, e),
          sub: (t, r) => $(t - r, e),
          mul: (t, r) => $(t * r, e),
          pow: (e, t) =>
            (function (e, t, r) {
              if (r < K) throw Error("invalid exponent, negatives unsupported");
              if (r === K) return e.ONE;
              if (r === q) return t;
              let n = e.ONE,
                i = t;
              for (; r > K; )
                r & q && (n = e.mul(n, i)), (i = e.sqr(i)), (r >>= q);
              return n;
            })(a, e, t),
          div: (t, r) => $(t * et(r, e), e),
          sqrN: (e) => e * e,
          addN: (e, t) => e + t,
          subN: (e, t) => e - t,
          mulN: (e, t) => e * t,
          inv: (t) => et(t, e),
          sqrt:
            i.sqrt ||
            ((t) => (
              r ||
                (r = (function (e) {
                  if (e % Z === G) {
                    let t = (e + q) / Z;
                    return function (e, r) {
                      let n = e.pow(r, t);
                      if (!e.eql(e.sqr(n), r))
                        throw Error("Cannot find square root");
                      return n;
                    };
                  }
                  if (e % Q === X) {
                    let t = (e - X) / Q;
                    return function (e, r) {
                      let n = e.mul(r, Y),
                        i = e.pow(n, t),
                        o = e.mul(r, i),
                        u = e.mul(e.mul(o, Y), i),
                        a = e.mul(o, e.sub(u, e.ONE));
                      if (!e.eql(e.sqr(a), r))
                        throw Error("Cannot find square root");
                      return a;
                    };
                  }
                  return (function (e) {
                    let t, r, n;
                    let i = (e - q) / Y;
                    for (t = e - q, r = 0; t % Y === K; t /= Y, r++);
                    for (
                      n = Y;
                      n < e &&
                      (function (e, t, r) {
                        if (t < K)
                          throw Error(
                            "invalid exponent, negatives unsupported"
                          );
                        if (r <= K) throw Error("invalid modulus");
                        if (r === q) return K;
                        let n = q;
                        for (; t > K; )
                          t & q && (n = (n * e) % r),
                            (e = (e * e) % r),
                            (t >>= q);
                        return n;
                      })(n, i, e) !==
                        e - q;
                      n++
                    )
                      if (n > 1e3)
                        throw Error(
                          "Cannot find square root: likely non-prime P"
                        );
                    if (1 === r) {
                      let t = (e + q) / Z;
                      return function (e, r) {
                        let n = e.pow(r, t);
                        if (!e.eql(e.sqr(n), r))
                          throw Error("Cannot find square root");
                        return n;
                      };
                    }
                    let o = (t + q) / Y;
                    return function (e, u) {
                      if (e.pow(u, i) === e.neg(e.ONE))
                        throw Error("Cannot find square root");
                      let a = r,
                        s = e.pow(e.mul(e.ONE, n), t),
                        l = e.pow(u, o),
                        c = e.pow(u, t);
                      for (; !e.eql(c, e.ONE); ) {
                        if (e.eql(c, e.ZERO)) return e.ZERO;
                        let t = 1;
                        for (let r = e.sqr(c); t < a && !e.eql(r, e.ONE); t++)
                          r = e.sqr(r);
                        let r = e.pow(s, q << BigInt(a - t - 1));
                        (s = e.sqr(r)),
                          (l = e.mul(l, r)),
                          (c = e.mul(c, s)),
                          (a = t);
                      }
                      return l;
                    };
                  })(e);
                })(e)),
              r(a, t)
            )),
          invertBatch: (e) =>
            (function (e, t) {
              let r = Array(t.length),
                n = t.reduce(
                  (t, n, i) => (e.is0(n) ? t : ((r[i] = t), e.mul(t, n))),
                  e.ONE
                ),
                i = e.inv(n);
              return (
                t.reduceRight(
                  (t, n, i) =>
                    e.is0(n) ? t : ((r[i] = e.mul(t, r[i])), e.mul(t, n)),
                  i
                ),
                r
              );
            })(a, e),
          cmov: (e, t, r) => (r ? t : e),
          toBytes: (e) => (n ? P(e, u) : L(e, u)),
          fromBytes: (e) => {
            if (e.length !== u)
              throw Error(
                "Field.fromBytes: expected " + u + " bytes, got " + e.length
              );
            return n ? U(e) : R(B(e));
          },
        });
        return Object.freeze(a);
      }
      let eu = BigInt(0),
        ea = BigInt(1);
      function es(e, t) {
        let r = t.negate();
        return e ? r : t;
      }
      function el(e, t) {
        if (!Number.isSafeInteger(e) || e <= 0 || e > t)
          throw Error(
            "invalid window size, expected [1.." + t + "], got W=" + e
          );
      }
      function ec(e, t) {
        return (
          el(e, t), { windows: Math.ceil(t / e) + 1, windowSize: 2 ** (e - 1) }
        );
      }
      let ef = new WeakMap(),
        eD = new WeakMap();
      function ed(e) {
        return eD.get(e) || 1;
      }
      let eh = BigInt(0),
        ep = BigInt(1),
        eb = BigInt(2),
        eg = BigInt(8),
        ey = { zip215: !0 };
      BigInt(0), BigInt(1);
      let eE = BigInt(
          "57896044618658097711785492504343953926634992332820282019728792003956564819949"
        ),
        em = BigInt(
          "19681161376707505956807079304988542015446066515923890162744021073123829784752"
        );
      BigInt(0);
      let ev = BigInt(1),
        ew = BigInt(2);
      BigInt(3);
      let eC = BigInt(5),
        ex = BigInt(8),
        e_ = eo(eE, void 0, !0),
        eS = (function (e) {
          var t;
          let r = (function (e) {
              let t =
                (J(
                  e.Fp,
                  en.reduce((e, t) => ((e[t] = "function"), e), {
                    ORDER: "bigint",
                    MASK: "bigint",
                    BYTES: "isSafeInteger",
                    BITS: "isSafeInteger",
                  })
                ),
                J(
                  e,
                  { n: "bigint", h: "bigint", Gx: "field", Gy: "field" },
                  { nBitLength: "isSafeInteger", nByteLength: "isSafeInteger" }
                ),
                Object.freeze({
                  ...ei(e.n, e.nBitLength),
                  ...e,
                  p: e.Fp.ORDER,
                }));
              return (
                J(
                  e,
                  {
                    hash: "function",
                    a: "bigint",
                    d: "bigint",
                    randomBytes: "function",
                  },
                  {
                    adjustScalarBytes: "function",
                    domain: "function",
                    uvRatio: "function",
                    mapToCurve: "function",
                  }
                ),
                Object.freeze({ ...t })
              );
            })(e),
            {
              Fp: n,
              n: i,
              prehash: o,
              hash: u,
              randomBytes: a,
              nByteLength: s,
              h: l,
            } = r,
            c = eb << (BigInt(8 * s) - ep),
            f = n.create,
            D = eo(r.n, r.nBitLength),
            d =
              r.uvRatio ||
              ((e, t) => {
                try {
                  return { isValid: !0, value: n.sqrt(e * n.inv(t)) };
                } catch (e) {
                  return { isValid: !1, value: eh };
                }
              }),
            h = r.adjustScalarBytes || ((e) => e),
            p =
              r.domain ||
              ((e, t, r) => {
                if ((A("phflag", r), t.length || r))
                  throw Error("Contexts/pre-hash are not supported");
                return e;
              });
          function b(e, t) {
            M("coordinate " + e, t, eh, c);
          }
          function g(e) {
            if (!(e instanceof m)) throw Error("ExtendedPoint expected");
          }
          let y = V((e, t) => {
              let { ex: r, ey: i, ez: o } = e,
                u = e.is0();
              null == t && (t = u ? eg : n.inv(o));
              let a = f(r * t),
                s = f(i * t),
                l = f(o * t);
              if (u) return { x: eh, y: ep };
              if (l !== ep) throw Error("invZ was invalid");
              return { x: a, y: s };
            }),
            E = V((e) => {
              let { a: t, d: n } = r;
              if (e.is0()) throw Error("bad point: ZERO");
              let { ex: i, ey: o, ez: u, et: a } = e,
                s = f(i * i),
                l = f(o * o),
                c = f(u * u),
                D = f(c * c),
                d = f(s * t);
              if (f(c * f(d + l)) !== f(D + f(n * f(s * l))))
                throw Error("bad point: equation left != right (1)");
              if (f(i * o) !== f(u * a))
                throw Error("bad point: equation left != right (2)");
              return !0;
            });
          class m {
            get x() {
              return this.toAffine().x;
            }
            get y() {
              return this.toAffine().y;
            }
            static fromAffine(e) {
              if (e instanceof m) throw Error("extended point not allowed");
              let { x: t, y: r } = e || {};
              return b("x", t), b("y", r), new m(t, r, ep, f(t * r));
            }
            static normalizeZ(e) {
              let t = n.invertBatch(e.map((e) => e.ez));
              return e.map((e, r) => e.toAffine(t[r])).map(m.fromAffine);
            }
            static msm(e, t) {
              return (function (e, t, r, n) {
                if (
                  ((function (e, t) {
                    if (!Array.isArray(e)) throw Error("array expected");
                    e.forEach((e, r) => {
                      if (!(e instanceof t))
                        throw Error("invalid point at index " + r);
                    });
                  })(r, e),
                  (function (e, t) {
                    if (!Array.isArray(e))
                      throw Error("array of scalars expected");
                    e.forEach((e, r) => {
                      if (!t.isValid(e))
                        throw Error("invalid scalar at index " + r);
                    });
                  })(n, t),
                  r.length !== n.length)
                )
                  throw Error(
                    "arrays of points and scalars must have equal length"
                  );
                let i = e.ZERO,
                  o = (function (e) {
                    let t;
                    for (t = 0; e > C; e >>= x, t += 1);
                    return t;
                  })(BigInt(r.length)),
                  u = o > 12 ? o - 3 : o > 4 ? o - 2 : o ? 2 : 1,
                  a = (1 << u) - 1,
                  s = Array(a + 1).fill(i),
                  l = Math.floor((t.BITS - 1) / u) * u,
                  c = i;
                for (let e = l; e >= 0; e -= u) {
                  s.fill(i);
                  for (let t = 0; t < n.length; t++) {
                    let i = Number((n[t] >> BigInt(e)) & BigInt(a));
                    s[i] = s[i].add(r[t]);
                  }
                  let t = i;
                  for (let e = s.length - 1, r = i; e > 0; e--)
                    (r = r.add(s[e])), (t = t.add(r));
                  if (((c = c.add(t)), 0 !== e))
                    for (let e = 0; e < u; e++) c = c.double();
                }
                return c;
              })(m, D, e, t);
            }
            _setWindowSize(e) {
              _.setWindowSize(this, e);
            }
            assertValidity() {
              E(this);
            }
            equals(e) {
              g(e);
              let { ex: t, ey: r, ez: n } = this,
                { ex: i, ey: o, ez: u } = e,
                a = f(t * u),
                s = f(i * n),
                l = f(r * u),
                c = f(o * n);
              return a === s && l === c;
            }
            is0() {
              return this.equals(m.ZERO);
            }
            negate() {
              return new m(f(-this.ex), this.ey, this.ez, f(-this.et));
            }
            double() {
              let { a: e } = r,
                { ex: t, ey: n, ez: i } = this,
                o = f(t * t),
                u = f(n * n),
                a = f(eb * f(i * i)),
                s = f(e * o),
                l = t + n,
                c = f(f(l * l) - o - u),
                D = s + u,
                d = D - a,
                h = s - u,
                p = f(c * d),
                b = f(D * h),
                g = f(c * h);
              return new m(p, b, f(d * D), g);
            }
            add(e) {
              g(e);
              let { a: t, d: n } = r,
                { ex: i, ey: o, ez: u, et: a } = this,
                { ex: s, ey: l, ez: c, et: D } = e;
              if (t === BigInt(-1)) {
                let e = f((o - i) * (l + s)),
                  t = f((o + i) * (l - s)),
                  r = f(t - e);
                if (r === eh) return this.double();
                let n = f(u * eb * D),
                  d = f(a * eb * c),
                  h = d + n,
                  p = t + e,
                  b = d - n,
                  g = f(h * r),
                  y = f(p * b),
                  E = f(h * b);
                return new m(g, y, f(r * p), E);
              }
              let d = f(i * s),
                h = f(o * l),
                p = f(a * n * D),
                b = f(u * c),
                y = f((i + o) * (s + l) - d - h),
                E = b - p,
                v = b + p,
                w = f(h - t * d),
                C = f(y * E),
                x = f(v * w),
                _ = f(y * w);
              return new m(C, x, f(E * v), _);
            }
            subtract(e) {
              return this.add(e.negate());
            }
            wNAF(e) {
              return _.wNAFCached(this, e, m.normalizeZ);
            }
            multiply(e) {
              M("scalar", e, ep, i);
              let { p: t, f: r } = this.wNAF(e);
              return m.normalizeZ([t, r])[0];
            }
            multiplyUnsafe(e) {
              let t =
                arguments.length > 1 && void 0 !== arguments[1]
                  ? arguments[1]
                  : m.ZERO;
              return (
                M("scalar", e, eh, i),
                e === eh
                  ? w
                  : this.is0() || e === ep
                  ? this
                  : _.wNAFCachedUnsafe(this, e, m.normalizeZ, t)
              );
            }
            isSmallOrder() {
              return this.multiplyUnsafe(l).is0();
            }
            isTorsionFree() {
              return _.unsafeLadder(this, i).is0();
            }
            toAffine(e) {
              return y(this, e);
            }
            clearCofactor() {
              let { h: e } = r;
              return e === ep ? this : this.multiplyUnsafe(e);
            }
            static fromHex(e) {
              let t =
                  arguments.length > 1 &&
                  void 0 !== arguments[1] &&
                  arguments[1],
                { d: i, a: o } = r,
                u = n.BYTES;
              (e = j("pointHex", e, u)), A("zip215", t);
              let a = e.slice(),
                s = e[u - 1];
              a[u - 1] = -129 & s;
              let l = U(a);
              M("pointHex.y", l, eh, t ? c : n.ORDER);
              let D = f(l * l),
                { isValid: h, value: p } = d(f(D - ep), f(i * D - o));
              if (!h) throw Error("Point.fromHex: invalid y coordinate");
              let b = (p & ep) === ep,
                g = (128 & s) != 0;
              if (!t && p === eh && g)
                throw Error("Point.fromHex: x=0 and x_0=1");
              return g !== b && (p = f(-p)), m.fromAffine({ x: p, y: l });
            }
            static fromPrivateKey(e) {
              return S(e).point;
            }
            toRawBytes() {
              let { x: e, y: t } = this.toAffine(),
                r = P(t, n.BYTES);
              return (r[r.length - 1] |= e & ep ? 128 : 0), r;
            }
            toHex() {
              return B(this.toRawBytes());
            }
            constructor(e, t, r, n) {
              (this.ex = e),
                (this.ey = t),
                (this.ez = r),
                (this.et = n),
                b("x", e),
                b("y", t),
                b("z", r),
                b("t", n),
                Object.freeze(this);
            }
          }
          (m.BASE = new m(r.Gx, r.Gy, ep, f(r.Gx * r.Gy))),
            (m.ZERO = new m(eh, ep, ep, eh));
          let { BASE: v, ZERO: w } = m,
            _ =
              ((t = 8 * s),
              {
                constTimeNegate: es,
                hasPrecomputes: (e) => 1 !== ed(e),
                unsafeLadder(e, t) {
                  let r =
                      arguments.length > 2 && void 0 !== arguments[2]
                        ? arguments[2]
                        : m.ZERO,
                    n = e;
                  for (; t > eu; )
                    t & ea && (r = r.add(n)), (n = n.double()), (t >>= ea);
                  return r;
                },
                precomputeWindow(e, r) {
                  let { windows: n, windowSize: i } = ec(r, t),
                    o = [],
                    u = e,
                    a = u;
                  for (let e = 0; e < n; e++) {
                    (a = u), o.push(a);
                    for (let e = 1; e < i; e++) (a = a.add(u)), o.push(a);
                    u = a.double();
                  }
                  return o;
                },
                wNAF(e, r, n) {
                  let { windows: i, windowSize: o } = ec(e, t),
                    u = m.ZERO,
                    a = m.BASE,
                    s = BigInt(2 ** e - 1),
                    l = 2 ** e,
                    c = BigInt(e);
                  for (let e = 0; e < i; e++) {
                    let t = e * o,
                      i = Number(n & s);
                    (n >>= c), i > o && ((i -= l), (n += ea));
                    let f = t + Math.abs(i) - 1,
                      D = e % 2 != 0,
                      d = i < 0;
                    0 === i
                      ? (a = a.add(es(D, r[t])))
                      : (u = u.add(es(d, r[f])));
                  }
                  return { p: u, f: a };
                },
                wNAFUnsafe(e, r, n) {
                  let i =
                      arguments.length > 3 && void 0 !== arguments[3]
                        ? arguments[3]
                        : m.ZERO,
                    { windows: o, windowSize: u } = ec(e, t),
                    a = BigInt(2 ** e - 1),
                    s = 2 ** e,
                    l = BigInt(e);
                  for (let e = 0; e < o; e++) {
                    let t = e * u;
                    if (n === eu) break;
                    let o = Number(n & a);
                    if (((n >>= l), o > u && ((o -= s), (n += ea)), 0 === o))
                      continue;
                    let c = r[t + Math.abs(o) - 1];
                    o < 0 && (c = c.negate()), (i = i.add(c));
                  }
                  return i;
                },
                getPrecomputes(e, t, r) {
                  let n = ef.get(t);
                  return (
                    n ||
                      ((n = this.precomputeWindow(t, e)),
                      1 !== e && ef.set(t, r(n))),
                    n
                  );
                },
                wNAFCached(e, t, r) {
                  let n = ed(e);
                  return this.wNAF(n, this.getPrecomputes(n, e, r), t);
                },
                wNAFCachedUnsafe(e, t, r, n) {
                  let i = ed(e);
                  return 1 === i
                    ? this.unsafeLadder(e, t, n)
                    : this.wNAFUnsafe(i, this.getPrecomputes(i, e, r), t, n);
                },
                setWindowSize(e, r) {
                  el(r, t), eD.set(e, r), ef.delete(e);
                },
              });
          function S(e) {
            let t = n.BYTES;
            e = j("private key", e, t);
            let r = j("hashed private key", u(e), 2 * t),
              o = h(r.slice(0, t)),
              a = r.slice(t, 2 * t),
              s = $(U(o), i),
              l = v.multiply(s),
              c = l.toRawBytes();
            return { head: o, prefix: a, scalar: s, point: l, pointBytes: c };
          }
          function O() {
            let e =
              arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : new Uint8Array();
            for (
              var t = arguments.length, r = Array(t > 1 ? t - 1 : 0), n = 1;
              n < t;
              n++
            )
              r[n - 1] = arguments[n];
            return $(U(u(p(z(...r), j("context", e), !!o))), i);
          }
          return (
            v._setWindowSize(8),
            {
              CURVE: r,
              getPublicKey: function (e) {
                return S(e).pointBytes;
              },
              sign: function (e, t) {
                let r =
                  arguments.length > 2 && void 0 !== arguments[2]
                    ? arguments[2]
                    : {};
                (e = j("message", e)), o && (e = o(e));
                let { prefix: u, scalar: a, pointBytes: s } = S(t),
                  l = O(r.context, u, e),
                  c = v.multiply(l).toRawBytes(),
                  f = $(l + O(r.context, c, s, e) * a, i);
                return (
                  M("signature.s", f, eh, i),
                  j("result", z(c, P(f, n.BYTES)), 2 * n.BYTES)
                );
              },
              verify: function (e, t, r) {
                let i,
                  u,
                  a,
                  s =
                    arguments.length > 3 && void 0 !== arguments[3]
                      ? arguments[3]
                      : ey,
                  { context: l, zip215: c } = s,
                  f = n.BYTES;
                (e = j("signature", e, 2 * f)),
                  (t = j("message", t)),
                  (r = j("publicKey", r, f)),
                  void 0 !== c && A("zip215", c),
                  o && (t = o(t));
                let D = U(e.slice(f, 2 * f));
                try {
                  (i = m.fromHex(r, c)),
                    (u = m.fromHex(e.slice(0, f), c)),
                    (a = v.multiplyUnsafe(D));
                } catch (e) {
                  return !1;
                }
                if (!c && i.isSmallOrder()) return !1;
                let d = O(l, u.toRawBytes(), i.toRawBytes(), t);
                return u
                  .add(i.multiplyUnsafe(d))
                  .subtract(a)
                  .clearCofactor()
                  .equals(m.ZERO);
              },
              ExtendedPoint: m,
              utils: {
                getExtendedPublicKey: S,
                randomPrivateKey: () => a(n.BYTES),
                precompute() {
                  let e =
                      arguments.length > 0 && void 0 !== arguments[0]
                        ? arguments[0]
                        : 8,
                    t =
                      arguments.length > 1 && void 0 !== arguments[1]
                        ? arguments[1]
                        : m.BASE;
                  return t._setWindowSize(e), t.multiply(BigInt(3)), t;
                },
              },
            }
          );
        })({
          a: BigInt(-1),
          d: BigInt(
            "37095705934669439343138083508754565189542113879843219016388785533085940283555"
          ),
          Fp: e_,
          n: BigInt(
            "7237005577332262213973186563042994240857116359379907606001950938285454250989"
          ),
          h: ex,
          Gx: BigInt(
            "15112221349535400772501151409588531511454012693041857206046113283949847762202"
          ),
          Gy: BigInt(
            "46316835694926478169428394003475163141307993866256225615783033603165251855960"
          ),
          hash: w,
          randomBytes: f,
          adjustScalarBytes: function (e) {
            return (e[0] &= 248), (e[31] &= 127), (e[31] |= 64), e;
          },
          uvRatio: function (e, t) {
            let r = $(t * t * t, eE),
              n = (function (e) {
                let t = BigInt(10),
                  r = BigInt(20),
                  n = BigInt(40),
                  i = BigInt(80),
                  o = (((e * e) % eE) * e) % eE,
                  u = (ee(o, ew, eE) * o) % eE,
                  a = (ee(u, ev, eE) * e) % eE,
                  s = (ee(a, eC, eE) * a) % eE,
                  l = (ee(s, t, eE) * s) % eE,
                  c = (ee(l, r, eE) * l) % eE,
                  f = (ee(c, n, eE) * c) % eE,
                  D = (ee(f, i, eE) * f) % eE,
                  d = (ee(D, i, eE) * f) % eE,
                  h = (ee(d, t, eE) * s) % eE;
                return { pow_p_5_8: (ee(h, ew, eE) * e) % eE, b2: o };
              })(e * $(r * r * t, eE)).pow_p_5_8,
              i = $(e * r * n, eE),
              o = $(t * i * i, eE),
              u = i,
              a = $(i * em, eE),
              s = o === e,
              l = o === $(-e, eE),
              c = o === $(-e * em, eE);
            return (
              s && (i = u),
              (l || c) && (i = a),
              er(i, eE) && (i = $(-i, eE)),
              { isValid: s || l, value: i }
            );
          },
        }),
        eO = "base64url",
        eA = "utf8",
        eI = "utf8",
        eB = "base58btc";
      function eR(e) {
        return null != globalThis.Buffer
          ? new Uint8Array(e.buffer, e.byteOffset, e.byteLength)
          : e;
      }
      function eN() {
        let e =
          arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return null != globalThis.Buffer &&
          null != globalThis.Buffer.allocUnsafe
          ? eR(globalThis.Buffer.allocUnsafe(e))
          : new Uint8Array(e);
      }
      function eF(e, t) {
        t || (t = e.reduce((e, t) => e + t.length, 0));
        let r = eN(t),
          n = 0;
        for (let t of e) r.set(t, n), (n += t.length);
        return eR(r);
      }
      var eT = function (e, t) {
        if (e.length >= 255) throw TypeError("Alphabet too long");
        for (var r = new Uint8Array(256), n = 0; n < r.length; n++) r[n] = 255;
        for (var i = 0; i < e.length; i++) {
          var o = e.charAt(i),
            u = o.charCodeAt(0);
          if (255 !== r[u]) throw TypeError(o + " is ambiguous");
          r[u] = i;
        }
        var a = e.length,
          s = e.charAt(0),
          l = Math.log(a) / Math.log(256),
          c = Math.log(256) / Math.log(a);
        function f(e) {
          if ("string" != typeof e) throw TypeError("Expected String");
          if (0 === e.length) return new Uint8Array();
          var t = 0;
          if (" " !== e[0]) {
            for (var n = 0, i = 0; e[t] === s; ) n++, t++;
            for (
              var o = ((e.length - t) * l + 1) >>> 0, u = new Uint8Array(o);
              e[t];

            ) {
              var c = r[e.charCodeAt(t)];
              if (255 === c) return;
              for (
                var f = 0, D = o - 1;
                (0 !== c || f < i) && -1 !== D;
                D--, f++
              )
                (c += (a * u[D]) >>> 0),
                  (u[D] = c % 256 >>> 0),
                  (c = (c / 256) >>> 0);
              if (0 !== c) throw Error("Non-zero carry");
              (i = f), t++;
            }
            if (" " !== e[t]) {
              for (var d = o - i; d !== o && 0 === u[d]; ) d++;
              for (var h = new Uint8Array(n + (o - d)), p = n; d !== o; )
                h[p++] = u[d++];
              return h;
            }
          }
        }
        return {
          encode: function (t) {
            if (
              (t instanceof Uint8Array ||
                (ArrayBuffer.isView(t)
                  ? (t = new Uint8Array(t.buffer, t.byteOffset, t.byteLength))
                  : Array.isArray(t) && (t = Uint8Array.from(t))),
              !(t instanceof Uint8Array))
            )
              throw TypeError("Expected Uint8Array");
            if (0 === t.length) return "";
            for (var r = 0, n = 0, i = 0, o = t.length; i !== o && 0 === t[i]; )
              i++, r++;
            for (
              var u = ((o - i) * c + 1) >>> 0, l = new Uint8Array(u);
              i !== o;

            ) {
              for (
                var f = t[i], D = 0, d = u - 1;
                (0 !== f || D < n) && -1 !== d;
                d--, D++
              )
                (f += (256 * l[d]) >>> 0),
                  (l[d] = f % a >>> 0),
                  (f = (f / a) >>> 0);
              if (0 !== f) throw Error("Non-zero carry");
              (n = D), i++;
            }
            for (var h = u - n; h !== u && 0 === l[h]; ) h++;
            for (var p = s.repeat(r); h < u; ++h) p += e.charAt(l[h]);
            return p;
          },
          decodeUnsafe: f,
          decode: function (e) {
            var r = f(e);
            if (r) return r;
            throw Error("Non-".concat(t, " character"));
          },
        };
      };
      let eU = (e) => {
          if (e instanceof Uint8Array && "Uint8Array" === e.constructor.name)
            return e;
          if (e instanceof ArrayBuffer) return new Uint8Array(e);
          if (ArrayBuffer.isView(e))
            return new Uint8Array(e.buffer, e.byteOffset, e.byteLength);
          throw Error("Unknown type, must be binary type");
        },
        eL = (e) => new TextEncoder().encode(e),
        eP = (e) => new TextDecoder().decode(e);
      class ej {
        encode(e) {
          if (e instanceof Uint8Array)
            return "".concat(this.prefix).concat(this.baseEncode(e));
          throw Error("Unknown type, must be binary type");
        }
        constructor(e, t, r) {
          (this.name = e), (this.prefix = t), (this.baseEncode = r);
        }
      }
      class ez {
        decode(e) {
          if ("string" == typeof e) {
            if (e.codePointAt(0) !== this.prefixCodePoint)
              throw Error(
                "Unable to decode multibase string "
                  .concat(JSON.stringify(e), ", ")
                  .concat(
                    this.name,
                    " decoder only supports inputs prefixed with "
                  )
                  .concat(this.prefix)
              );
            return this.baseDecode(e.slice(this.prefix.length));
          }
          throw Error("Can only multibase decode strings");
        }
        or(e) {
          return eM(this, e);
        }
        constructor(e, t, r) {
          if (((this.name = e), (this.prefix = t), void 0 === t.codePointAt(0)))
            throw Error("Invalid prefix character");
          (this.prefixCodePoint = t.codePointAt(0)), (this.baseDecode = r);
        }
      }
      class ek {
        or(e) {
          return eM(this, e);
        }
        decode(e) {
          let t = e[0],
            r = this.decoders[t];
          if (r) return r.decode(e);
          throw RangeError(
            "Unable to decode multibase string "
              .concat(JSON.stringify(e), ", only inputs prefixed with ")
              .concat(Object.keys(this.decoders), " are supported")
          );
        }
        constructor(e) {
          this.decoders = e;
        }
      }
      let eM = (e, t) =>
        new ek({
          ...(e.decoders || { [e.prefix]: e }),
          ...(t.decoders || { [t.prefix]: t }),
        });
      class eW {
        encode(e) {
          return this.encoder.encode(e);
        }
        decode(e) {
          return this.decoder.decode(e);
        }
        constructor(e, t, r, n) {
          (this.name = e),
            (this.prefix = t),
            (this.baseEncode = r),
            (this.baseDecode = n),
            (this.encoder = new ej(e, t, r)),
            (this.decoder = new ez(e, t, n));
        }
      }
      let eH = (e) => {
          let { name: t, prefix: r, encode: n, decode: i } = e;
          return new eW(t, r, n, i);
        },
        eJ = (e) => {
          let { prefix: t, name: r, alphabet: n } = e,
            { encode: i, decode: o } = eT(n, r);
          return eH({ prefix: t, name: r, encode: i, decode: (e) => eU(o(e)) });
        },
        eV = (e, t, r, n) => {
          let i = {};
          for (let e = 0; e < t.length; ++e) i[t[e]] = e;
          let o = e.length;
          for (; "=" === e[o - 1]; ) --o;
          let u = new Uint8Array(((o * r) / 8) | 0),
            a = 0,
            s = 0,
            l = 0;
          for (let t = 0; t < o; ++t) {
            let o = i[e[t]];
            if (void 0 === o) throw SyntaxError("Non-".concat(n, " character"));
            (s = (s << r) | o),
              (a += r) >= 8 && ((a -= 8), (u[l++] = 255 & (s >> a)));
          }
          if (a >= r || 255 & (s << (8 - a)))
            throw SyntaxError("Unexpected end of data");
          return u;
        },
        eK = (e, t, r) => {
          let n = "=" === t[t.length - 1],
            i = (1 << r) - 1,
            o = "",
            u = 0,
            a = 0;
          for (let n = 0; n < e.length; ++n)
            for (a = (a << 8) | e[n], u += 8; u > r; )
              (u -= r), (o += t[i & (a >> u)]);
          if ((u && (o += t[i & (a << (r - u))]), n))
            for (; (o.length * r) & 7; ) o += "=";
          return o;
        },
        eq = (e) => {
          let { name: t, prefix: r, bitsPerChar: n, alphabet: i } = e;
          return eH({
            prefix: r,
            name: t,
            encode: (e) => eK(e, i, n),
            decode: (e) => eV(e, i, n, t),
          });
        };
      var eY = Object.freeze({
          __proto__: null,
          identity: eH({
            prefix: "\x00",
            name: "identity",
            encode: (e) => eP(e),
            decode: (e) => eL(e),
          }),
        }),
        eG = Object.freeze({
          __proto__: null,
          base2: eq({
            prefix: "0",
            name: "base2",
            alphabet: "01",
            bitsPerChar: 1,
          }),
        }),
        eZ = Object.freeze({
          __proto__: null,
          base8: eq({
            prefix: "7",
            name: "base8",
            alphabet: "01234567",
            bitsPerChar: 3,
          }),
        }),
        eX = Object.freeze({
          __proto__: null,
          base10: eJ({ prefix: "9", name: "base10", alphabet: "0123456789" }),
        }),
        eQ = Object.freeze({
          __proto__: null,
          base16: eq({
            prefix: "f",
            name: "base16",
            alphabet: "0123456789abcdef",
            bitsPerChar: 4,
          }),
          base16upper: eq({
            prefix: "F",
            name: "base16upper",
            alphabet: "0123456789ABCDEF",
            bitsPerChar: 4,
          }),
        });
      let e$ = eq({
          prefix: "b",
          name: "base32",
          alphabet: "abcdefghijklmnopqrstuvwxyz234567",
          bitsPerChar: 5,
        }),
        e0 = eq({
          prefix: "B",
          name: "base32upper",
          alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567",
          bitsPerChar: 5,
        }),
        e3 = eq({
          prefix: "c",
          name: "base32pad",
          alphabet: "abcdefghijklmnopqrstuvwxyz234567=",
          bitsPerChar: 5,
        }),
        e8 = eq({
          prefix: "C",
          name: "base32padupper",
          alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567=",
          bitsPerChar: 5,
        }),
        e1 = eq({
          prefix: "v",
          name: "base32hex",
          alphabet: "0123456789abcdefghijklmnopqrstuv",
          bitsPerChar: 5,
        }),
        e2 = eq({
          prefix: "V",
          name: "base32hexupper",
          alphabet: "0123456789ABCDEFGHIJKLMNOPQRSTUV",
          bitsPerChar: 5,
        });
      var e4 = Object.freeze({
          __proto__: null,
          base32: e$,
          base32upper: e0,
          base32pad: e3,
          base32padupper: e8,
          base32hex: e1,
          base32hexupper: e2,
          base32hexpad: eq({
            prefix: "t",
            name: "base32hexpad",
            alphabet: "0123456789abcdefghijklmnopqrstuv=",
            bitsPerChar: 5,
          }),
          base32hexpadupper: eq({
            prefix: "T",
            name: "base32hexpadupper",
            alphabet: "0123456789ABCDEFGHIJKLMNOPQRSTUV=",
            bitsPerChar: 5,
          }),
          base32z: eq({
            prefix: "h",
            name: "base32z",
            alphabet: "ybndrfg8ejkmcpqxot1uwisza345h769",
            bitsPerChar: 5,
          }),
        }),
        e5 = Object.freeze({
          __proto__: null,
          base36: eJ({
            prefix: "k",
            name: "base36",
            alphabet: "0123456789abcdefghijklmnopqrstuvwxyz",
          }),
          base36upper: eJ({
            prefix: "K",
            name: "base36upper",
            alphabet: "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ",
          }),
        }),
        e9 = Object.freeze({
          __proto__: null,
          base58btc: eJ({
            name: "base58btc",
            prefix: "z",
            alphabet:
              "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz",
          }),
          base58flickr: eJ({
            name: "base58flickr",
            prefix: "Z",
            alphabet:
              "123456789abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ",
          }),
        });
      let e6 = eq({
        prefix: "m",
        name: "base64",
        alphabet:
          "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",
        bitsPerChar: 6,
      });
      var e7 = Object.freeze({
        __proto__: null,
        base64: e6,
        base64pad: eq({
          prefix: "M",
          name: "base64pad",
          alphabet:
            "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",
          bitsPerChar: 6,
        }),
        base64url: eq({
          prefix: "u",
          name: "base64url",
          alphabet:
            "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",
          bitsPerChar: 6,
        }),
        base64urlpad: eq({
          prefix: "U",
          name: "base64urlpad",
          alphabet:
            "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_=",
          bitsPerChar: 6,
        }),
      });
      let te = Array.from(
          "\uD83D\uDE80\uD83E\uDE90☄\uD83D\uDEF0\uD83C\uDF0C\uD83C\uDF11\uD83C\uDF12\uD83C\uDF13\uD83C\uDF14\uD83C\uDF15\uD83C\uDF16\uD83C\uDF17\uD83C\uDF18\uD83C\uDF0D\uD83C\uDF0F\uD83C\uDF0E\uD83D\uDC09☀\uD83D\uDCBB\uD83D\uDDA5\uD83D\uDCBE\uD83D\uDCBF\uD83D\uDE02❤\uD83D\uDE0D\uD83E\uDD23\uD83D\uDE0A\uD83D\uDE4F\uD83D\uDC95\uD83D\uDE2D\uD83D\uDE18\uD83D\uDC4D\uD83D\uDE05\uD83D\uDC4F\uD83D\uDE01\uD83D\uDD25\uD83E\uDD70\uD83D\uDC94\uD83D\uDC96\uD83D\uDC99\uD83D\uDE22\uD83E\uDD14\uD83D\uDE06\uD83D\uDE44\uD83D\uDCAA\uD83D\uDE09☺\uD83D\uDC4C\uD83E\uDD17\uD83D\uDC9C\uD83D\uDE14\uD83D\uDE0E\uD83D\uDE07\uD83C\uDF39\uD83E\uDD26\uD83C\uDF89\uD83D\uDC9E✌✨\uD83E\uDD37\uD83D\uDE31\uD83D\uDE0C\uD83C\uDF38\uD83D\uDE4C\uD83D\uDE0B\uD83D\uDC97\uD83D\uDC9A\uD83D\uDE0F\uD83D\uDC9B\uD83D\uDE42\uD83D\uDC93\uD83E\uDD29\uD83D\uDE04\uD83D\uDE00\uD83D\uDDA4\uD83D\uDE03\uD83D\uDCAF\uD83D\uDE48\uD83D\uDC47\uD83C\uDFB6\uD83D\uDE12\uD83E\uDD2D❣\uD83D\uDE1C\uD83D\uDC8B\uD83D\uDC40\uD83D\uDE2A\uD83D\uDE11\uD83D\uDCA5\uD83D\uDE4B\uD83D\uDE1E\uD83D\uDE29\uD83D\uDE21\uD83E\uDD2A\uD83D\uDC4A\uD83E\uDD73\uD83D\uDE25\uD83E\uDD24\uD83D\uDC49\uD83D\uDC83\uD83D\uDE33✋\uD83D\uDE1A\uD83D\uDE1D\uD83D\uDE34\uD83C\uDF1F\uD83D\uDE2C\uD83D\uDE43\uD83C\uDF40\uD83C\uDF37\uD83D\uDE3B\uD83D\uDE13⭐✅\uD83E\uDD7A\uD83C\uDF08\uD83D\uDE08\uD83E\uDD18\uD83D\uDCA6✔\uD83D\uDE23\uD83C\uDFC3\uD83D\uDC90☹\uD83C\uDF8A\uD83D\uDC98\uD83D\uDE20☝\uD83D\uDE15\uD83C\uDF3A\uD83C\uDF82\uD83C\uDF3B\uD83D\uDE10\uD83D\uDD95\uD83D\uDC9D\uD83D\uDE4A\uD83D\uDE39\uD83D\uDDE3\uD83D\uDCAB\uD83D\uDC80\uD83D\uDC51\uD83C\uDFB5\uD83E\uDD1E\uD83D\uDE1B\uD83D\uDD34\uD83D\uDE24\uD83C\uDF3C\uD83D\uDE2B⚽\uD83E\uDD19☕\uD83C\uDFC6\uD83E\uDD2B\uD83D\uDC48\uD83D\uDE2E\uD83D\uDE46\uD83C\uDF7B\uD83C\uDF43\uD83D\uDC36\uD83D\uDC81\uD83D\uDE32\uD83C\uDF3F\uD83E\uDDE1\uD83C\uDF81⚡\uD83C\uDF1E\uD83C\uDF88❌✊\uD83D\uDC4B\uD83D\uDE30\uD83E\uDD28\uD83D\uDE36\uD83E\uDD1D\uD83D\uDEB6\uD83D\uDCB0\uD83C\uDF53\uD83D\uDCA2\uD83E\uDD1F\uD83D\uDE41\uD83D\uDEA8\uD83D\uDCA8\uD83E\uDD2C✈\uD83C\uDF80\uD83C\uDF7A\uD83E\uDD13\uD83D\uDE19\uD83D\uDC9F\uD83C\uDF31\uD83D\uDE16\uD83D\uDC76\uD83E\uDD74▶➡❓\uD83D\uDC8E\uD83D\uDCB8⬇\uD83D\uDE28\uD83C\uDF1A\uD83E\uDD8B\uD83D\uDE37\uD83D\uDD7A⚠\uD83D\uDE45\uD83D\uDE1F\uD83D\uDE35\uD83D\uDC4E\uD83E\uDD32\uD83E\uDD20\uD83E\uDD27\uD83D\uDCCC\uD83D\uDD35\uD83D\uDC85\uD83E\uDDD0\uD83D\uDC3E\uD83C\uDF52\uD83D\uDE17\uD83E\uDD11\uD83C\uDF0A\uD83E\uDD2F\uD83D\uDC37☎\uD83D\uDCA7\uD83D\uDE2F\uD83D\uDC86\uD83D\uDC46\uD83C\uDFA4\uD83D\uDE47\uD83C\uDF51❄\uD83C\uDF34\uD83D\uDCA3\uD83D\uDC38\uD83D\uDC8C\uD83D\uDCCD\uD83E\uDD40\uD83E\uDD22\uD83D\uDC45\uD83D\uDCA1\uD83D\uDCA9\uD83D\uDC50\uD83D\uDCF8\uD83D\uDC7B\uD83E\uDD10\uD83E\uDD2E\uD83C\uDFBC\uD83E\uDD75\uD83D\uDEA9\uD83C\uDF4E\uD83C\uDF4A\uD83D\uDC7C\uD83D\uDC8D\uD83D\uDCE3\uD83E\uDD42"
        ),
        tt = te.reduce((e, t, r) => ((e[r] = t), e), []),
        tr = te.reduce((e, t, r) => ((e[t.codePointAt(0)] = r), e), []);
      var tn = Object.freeze({
          __proto__: null,
          base256emoji: eH({
            prefix: "\uD83D\uDE80",
            name: "base256emoji",
            encode: function (e) {
              return e.reduce((e, t) => (e += tt[t]), "");
            },
            decode: function (e) {
              let t = [];
              for (let r of e) {
                let e = tr[r.codePointAt(0)];
                if (void 0 === e)
                  throw Error("Non-base256emoji character: ".concat(r));
                t.push(e);
              }
              return new Uint8Array(t);
            },
          }),
        }),
        ti = {
          encode: function e(t, r, n) {
            (r = r || []), (n = n || 0);
            for (var i = n; t >= 2147483648; )
              (r[n++] = (255 & t) | 128), (t /= 128);
            for (; -128 & t; ) (r[n++] = (255 & t) | 128), (t >>>= 7);
            return (r[n] = 0 | t), (e.bytes = n - i + 1), r;
          },
          decode: function e(t, r) {
            var n,
              i = 0,
              r = r || 0,
              o = 0,
              u = r,
              a = t.length;
            do {
              if (u >= a)
                throw ((e.bytes = 0), RangeError("Could not decode varint"));
              (n = t[u++]),
                (i += o < 28 ? (127 & n) << o : (127 & n) * Math.pow(2, o)),
                (o += 7);
            } while (n >= 128);
            return (e.bytes = u - r), i;
          },
          encodingLength: function (e) {
            return e < 128
              ? 1
              : e < 16384
              ? 2
              : e < 2097152
              ? 3
              : e < 268435456
              ? 4
              : e < 34359738368
              ? 5
              : e < 4398046511104
              ? 6
              : e < 562949953421312
              ? 7
              : e < 72057594037927940
              ? 8
              : e < 0x7fffffffffffffff
              ? 9
              : 10;
          },
        };
      let to = function (e, t) {
          let r =
            arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
          return ti.encode(e, t, r), t;
        },
        tu = (e) => ti.encodingLength(e),
        ta = (e, t) => {
          let r = t.byteLength,
            n = tu(e),
            i = n + tu(r),
            o = new Uint8Array(i + r);
          return to(e, o, 0), to(r, o, n), o.set(t, i), new ts(e, r, t, o);
        };
      class ts {
        constructor(e, t, r, n) {
          (this.code = e), (this.size = t), (this.digest = r), (this.bytes = n);
        }
      }
      let tl = (e) => {
        let { name: t, code: r, encode: n } = e;
        return new tc(t, r, n);
      };
      class tc {
        digest(e) {
          if (e instanceof Uint8Array) {
            let t = this.encode(e);
            return t instanceof Uint8Array
              ? ta(this.code, t)
              : t.then((e) => ta(this.code, e));
          }
          throw Error("Unknown type, must be binary type");
        }
        constructor(e, t, r) {
          (this.name = e), (this.code = t), (this.encode = r);
        }
      }
      let tf = (e) => async (t) =>
        new Uint8Array(await crypto.subtle.digest(e, t));
      var tD = Object.freeze({
          __proto__: null,
          sha256: tl({ name: "sha2-256", code: 18, encode: tf("SHA-256") }),
          sha512: tl({ name: "sha2-512", code: 19, encode: tf("SHA-512") }),
        }),
        td = Object.freeze({
          __proto__: null,
          identity: {
            code: 0,
            name: "identity",
            encode: eU,
            digest: (e) => ta(0, eU(e)),
          },
        });
      new TextEncoder(), new TextDecoder();
      let th = {
        ...eY,
        ...eG,
        ...eZ,
        ...eX,
        ...eQ,
        ...e4,
        ...e5,
        ...e9,
        ...e7,
        ...tn,
      };
      function tp(e, t, r, n) {
        return {
          name: e,
          prefix: t,
          encoder: { name: e, prefix: t, encode: r },
          decoder: { decode: n },
        };
      }
      ({ ...tD, ...td });
      let tb = tp(
          "utf8",
          "u",
          (e) => "u" + new TextDecoder("utf8").decode(e),
          (e) => new TextEncoder().encode(e.substring(1))
        ),
        tg = tp(
          "ascii",
          "a",
          (e) => {
            let t = "a";
            for (let r = 0; r < e.length; r++) t += String.fromCharCode(e[r]);
            return t;
          },
          (e) => {
            let t = eN((e = e.substring(1)).length);
            for (let r = 0; r < e.length; r++) t[r] = e.charCodeAt(r);
            return t;
          }
        ),
        ty = {
          utf8: tb,
          "utf-8": tb,
          hex: th.base16,
          latin1: tg,
          ascii: tg,
          binary: tg,
          ...th,
        };
      function tE(e) {
        let t =
            arguments.length > 1 && void 0 !== arguments[1]
              ? arguments[1]
              : "utf8",
          r = ty[t];
        if (!r) throw Error('Unsupported encoding "'.concat(t, '"'));
        return ("utf8" === t || "utf-8" === t) &&
          null != globalThis.Buffer &&
          null != globalThis.Buffer.from
          ? globalThis.Buffer.from(
              e.buffer,
              e.byteOffset,
              e.byteLength
            ).toString("utf8")
          : r.encoder.encode(e).substring(1);
      }
      function tm(e) {
        let t =
            arguments.length > 1 && void 0 !== arguments[1]
              ? arguments[1]
              : "utf8",
          r = ty[t];
        if (!r) throw Error('Unsupported encoding "'.concat(t, '"'));
        return ("utf8" === t || "utf-8" === t) &&
          null != globalThis.Buffer &&
          null != globalThis.Buffer.from
          ? eR(globalThis.Buffer.from(e, "utf-8"))
          : r.decoder.decode("".concat(r.prefix).concat(e));
      }
      function tv(e) {
        return (0, i.D)(tE(tm(e, eO), eA));
      }
      function tw(e) {
        return tE(tm((0, i.u)(e), eA), eO);
      }
      function tC(e) {
        return ["did", "key", "z" + tE(eF([tm("K36", eB), e]), eB)].join(":");
      }
      function tx(e) {
        let t = e.split("."),
          r = tv(t[0]);
        return {
          header: r,
          payload: tv(t[1]),
          signature: tm(t[2], eO),
          data: tm(t.slice(0, 2).join("."), eI),
        };
      }
      function t_() {
        let e =
            arguments.length > 0 && void 0 !== arguments[0]
              ? arguments[0]
              : f(32),
          t = eS.getPublicKey(e);
        return { secretKey: eF([e, t]), publicKey: t };
      }
      async function tS(e, t, r, i) {
        var o, u;
        let a =
            arguments.length > 4 && void 0 !== arguments[4]
              ? arguments[4]
              : (0, n.fromMiliseconds)(Date.now()),
          s = { alg: "EdDSA", typ: "JWT" },
          l = { iss: tC(i.publicKey), sub: e, aud: t, iat: a, exp: a + r },
          c = tm(
            [tw((o = { header: s, payload: l }).header), tw(o.payload)].join(
              "."
            ),
            eI
          );
        return [
          tw(
            (u = {
              header: s,
              payload: l,
              signature: eS.sign(c, i.secretKey.slice(0, 32)),
            }).header
          ),
          tw(u.payload),
          tE(u.signature, eO),
        ].join(".");
      }
    },
    7175: function (e, t, r) {
      r.d(t, {
        D: function () {
          return o;
        },
        u: function () {
          return u;
        },
      });
      let n = (e) =>
          JSON.stringify(e, (e, t) =>
            "bigint" == typeof t ? t.toString() + "n" : t
          ),
        i = (e) =>
          JSON.parse(
            e.replace(
              /([\[:])?(\d{17,}|(?:[9](?:[1-9]07199254740991|0[1-9]7199254740991|00[8-9]199254740991|007[2-9]99254740991|007199[3-9]54740991|0071992[6-9]4740991|00719925[5-9]740991|007199254[8-9]40991|0071992547[5-9]0991|00719925474[1-9]991|00719925474099[2-9])))([,\}\]])/g,
              '$1"$2n"$3'
            ),
            (e, t) =>
              "string" == typeof t && t.match(/^\d+n$/)
                ? BigInt(t.substring(0, t.length - 1))
                : t
          );
      function o(e) {
        if ("string" != typeof e)
          throw Error("Cannot safe json parse value of type ".concat(typeof e));
        try {
          return i(e);
        } catch (t) {
          return e;
        }
      }
      function u(e) {
        return "string" == typeof e ? e : n(e) || "";
      }
    },
    82415: function (e, t, r) {
      Object.defineProperty(t, "__esModule", { value: !0 });
      let n = r(44927);
      n.__exportStar(r(81207), t), n.__exportStar(r(30792), t);
    },
    81207: function (e, t) {
      Object.defineProperty(t, "__esModule", { value: !0 }),
        (t.ONE_THOUSAND = t.ONE_HUNDRED = void 0),
        (t.ONE_HUNDRED = 100),
        (t.ONE_THOUSAND = 1e3);
    },
    30792: function (e, t) {
      Object.defineProperty(t, "__esModule", { value: !0 }),
        (t.ONE_YEAR =
          t.FOUR_WEEKS =
          t.THREE_WEEKS =
          t.TWO_WEEKS =
          t.ONE_WEEK =
          t.THIRTY_DAYS =
          t.SEVEN_DAYS =
          t.FIVE_DAYS =
          t.THREE_DAYS =
          t.ONE_DAY =
          t.TWENTY_FOUR_HOURS =
          t.TWELVE_HOURS =
          t.SIX_HOURS =
          t.THREE_HOURS =
          t.ONE_HOUR =
          t.SIXTY_MINUTES =
          t.THIRTY_MINUTES =
          t.TEN_MINUTES =
          t.FIVE_MINUTES =
          t.ONE_MINUTE =
          t.SIXTY_SECONDS =
          t.THIRTY_SECONDS =
          t.TEN_SECONDS =
          t.FIVE_SECONDS =
          t.ONE_SECOND =
            void 0),
        (t.ONE_SECOND = 1),
        (t.FIVE_SECONDS = 5),
        (t.TEN_SECONDS = 10),
        (t.THIRTY_SECONDS = 30),
        (t.SIXTY_SECONDS = 60),
        (t.ONE_MINUTE = t.SIXTY_SECONDS),
        (t.FIVE_MINUTES = 5 * t.ONE_MINUTE),
        (t.TEN_MINUTES = 10 * t.ONE_MINUTE),
        (t.THIRTY_MINUTES = 30 * t.ONE_MINUTE),
        (t.SIXTY_MINUTES = 60 * t.ONE_MINUTE),
        (t.ONE_HOUR = t.SIXTY_MINUTES),
        (t.THREE_HOURS = 3 * t.ONE_HOUR),
        (t.SIX_HOURS = 6 * t.ONE_HOUR),
        (t.TWELVE_HOURS = 12 * t.ONE_HOUR),
        (t.TWENTY_FOUR_HOURS = 24 * t.ONE_HOUR),
        (t.ONE_DAY = t.TWENTY_FOUR_HOURS),
        (t.THREE_DAYS = 3 * t.ONE_DAY),
        (t.FIVE_DAYS = 5 * t.ONE_DAY),
        (t.SEVEN_DAYS = 7 * t.ONE_DAY),
        (t.THIRTY_DAYS = 30 * t.ONE_DAY),
        (t.ONE_WEEK = t.SEVEN_DAYS),
        (t.TWO_WEEKS = 2 * t.ONE_WEEK),
        (t.THREE_WEEKS = 3 * t.ONE_WEEK),
        (t.FOUR_WEEKS = 4 * t.ONE_WEEK),
        (t.ONE_YEAR = 365 * t.ONE_DAY);
    },
    74325: function (e, t, r) {
      Object.defineProperty(t, "__esModule", { value: !0 });
      let n = r(44927);
      n.__exportStar(r(94328), t),
        n.__exportStar(r(1912), t),
        n.__exportStar(r(18986), t),
        n.__exportStar(r(82415), t);
    },
    18986: function (e, t, r) {
      Object.defineProperty(t, "__esModule", { value: !0 }),
        r(44927).__exportStar(r(18292), t);
    },
    18292: function (e, t) {
      Object.defineProperty(t, "__esModule", { value: !0 }),
        (t.IWatch = void 0);
      class r {}
      t.IWatch = r;
    },
    68493: function (e, t, r) {
      Object.defineProperty(t, "__esModule", { value: !0 }),
        (t.fromMiliseconds = t.toMiliseconds = void 0);
      let n = r(82415);
      (t.toMiliseconds = function (e) {
        return e * n.ONE_THOUSAND;
      }),
        (t.fromMiliseconds = function (e) {
          return Math.floor(e / n.ONE_THOUSAND);
        });
    },
    80475: function (e, t) {
      Object.defineProperty(t, "__esModule", { value: !0 }),
        (t.delay = void 0),
        (t.delay = function (e) {
          return new Promise((t) => {
            setTimeout(() => {
              t(!0);
            }, e);
          });
        });
    },
    94328: function (e, t, r) {
      Object.defineProperty(t, "__esModule", { value: !0 });
      let n = r(44927);
      n.__exportStar(r(80475), t), n.__exportStar(r(68493), t);
    },
    1912: function (e, t) {
      Object.defineProperty(t, "__esModule", { value: !0 }), (t.Watch = void 0);
      class r {
        start(e) {
          if (this.timestamps.has(e))
            throw Error("Watch already started for label: ".concat(e));
          this.timestamps.set(e, { started: Date.now() });
        }
        stop(e) {
          let t = this.get(e);
          if (void 0 !== t.elapsed)
            throw Error("Watch already stopped for label: ".concat(e));
          let r = Date.now() - t.started;
          this.timestamps.set(e, { started: t.started, elapsed: r });
        }
        get(e) {
          let t = this.timestamps.get(e);
          if (void 0 === t)
            throw Error("No timestamp found for label: ".concat(e));
          return t;
        }
        elapsed(e) {
          let t = this.get(e);
          return t.elapsed || Date.now() - t.started;
        }
        constructor() {
          this.timestamps = new Map();
        }
      }
      (t.Watch = r), (t.default = r);
    },
    13203: function (e, t) {
      function r(e) {
        let t;
        return void 0 !== window[e] && (t = window[e]), t;
      }
      function n(e) {
        let t = r(e);
        if (!t) throw Error("".concat(e, " is not defined in Window"));
        return t;
      }
      Object.defineProperty(t, "__esModule", { value: !0 }),
        (t.getLocalStorage =
          t.getLocalStorageOrThrow =
          t.getCrypto =
          t.getCryptoOrThrow =
          t.getLocation =
          t.getLocationOrThrow =
          t.getNavigator =
          t.getNavigatorOrThrow =
          t.getDocument =
          t.getDocumentOrThrow =
          t.getFromWindowOrThrow =
          t.getFromWindow =
            void 0),
        (t.getFromWindow = r),
        (t.getFromWindowOrThrow = n),
        (t.getDocumentOrThrow = function () {
          return n("document");
        }),
        (t.getDocument = function () {
          return r("document");
        }),
        (t.getNavigatorOrThrow = function () {
          return n("navigator");
        }),
        (t.getNavigator = function () {
          return r("navigator");
        }),
        (t.getLocationOrThrow = function () {
          return n("location");
        }),
        (t.getLocation = function () {
          return r("location");
        }),
        (t.getCryptoOrThrow = function () {
          return n("crypto");
        }),
        (t.getCrypto = function () {
          return r("crypto");
        }),
        (t.getLocalStorageOrThrow = function () {
          return n("localStorage");
        }),
        (t.getLocalStorage = function () {
          return r("localStorage");
        });
    },
    85054: function (e, t, r) {
      t.D = void 0;
      let n = r(13203);
      t.D = function () {
        let e, t, r;
        try {
          (e = n.getDocumentOrThrow()), (t = n.getLocationOrThrow());
        } catch (e) {
          return null;
        }
        function i() {
          for (var t = arguments.length, r = Array(t), n = 0; n < t; n++)
            r[n] = arguments[n];
          let i = e.getElementsByTagName("meta");
          for (let e = 0; e < i.length; e++) {
            let t = i[e],
              n = ["itemprop", "property", "name"]
                .map((e) => t.getAttribute(e))
                .filter((e) => !!e && r.includes(e));
            if (n.length && n) {
              let e = t.getAttribute("content");
              if (e) return e;
            }
          }
          return "";
        }
        let o =
            ((r = i("name", "og:site_name", "og:title", "twitter:title")) ||
              (r = e.title),
            r),
          u = i(
            "description",
            "og:description",
            "twitter:description",
            "keywords"
          );
        return {
          description: u,
          url: t.origin,
          icons: (function () {
            let r = e.getElementsByTagName("link"),
              n = [];
            for (let e = 0; e < r.length; e++) {
              let i = r[e],
                o = i.getAttribute("rel");
              if (o && o.toLowerCase().indexOf("icon") > -1) {
                let e = i.getAttribute("href");
                if (e) {
                  if (
                    -1 === e.toLowerCase().indexOf("https:") &&
                    -1 === e.toLowerCase().indexOf("http:") &&
                    0 !== e.indexOf("//")
                  ) {
                    let r = t.protocol + "//" + t.host;
                    if (0 === e.indexOf("/")) r += e;
                    else {
                      let n = t.pathname.split("/");
                      n.pop(), (r += n.join("/") + "/" + e);
                    }
                    n.push(r);
                  } else if (0 === e.indexOf("//")) {
                    let r = t.protocol + e;
                    n.push(r);
                  } else n.push(e);
                }
              }
            }
            return n;
          })(),
          name: o,
        };
      };
    },
    13966: function (e, t, r) {
      r.d(t, {
        qY: function () {
          return d;
        },
      });
      var n = r(58474),
        i = function (e, t, r) {
          if (r || 2 == arguments.length)
            for (var n, i = 0, o = t.length; i < o; i++)
              (!n && i in t) ||
                (n || (n = Array.prototype.slice.call(t, 0, i)), (n[i] = t[i]));
          return e.concat(n || Array.prototype.slice.call(t));
        },
        o = function (e, t, r) {
          (this.name = e),
            (this.version = t),
            (this.os = r),
            (this.type = "browser");
        },
        u = function (e) {
          (this.version = e),
            (this.type = "node"),
            (this.name = "node"),
            (this.os = n.platform);
        },
        a = function (e, t, r, n) {
          (this.name = e),
            (this.version = t),
            (this.os = r),
            (this.bot = n),
            (this.type = "bot-device");
        },
        s = function () {
          (this.type = "bot"),
            (this.bot = !0),
            (this.name = "bot"),
            (this.version = null),
            (this.os = null);
        },
        l = function () {
          (this.type = "react-native"),
            (this.name = "react-native"),
            (this.version = null),
            (this.os = null);
        },
        c =
          /(nuhk|curl|Googlebot|Yammybot|Openbot|Slurp|MSNBot|Ask\ Jeeves\/Teoma|ia_archiver)/,
        f = [
          ["aol", /AOLShield\/([0-9\._]+)/],
          ["edge", /Edge\/([0-9\._]+)/],
          ["edge-ios", /EdgiOS\/([0-9\._]+)/],
          ["yandexbrowser", /YaBrowser\/([0-9\._]+)/],
          ["kakaotalk", /KAKAOTALK\s([0-9\.]+)/],
          ["samsung", /SamsungBrowser\/([0-9\.]+)/],
          ["silk", /\bSilk\/([0-9._-]+)\b/],
          ["miui", /MiuiBrowser\/([0-9\.]+)$/],
          ["beaker", /BeakerBrowser\/([0-9\.]+)/],
          ["edge-chromium", /EdgA?\/([0-9\.]+)/],
          [
            "chromium-webview",
            /(?!Chrom.*OPR)wv\).*Chrom(?:e|ium)\/([0-9\.]+)(:?\s|$)/,
          ],
          ["chrome", /(?!Chrom.*OPR)Chrom(?:e|ium)\/([0-9\.]+)(:?\s|$)/],
          ["phantomjs", /PhantomJS\/([0-9\.]+)(:?\s|$)/],
          ["crios", /CriOS\/([0-9\.]+)(:?\s|$)/],
          ["firefox", /Firefox\/([0-9\.]+)(?:\s|$)/],
          ["fxios", /FxiOS\/([0-9\.]+)/],
          ["opera-mini", /Opera Mini.*Version\/([0-9\.]+)/],
          ["opera", /Opera\/([0-9\.]+)(?:\s|$)/],
          ["opera", /OPR\/([0-9\.]+)(:?\s|$)/],
          ["pie", /^Microsoft Pocket Internet Explorer\/(\d+\.\d+)$/],
          [
            "pie",
            /^Mozilla\/\d\.\d+\s\(compatible;\s(?:MSP?IE|MSInternet Explorer) (\d+\.\d+);.*Windows CE.*\)$/,
          ],
          ["netfront", /^Mozilla\/\d\.\d+.*NetFront\/(\d.\d)/],
          ["ie", /Trident\/7\.0.*rv\:([0-9\.]+).*\).*Gecko$/],
          ["ie", /MSIE\s([0-9\.]+);.*Trident\/[4-7].0/],
          ["ie", /MSIE\s(7\.0)/],
          ["bb10", /BB10;\sTouch.*Version\/([0-9\.]+)/],
          ["android", /Android\s([0-9\.]+)/],
          ["ios", /Version\/([0-9\._]+).*Mobile.*Safari.*/],
          ["safari", /Version\/([0-9\._]+).*Safari/],
          ["facebook", /FB[AS]V\/([0-9\.]+)/],
          ["instagram", /Instagram\s([0-9\.]+)/],
          ["ios-webview", /AppleWebKit\/([0-9\.]+).*Mobile/],
          ["ios-webview", /AppleWebKit\/([0-9\.]+).*Gecko\)$/],
          ["curl", /^curl\/([0-9\.]+)$/],
          [
            "searchbot",
            /alexa|bot|crawl(er|ing)|facebookexternalhit|feedburner|google web preview|nagios|postrank|pingdom|slurp|spider|yahoo!|yandex/,
          ],
        ],
        D = [
          ["iOS", /iP(hone|od|ad)/],
          ["Android OS", /Android/],
          ["BlackBerry OS", /BlackBerry|BB10/],
          ["Windows Mobile", /IEMobile/],
          ["Amazon OS", /Kindle/],
          ["Windows 3.11", /Win16/],
          ["Windows 95", /(Windows 95)|(Win95)|(Windows_95)/],
          ["Windows 98", /(Windows 98)|(Win98)/],
          ["Windows 2000", /(Windows NT 5.0)|(Windows 2000)/],
          ["Windows XP", /(Windows NT 5.1)|(Windows XP)/],
          ["Windows Server 2003", /(Windows NT 5.2)/],
          ["Windows Vista", /(Windows NT 6.0)/],
          ["Windows 7", /(Windows NT 6.1)/],
          ["Windows 8", /(Windows NT 6.2)/],
          ["Windows 8.1", /(Windows NT 6.3)/],
          ["Windows 10", /(Windows NT 10.0)/],
          ["Windows ME", /Windows ME/],
          ["Windows CE", /Windows CE|WinCE|Microsoft Pocket Internet Explorer/],
          ["Open BSD", /OpenBSD/],
          ["Sun OS", /SunOS/],
          ["Chrome OS", /CrOS/],
          ["Linux", /(Linux)|(X11)/],
          ["Mac OS", /(Mac_PowerPC)|(Macintosh)/],
          ["QNX", /QNX/],
          ["BeOS", /BeOS/],
          ["OS/2", /OS\/2/],
        ];
      function d(e) {
        return e
          ? h(e)
          : "undefined" == typeof document &&
            "undefined" != typeof navigator &&
            "ReactNative" === navigator.product
          ? new l()
          : "undefined" != typeof navigator
          ? h(navigator.userAgent)
          : void 0 !== n && n.version
          ? new u(n.version.slice(1))
          : null;
      }
      function h(e) {
        var t =
          "" !== e &&
          f.reduce(function (t, r) {
            var n = r[0],
              i = r[1];
            if (t) return t;
            var o = i.exec(e);
            return !!o && [n, o];
          }, !1);
        if (!t) return null;
        var r = t[0],
          n = t[1];
        if ("searchbot" === r) return new s();
        var u = n[1] && n[1].split(".").join("_").split("_").slice(0, 3);
        u
          ? u.length < 3 &&
            (u = i(
              i([], u, !0),
              (function (e) {
                for (var t = [], r = 0; r < e; r++) t.push("0");
                return t;
              })(3 - u.length),
              !0
            ))
          : (u = []);
        var l = u.join("."),
          d = (function (e) {
            for (var t = 0, r = D.length; t < r; t++) {
              var n = D[t],
                i = n[0];
              if (n[1].exec(e)) return i;
            }
            return null;
          })(e),
          h = c.exec(e);
        return h && h[1] ? new a(r, l, d, h[1]) : new o(r, l, d);
      }
    },
    57384: function (e) {
      function t(e) {
        try {
          return JSON.stringify(e);
        } catch (e) {
          return '"[Circular]"';
        }
      }
      e.exports = function (e, r, n) {
        var i = (n && n.stringify) || t;
        if ("object" == typeof e && null !== e) {
          var o = r.length + 1;
          if (1 === o) return e;
          var u = Array(o);
          u[0] = i(e);
          for (var a = 1; a < o; a++) u[a] = i(r[a]);
          return u.join(" ");
        }
        if ("string" != typeof e) return e;
        var s = r.length;
        if (0 === s) return e;
        for (
          var l = "", c = 0, f = -1, D = (e && e.length) || 0, d = 0;
          d < D;

        ) {
          if (37 === e.charCodeAt(d) && d + 1 < D) {
            switch (((f = f > -1 ? f : 0), e.charCodeAt(d + 1))) {
              case 100:
              case 102:
                if (c >= s || null == r[c]) break;
                f < d && (l += e.slice(f, d)),
                  (l += Number(r[c])),
                  (f = d + 2),
                  d++;
                break;
              case 105:
                if (c >= s || null == r[c]) break;
                f < d && (l += e.slice(f, d)),
                  (l += Math.floor(Number(r[c]))),
                  (f = d + 2),
                  d++;
                break;
              case 79:
              case 111:
              case 106:
                if (c >= s || void 0 === r[c]) break;
                f < d && (l += e.slice(f, d));
                var h = typeof r[c];
                if ("string" === h) {
                  (l += "'" + r[c] + "'"), (f = d + 2), d++;
                  break;
                }
                if ("function" === h) {
                  (l += r[c].name || "<anonymous>"), (f = d + 2), d++;
                  break;
                }
                (l += i(r[c])), (f = d + 2), d++;
                break;
              case 115:
                if (c >= s) break;
                f < d && (l += e.slice(f, d)),
                  (l += String(r[c])),
                  (f = d + 2),
                  d++;
                break;
              case 37:
                f < d && (l += e.slice(f, d)),
                  (l += "%"),
                  (f = d + 2),
                  d++,
                  c--;
            }
            ++c;
          }
          ++d;
        }
        return -1 === f ? e : (f < D && (l += e.slice(f)), l);
      };
    },
    44927: function (e, t, r) {
      r.r(t),
        r.d(t, {
          __assign: function () {
            return o;
          },
          __asyncDelegator: function () {
            return m;
          },
          __asyncGenerator: function () {
            return E;
          },
          __asyncValues: function () {
            return v;
          },
          __await: function () {
            return y;
          },
          __awaiter: function () {
            return c;
          },
          __classPrivateFieldGet: function () {
            return _;
          },
          __classPrivateFieldSet: function () {
            return S;
          },
          __createBinding: function () {
            return D;
          },
          __decorate: function () {
            return a;
          },
          __exportStar: function () {
            return d;
          },
          __extends: function () {
            return i;
          },
          __generator: function () {
            return f;
          },
          __importDefault: function () {
            return x;
          },
          __importStar: function () {
            return C;
          },
          __makeTemplateObject: function () {
            return w;
          },
          __metadata: function () {
            return l;
          },
          __param: function () {
            return s;
          },
          __read: function () {
            return p;
          },
          __rest: function () {
            return u;
          },
          __spread: function () {
            return b;
          },
          __spreadArrays: function () {
            return g;
          },
          __values: function () {
            return h;
          },
        });
      /*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */ var n =
        function (e, t) {
          return (n =
            Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array &&
              function (e, t) {
                e.__proto__ = t;
              }) ||
            function (e, t) {
              for (var r in t) t.hasOwnProperty(r) && (e[r] = t[r]);
            })(e, t);
        };
      function i(e, t) {
        function r() {
          this.constructor = e;
        }
        n(e, t),
          (e.prototype =
            null === t
              ? Object.create(t)
              : ((r.prototype = t.prototype), new r()));
      }
      var o = function () {
        return (o =
          Object.assign ||
          function (e) {
            for (var t, r = 1, n = arguments.length; r < n; r++)
              for (var i in (t = arguments[r]))
                Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
            return e;
          }).apply(this, arguments);
      };
      function u(e, t) {
        var r = {};
        for (var n in e)
          Object.prototype.hasOwnProperty.call(e, n) &&
            0 > t.indexOf(n) &&
            (r[n] = e[n]);
        if (null != e && "function" == typeof Object.getOwnPropertySymbols)
          for (
            var i = 0, n = Object.getOwnPropertySymbols(e);
            i < n.length;
            i++
          )
            0 > t.indexOf(n[i]) &&
              Object.prototype.propertyIsEnumerable.call(e, n[i]) &&
              (r[n[i]] = e[n[i]]);
        return r;
      }
      function a(e, t, r, n) {
        var i,
          o = arguments.length,
          u =
            o < 3
              ? t
              : null === n
              ? (n = Object.getOwnPropertyDescriptor(t, r))
              : n;
        if ("object" == typeof Reflect && "function" == typeof Reflect.decorate)
          u = Reflect.decorate(e, t, r, n);
        else
          for (var a = e.length - 1; a >= 0; a--)
            (i = e[a]) &&
              (u = (o < 3 ? i(u) : o > 3 ? i(t, r, u) : i(t, r)) || u);
        return o > 3 && u && Object.defineProperty(t, r, u), u;
      }
      function s(e, t) {
        return function (r, n) {
          t(r, n, e);
        };
      }
      function l(e, t) {
        if ("object" == typeof Reflect && "function" == typeof Reflect.metadata)
          return Reflect.metadata(e, t);
      }
      function c(e, t, r, n) {
        return new (r || (r = Promise))(function (i, o) {
          function u(e) {
            try {
              s(n.next(e));
            } catch (e) {
              o(e);
            }
          }
          function a(e) {
            try {
              s(n.throw(e));
            } catch (e) {
              o(e);
            }
          }
          function s(e) {
            var t;
            e.done
              ? i(e.value)
              : ((t = e.value) instanceof r
                  ? t
                  : new r(function (e) {
                      e(t);
                    })
                ).then(u, a);
          }
          s((n = n.apply(e, t || [])).next());
        });
      }
      function f(e, t) {
        var r,
          n,
          i,
          o,
          u = {
            label: 0,
            sent: function () {
              if (1 & i[0]) throw i[1];
              return i[1];
            },
            trys: [],
            ops: [],
          };
        return (
          (o = { next: a(0), throw: a(1), return: a(2) }),
          "function" == typeof Symbol &&
            (o[Symbol.iterator] = function () {
              return this;
            }),
          o
        );
        function a(o) {
          return function (a) {
            return (function (o) {
              if (r) throw TypeError("Generator is already executing.");
              for (; u; )
                try {
                  if (
                    ((r = 1),
                    n &&
                      (i =
                        2 & o[0]
                          ? n.return
                          : o[0]
                          ? n.throw || ((i = n.return) && i.call(n), 0)
                          : n.next) &&
                      !(i = i.call(n, o[1])).done)
                  )
                    return i;
                  switch (((n = 0), i && (o = [2 & o[0], i.value]), o[0])) {
                    case 0:
                    case 1:
                      i = o;
                      break;
                    case 4:
                      return u.label++, { value: o[1], done: !1 };
                    case 5:
                      u.label++, (n = o[1]), (o = [0]);
                      continue;
                    case 7:
                      (o = u.ops.pop()), u.trys.pop();
                      continue;
                    default:
                      if (
                        !(i = (i = u.trys).length > 0 && i[i.length - 1]) &&
                        (6 === o[0] || 2 === o[0])
                      ) {
                        u = 0;
                        continue;
                      }
                      if (3 === o[0] && (!i || (o[1] > i[0] && o[1] < i[3]))) {
                        u.label = o[1];
                        break;
                      }
                      if (6 === o[0] && u.label < i[1]) {
                        (u.label = i[1]), (i = o);
                        break;
                      }
                      if (i && u.label < i[2]) {
                        (u.label = i[2]), u.ops.push(o);
                        break;
                      }
                      i[2] && u.ops.pop(), u.trys.pop();
                      continue;
                  }
                  o = t.call(e, u);
                } catch (e) {
                  (o = [6, e]), (n = 0);
                } finally {
                  r = i = 0;
                }
              if (5 & o[0]) throw o[1];
              return { value: o[0] ? o[1] : void 0, done: !0 };
            })([o, a]);
          };
        }
      }
      function D(e, t, r, n) {
        void 0 === n && (n = r), (e[n] = t[r]);
      }
      function d(e, t) {
        for (var r in e)
          "default" === r || t.hasOwnProperty(r) || (t[r] = e[r]);
      }
      function h(e) {
        var t = "function" == typeof Symbol && Symbol.iterator,
          r = t && e[t],
          n = 0;
        if (r) return r.call(e);
        if (e && "number" == typeof e.length)
          return {
            next: function () {
              return (
                e && n >= e.length && (e = void 0),
                { value: e && e[n++], done: !e }
              );
            },
          };
        throw TypeError(
          t ? "Object is not iterable." : "Symbol.iterator is not defined."
        );
      }
      function p(e, t) {
        var r = "function" == typeof Symbol && e[Symbol.iterator];
        if (!r) return e;
        var n,
          i,
          o = r.call(e),
          u = [];
        try {
          for (; (void 0 === t || t-- > 0) && !(n = o.next()).done; )
            u.push(n.value);
        } catch (e) {
          i = { error: e };
        } finally {
          try {
            n && !n.done && (r = o.return) && r.call(o);
          } finally {
            if (i) throw i.error;
          }
        }
        return u;
      }
      function b() {
        for (var e = [], t = 0; t < arguments.length; t++)
          e = e.concat(p(arguments[t]));
        return e;
      }
      function g() {
        for (var e = 0, t = 0, r = arguments.length; t < r; t++)
          e += arguments[t].length;
        for (var n = Array(e), i = 0, t = 0; t < r; t++)
          for (var o = arguments[t], u = 0, a = o.length; u < a; u++, i++)
            n[i] = o[u];
        return n;
      }
      function y(e) {
        return this instanceof y ? ((this.v = e), this) : new y(e);
      }
      function E(e, t, r) {
        if (!Symbol.asyncIterator)
          throw TypeError("Symbol.asyncIterator is not defined.");
        var n,
          i = r.apply(e, t || []),
          o = [];
        return (
          (n = {}),
          u("next"),
          u("throw"),
          u("return"),
          (n[Symbol.asyncIterator] = function () {
            return this;
          }),
          n
        );
        function u(e) {
          i[e] &&
            (n[e] = function (t) {
              return new Promise(function (r, n) {
                o.push([e, t, r, n]) > 1 || a(e, t);
              });
            });
        }
        function a(e, t) {
          try {
            var r;
            (r = i[e](t)).value instanceof y
              ? Promise.resolve(r.value.v).then(s, l)
              : c(o[0][2], r);
          } catch (e) {
            c(o[0][3], e);
          }
        }
        function s(e) {
          a("next", e);
        }
        function l(e) {
          a("throw", e);
        }
        function c(e, t) {
          e(t), o.shift(), o.length && a(o[0][0], o[0][1]);
        }
      }
      function m(e) {
        var t, r;
        return (
          (t = {}),
          n("next"),
          n("throw", function (e) {
            throw e;
          }),
          n("return"),
          (t[Symbol.iterator] = function () {
            return this;
          }),
          t
        );
        function n(n, i) {
          t[n] = e[n]
            ? function (t) {
                return (r = !r)
                  ? { value: y(e[n](t)), done: "return" === n }
                  : i
                  ? i(t)
                  : t;
              }
            : i;
        }
      }
      function v(e) {
        if (!Symbol.asyncIterator)
          throw TypeError("Symbol.asyncIterator is not defined.");
        var t,
          r = e[Symbol.asyncIterator];
        return r
          ? r.call(e)
          : ((e = h(e)),
            (t = {}),
            n("next"),
            n("throw"),
            n("return"),
            (t[Symbol.asyncIterator] = function () {
              return this;
            }),
            t);
        function n(r) {
          t[r] =
            e[r] &&
            function (t) {
              return new Promise(function (n, i) {
                !(function (e, t, r, n) {
                  Promise.resolve(n).then(function (t) {
                    e({ value: t, done: r });
                  }, t);
                })(n, i, (t = e[r](t)).done, t.value);
              });
            };
        }
      }
      function w(e, t) {
        return (
          Object.defineProperty
            ? Object.defineProperty(e, "raw", { value: t })
            : (e.raw = t),
          e
        );
      }
      function C(e) {
        if (e && e.__esModule) return e;
        var t = {};
        if (null != e)
          for (var r in e) Object.hasOwnProperty.call(e, r) && (t[r] = e[r]);
        return (t.default = e), t;
      }
      function x(e) {
        return e && e.__esModule ? e : { default: e };
      }
      function _(e, t) {
        if (!t.has(e))
          throw TypeError("attempted to get private field on non-instance");
        return t.get(e);
      }
      function S(e, t, r) {
        if (!t.has(e))
          throw TypeError("attempted to set private field on non-instance");
        return t.set(e, r), r;
      }
    },
    3432: function (e) {
      e.exports = function () {
        throw Error(
          "ws does not work in the browser. Browser clients must use the native WebSocket object"
        );
      };
    },
    71378: function (e, t, r) {
      let n = r(57384);
      e.exports = o;
      let i =
        (function () {
          function e(e) {
            return void 0 !== e && e;
          }
          try {
            if ("undefined" != typeof globalThis) return globalThis;
            return (
              Object.defineProperty(Object.prototype, "globalThis", {
                get: function () {
                  return (
                    delete Object.prototype.globalThis, (this.globalThis = this)
                  );
                },
                configurable: !0,
              }),
              globalThis
            );
          } catch (t) {
            return e(self) || e(window) || e(this) || {};
          }
        })().console || {};
      function o(e) {
        var t, r;
        (e = e || {}).browser = e.browser || {};
        let n = e.browser.transmit;
        if (n && "function" != typeof n.send)
          throw Error("pino: transmit option must have a send function");
        let c = e.browser.write || i;
        e.browser.write && (e.browser.asObject = !0);
        let f = e.serializers || {},
          p = Array.isArray((t = e.browser.serialize))
            ? t.filter(function (e) {
                return "!stdSerializers.err" !== e;
              })
            : !0 === t && Object.keys(f),
          b = e.browser.serialize;
        Array.isArray(e.browser.serialize) &&
          e.browser.serialize.indexOf("!stdSerializers.err") > -1 &&
          (b = !1),
          "function" == typeof c &&
            (c.error = c.fatal = c.warn = c.info = c.debug = c.trace = c),
          !1 === e.enabled && (e.level = "silent");
        let g = e.level || "info",
          y = Object.create(c);
        y.log || (y.log = D),
          Object.defineProperty(y, "levelVal", {
            get: function () {
              return "silent" === this.level
                ? 1 / 0
                : this.levels.values[this.level];
            },
          }),
          Object.defineProperty(y, "level", {
            get: function () {
              return this._level;
            },
            set: function (e) {
              if ("silent" !== e && !this.levels.values[e])
                throw Error("unknown level " + e);
              (this._level = e),
                u(E, y, "error", "log"),
                u(E, y, "fatal", "error"),
                u(E, y, "warn", "error"),
                u(E, y, "info", "log"),
                u(E, y, "debug", "log"),
                u(E, y, "trace", "log");
            },
          });
        let E = {
          transmit: n,
          serialize: p,
          asObject: e.browser.asObject,
          levels: ["error", "fatal", "warn", "info", "debug", "trace"],
          timestamp:
            "function" == typeof (r = e).timestamp
              ? r.timestamp
              : !1 === r.timestamp
              ? d
              : h,
        };
        return (
          (y.levels = o.levels),
          (y.level = g),
          (y.setMaxListeners =
            y.getMaxListeners =
            y.emit =
            y.addListener =
            y.on =
            y.prependListener =
            y.once =
            y.prependOnceListener =
            y.removeListener =
            y.removeAllListeners =
            y.listeners =
            y.listenerCount =
            y.eventNames =
            y.write =
            y.flush =
              D),
          (y.serializers = f),
          (y._serialize = p),
          (y._stdErrSerialize = b),
          (y.child = function (t, r) {
            if (!t) throw Error("missing bindings for child Pino");
            (r = r || {}),
              p && t.serializers && (r.serializers = t.serializers);
            let i = r.serializers;
            if (p && i) {
              var o = Object.assign({}, f, i),
                u = !0 === e.browser.serialize ? Object.keys(o) : p;
              delete t.serializers, a([t], u, o, this._stdErrSerialize);
            }
            function c(e) {
              (this._childLevel = (0 | e._childLevel) + 1),
                (this.error = s(e, t, "error")),
                (this.fatal = s(e, t, "fatal")),
                (this.warn = s(e, t, "warn")),
                (this.info = s(e, t, "info")),
                (this.debug = s(e, t, "debug")),
                (this.trace = s(e, t, "trace")),
                o && ((this.serializers = o), (this._serialize = u)),
                n && (this._logEvent = l([].concat(e._logEvent.bindings, t)));
            }
            return (c.prototype = this), new c(this);
          }),
          n && (y._logEvent = l()),
          y
        );
      }
      function u(e, t, r, u) {
        let s = Object.getPrototypeOf(t);
        (t[r] =
          t.levelVal > t.levels.values[r]
            ? D
            : s[r]
            ? s[r]
            : i[r] || i[u] || D),
          (function (e, t, r) {
            if (e.transmit || t[r] !== D) {
              var u;
              t[r] =
                ((u = t[r]),
                function () {
                  let s = e.timestamp(),
                    c = Array(arguments.length),
                    f =
                      Object.getPrototypeOf && Object.getPrototypeOf(this) === i
                        ? i
                        : this;
                  for (var D = 0; D < c.length; D++) c[D] = arguments[D];
                  if (
                    (e.serialize &&
                      !e.asObject &&
                      a(
                        c,
                        this._serialize,
                        this.serializers,
                        this._stdErrSerialize
                      ),
                    e.asObject
                      ? u.call(
                          f,
                          (function (e, t, r, i) {
                            e._serialize &&
                              a(
                                r,
                                e._serialize,
                                e.serializers,
                                e._stdErrSerialize
                              );
                            let u = r.slice(),
                              s = u[0],
                              l = {};
                            i && (l.time = i), (l.level = o.levels.values[t]);
                            let c = (0 | e._childLevel) + 1;
                            if (
                              (c < 1 && (c = 1),
                              null !== s && "object" == typeof s)
                            ) {
                              for (; c-- && "object" == typeof u[0]; )
                                Object.assign(l, u.shift());
                              s = u.length ? n(u.shift(), u) : void 0;
                            } else
                              "string" == typeof s && (s = n(u.shift(), u));
                            return void 0 !== s && (l.msg = s), l;
                          })(this, r, c, s)
                        )
                      : u.apply(f, c),
                    e.transmit)
                  ) {
                    let n = e.transmit.level || t.level,
                      i = o.levels.values[n],
                      u = o.levels.values[r];
                    if (u < i) return;
                    (function (e, t, r) {
                      let n = t.send,
                        i = t.ts,
                        o = t.methodLevel,
                        u = t.methodValue,
                        s = t.val,
                        c = e._logEvent.bindings;
                      a(
                        r,
                        e._serialize || Object.keys(e.serializers),
                        e.serializers,
                        void 0 === e._stdErrSerialize || e._stdErrSerialize
                      ),
                        (e._logEvent.ts = i),
                        (e._logEvent.messages = r.filter(function (e) {
                          return -1 === c.indexOf(e);
                        })),
                        (e._logEvent.level.label = o),
                        (e._logEvent.level.value = u),
                        n(o, e._logEvent, s),
                        (e._logEvent = l(c));
                    })(
                      this,
                      {
                        ts: s,
                        methodLevel: r,
                        methodValue: u,
                        transmitLevel: n,
                        transmitValue:
                          o.levels.values[e.transmit.level || t.level],
                        send: e.transmit.send,
                        val: t.levelVal,
                      },
                      c
                    );
                  }
                });
            }
          })(e, t, r);
      }
      function a(e, t, r, n) {
        for (let i in e)
          if (n && e[i] instanceof Error) e[i] = o.stdSerializers.err(e[i]);
          else if ("object" == typeof e[i] && !Array.isArray(e[i]))
            for (let n in e[i])
              t && t.indexOf(n) > -1 && n in r && (e[i][n] = r[n](e[i][n]));
      }
      function s(e, t, r) {
        return function () {
          let n = Array(1 + arguments.length);
          n[0] = t;
          for (var i = 1; i < n.length; i++) n[i] = arguments[i - 1];
          return e[r].apply(this, n);
        };
      }
      function l(e) {
        return {
          ts: 0,
          messages: [],
          bindings: e || [],
          level: { label: "", value: 0 },
        };
      }
      function c() {
        return {};
      }
      function f(e) {
        return e;
      }
      function D() {}
      function d() {
        return !1;
      }
      function h() {
        return Date.now();
      }
      (o.levels = {
        values: {
          fatal: 60,
          error: 50,
          warn: 40,
          info: 30,
          debug: 20,
          trace: 10,
        },
        labels: {
          10: "trace",
          20: "debug",
          30: "info",
          40: "warn",
          50: "error",
          60: "fatal",
        },
      }),
        (o.stdSerializers = {
          mapHttpRequest: c,
          mapHttpResponse: c,
          wrapRequestSerializer: f,
          wrapResponseSerializer: f,
          wrapErrorSerializer: f,
          req: c,
          res: c,
          err: function (e) {
            let t = {
              type: e.constructor.name,
              msg: e.message,
              stack: e.stack,
            };
            for (let r in e) void 0 === t[r] && (t[r] = e[r]);
            return t;
          },
        }),
        (o.stdTimeFunctions = Object.assign(
          {},
          {
            nullTime: d,
            epochTime: h,
            unixTime: function () {
              return Math.round(Date.now() / 1e3);
            },
            isoTime: function () {
              return new Date(Date.now()).toISOString();
            },
          }
        ));
    },
    51894: function (e, t, r) {
      r.d(t, {
        gh: function () {
          return eM;
        },
      });
      var n = {};
      r.r(n),
        r.d(n, {
          identity: function () {
            return N;
          },
        });
      var i = {};
      r.r(i),
        r.d(i, {
          base2: function () {
            return F;
          },
        });
      var o = {};
      r.r(o),
        r.d(o, {
          base8: function () {
            return T;
          },
        });
      var u = {};
      r.r(u),
        r.d(u, {
          base10: function () {
            return U;
          },
        });
      var a = {};
      r.r(a),
        r.d(a, {
          base16: function () {
            return L;
          },
          base16upper: function () {
            return P;
          },
        });
      var s = {};
      r.r(s),
        r.d(s, {
          base32: function () {
            return j;
          },
          base32hex: function () {
            return W;
          },
          base32hexpad: function () {
            return J;
          },
          base32hexpadupper: function () {
            return V;
          },
          base32hexupper: function () {
            return H;
          },
          base32pad: function () {
            return k;
          },
          base32padupper: function () {
            return M;
          },
          base32upper: function () {
            return z;
          },
          base32z: function () {
            return K;
          },
        });
      var l = {};
      r.r(l),
        r.d(l, {
          base36: function () {
            return q;
          },
          base36upper: function () {
            return Y;
          },
        });
      var c = {};
      r.r(c),
        r.d(c, {
          base58btc: function () {
            return G;
          },
          base58flickr: function () {
            return Z;
          },
        });
      var f = {};
      r.r(f),
        r.d(f, {
          base64: function () {
            return X;
          },
          base64pad: function () {
            return Q;
          },
          base64url: function () {
            return $;
          },
          base64urlpad: function () {
            return ee;
          },
        });
      var D = {};
      r.r(D),
        r.d(D, {
          base256emoji: function () {
            return ei;
          },
        });
      var d = {};
      r.r(d),
        r.d(d, {
          sha256: function () {
            return eb;
          },
          sha512: function () {
            return eg;
          },
        });
      var h = {};
      r.r(h),
        r.d(h, {
          identity: function () {
            return ey;
          },
        });
      var p = {};
      r.r(p),
        r.d(p, {
          code: function () {
            return em;
          },
          decode: function () {
            return ew;
          },
          encode: function () {
            return ev;
          },
          name: function () {
            return eE;
          },
        });
      var b = {};
      r.r(b),
        r.d(b, {
          code: function () {
            return eS;
          },
          decode: function () {
            return eA;
          },
          encode: function () {
            return eO;
          },
          name: function () {
            return e_;
          },
        });
      var g = function (e, t) {
        if (e.length >= 255) throw TypeError("Alphabet too long");
        for (var r = new Uint8Array(256), n = 0; n < r.length; n++) r[n] = 255;
        for (var i = 0; i < e.length; i++) {
          var o = e.charAt(i),
            u = o.charCodeAt(0);
          if (255 !== r[u]) throw TypeError(o + " is ambiguous");
          r[u] = i;
        }
        var a = e.length,
          s = e.charAt(0),
          l = Math.log(a) / Math.log(256),
          c = Math.log(256) / Math.log(a);
        function f(e) {
          if ("string" != typeof e) throw TypeError("Expected String");
          if (0 === e.length) return new Uint8Array();
          var t = 0;
          if (" " !== e[0]) {
            for (var n = 0, i = 0; e[t] === s; ) n++, t++;
            for (
              var o = ((e.length - t) * l + 1) >>> 0, u = new Uint8Array(o);
              e[t];

            ) {
              var c = r[e.charCodeAt(t)];
              if (255 === c) return;
              for (
                var f = 0, D = o - 1;
                (0 !== c || f < i) && -1 !== D;
                D--, f++
              )
                (c += (a * u[D]) >>> 0),
                  (u[D] = c % 256 >>> 0),
                  (c = (c / 256) >>> 0);
              if (0 !== c) throw Error("Non-zero carry");
              (i = f), t++;
            }
            if (" " !== e[t]) {
              for (var d = o - i; d !== o && 0 === u[d]; ) d++;
              for (var h = new Uint8Array(n + (o - d)), p = n; d !== o; )
                h[p++] = u[d++];
              return h;
            }
          }
        }
        return {
          encode: function (t) {
            if (
              (t instanceof Uint8Array ||
                (ArrayBuffer.isView(t)
                  ? (t = new Uint8Array(t.buffer, t.byteOffset, t.byteLength))
                  : Array.isArray(t) && (t = Uint8Array.from(t))),
              !(t instanceof Uint8Array))
            )
              throw TypeError("Expected Uint8Array");
            if (0 === t.length) return "";
            for (var r = 0, n = 0, i = 0, o = t.length; i !== o && 0 === t[i]; )
              i++, r++;
            for (
              var u = ((o - i) * c + 1) >>> 0, l = new Uint8Array(u);
              i !== o;

            ) {
              for (
                var f = t[i], D = 0, d = u - 1;
                (0 !== f || D < n) && -1 !== d;
                d--, D++
              )
                (f += (256 * l[d]) >>> 0),
                  (l[d] = f % a >>> 0),
                  (f = (f / a) >>> 0);
              if (0 !== f) throw Error("Non-zero carry");
              (n = D), i++;
            }
            for (var h = u - n; h !== u && 0 === l[h]; ) h++;
            for (var p = s.repeat(r); h < u; ++h) p += e.charAt(l[h]);
            return p;
          },
          decodeUnsafe: f,
          decode: function (e) {
            var r = f(e);
            if (r) return r;
            throw Error("Non-".concat(t, " character"));
          },
        };
      };
      new Uint8Array(0);
      let y = (e, t) => {
          if (e === t) return !0;
          if (e.byteLength !== t.byteLength) return !1;
          for (let r = 0; r < e.byteLength; r++) if (e[r] !== t[r]) return !1;
          return !0;
        },
        E = (e) => {
          if (e instanceof Uint8Array && "Uint8Array" === e.constructor.name)
            return e;
          if (e instanceof ArrayBuffer) return new Uint8Array(e);
          if (ArrayBuffer.isView(e))
            return new Uint8Array(e.buffer, e.byteOffset, e.byteLength);
          throw Error("Unknown type, must be binary type");
        },
        m = (e) => new TextEncoder().encode(e),
        v = (e) => new TextDecoder().decode(e);
      class w {
        encode(e) {
          if (e instanceof Uint8Array)
            return "".concat(this.prefix).concat(this.baseEncode(e));
          throw Error("Unknown type, must be binary type");
        }
        constructor(e, t, r) {
          (this.name = e), (this.prefix = t), (this.baseEncode = r);
        }
      }
      class C {
        decode(e) {
          if ("string" == typeof e) {
            if (e.codePointAt(0) !== this.prefixCodePoint)
              throw Error(
                "Unable to decode multibase string "
                  .concat(JSON.stringify(e), ", ")
                  .concat(
                    this.name,
                    " decoder only supports inputs prefixed with "
                  )
                  .concat(this.prefix)
              );
            return this.baseDecode(e.slice(this.prefix.length));
          }
          throw Error("Can only multibase decode strings");
        }
        or(e) {
          return _(this, e);
        }
        constructor(e, t, r) {
          if (((this.name = e), (this.prefix = t), void 0 === t.codePointAt(0)))
            throw Error("Invalid prefix character");
          (this.prefixCodePoint = t.codePointAt(0)), (this.baseDecode = r);
        }
      }
      class x {
        or(e) {
          return _(this, e);
        }
        decode(e) {
          let t = e[0],
            r = this.decoders[t];
          if (r) return r.decode(e);
          throw RangeError(
            "Unable to decode multibase string "
              .concat(JSON.stringify(e), ", only inputs prefixed with ")
              .concat(Object.keys(this.decoders), " are supported")
          );
        }
        constructor(e) {
          this.decoders = e;
        }
      }
      let _ = (e, t) =>
        new x({
          ...(e.decoders || { [e.prefix]: e }),
          ...(t.decoders || { [t.prefix]: t }),
        });
      class S {
        encode(e) {
          return this.encoder.encode(e);
        }
        decode(e) {
          return this.decoder.decode(e);
        }
        constructor(e, t, r, n) {
          (this.name = e),
            (this.prefix = t),
            (this.baseEncode = r),
            (this.baseDecode = n),
            (this.encoder = new w(e, t, r)),
            (this.decoder = new C(e, t, n));
        }
      }
      let O = (e) => {
          let { name: t, prefix: r, encode: n, decode: i } = e;
          return new S(t, r, n, i);
        },
        A = (e) => {
          let { prefix: t, name: r, alphabet: n } = e,
            { encode: i, decode: o } = g(n, r);
          return O({ prefix: t, name: r, encode: i, decode: (e) => E(o(e)) });
        },
        I = (e, t, r, n) => {
          let i = {};
          for (let e = 0; e < t.length; ++e) i[t[e]] = e;
          let o = e.length;
          for (; "=" === e[o - 1]; ) --o;
          let u = new Uint8Array(((o * r) / 8) | 0),
            a = 0,
            s = 0,
            l = 0;
          for (let t = 0; t < o; ++t) {
            let o = i[e[t]];
            if (void 0 === o) throw SyntaxError("Non-".concat(n, " character"));
            (s = (s << r) | o),
              (a += r) >= 8 && ((a -= 8), (u[l++] = 255 & (s >> a)));
          }
          if (a >= r || 255 & (s << (8 - a)))
            throw SyntaxError("Unexpected end of data");
          return u;
        },
        B = (e, t, r) => {
          let n = "=" === t[t.length - 1],
            i = (1 << r) - 1,
            o = "",
            u = 0,
            a = 0;
          for (let n = 0; n < e.length; ++n)
            for (a = (a << 8) | e[n], u += 8; u > r; )
              (u -= r), (o += t[i & (a >> u)]);
          if ((u && (o += t[i & (a << (r - u))]), n))
            for (; (o.length * r) & 7; ) o += "=";
          return o;
        },
        R = (e) => {
          let { name: t, prefix: r, bitsPerChar: n, alphabet: i } = e;
          return O({
            prefix: r,
            name: t,
            encode: (e) => B(e, i, n),
            decode: (e) => I(e, i, n, t),
          });
        },
        N = O({
          prefix: "\x00",
          name: "identity",
          encode: (e) => v(e),
          decode: (e) => m(e),
        }),
        F = R({ prefix: "0", name: "base2", alphabet: "01", bitsPerChar: 1 }),
        T = R({
          prefix: "7",
          name: "base8",
          alphabet: "01234567",
          bitsPerChar: 3,
        }),
        U = A({ prefix: "9", name: "base10", alphabet: "0123456789" }),
        L = R({
          prefix: "f",
          name: "base16",
          alphabet: "0123456789abcdef",
          bitsPerChar: 4,
        }),
        P = R({
          prefix: "F",
          name: "base16upper",
          alphabet: "0123456789ABCDEF",
          bitsPerChar: 4,
        }),
        j = R({
          prefix: "b",
          name: "base32",
          alphabet: "abcdefghijklmnopqrstuvwxyz234567",
          bitsPerChar: 5,
        }),
        z = R({
          prefix: "B",
          name: "base32upper",
          alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567",
          bitsPerChar: 5,
        }),
        k = R({
          prefix: "c",
          name: "base32pad",
          alphabet: "abcdefghijklmnopqrstuvwxyz234567=",
          bitsPerChar: 5,
        }),
        M = R({
          prefix: "C",
          name: "base32padupper",
          alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567=",
          bitsPerChar: 5,
        }),
        W = R({
          prefix: "v",
          name: "base32hex",
          alphabet: "0123456789abcdefghijklmnopqrstuv",
          bitsPerChar: 5,
        }),
        H = R({
          prefix: "V",
          name: "base32hexupper",
          alphabet: "0123456789ABCDEFGHIJKLMNOPQRSTUV",
          bitsPerChar: 5,
        }),
        J = R({
          prefix: "t",
          name: "base32hexpad",
          alphabet: "0123456789abcdefghijklmnopqrstuv=",
          bitsPerChar: 5,
        }),
        V = R({
          prefix: "T",
          name: "base32hexpadupper",
          alphabet: "0123456789ABCDEFGHIJKLMNOPQRSTUV=",
          bitsPerChar: 5,
        }),
        K = R({
          prefix: "h",
          name: "base32z",
          alphabet: "ybndrfg8ejkmcpqxot1uwisza345h769",
          bitsPerChar: 5,
        }),
        q = A({
          prefix: "k",
          name: "base36",
          alphabet: "0123456789abcdefghijklmnopqrstuvwxyz",
        }),
        Y = A({
          prefix: "K",
          name: "base36upper",
          alphabet: "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ",
        }),
        G = A({
          name: "base58btc",
          prefix: "z",
          alphabet:
            "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz",
        }),
        Z = A({
          name: "base58flickr",
          prefix: "Z",
          alphabet:
            "123456789abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ",
        }),
        X = R({
          prefix: "m",
          name: "base64",
          alphabet:
            "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",
          bitsPerChar: 6,
        }),
        Q = R({
          prefix: "M",
          name: "base64pad",
          alphabet:
            "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",
          bitsPerChar: 6,
        }),
        $ = R({
          prefix: "u",
          name: "base64url",
          alphabet:
            "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",
          bitsPerChar: 6,
        }),
        ee = R({
          prefix: "U",
          name: "base64urlpad",
          alphabet:
            "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_=",
          bitsPerChar: 6,
        }),
        et = Array.from(
          "\uD83D\uDE80\uD83E\uDE90☄\uD83D\uDEF0\uD83C\uDF0C\uD83C\uDF11\uD83C\uDF12\uD83C\uDF13\uD83C\uDF14\uD83C\uDF15\uD83C\uDF16\uD83C\uDF17\uD83C\uDF18\uD83C\uDF0D\uD83C\uDF0F\uD83C\uDF0E\uD83D\uDC09☀\uD83D\uDCBB\uD83D\uDDA5\uD83D\uDCBE\uD83D\uDCBF\uD83D\uDE02❤\uD83D\uDE0D\uD83E\uDD23\uD83D\uDE0A\uD83D\uDE4F\uD83D\uDC95\uD83D\uDE2D\uD83D\uDE18\uD83D\uDC4D\uD83D\uDE05\uD83D\uDC4F\uD83D\uDE01\uD83D\uDD25\uD83E\uDD70\uD83D\uDC94\uD83D\uDC96\uD83D\uDC99\uD83D\uDE22\uD83E\uDD14\uD83D\uDE06\uD83D\uDE44\uD83D\uDCAA\uD83D\uDE09☺\uD83D\uDC4C\uD83E\uDD17\uD83D\uDC9C\uD83D\uDE14\uD83D\uDE0E\uD83D\uDE07\uD83C\uDF39\uD83E\uDD26\uD83C\uDF89\uD83D\uDC9E✌✨\uD83E\uDD37\uD83D\uDE31\uD83D\uDE0C\uD83C\uDF38\uD83D\uDE4C\uD83D\uDE0B\uD83D\uDC97\uD83D\uDC9A\uD83D\uDE0F\uD83D\uDC9B\uD83D\uDE42\uD83D\uDC93\uD83E\uDD29\uD83D\uDE04\uD83D\uDE00\uD83D\uDDA4\uD83D\uDE03\uD83D\uDCAF\uD83D\uDE48\uD83D\uDC47\uD83C\uDFB6\uD83D\uDE12\uD83E\uDD2D❣\uD83D\uDE1C\uD83D\uDC8B\uD83D\uDC40\uD83D\uDE2A\uD83D\uDE11\uD83D\uDCA5\uD83D\uDE4B\uD83D\uDE1E\uD83D\uDE29\uD83D\uDE21\uD83E\uDD2A\uD83D\uDC4A\uD83E\uDD73\uD83D\uDE25\uD83E\uDD24\uD83D\uDC49\uD83D\uDC83\uD83D\uDE33✋\uD83D\uDE1A\uD83D\uDE1D\uD83D\uDE34\uD83C\uDF1F\uD83D\uDE2C\uD83D\uDE43\uD83C\uDF40\uD83C\uDF37\uD83D\uDE3B\uD83D\uDE13⭐✅\uD83E\uDD7A\uD83C\uDF08\uD83D\uDE08\uD83E\uDD18\uD83D\uDCA6✔\uD83D\uDE23\uD83C\uDFC3\uD83D\uDC90☹\uD83C\uDF8A\uD83D\uDC98\uD83D\uDE20☝\uD83D\uDE15\uD83C\uDF3A\uD83C\uDF82\uD83C\uDF3B\uD83D\uDE10\uD83D\uDD95\uD83D\uDC9D\uD83D\uDE4A\uD83D\uDE39\uD83D\uDDE3\uD83D\uDCAB\uD83D\uDC80\uD83D\uDC51\uD83C\uDFB5\uD83E\uDD1E\uD83D\uDE1B\uD83D\uDD34\uD83D\uDE24\uD83C\uDF3C\uD83D\uDE2B⚽\uD83E\uDD19☕\uD83C\uDFC6\uD83E\uDD2B\uD83D\uDC48\uD83D\uDE2E\uD83D\uDE46\uD83C\uDF7B\uD83C\uDF43\uD83D\uDC36\uD83D\uDC81\uD83D\uDE32\uD83C\uDF3F\uD83E\uDDE1\uD83C\uDF81⚡\uD83C\uDF1E\uD83C\uDF88❌✊\uD83D\uDC4B\uD83D\uDE30\uD83E\uDD28\uD83D\uDE36\uD83E\uDD1D\uD83D\uDEB6\uD83D\uDCB0\uD83C\uDF53\uD83D\uDCA2\uD83E\uDD1F\uD83D\uDE41\uD83D\uDEA8\uD83D\uDCA8\uD83E\uDD2C✈\uD83C\uDF80\uD83C\uDF7A\uD83E\uDD13\uD83D\uDE19\uD83D\uDC9F\uD83C\uDF31\uD83D\uDE16\uD83D\uDC76\uD83E\uDD74▶➡❓\uD83D\uDC8E\uD83D\uDCB8⬇\uD83D\uDE28\uD83C\uDF1A\uD83E\uDD8B\uD83D\uDE37\uD83D\uDD7A⚠\uD83D\uDE45\uD83D\uDE1F\uD83D\uDE35\uD83D\uDC4E\uD83E\uDD32\uD83E\uDD20\uD83E\uDD27\uD83D\uDCCC\uD83D\uDD35\uD83D\uDC85\uD83E\uDDD0\uD83D\uDC3E\uD83C\uDF52\uD83D\uDE17\uD83E\uDD11\uD83C\uDF0A\uD83E\uDD2F\uD83D\uDC37☎\uD83D\uDCA7\uD83D\uDE2F\uD83D\uDC86\uD83D\uDC46\uD83C\uDFA4\uD83D\uDE47\uD83C\uDF51❄\uD83C\uDF34\uD83D\uDCA3\uD83D\uDC38\uD83D\uDC8C\uD83D\uDCCD\uD83E\uDD40\uD83E\uDD22\uD83D\uDC45\uD83D\uDCA1\uD83D\uDCA9\uD83D\uDC50\uD83D\uDCF8\uD83D\uDC7B\uD83E\uDD10\uD83E\uDD2E\uD83C\uDFBC\uD83E\uDD75\uD83D\uDEA9\uD83C\uDF4E\uD83C\uDF4A\uD83D\uDC7C\uD83D\uDC8D\uD83D\uDCE3\uD83E\uDD42"
        ),
        er = et.reduce((e, t, r) => ((e[r] = t), e), []),
        en = et.reduce((e, t, r) => ((e[t.codePointAt(0)] = r), e), []),
        ei = O({
          prefix: "\uD83D\uDE80",
          name: "base256emoji",
          encode: function (e) {
            return e.reduce((e, t) => (e += er[t]), "");
          },
          decode: function (e) {
            let t = [];
            for (let r of e) {
              let e = en[r.codePointAt(0)];
              if (void 0 === e)
                throw Error("Non-base256emoji character: ".concat(r));
              t.push(e);
            }
            return new Uint8Array(t);
          },
        });
      var eo = {
        encode: function e(t, r, n) {
          r = r || [];
          for (var i = (n = n || 0); t >= 2147483648; )
            (r[n++] = (255 & t) | 128), (t /= 128);
          for (; -128 & t; ) (r[n++] = (255 & t) | 128), (t >>>= 7);
          return (r[n] = 0 | t), (e.bytes = n - i + 1), r;
        },
        decode: function e(t, r) {
          var n,
            i = 0,
            r = r || 0,
            o = 0,
            u = r,
            a = t.length;
          do {
            if (u >= a)
              throw ((e.bytes = 0), RangeError("Could not decode varint"));
            (n = t[u++]),
              (i += o < 28 ? (127 & n) << o : (127 & n) * Math.pow(2, o)),
              (o += 7);
          } while (n >= 128);
          return (e.bytes = u - r), i;
        },
        encodingLength: function (e) {
          return e < 128
            ? 1
            : e < 16384
            ? 2
            : e < 2097152
            ? 3
            : e < 268435456
            ? 4
            : e < 34359738368
            ? 5
            : e < 4398046511104
            ? 6
            : e < 562949953421312
            ? 7
            : e < 72057594037927940
            ? 8
            : e < 0x7fffffffffffffff
            ? 9
            : 10;
        },
      };
      let eu = function (e) {
          let t =
            arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          return [eo.decode(e, t), eo.decode.bytes];
        },
        ea = function (e, t) {
          let r =
            arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
          return eo.encode(e, t, r), t;
        },
        es = (e) => eo.encodingLength(e),
        el = (e, t) => {
          let r = t.byteLength,
            n = es(e),
            i = n + es(r),
            o = new Uint8Array(i + r);
          return ea(e, o, 0), ea(r, o, n), o.set(t, i), new eD(e, r, t, o);
        },
        ec = (e) => {
          let t = E(e),
            [r, n] = eu(t),
            [i, o] = eu(t.subarray(n)),
            u = t.subarray(n + o);
          if (u.byteLength !== i) throw Error("Incorrect length");
          return new eD(r, i, u, t);
        },
        ef = (e, t) =>
          e === t ||
          (e.code === t.code && e.size === t.size && y(e.bytes, t.bytes));
      class eD {
        constructor(e, t, r, n) {
          (this.code = e), (this.size = t), (this.digest = r), (this.bytes = n);
        }
      }
      let ed = (e) => {
        let { name: t, code: r, encode: n } = e;
        return new eh(t, r, n);
      };
      class eh {
        digest(e) {
          if (e instanceof Uint8Array) {
            let t = this.encode(e);
            return t instanceof Uint8Array
              ? el(this.code, t)
              : t.then((e) => el(this.code, e));
          }
          throw Error("Unknown type, must be binary type");
        }
        constructor(e, t, r) {
          (this.name = e), (this.code = t), (this.encode = r);
        }
      }
      let ep = (e) => async (t) =>
          new Uint8Array(await crypto.subtle.digest(e, t)),
        eb = ed({ name: "sha2-256", code: 18, encode: ep("SHA-256") }),
        eg = ed({ name: "sha2-512", code: 19, encode: ep("SHA-512") }),
        ey = {
          code: 0,
          name: "identity",
          encode: E,
          digest: (e) => el(0, E(e)),
        },
        eE = "raw",
        em = 85,
        ev = (e) => E(e),
        ew = (e) => E(e),
        eC = new TextEncoder(),
        ex = new TextDecoder(),
        e_ = "json",
        eS = 512,
        eO = (e) => eC.encode(JSON.stringify(e)),
        eA = (e) => JSON.parse(ex.decode(e));
      class eI {
        toV0() {
          if (0 === this.version) return this;
          {
            let { code: e, multihash: t } = this;
            if (e !== eF)
              throw Error("Cannot convert a non dag-pb CID to CIDv0");
            if (t.code !== eT)
              throw Error("Cannot convert non sha2-256 multihash CID to CIDv0");
            return eI.createV0(t);
          }
        }
        toV1() {
          switch (this.version) {
            case 0: {
              let { code: e, digest: t } = this.multihash,
                r = el(e, t);
              return eI.createV1(this.code, r);
            }
            case 1:
              return this;
            default:
              throw Error(
                "Can not convert CID version ".concat(
                  this.version,
                  " to version 0. This is a bug please report"
                )
              );
          }
        }
        equals(e) {
          return (
            e &&
            this.code === e.code &&
            this.version === e.version &&
            ef(this.multihash, e.multihash)
          );
        }
        toString(e) {
          let { bytes: t, version: r, _baseCache: n } = this;
          return 0 === r ? eR(t, n, e || G.encoder) : eN(t, n, e || j.encoder);
        }
        toJSON() {
          return {
            code: this.code,
            version: this.version,
            hash: this.multihash.bytes,
          };
        }
        get [Symbol.toStringTag]() {
          return "CID";
        }
        [Symbol.for("nodejs.util.inspect.custom")]() {
          return "CID(" + this.toString() + ")";
        }
        static isCID(e) {
          return ez(/^0\.0/, ek), !!(e && (e[eL] || e.asCID === e));
        }
        get toBaseEncodedString() {
          throw Error("Deprecated, use .toString()");
        }
        get codec() {
          throw Error(
            '"codec" property is deprecated, use integer "code" property instead'
          );
        }
        get buffer() {
          throw Error(
            "Deprecated .buffer property, use .bytes to get Uint8Array instead"
          );
        }
        get multibaseName() {
          throw Error('"multibaseName" property is deprecated');
        }
        get prefix() {
          throw Error('"prefix" property is deprecated');
        }
        static asCID(e) {
          if (e instanceof eI) return e;
          if (null != e && e.asCID === e) {
            let { version: t, code: r, multihash: n, bytes: i } = e;
            return new eI(t, r, n, i || eU(t, r, n.bytes));
          }
          if (null == e || !0 !== e[eL]) return null;
          {
            let { version: t, multihash: r, code: n } = e,
              i = ec(r);
            return eI.create(t, n, i);
          }
        }
        static create(e, t, r) {
          if ("number" != typeof t)
            throw Error("String codecs are no longer supported");
          switch (e) {
            case 0:
              if (t === eF) return new eI(e, t, r, r.bytes);
              throw Error(
                "Version 0 CID must use dag-pb (code: ".concat(
                  eF,
                  ") block encoding"
                )
              );
            case 1: {
              let n = eU(e, t, r.bytes);
              return new eI(e, t, r, n);
            }
            default:
              throw Error("Invalid version");
          }
        }
        static createV0(e) {
          return eI.create(0, eF, e);
        }
        static createV1(e, t) {
          return eI.create(1, e, t);
        }
        static decode(e) {
          let [t, r] = eI.decodeFirst(e);
          if (r.length) throw Error("Incorrect length");
          return t;
        }
        static decodeFirst(e) {
          let t = eI.inspectBytes(e),
            r = t.size - t.multihashSize,
            n = E(e.subarray(r, r + t.multihashSize));
          if (n.byteLength !== t.multihashSize) throw Error("Incorrect length");
          let i = n.subarray(t.multihashSize - t.digestSize),
            o = new eD(t.multihashCode, t.digestSize, i, n);
          return [
            0 === t.version ? eI.createV0(o) : eI.createV1(t.codec, o),
            e.subarray(t.size),
          ];
        }
        static inspectBytes(e) {
          let t = 0,
            r = () => {
              let [r, n] = eu(e.subarray(t));
              return (t += n), r;
            },
            n = r(),
            i = eF;
          if (
            (18 === n ? ((n = 0), (t = 0)) : 1 === n && (i = r()),
            0 !== n && 1 !== n)
          )
            throw RangeError("Invalid CID version ".concat(n));
          let o = t,
            u = r(),
            a = r(),
            s = t + a;
          return {
            version: n,
            codec: i,
            multihashCode: u,
            digestSize: a,
            multihashSize: s - o,
            size: s,
          };
        }
        static parse(e, t) {
          let [r, n] = eB(e, t),
            i = eI.decode(n);
          return i._baseCache.set(r, e), i;
        }
        constructor(e, t, r, n) {
          (this.code = t),
            (this.version = e),
            (this.multihash = r),
            (this.bytes = n),
            (this.byteOffset = n.byteOffset),
            (this.byteLength = n.byteLength),
            (this.asCID = this),
            (this._baseCache = new Map()),
            Object.defineProperties(this, {
              byteOffset: ej,
              byteLength: ej,
              code: eP,
              version: eP,
              multihash: eP,
              bytes: eP,
              _baseCache: ej,
              asCID: ej,
            });
        }
      }
      let eB = (e, t) => {
          switch (e[0]) {
            case "Q":
              return [G.prefix, (t || G).decode("".concat(G.prefix).concat(e))];
            case G.prefix:
              return [G.prefix, (t || G).decode(e)];
            case j.prefix:
              return [j.prefix, (t || j).decode(e)];
            default:
              if (null == t)
                throw Error(
                  "To parse non base32 or base58btc encoded CID multibase decoder must be provided"
                );
              return [e[0], t.decode(e)];
          }
        },
        eR = (e, t, r) => {
          let { prefix: n } = r;
          if (n !== G.prefix)
            throw Error(
              "Cannot string encode V0 in ".concat(r.name, " encoding")
            );
          let i = t.get(n);
          if (null != i) return i;
          {
            let i = r.encode(e).slice(1);
            return t.set(n, i), i;
          }
        },
        eN = (e, t, r) => {
          let { prefix: n } = r,
            i = t.get(n);
          if (null != i) return i;
          {
            let i = r.encode(e);
            return t.set(n, i), i;
          }
        },
        eF = 112,
        eT = 18,
        eU = (e, t, r) => {
          let n = es(e),
            i = n + es(t),
            o = new Uint8Array(i + r.byteLength);
          return ea(e, o, 0), ea(t, o, n), o.set(r, i), o;
        },
        eL = Symbol.for("@ipld/js-cid/CID"),
        eP = { writable: !1, configurable: !1, enumerable: !0 },
        ej = { writable: !1, enumerable: !1, configurable: !1 },
        ez = (e, t) => {
          if (e.test("0.0.0-dev")) console.warn(t);
          else throw Error(t);
        },
        ek =
          "CID.isCID(v) is deprecated and will be removed in the next major release.\nFollowing code pattern:\n\nif (CID.isCID(value)) {\n  doSomethingWithCID(value)\n}\n\nIs replaced with:\n\nconst cid = CID.asCID(value)\nif (cid) {\n  // Make sure to use cid instead of value\n  doSomethingWithCID(cid)\n}\n",
        eM = { ...n, ...i, ...o, ...u, ...a, ...s, ...l, ...c, ...f, ...D };
      ({ ...d, ...h });
    },
  },
]);
