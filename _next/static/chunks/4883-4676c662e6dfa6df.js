(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [4883], {
        79391: function () {},
        89984: function (e, t, n) {
            "use strict";
            n.r(t), n.d(t, {
                default: function () {
                    return E
                }
            });
            var i = n(90743),
                r = n(74993),
                a = n(52074),
                l = n(61128),
                s = n(57235),
                c = n(21325),
                o = n(85409),
                A = n(63206),
                d = n(54504),
                u = n(84872),
                h = n(42310),
                x = n(54115),
                p = n(83287),
                g = n(18256),
                f = n(28703),
                m = n(8277),
                b = n(4894),
                w = n(38214),
                v = n(17283),
                C = n(8307);
            n(52987), n(70331);
            var k = e => {
                    let {
                        children: t
                    } = e, n = d.Q.Mainnet, r = (0, c.useMemo)(() => [new u.Z({
                        network: d.Q.Mainnet,
                        options: {
                            projectId: "7ceccf5be29a0340013a18ab8f60174b"
                        }
                    }), new h.e, new x.O, new p.B, new g.X, new f.uG, new m.A, new b.P, new w.y, new v.A], [n]);
                    return (0, i.jsx)(o.U, {
                        endpoint: "https://lb.drpc.org/ogrpc?network=solana&dkey=AnzGOt_6m0OxqpWcZPoO1iIf226ltxAR76HRuivZK8k9",
                        children: (0, i.jsx)(A.n, {
                            wallets: r,
                            autoConnect: !0,
                            children: (0, i.jsx)(C.s, {
                                children: t
                            })
                        })
                    })
                },
                j = n(69321),
                L = n(25417),
                E = function (e) {
                    let {
                        children: t
                    } = e, n = new r.S;
                    return l._n.value = "https://presale-api.dogen.meme", (0, i.jsx)(j.F, {
                        config: s.g,
                        children: (0, i.jsx)(a.aH, {
                            client: n,
                            children: (0, i.jsx)(k, {
                                children: (0, i.jsx)(s.Z, {
                                    children: (0, i.jsx)(L.Z, {
                                        children: t
                                    })
                                })
                            })
                        })
                    })
                }
        },
        25417: function (e, t, n) {
            "use strict";
            n.d(t, {
                h: function () {
                    return b
                },
                Z: function () {
                    return w
                }
            });
            var i = n(90743),
                r = n(21325),
                a = n(38524),
                l = n(10194),
                s = n(16450),
                c = n(61128),
                o = n(64339),
                A = n(77593),
                d = n(36305),
                u = n(81603),
                h = n(92087),
                x = n(8826),
                p = n(85908),
                g = n(13730),
                f = n(1973);
            let m = e => {
                    let {
                        isVisible: t,
                        setIsVisible: n
                    } = e, {
                        setVisible: r
                    } = (0, u.h)(), {
                        openConnectModal: a
                    } = (0, f.We)();
                    return (0, i.jsxs)(d.Z, {
                        isOpen: t,
                        onClose: () => n(!1),
                        style: {
                            width: 340
                        },
                        children: [(0, i.jsx)("p", {
                            className: "text-[22px] text-black text-center",
                            children: "Choose wallet to connect"
                        }), (0, i.jsx)("div", {
                            className: "flex justify-between gap-[24px] flex-col mt-[12px]",
                            children: (0, i.jsxs)("div", {
                                className: "flex gap-2",
                                children: [(0, i.jsxs)("button", {
                                    className: "text-black flex items-center gap-3 text-[15px] w-full uppercase py-[6px] px-[12px] rounded-[77px] border-2 border-black border-solid hover:border-[#FFD319] transition-all",
                                    onClick: async () => {
                                        null == a || a(), n(!1), g.co.trackHeaderBlockchainChoose("evm")
                                    },
                                    children: [(0, i.jsx)(h.default, {
                                        src: x.default,
                                        alt: "eth",
                                        className: "flex-shrink-0",
                                        width: 30,
                                        height: 30
                                    }), (0, i.jsx)("span", {
                                        children: "EVM"
                                    })]
                                }), (0, i.jsxs)("button", {
                                    className: "text-black flex items-center gap-3 text-[15px]  w-full uppercase py-[6px] px-[12px] rounded-[77px] border-2 border-black border-solid hover:border-[#FFD319] transition-all",
                                    onClick: () => {
                                        r(!0), n(!1), g.co.trackHeaderBlockchainChoose("sol")
                                    },
                                    children: [(0, i.jsx)(h.default, {
                                        src: p.default,
                                        alt: "sol",
                                        className: "flex-shrink-0",
                                        width: 30,
                                        height: 30
                                    }), (0, i.jsx)("span", {
                                        children: "SOL"
                                    })]
                                })]
                            })
                        })]
                    })
                },
                b = (0, r.createContext)({
                    currentBlockchain: "eth",
                    setCurrentBlockchain: () => {},
                    walletChooseModalOpen: !1,
                    setWalletChooseModalOpen: () => {}
                });
            var w = e => {
                let {
                    children: t
                } = e, [n, d] = (0, r.useState)("eth"), {
                    isConnected: u,
                    address: h
                } = (0, a.m)(), {
                    publicKey: x,
                    connected: p,
                    disconnect: g
                } = (0, l.O)(), [f, w] = (0, r.useState)(!1);
                (0, r.useEffect)(() => {
                    u && !p ? d("eth") : !u && p && d("sol")
                }, [u, p]);
                let v = async (e, t) => {
                    var i, r, a, l;
                    if (!e && !t) return;
                    let {
                        data: d
                    } = await (0, c.LV)(e), {
                        data: u
                    } = await (0, c.LV)(t), h = null === (i = d.addresses.find(e => {
                        let {
                            address_type: t
                        } = e;
                        return "evm" === t
                    })) || void 0 === i ? void 0 : i.address, x = null === (r = d.addresses.find(e => {
                        let {
                            address_type: t
                        } = e;
                        return "sol" === t
                    })) || void 0 === r ? void 0 : r.address, p = null === (a = u.addresses.find(e => {
                        let {
                            address_type: t
                        } = e;
                        return "evm" === t
                    })) || void 0 === a ? void 0 : a.address, f = null === (l = u.addresses.find(e => {
                        let {
                            address_type: t
                        } = e;
                        return "sol" === t
                    })) || void 0 === l ? void 0 : l.address;
                    "sol" === n && f && x && f !== x && ((0, s.z)(A.gb), (0, o.oN)()), "eth" === n && h && p && h !== p && (g(), (0, o.oN)())
                };
                return (0, r.useEffect)(() => {
                    h && (null == x ? void 0 : x.toString()) && v(x.toString(), h)
                }, [h, x]), (0, i.jsxs)(b.Provider, {
                    value: {
                        currentBlockchain: n,
                        setCurrentBlockchain: d,
                        walletChooseModalOpen: f,
                        setWalletChooseModalOpen: w
                    },
                    children: [t, (0, i.jsx)(m, {
                        setIsVisible: w,
                        isVisible: f
                    })]
                })
            }
        },
        26699: function (e, t, n) {
            "use strict";
            n.d(t, {
                X: function () {
                    return a
                }
            });
            var i = n(24231),
                r = n(77593);
            let a = () => (0, i.XC)({
                chains: [...r.zG],
                networkType: r.pl
            })
        },
        52987: function (e, t, n) {
            "use strict";
            n.d(t, {
                J$: function () {
                    return r
                }
            });
            var i = n(58474);
            let r = "59620ec26ae7302da52d0d63bd154b206c8801d30062bc45f646cdd4d1556252";
            i.env.NEXT_PUBLIC_ALCHEMY_API_KEY
        },
        7250: function (e, t, n) {
            "use strict";
            n.d(t, {
                zG: function () {
                    return w
                },
                g5: function () {
                    return C
                },
                pl: function () {
                    return v
                }
            });
            var i = n(63277),
                r = n(81992),
                a = n(8826),
                l = n(10301),
                s = n(84117),
                c = n(58474);
            let o = {
                key: "ethereum",
                name: "Ethereum",
                nativeToken: "eth",
                mainnet: {
                    ...i.R
                },
                testnet: {
                    ...r.F
                },
                img: a.default,
                presaleContract: {
                    testnet: c.env.NEXT_PUBLIC_ETHEREUM_TESTNET,
                    mainnet: "0x964d05383433cAF3705E0Fc934B1Ff8058c96Bf5"
                },
                tokens: [{
                    title: "ETH",
                    type: "native",
                    icon: a.default,
                    precision: 5,
                    decimals: 18
                }, {
                    title: "USDT",
                    type: "custom",
                    icon: l.Z,
                    precision: 1,
                    decimals: 6
                }, {
                    title: "USDC",
                    type: "custom",
                    icon: s.Z,
                    precision: 1,
                    decimals: 6
                }],
                explorer: {
                    testnet: "https://sepolia.etherscan.io/",
                    mainnet: "https://etherscan.io/"
                }
            };
            var A = n(36453),
                d = n(94250),
                u = n(24085),
                h = n(58474);
            let x = {
                key: "bsc",
                name: "BNB Smart Chain",
                nativeToken: "bnb",
                mainnet: A.e,
                testnet: d.d,
                img: u.Z,
                presaleContract: {
                    testnet: h.env.NEXT_PUBLIC_BNB_TESTNET,
                    mainnet: "0x964d05383433cAF3705E0Fc934B1Ff8058c96Bf5"
                },
                tokens: [{
                    title: "BNB",
                    type: "native",
                    icon: u.Z,
                    precision: 6,
                    decimals: 18
                }, {
                    title: "USDT",
                    type: "custom",
                    icon: l.Z,
                    precision: 1,
                    decimals: 18
                }, {
                    title: "USDC",
                    type: "custom",
                    icon: s.Z,
                    precision: 1,
                    decimals: 18
                }],
                explorer: {
                    testnet: "https://testnet.bscscan.com/",
                    mainnet: "https://bscscan.com/"
                }
            };
            var p = n(71999),
                g = n(34322),
                f = n(10070),
                m = n(58474);
            let b = {
                key: "polygon",
                name: "Polygon",
                nativeToken: "matic",
                mainnet: p.y,
                testnet: g.v,
                img: f.Z,
                presaleContract: {
                    testnet: m.env.NEXT_PUBLIC_POLYGON_TESTNET,
                    mainnet: "0x964d05383433cAF3705E0Fc934B1Ff8058c96Bf5"
                },
                tokens: [{
                    title: "POL (ex-MATIC)",
                    type: "native",
                    icon: f.Z,
                    precision: 4,
                    decimals: 18
                }, {
                    title: "USDT",
                    type: "custom",
                    icon: l.Z,
                    precision: 1,
                    decimals: 6
                }, {
                    title: "USDC",
                    type: "custom",
                    icon: s.Z,
                    precision: 1,
                    decimals: 6
                }],
                explorer: {
                    testnet: "https://mumbai.polygonscan.com/",
                    mainnet: "https://polygonscan.com/"
                }
            };
            JSON.parse('["https://avatars.githubusercontent.com/u/37784886"]'), BigInt("115792089237316195423570985008687907853269984665640564039457584007913129639935");
            let w = [o, x, b],
                v = "mainnet",
                C = [w[0][v], w[1][v], w[2][v]]
        },
        77593: function (e, t, n) {
            "use strict";
            n.d(t, {
                zG: function () {
                    return a.zG
                },
                pl: function () {
                    return a.pl
                },
                hD: function () {
                    return c
                },
                gb: function () {
                    return l.g
                }
            });
            var i, r, a = n(7250),
                l = n(57235);
            (i = r || (r = {})).USDT = "Tether USD", i.USDC = "USD Coin", i.USDB = "USDB", i.ETH = "Ethereum", i.MATIC = "Polygon", i.BNB = "BNB", i.Card = "USD", i.BTC = "Bitcoin", i.SOL = "Solana", i.USD = "Bank Card", i["USDT-TRC20"] = "Tron";
            var s = n(63487);
            let c = () => (0, s.hD)({
                chains: [...a.zG],
                networkType: a.pl
            })
        },
        57235: function (e, t, n) {
            "use strict";
            n.d(t, {
                Z: function () {
                    return H
                },
                g: function () {
                    return _
                }
            });
            var i = n(90743);
            n(21325);
            var r = n(97794),
                a = n(52856),
                l = n(74575),
                s = n(60314),
                c = n(36453),
                o = n(71999),
                A = n(63277),
                d = n(81992),
                u = n(94250),
                h = n(18747),
                x = n(34322),
                p = n(1973),
                g = n(76980),
                f = n(7250);
            n(44241);
            var m = n(79128),
                b = n(22945),
                w = n(89115),
                v = n(83972),
                C = n(27383),
                k = n(94795),
                j = n(32995),
                L = n(71166),
                E = n(90035),
                B = n(15441),
                U = n(9500),
                D = n(54644),
                N = n(92207),
                S = n(25066),
                F = n(18198),
                M = n(52987);
            let y = (0, p.a3)([{
                    groupName: "Recommended",
                    wallets: [m.P, b.D, w.U, v.D]
                }, {
                    groupName: "Other",
                    wallets: [C.p, k.u, j.X, L.c, E.Z, B.P, U.b, D.R, N.a, S.B, F.u]
                }], {
                    appName: "Dogen Meme",
                    appDescription: "Dogen Meme",
                    appUrl: "https://dogen.meme",
                    appIcon: "/favicon.ico",
                    projectId: "7ceccf5be29a0340013a18ab8f60174b"
                }),
                _ = (0, r._)({
                    chains: f.g5,
                    connectors: y,
                    ssr: !0,
                    storage: (0, a.o)({
                        storage: l.Dr
                    }),
                    cacheTime: 1e4,
                    transports: {
                        [c.e.id]: (0, s.d)(),
                        [o.y.id]: (0, s.d)(),
                        [A.R.id]: (0, s.d)("https://rpc.ankr.com/eth/".concat(M.J$)),
                        [d.F.id]: (0, s.d)(),
                        [u.d.id]: (0, s.d)(),
                        [h.v.id]: (0, s.d)(),
                        [x.v.id]: (0, s.d)()
                    }
                });

            function H(e) {
                let {
                    children: t
                } = e;
                return (0, i.jsx)(p.pj, {
                    theme: (0, g.$)(),
                    children: t
                })
            }
        },
        75023: function (e, t, n) {
            "use strict";
            n.d(t, {
                rU: function () {
                    return i
                }
            });
            let {
                Link: i,
                redirect: r,
                usePathname: a,
                useRouter: l
            } = (0, n(46028).iV)({
                locales: ["en", "pl", "fr", "jp", "de", "hu", "pt", "kr", "ru", "zh", "tr"],
                localePrefix: "as-needed"
            })
        },
        64339: function (e, t, n) {
            "use strict";
            n.d(t, {
                Lp: function () {
                    return r
                },
                oN: function () {
                    return a
                }
            });
            var i = n(94130);
            n(58474).env.NEXT_PUBLIC_MIXPANEL_PROXY_URL, i.Z.init("a94b6c71362ad4494cf295aebcb095c4");
            let r = {
                    track: (e, t) => {
                        i.Z.track(e, t, {
                            send_immediately: !0
                        })
                    }
                },
                a = () => i.Z.reset()
        },
        13730: function (e, t, n) {
            "use strict";
            n.d(t, {
                co: function () {
                    return o
                }
            });
            var i = n(90870),
                r = n(30333);
            let a = {
                    track: function (e, t) {
                        var n, i;
                        (null === (i = window) || void 0 === i ? void 0 : null === (n = i.fathom) || void 0 === n ? void 0 : n.trackEvent) && r.L9(e, t)
                    }
                },
                l = {
                    track: (e, t) => {
                        window.gtag && window.gtag("event", e, t)
                    }
                };
            var s = n(64339);
            let c = function (e, t) {
                    let n = (n, i) => {
                        t && console.debug("[ANALYTICS]: track", n, i), e(n, i)
                    };
                    return {
                        trackCookieAccepted: function () {
                            n("cookie_accepted", {})
                        },
                        trackCookieDeclined: function () {
                            n("cookie_declined", {})
                        },
                        trackPageLoad: function (e) {
                            s.Lp.track("page_load", {
                                language: e
                            })
                        },
                        trackHeaderLinkClick: function (e) {
                            n("header_link_click", {
                                link: e
                            })
                        },
                        trackLanguageChange: function (e) {
                            n("language_change", {
                                language: e
                            })
                        },
                        trackSocialMediaClick: function (e, t) {
                            n("social_media_button_click", {
                                place: e,
                                media: t
                            })
                        },
                        trackAppLinkClick: function () {
                            n("launch_app_button_click", {})
                        },
                        trackFooterLinkClick: function () {
                            n("footer_link_click", {})
                        },
                        trackBlastboxBtnClick: function () {
                            n("blastbox_button_click", {})
                        },
                        trackAboutBtnClick: function (e) {
                            n("about_button_click", {
                                place: e
                            })
                        },
                        trackApplyNowClick: function () {
                            n("apply_now_button_click", {})
                        },
                        trackMergeProfileInit: function (t) {
                            e("profile_merge_init", {
                                mainAddress: t
                            })
                        },
                        trackMergeProfileSecondWalletConnect: function (t, n) {
                            e("profile_merge_second_wallet_connect", {
                                mainAddress: t,
                                newWallet: n
                            })
                        },
                        trackMergeProfileEvmSignature: function (t, n) {
                            e("profile_merge_evm_signature", {
                                address: t,
                                signature: n
                            })
                        },
                        trackMergeProfileSolSignature: function (t, n) {
                            e("profile_merge_sol_signature", {
                                address: t,
                                signature: n
                            })
                        },
                        trackMergeProfileSuccess: function (t, n) {
                            e("profile_merge_success", {
                                evmAddress: t,
                                solAddress: n
                            })
                        },
                        trackMergeProfileError: function (t, n) {
                            e("profile_merge_error", {
                                evmAddress: t,
                                solAddress: n
                            })
                        },
                        trackHeaderBlockchainChoose: function (t) {
                            e("connect_blockchain_choose", {
                                blockchain: t
                            })
                        },
                        trackSwapSuccess: function (e) {
                            var t, n, i;
                            l.track("swap_success_with_value", {
                                amountSol: e
                            }), s.Lp.track("swap_success_value", {
                                amountSol: e
                            }), t = function (e) {
                                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
                                    n = 10 ** t,
                                    i = +(t ? e * n : e).toFixed(8),
                                    r = Math.floor(i),
                                    a = i - r,
                                    l = a > .49999999 && a < .50000001 ? r % 2 == 0 ? r : r + 1 : Math.round(i);
                                return t ? l / n : l
                            }(100 * e), (null === (i = window) || void 0 === i ? void 0 : null === (n = i.fathom) || void 0 === n ? void 0 : n.trackEvent) && r.L9("swap_success_value", {
                                _value: t
                            })
                        },
                        trackSwapError: function () {
                            e("swap_error", {})
                        },
                        trackSwapRejected: function () {
                            e("swap_rejected", {})
                        }
                    }
                }((e, t) => {
                    a.track(e, t), l.track(e, t), s.Lp.track(e, t)
                }, !1),
                o = {
                    ...(0, i.Z)((e, t) => {
                        a.track(e, t), l.track(e, t), s.Lp.track(e, t)
                    }, !1),
                    ...c
                }
        },
        27085: function (e, t, n) {
            "use strict";
            n.d(t, {
                Z: function () {
                    return r
                }
            });
            var i = n(90743);
            let r = e => {
                var t;
                return (0, i.jsxs)("svg", {
                    width: "16",
                    height: "15",
                    viewBox: "0 0 16 15",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg",
                    ...e,
                    children: [(0, i.jsx)("circle", {
                        cx: "8.10583",
                        cy: "7.5",
                        r: "7.5",
                        fill: null !== (t = e.fill) && void 0 !== t ? t : "#FFE122"
                    }), (0, i.jsx)("path", {
                        fillRule: "evenodd",
                        clipRule: "evenodd",
                        d: "M11.4759 4.41177H10.8318L10.2595 3.26714C10.0814 2.91095 9.57311 2.91095 9.39502 3.26714L8.82271 4.41177H8.41554L7.84324 3.26714C7.66514 2.91095 7.15685 2.91095 6.97875 3.26714L6.40472 4.41521C5.73593 4.43937 5.29805 4.59073 4.9565 4.86928C4.58864 5.17429 4.40472 5.64401 4.40472 6.27843V9.13333C4.40472 9.76776 4.58864 10.2375 4.9565 10.5425C5.33049 10.8475 5.90066 11 6.66702 11H11.4759C11.5924 11 11.6752 10.9756 11.7242 10.9268C11.7794 10.8719 11.807 10.7865 11.807 10.6706V7.36314C11.807 7.24723 11.7794 7.16488 11.7242 7.11608C11.6988 7.08769 11.6645 7.06664 11.6211 7.05293C11.5705 7.01948 11.5099 7 11.4447 7H9.04472C8.86799 7 8.72472 7.14327 8.72472 7.32V8.28C8.72472 8.45673 8.86799 8.6 9.04472 8.6H9.71941V9.27059H6.91531C6.7743 9.27059 6.66702 9.23399 6.59345 9.16078C6.52601 9.08758 6.49229 8.97473 6.49229 8.82222V6.63529C6.49229 6.48279 6.53826 6.36994 6.63023 6.29673C6.7222 6.21743 6.86321 6.17778 7.05326 6.17778H11.4759C11.5924 6.17778 11.6752 6.15338 11.7242 6.10457C11.7794 6.04968 11.807 5.96427 11.807 5.84837V4.74118C11.807 4.62527 11.7794 4.54292 11.7242 4.49412C11.6752 4.43921 11.5924 4.41177 11.4759 4.41177ZM10.1745 4.41177L10.2363 4.59753C10.2635 4.67923 10.1784 4.75306 10.1014 4.71453L9.49675 4.41177L9.43 4.37838C9.41076 4.36874 9.39611 4.35356 9.38707 4.33573C9.3765 4.31488 9.37357 4.29041 9.37983 4.267C9.3815 4.2608 9.38379 4.25467 9.38678 4.24871L9.72247 3.57764C9.76098 3.50062 9.8734 3.50831 9.90063 3.59L10.1745 4.41177ZM7.49616 3.57764C7.48591 3.55714 7.47042 3.54267 7.45271 3.534C7.40379 3.50961 7.33746 3.52979 7.31739 3.59L7.04351 4.41177L6.98231 4.59753C6.95508 4.67923 7.04024 4.75306 7.11725 4.71453L7.78863 4.37868C7.83636 4.3548 7.8557 4.29676 7.83185 4.24902L7.49616 3.57764Z",
                        fill: "#D19703"
                    })]
                })
            }
        },
        33448: function (e, t, n) {
            "use strict";
            n.d(t, {
                T: function () {
                    return r
                }
            });
            var i = n(90743);
            let r = e => (0, i.jsxs)("svg", {
                width: "31",
                height: "30",
                viewBox: "0 0 31 30",
                fill: "none",
                xmlns: "http://www.w3.org/2000/svg",
                ...e,
                children: [(0, i.jsx)("circle", {
                    cx: "15.5",
                    cy: "15",
                    r: "15",
                    fill: "black"
                }), (0, i.jsx)("path", {
                    d: "M18.4354 9.18994C21.6639 9.18994 24.2675 12.0565 24.2675 15.611C24.2675 19.1464 21.6639 22.032 18.4354 22.032H9.67424C9.1638 22.032 8.75 21.6182 8.75 21.1078V10.1142C8.75 9.60374 9.1638 9.18994 9.67424 9.18994H18.4354ZM18.1924 17.7513C19.4075 17.7513 20.3968 16.6812 20.3968 15.3435C20.3968 14.0057 19.4075 12.9164 18.1924 12.9164H13.545C13.0345 12.9164 12.6207 13.3302 12.6207 13.8407V16.8271C12.6207 17.3375 13.0345 17.7513 13.545 17.7513H18.1924Z",
                    fill: "#FFD319"
                }), (0, i.jsx)("path", {
                    d: "M12.3015 6.90321L11.0243 9.45776C10.717 10.0723 11.1639 10.7953 11.8509 10.7953H14.4055C15.0925 10.7953 15.5394 10.0723 15.2321 9.45776L13.9549 6.90321C13.6143 6.222 12.6421 6.222 12.3015 6.90321Z",
                    fill: "#FFD319"
                }), (0, i.jsx)("path", {
                    d: "M12.9491 7.52154L12.3071 9.44787C12.2551 9.60411 12.4179 9.74531 12.5652 9.67163L13.8492 9.02931C13.9405 8.98365 13.9775 8.87263 13.9318 8.78133L13.2898 7.49732C13.2162 7.35002 13.0012 7.36531 12.9491 7.52154Z",
                    fill: "black"
                }), (0, i.jsx)("path", {
                    d: "M16.9226 6.90333L15.6454 9.45788C15.3381 10.0724 15.785 10.7955 16.472 10.7955H19.0266C19.7136 10.7955 20.1605 10.0724 19.8532 9.45788L18.576 6.90333C18.2354 6.22212 17.2632 6.22212 16.9226 6.90333Z",
                    fill: "#FFD319"
                }), (0, i.jsx)("path", {
                    d: "M17.5489 7.49732L16.9069 8.78133C16.8612 8.87263 16.8982 8.98365 16.9895 9.02931L18.2735 9.67163C18.4208 9.74531 18.5836 9.60411 18.5316 9.44787L17.8896 7.52154C17.8375 7.36531 17.6225 7.35002 17.5489 7.49732Z",
                    fill: "black"
                })]
            })
        },
        62049: function (e, t, n) {
            "use strict";
            n.d(t, {
                A: function () {
                    return i
                }
            });
            let i = "DOGEN"
        },
        36305: function (e, t, n) {
            "use strict";
            var i = n(90743),
                r = n(21325),
                a = n(58123);
            t.Z = e => {
                let {
                    children: t,
                    onClose: n,
                    isOpen: l,
                    style: s,
                    closable: c = !0
                } = e, [o, A] = (0, r.useState)(l), [d, u] = (0, r.useState)(!1);
                (0, r.useEffect)(() => u(!0), []), (0, r.useEffect)(() => {
                    A(l)
                }, [l]);
                let h = () => {
                    A(!1), n && n()
                };
                return d ? (0, a.createPortal)((0, i.jsxs)(i.Fragment, {
                    children: [o && (0, i.jsx)("div", {
                        className: "fixed top-0 left-0 w-full h-full bg-black bg-opacity-40 z-40"
                    }), (0, i.jsx)("div", {
                        className: "fixed top-0 left-0 w-full h-full flex items-center justify-center z-50 transition-all duration-500\n      ".concat(o ? "!opacity-100 !translate-y-0" : "opacity-0 -translate-y-[110%] "),
                        onClick: () => c && h(),
                        children: (0, i.jsx)("div", {
                            className: "bg-white border-2 border-solid shadow-lg max-w-[340px] px-[25px] py-[35px] relative rounded-[20px] transform transition-all duration-300",
                            style: s,
                            children: (0, i.jsxs)("div", {
                                onClick: e => e.stopPropagation(),
                                children: [(0, i.jsx)("button", {
                                    className: "absolute top-[14px] right-[14px] hover:text-gray-400 ".concat(!c && "hidden"),
                                    onClick: () => c && h(),
                                    children: (0, i.jsxs)("svg", {
                                        xmlns: "http://www.w3.org/2000/svg",
                                        width: "18",
                                        height: "18",
                                        viewBox: "0 0 18 18",
                                        fill: "none",
                                        children: [(0, i.jsx)("line", {
                                            x1: "1.93934",
                                            y1: "16.0814",
                                            x2: "16.0815",
                                            y2: "1.93929",
                                            stroke: "currentColor",
                                            strokeWidth: "3"
                                        }), (0, i.jsx)("line", {
                                            x1: "2.06066",
                                            y1: "1.93934",
                                            x2: "16.2028",
                                            y2: "16.0815",
                                            stroke: "currentColor",
                                            strokeWidth: "3"
                                        })]
                                    })
                                }), t]
                            })
                        })
                    })]
                }), document.body) : null
            }
        },
        22902: function (e, t, n) {
            "use strict";
            n.d(t, {
                F: function () {
                    return i
                }
            });
            let i = e => {
                if (e.length <= 8) return e;
                let t = e.slice(0, 4),
                    n = e.slice(-4);
                return "".concat(t, "****").concat(n)
            }
        },
        59367: function (e, t, n) {
            "use strict";
            n.r(t), n.d(t, {
                default: function () {
                    return L
                }
            });
            var i = n(90743),
                r = n(92087),
                a = n(38524),
                l = {
                    src: "/_next/static/media/dogen.cb3c6a31.png",
                    height: 240,
                    width: 241,
                    blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAMAAADz0U65AAAAXVBMVEW///+86OF7jIPGwKe6/v/Z/f3t/v/J/v/4/v7///+LeWTCm3mqeVX09vJ7YUznt4ynkX2w6eigtau32c5oWE2PmpPl6c9kSjlua2GtnorBt53F+fpOMB+Yj4bho3S06mOvAAAACXBIWXMAAG66AABuugHW3rEXAAAAQklEQVR4nAXBBwLAIAgEsFNRwN29+/9nmkDFAxwUwhMWgwCPOWZHDIZ9428ApvPamyN42urd0gNhe/ScClS+tfaiA08xAqU43IxaAAAAAElFTkSuQmCC",
                    blurWidth: 8,
                    blurHeight: 8
                },
                s = {
                    src: "/_next/static/media/unsupported.d790d364.svg",
                    height: 61,
                    width: 61,
                    blurWidth: 0,
                    blurHeight: 0
                },
                c = n(21325),
                o = n(34035),
                A = n(77593),
                d = n(16450),
                u = n(91936),
                h = n(26699),
                x = n(62049),
                p = n(22902),
                g = n(75023),
                f = n(10194),
                m = n(86201),
                b = n(85908),
                w = n(25417),
                v = n(33448),
                C = n(27085),
                k = n(10301),
                j = n(64339),
                L = () => {
                    (0, m.ZH)();
                    let e = (0, u.useTranslations)("header"),
                        {
                            isConnected: t,
                            address: n,
                            chainId: L
                        } = (0, a.m)(),
                        {
                            publicKey: E,
                            connected: B,
                            disconnect: U
                        } = (0, f.O)(),
                        D = (0, h.X)(),
                        {
                            appChain: N
                        } = (0, A.hD)(),
                        {
                            currentBlockchain: S,
                            setWalletChooseModalOpen: F
                        } = (0, c.useContext)(w.h),
                        M = "eth" === S ? n : null == E ? void 0 : E.toString(),
                        y = "eth" === S && Number(L) === N[A.pl].id ? N.img : "sol" === S ? b.default : s,
                        [_, H] = (0, c.useState)(!1),
                        R = (0, c.useRef)(null),
                        T = (0, c.useRef)(null);
                    if ((0, o.t$)([R, T], () => {
                            H(!1)
                        }), "eth" === S ? t : B) {
                        var Z, P;
                        return (0, i.jsxs)("div", {
                            className: "rounded-[12px] h-[44px] w-[205px] border drop-shadow-[3px_4px_0_#000]	z-10 border-black border-solid py-[9px] px-[20px] flex gap-[10px] bg-white items-center flex-shrink-0 cursor-pointer relative",
                            onClick: () => H(!_),
                            ref: T,
                            children: [(0, i.jsx)(r.default, {
                                src: l,
                                alt: "dogen",
                                className: "w-[24px] h-[24px]"
                            }), (0, i.jsx)("p", {
                                className: "text-black text-[12px]",
                                children: (0, p.F)(M)
                            }), (0, i.jsx)("hr", {
                                className: "border border-[#918FA533] w-[1px] h-[20px] ml-auto"
                            }), (0, i.jsx)(r.default, {
                                src: y,
                                alt: "eth",
                                className: "w-[24px] h-[24px] mr-[-10px]"
                            }), (0, i.jsx)("div", {
                                ref: R,
                                children: (0, i.jsx)("div", {
                                    className: "absolute z-[30] right-[-1px] top-[33px] left-[-1px] w-[205px] transition-[max-height] duration-300 overflow-hidden flex flex-col\n              ".concat(_ ? "max-h-[250px]" : "max-h-0"),
                                    children: (0, i.jsxs)("div", {
                                        className: "text-black flex flex-col gap-[10px] text-[12px] text-center bg-white rounded-[12px] border border-black rounded-t-none border-t-0 border-solid py-[16px] px-[20px]",
                                        children: [(0, i.jsxs)("div", {
                                            children: [(0, i.jsxs)("div", {
                                                className: "flex gap-[2px] text-[12px]",
                                                children: [(0, i.jsx)("p", {
                                                    className: "text-[#918FA5]",
                                                    children: "Balance:"
                                                }), (0, i.jsxs)("p", {
                                                    className: "bg-[#FFD319] rounded-[2px] px-[2px] uppercase",
                                                    children: ["$", x.A]
                                                })]
                                            }), (0, i.jsxs)("div", {
                                                className: "flex gap-[10px] items-center flex-shrink-0 w-full",
                                                children: [(0, i.jsx)("p", {
                                                    className: "text-[20px] w-full text-start",
                                                    children: (null === (Z = D.refBalance.value) || void 0 === Z ? void 0 : Z.balance.toLocaleString("en-US")) || 0
                                                }), (0, i.jsx)("hr", {
                                                    className: "border border-[#918FA533] w-[1px] h-[20px]"
                                                }), (0, i.jsx)(v.T, {
                                                    width: 24,
                                                    height: 24,
                                                    className: "flex-shrink-0"
                                                })]
                                            })]
                                        }), (0, i.jsx)("hr", {
                                            className: "border border-[#918FA533] w-full h-[1px] my-[4px]"
                                        }), (null === (P = D.refBalance.value) || void 0 === P ? void 0 : P.balance) ? (0, i.jsxs)(i.Fragment, {
                                            children: [(0, i.jsxs)("div", {
                                                className: "text-black flex justify-between",
                                                children: [(0, i.jsx)("span", {
                                                    className: "text-[#918FA5]",
                                                    children: "Golden Points:"
                                                }), (0, i.jsxs)("div", {
                                                    className: "flex items-center justify-between gap-1",
                                                    children: [D.refBalance.value.points.toLocaleString("en-US"), (0, i.jsx)(C.Z, {
                                                        width: 18,
                                                        height: 18
                                                    })]
                                                })]
                                            }), (0, i.jsxs)("div", {
                                                className: "text-black flex justify-between",
                                                children: [(0, i.jsx)("span", {
                                                    className: "text-[#918FA5]",
                                                    children: "Referral Rewards:"
                                                }), (0, i.jsxs)("div", {
                                                    className: "flex items-center justify-between gap-1",
                                                    children: [D.refBalance.value.affiliate_balance.toLocaleString("en-US"), (0, i.jsx)(r.default, {
                                                        alt: "usdtIcon",
                                                        src: k.Z,
                                                        width: 18,
                                                        height: 18
                                                    })]
                                                })]
                                            })]
                                        }) : null, (0, i.jsxs)("div", {
                                            className: "flex flex-col gap-[2px]",
                                            children: [(0, i.jsx)(g.rU, {
                                                href: "/profile",
                                                children: (0, i.jsx)("div", {
                                                    className: "text-white bg-black rounded-[8px] py-[10px] hover:text-[#FFD319] transition-all",
                                                    children: "My Profile"
                                                })
                                            }), (0, i.jsx)("div", {
                                                className: "bg-[#EEEEEE] rounded-[8px] py-[10px] text-black hover:bg-[#c0c0c0] transition-all",
                                                onClick: e => {
                                                    e.stopPropagation(), H(!1), n && (0, d.z)(A.gb), E && U(), (0, j.oN)()
                                                },
                                                children: e("disconnect")
                                            })]
                                        })]
                                    })
                                })
                            })]
                        })
                    }
                    return (0, i.jsx)("div", {
                        className: "rounded-[12px] h-[44px] w-[205px] border drop-shadow-[3px_4px_0_#000] justify-center	z-10 border-black border-solid py-[9px] px-[20px] flex gap-[10px] bg-white items-center flex-shrink-0 cursor-pointer relative",
                        onClick: () => F(!0),
                        children: (0, i.jsx)("p", {
                            className: "whitespace-nowrap text-black text-center",
                            children: e("connect")
                        })
                    })
                }
        },
        37061: function (e, t, n) {
            "use strict";
            n.r(t), n.d(t, {
                LangSelect: function () {
                    return A
                }
            });
            var i, r, a = n(90743),
                l = n(92087),
                s = n(21325),
                c = n(34035);
            (i = r || (r = {})).EN = "en", i.PL = "pl", i.FR = "fr", i.DE = "de", i.HU = "hu", i.PT = "pt", i.RU = "ru", i.TR = "tr", i.ES = "es";
            let o = [{
                    icon: {
                        src: "/_next/static/media/en.20c1ea54.png",
                        height: 72,
                        width: 72,
                        blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAMAAADz0U65AAAAdVBMVEVMaXEAAGTOHx/mzccaRJzkUlP/fmvrGRjaLC/aFRXZh4i9oLH0MCALQqbXVVbTvL/qko30Hwq8nKhzTHQFa9fCW23nzM8aV7YrRYrE4e2Klb3jfoHkEhHYJSjnJyZbiMvmOzvrTksoVKf1gnzwbmj/kYv/nJYOLu+2AAAAHHRSTlMALfj6tfov/fv6sewvLvSx+jD67S3tsbS0+uyxRoBIrQAAAAlwSFlzAAAhOAAAITgBRZYxYAAAAEZJREFUeJwFwYUBwCAQBLCDIk/dFa/sP2IToBFE2wzUVXAUFoXyLnzs3xXGWqu112hlsjpFie4ZHR3fhWHKxuVTAWznXDD8nt8EXKcvxuEAAAAASUVORK5CYII=",
                        blurWidth: 8,
                        blurHeight: 8
                    },
                    value: "en"
                }, {
                    icon: {
                        src: "/_next/static/media/pl.2e8c3139.png",
                        height: 72,
                        width: 72,
                        blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAMAAADz0U65AAAAMFBMVEX///9MaXH////vEQjzEAjuEgr0GA///v3////95uT/+fn59PT95uPxGA/+5eT/EwlJ2faGAAAADXRSTlP9ALP5sy7x7S31LzD9yL7/1gAAAAlwSFlzAAAhOAAAITgBRZYxYAAAADdJREFUeJwdxUkOwCAMALHJChSF/P+3qPhiZCroFL4BMDb6D8o6zyLrSbytytqJ7KrOQMLNPOQCNMYBrCZ36tQAAAAASUVORK5CYII=",
                        blurWidth: 8,
                        blurHeight: 8
                    },
                    value: "pl"
                }, {
                    icon: {
                        src: "/_next/static/media/fr.2c18b87d.png",
                        height: 72,
                        width: 72,
                        blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAMAAADz0U65AAAAPFBMVEXp6fMAAIDp6fT////YDQ0AAH4YGI4YGINMaXHTGBj////56ur66enZAAD///8XF5DfFxfo6Pb76Oj/6OjCrL6WAAAADnRSTlP9sbX48fXtLgAu9/q1sY25eFIAAAAJcEhZcwAAITgAACE4AUWWMWAAAAA3SURBVHicY+BgZ+Ji5uHkYGBnE+TjE2bhZGDkZ+Dj4xbgZWAFMYQEWBAMuBRcMQc7EzMXDycHAFkgAn/e1rRvAAAAAElFTkSuQmCC",
                        blurWidth: 8,
                        blurHeight: 8
                    },
                    value: "fr"
                }, {
                    icon: {
                        src: "/_next/static/media/de.20caa8e6.png",
                        height: 72,
                        width: 72,
                        blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAMAAADz0U65AAAAPFBMVEUBAABRDgH0/zr7syJMaXH1uSP2+jTyHAD5/TcMAgD28TJhEQH9LAIFAQAFAQD/LwL8/zpRDgFTDgH/yCjx2gfCAAAAD3RSTlP5+i+xAP21/fIuLbH1tbTuJmF0AAAACXBIWXMAACE4AAAhOAFFljFgAAAAOklEQVR4nC3BAQ6AIAwAsQM23AB1wP//akJsEb/hccE5nL7SnGl1xnsMrh9lq6ruQraICMtIq2a1yQdIgQIc+eyPgwAAAABJRU5ErkJggg==",
                        blurWidth: 8,
                        blurHeight: 8
                    },
                    value: "de"
                }, {
                    icon: {
                        src: "/_next/static/media/es.f33da384.png",
                        height: 74,
                        width: 73,
                        blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAMAAADz0U65AAAAQlBMVEXbASbdGSrZACXVACVMaXHrbDXUBiX/4UXYAyfkQy/KACH/3kXZBSj1eznsUjLYBSb1ezjsUzP/5UXlACf1RTP5bzh7z7dfAAAAEnRSTlP7Ht7+AP09/ND7Iu+XuqaYtqJS63R4AAAACXBIWXMAAAsTAAALEwEAmpwYAAAAPUlEQVR4nB3BCRaAIAhAwW+CgraK3v+qvZpB0m52JaFtAbE1zunuPh96/YxOHb/KsVRV100hcg4KUgysyAtXXgJbO0vBYgAAAABJRU5ErkJggg==",
                        blurWidth: 8,
                        blurHeight: 8
                    },
                    value: "es"
                }, {
                    icon: {
                        src: "/_next/static/media/hu.718b8427.png",
                        height: 72,
                        width: 72,
                        blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAMAAADz0U65AAAAPFBMVEWEoorOLUCQq5fOGzBMaXH///9FcU/icoA2ZkE3ZUTPN0i+Ch/mgY1GclBGclDNLkLNLkL////RHTM8bUcVgheiAAAAEXRSTlP++LHtAPX4/vYuLS+xtLW1tLaxBGUAAAAJcEhZcwAAITgAACE4AUWWMWAAAAA3SURBVHicRcY5DgAgCATAVVDBW/z/X01onGrAdYWwK6ORmRk19OI60nHpJ8JFqFyRKwrWkfNUflmaAmHhOgMcAAAAAElFTkSuQmCC",
                        blurWidth: 8,
                        blurHeight: 8
                    },
                    value: "hu"
                }, {
                    icon: {
                        src: "/_next/static/media/pt.f9a63b4f.png",
                        height: 72,
                        width: 72,
                        blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAMAAADz0U65AAAATlBMVEX/AACfXgYAaAD/AAALcgD/AAD/AAD/AABMaXEIawD/AABFRgBFRwCaQAD/AgDnUgXzKQE9ZQDWmK7nbADMgnTNkWVSiQfOjQydhAU/kALILSEpAAAADnRSTlP4+rEw8e0tswAuL7S1LcjOkAwAAAAJcEhZcwAAITgAACE4AUWWMWAAAAA+SURBVHicLYtLDoAgEMUqosyoeSD+739Ro2HXpC3mC6TR8LhKGnrC2eWCEvGqe5Yg3vXYPghPUy2eMJ///QVa1gKGuHIw7AAAAABJRU5ErkJggg==",
                        blurWidth: 8,
                        blurHeight: 8
                    },
                    value: "pt"
                }, {
                    icon: {
                        src: "/_next/static/media/ru.1a596b97.png",
                        height: 72,
                        width: 72,
                        blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAMAAADz0U65AAAAS1BMVEUIGo+hp83///ebpM/p6u3g5uj///lMaXHTGAbq6uyIHTvAFw+5Gxu/FxCEH0XhFQANKZ0MKp4KK6D+/fqkqs+yuN6KHTqVID7cGQdcZQEKAAAAEnRSTlP9+i+xtS3tAPb4+vgttbEv9foJgHaYAAAACXBIWXMAACE4AAAhOAFFljFgAAAAP0lEQVR4nC3Bhw3AMAgEwHcFdxTc9p80UpQ7UPAp+UCwUVU1Wrhl5jTL4SeQ5yPoJ++dT8fgy3x5gGorpVV6AVrfAtNozAiyAAAAAElFTkSuQmCC",
                        blurWidth: 8,
                        blurHeight: 8
                    },
                    value: "ru"
                }, {
                    icon: {
                        src: "/_next/static/media/tr.0a6340f1.png",
                        height: 72,
                        width: 72,
                        blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAMAAADz0U65AAAAKlBMVEX/AABMaXH/AgL/AAD/Bgb/sbH/AAD/AAD/AwP/Nzf/ICD/WVn/bW3/a2veAnZ/AAAACHRSTlPzAC+xLf20tcm4bJAAAAAJcEhZcwAAITgAACE4AUWWMWAAAAA1SURBVHicRco5DgAgDMRAJwTYcPz/uxRI0FkaY9GhheFoSDgl6xxSgTqlldzYyac3WzTobgcwYgFWyOlNXwAAAABJRU5ErkJggg==",
                        blurWidth: 8,
                        blurHeight: 8
                    },
                    value: "tr"
                }],
                A = e => {
                    let {
                        locale: t
                    } = e, n = (0, s.useRef)(null), i = (0, s.useRef)(null), [r, A] = (0, s.useState)(!1), [h] = (0, s.useState)(t || "en"), [x, p] = (0, s.useState)("");
                    return (0, c.t$)([n, i], () => {
                        A(!1)
                    }), (0, s.useEffect)(() => {
                        window && p(window.location.pathname.split("/").slice(2).join("/"))
                    }, []), (0, a.jsxs)
                },
                d = e => (0, a.jsx)("svg", {
                    xmlns: "http://www.w3.org/2000/svg",
                    width: "12",
                    height: "8",
                    viewBox: "0 0 12 8",
                    fill: "none",
                    ...e,
                    children: (0, a.jsx)("path", {
                        d: "M0.75 0.875L6 6.125L11.25 0.875",
                        stroke: "white",
                        strokeWidth: "2",
                        strokeLinejoin: "round"
                    })
                }),
                u = e => (0, a.jsxs)("svg", {
                    xmlns: "http://www.w3.org/2000/svg",
                    width: "17",
                    height: "18",
                    viewBox: "0 0 17 18",
                    fill: "none",
                    ...e,
                    children: [(0, a.jsx)("path", {
                        d: "M8.33333 0.666748C3.74167 0.666748 0 4.40841 0 9.00008C0 13.5917 3.74167 17.3334 8.33333 17.3334C12.925 17.3334 16.6667 13.5917 16.6667 9.00008C16.6667 4.40841 12.925 0.666748 8.33333 0.666748ZM12.3167 7.08341L7.59167 11.8084C7.475 11.9251 7.31667 11.9917 7.15 11.9917C6.98333 11.9917 6.825 11.9251 6.70833 11.8084L4.35 9.45008C4.10833 9.20842 4.10833 8.80841 4.35 8.56675C4.59167 8.32508 4.99167 8.32508 5.23333 8.56675L7.15 10.4834L11.4333 6.20008C11.675 5.95842 12.075 5.95842 12.3167 6.20008C12.5583 6.44175 12.5583 6.83341 12.3167 7.08341Z",
                        fill: "#00BABD"
                    }), (0, a.jsx)("path", {
                        d: "M12.3167 7.08341L7.59167 11.8084C7.475 11.9251 7.31667 11.9917 7.15 11.9917C6.98333 11.9917 6.825 11.9251 6.70833 11.8084L4.35 9.45008C4.10833 9.20842 4.10833 8.80841 4.35 8.56675C4.59167 8.32508 4.99167 8.32508 5.23333 8.56675L7.15 10.4834L11.4333 6.20008C11.675 5.95842 12.075 5.95842 12.3167 6.20008C12.5583 6.44175 12.5583 6.83341 12.3167 7.08341Z",
                        fill: "white"
                    })]
                })
        },
        54894: function (e, t, n) {
            "use strict";
            n.r(t), n.d(t, {
                default: function () {
                    return a
                }
            });
            var i = n(90743),
                r = n(21325);

            function a() {
                let [e, t] = (0, r.useState)(!1);
                return (0, r.useEffect)(() => {
                    t(navigator.platform.toUpperCase().indexOf("MAC") >= 0)
                }, []), (0, i.jsx)("p", {
                    className: "uppercase text-[22px] lg:hidden leading-[30px] ".concat(e && "mt-[3px]", " "),
                    children: "Dogen"
                })
            }
        },
        65709: function (e, t, n) {
            "use strict";
            n.r(t), n.d(t, {
                default: function () {
                    return u
                }
            });
            var i = n(90743),
                r = n(75023),
                a = n(21325),
                l = n(34035),
                s = n(37061);
            let c = e => (0, i.jsxs)("svg", {
                width: "33",
                height: "33",
                viewBox: "0 0 33 33",
                fill: "none",
                xmlns: "http://www.w3.org/2000/svg",
                ...e,
                children: [(0, i.jsx)("circle", {
                    cx: "16.5",
                    cy: "16.5",
                    r: "16",
                    fill: "black",
                    stroke: "#FFD319"
                }), (0, i.jsx)("path", {
                    d: "M19.742 9.26318C23.2351 9.26318 26.0522 12.3647 26.0522 16.2106C26.0522 20.0357 23.2351 23.1579 19.742 23.1579H10.2627C9.71041 23.1579 9.2627 22.7102 9.2627 22.1579V10.2632C9.2627 9.7109 9.71041 9.26318 10.2627 9.26318H19.742ZM19.4791 18.5263C20.7937 18.5263 21.8642 17.3684 21.8642 15.9211C21.8642 14.4737 20.7937 13.2951 19.4791 13.2951H14.4507C13.8984 13.2951 13.4507 13.7429 13.4507 14.2951V17.5263C13.4507 18.0786 13.8984 18.5263 14.4507 18.5263H19.4791Z",
                    fill: "#FFD319"
                }), (0, i.jsx)("path", {
                    d: "M13.1056 6.78885L11.7236 9.55279C11.3912 10.2177 11.8747 11 12.618 11H15.382C16.1253 11 16.6088 10.2177 16.2764 9.55279L14.8944 6.78885C14.5259 6.05181 13.4741 6.05181 13.1056 6.78885Z",
                    fill: "#FFD319"
                }), (0, i.jsx)("path", {
                    d: "M13.8073 7.4581L13.1127 9.54232C13.0563 9.71137 13.2325 9.86415 13.3919 9.78443L14.7811 9.08946C14.8799 9.04005 14.9199 8.91993 14.8705 8.82115L14.1759 7.4319C14.0962 7.27252 13.8636 7.28906 13.8073 7.4581Z",
                    fill: "black"
                }), (0, i.jsx)("path", {
                    d: "M18.1056 6.78885L16.7236 9.55279C16.3912 10.2177 16.8747 11 17.618 11H20.382C21.1253 11 21.6088 10.2177 21.2764 9.55279L19.8944 6.78885C19.5259 6.05181 18.4741 6.05181 18.1056 6.78885Z",
                    fill: "#FFD319"
                }), (0, i.jsx)("path", {
                    d: "M18.7841 7.4319L18.0894 8.82115C18.04 8.91993 18.0801 9.04005 18.1788 9.08946L19.5681 9.78443C19.7275 9.86415 19.9036 9.71137 19.8473 9.54232L19.1527 7.4581C19.0963 7.28906 18.8637 7.27252 18.7841 7.4319Z",
                    fill: "black"
                })]
            });
            var o = n(60760),
                A = n(91936);
            let d = (0, o.default)(() => Promise.resolve().then(n.bind(n, 59367)), {
                loadableGenerated: {
                    webpack: () => [59367]
                },
                ssr: !1,
                loading: () => (0, i.jsx)("div", {
                    className: "rounded-[12px] h-[44px] w-[205px] text-center border drop-shadow-[3px_4px_0_#000]	z-10 border-black border-solid py-[9px] px-[20px] flex gap-[10px] bg-white items-center justify-center flex-shrink-0 cursor-pointer relative",
                    children: (0, i.jsx)("p", {
                        className: "whitespace-nowrap text-black",
                        children: "Connect Wallet"
                    })
                })
            });
            var u = e => {
                let {
                    locale: t
                } = e, n = (0, A.useTranslations)("header"), [o, u] = (0, a.useState)(!1), p = (0, a.useRef)(null), g = (0, a.useRef)(null);
                (0, l.t$)([p, g], () => {
                    u(!1)
                });
                let f = () => {
                    u(!o), window.scrollTo({
                        top: 0,
                        behavior: "smooth"
                    })
                };
                return (0, i.jsxs)("div", {
                    className: "hidden lg:flex",
                    children: [(0, i.jsx)("div", {
                        onClick: f,
                        ref: g,
                        className: "cursor-pointer",
                        children: (0, i.jsx)(h, {})
                    }), (0, i.jsxs)("div", {
                        ref: p,
                        className: "fixed w-[100vw] z-[100] left-0 top-0 transition-[max-height] h-screen duration-500 flex flex-col gap-[40px] overflow-y-hidden bg-black ".concat(o ? "max-h-[560px]" : "max-h-0"),
                        children: [(0, i.jsxs)("div", {
                            className: "p-[22px] md:p-[17px] flex justify-between items-center",
                            children: [(0, i.jsx)(c, {
                                className: "ml-[-1px] mt-[1px]"
                            }), (0, i.jsxs)("div", {
                                className: "flex items-center gap-[20px] justify-center relative",
                                children: [(0, i.jsx)(s.LangSelect, {
                                    locale: t
                                }), (0, i.jsx)(d, {})]
                            })]
                        }), (0, i.jsxs)("nav", {
                            className: "text-[22px] gap-[20px] flex flex-col items-center justify-between text-white",
                            children: [(0, i.jsx)(r.rU, {
                                href: "/#dogenomics",
                                onClick: () => u(!1),
                                className: "hover:text-[#FFD319] transition-all",
                                children: "Dogenomics"
                            }), (0, i.jsx)(r.rU, {
                                href: "/leaderboard",
                                className: "hover:text-[#FFD319] transition-all",
                                onClick: () => u(!1),
                                children: "Leaderboard"
                            }), (0, i.jsx)(r.rU, {
                                href: "/#roadmap",
                                className: "hover:text-[#FFD319] transition-all",
                                onClick: () => u(!1),
                                children: "Roadmap"
                            }), (0, i.jsx)(r.rU, {
                                href: "https://docs.dogen.meme/dogen/presale/how-to-buy-usddogen-token-on-presale",
                                target: "_blank",
                                className: "hover:text-[#FFD319] transition-all",
                                children: "How to Buy"
                            }), (0, i.jsx)(r.rU, {
                                href: "/#faq",
                                onClick: () => u(!1),
                                className: "hover:text-[#FFD319] transition-all",
                                children: "FAQ"
                            }), (0, i.jsx)(r.rU, {
                                href: "https://docs.dogen.meme/",
                                target: "_blank",
                                onClick: () => u(!1),
                                className: "hover:text-[#FFD319] transition-all",
                                children: "Dogumentation"
                            }), (0, i.jsx)("hr", {
                                className: "border-b border-white opacity-10 w-[300px]"
                            })]
                        }), (0, i.jsxs)("div", {
                            className: "mx-auto flex gap-2 items-center hover:opacity-80 transition-all",
                            onClick: f,
                            children: [(0, i.jsx)("p", {
                                className: "uppercase",
                                children: n("close")
                            }), (0, i.jsx)(x, {})]
                        })]
                    })]
                })
            };
            let h = () => (0, i.jsx)("svg", {
                    xmlns: "http://www.w3.org/2000/svg",
                    width: "24",
                    height: "24",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    children: (0, i.jsx)("path", {
                        d: "M7 8H17M7 12H17M7 16H17",
                        stroke: "white",
                        strokeWidth: "1.5",
                        strokeLinecap: "round"
                    })
                }),
                x = () => (0, i.jsxs)("svg", {
                    xmlns: "http://www.w3.org/2000/svg",
                    width: "34",
                    height: "34",
                    viewBox: "0 0 34 34",
                    fill: "none",
                    children: [(0, i.jsx)("rect", {
                        width: "34",
                        height: "34",
                        rx: "17",
                        fill: "white"
                    }), (0, i.jsx)("path", {
                        d: "M23.011 10.9896L10.9902 23.0104M23.011 23.0103L10.9902 10.9895",
                        stroke: "black",
                        strokeWidth: "1.5",
                        strokeLinecap: "round",
                        strokeLinejoin: "round"
                    })]
                })
        },
        15230: function (e) {
            e.exports = {
                icon: "styles_icon__V0D7m"
            }
        },
        24085: function (e, t) {
            "use strict";
            t.Z = {
                src: "/_next/static/media/binanceIcon.027bf8d3.svg",
                height: 40,
                width: 40,
                blurWidth: 0,
                blurHeight: 0
            }
        },
        8826: function (e, t, n) {
            "use strict";
            n.r(t), t.default = {
                src: "/_next/static/media/ethereum.d0d5bc47.svg",
                height: 40,
                width: 40,
                blurWidth: 0,
                blurHeight: 0
            }
        },
        10070: function (e, t) {
            "use strict";
            t.Z = {
                src: "/_next/static/media/polygon.af178973.svg",
                height: 40,
                width: 40,
                blurWidth: 0,
                blurHeight: 0
            }
        },
        85908: function (e, t, n) {
            "use strict";
            n.r(t), t.default = {
                src: "/_next/static/media/sol.6ff9d11f.svg",
                height: 24,
                width: 24,
                blurWidth: 0,
                blurHeight: 0
            }
        },
        84117: function (e, t) {
            "use strict";
            t.Z = {
                src: "/_next/static/media/usdc.63ece9b3.svg",
                height: 32,
                width: 32,
                blurWidth: 0,
                blurHeight: 0
            }
        },
        10301: function (e, t) {
            "use strict";
            t.Z = {
                src: "/_next/static/media/usdt.b43731d5.svg",
                height: 30,
                width: 30,
                blurWidth: 0,
                blurHeight: 0
            }
        }
    }
]);