(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [5061],
  {
    97611: function (e, t, s) {
      Promise.resolve().then(s.bind(s, 89984)),
        Promise.resolve().then(s.bind(s, 8826)),
        Promise.resolve().then(s.bind(s, 85908)),
        Promise.resolve().then(s.bind(s, 77172)),
        Promise.resolve().then(s.bind(s, 39747)),
        Promise.resolve().then(s.t.bind(s, 63732, 23)),
        Promise.resolve().then(s.t.bind(s, 74225, 23)),
        Promise.resolve().then(s.bind(s, 46736)),
        Promise.resolve().then(s.bind(s, 78274)),
        Promise.resolve().then(s.bind(s, 96948)),
        Promise.resolve().then(s.t.bind(s, 87182, 23)),
        Promise.resolve().then(s.t.bind(s, 85931, 23)),
        Promise.resolve().then(s.bind(s, 41108)),
        Promise.resolve().then(s.bind(s, 25203)),
        Promise.resolve().then(s.bind(s, 9049)),
        Promise.resolve().then(s.bind(s, 34228)),
        Promise.resolve().then(s.bind(s, 74922)),
        Promise.resolve().then(s.bind(s, 94006)),
        Promise.resolve().then(s.bind(s, 5236)),
        Promise.resolve().then(s.t.bind(s, 23336, 23)),
        Promise.resolve().then(s.bind(s, 20113)),
        Promise.resolve().then(s.bind(s, 31969)),
        Promise.resolve().then(s.t.bind(s, 81891, 23)),
        Promise.resolve().then(s.t.bind(s, 94884, 23)),
        Promise.resolve().then(s.bind(s, 28176)),
        Promise.resolve().then(s.bind(s, 39388)),
        Promise.resolve().then(s.bind(s, 2984)),
        Promise.resolve().then(s.bind(s, 86100)),
        Promise.resolve().then(s.bind(s, 3943)),
        Promise.resolve().then(s.bind(s, 13905)),
        Promise.resolve().then(s.bind(s, 50439)),
        Promise.resolve().then(s.bind(s, 26983)),
        Promise.resolve().then(s.bind(s, 69891)),
        Promise.resolve().then(s.t.bind(s, 15230, 23)),
        Promise.resolve().then(s.t.bind(s, 53462, 23)),
        Promise.resolve().then(s.bind(s, 59367)),
        Promise.resolve().then(s.bind(s, 37061)),
        Promise.resolve().then(s.bind(s, 54894)),
        Promise.resolve().then(s.bind(s, 65709)),
        Promise.resolve().then(s.bind(s, 25682)),
        Promise.resolve().then(s.t.bind(s, 93225, 23)),
        Promise.resolve().then(s.bind(s, 82114)),
        Promise.resolve().then(s.t.bind(s, 43339, 23)),
        Promise.resolve().then(s.bind(s, 31776)),
        Promise.resolve().then(s.bind(s, 66715)),
        Promise.resolve().then(s.t.bind(s, 98065, 23));
    },
    70962: function (e, t, s) {
      "use strict";
      s.d(t, {
        wr: function () {
          return l;
        },
      });
      var a = s(39598);
      s(58474).env.NEXT_PUBLIC_SOL_VAULT,
        new a.PublicKey("ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"),
        new a.PublicKey("TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA");
      let l = "B7xavrAozTa1msQxu8YAcvPftf76x1fJYyLrYdTnbrah";
    },
    50421: function (e, t, s) {
      "use strict";
      s.d(t, {
        y: function () {
          return n;
        },
      });
      var a = s(64115),
        l = s(92680),
        i = s(10194);
      let r = "confirmed",
        n = () => {
          let { connection: e } = (0, l.R)(),
            {
              publicKey: t,
              signTransaction: s,
              signAllTransactions: n,
            } = (0, i.O)();
          return t && s && n
            ? new a.Y7(
                e,
                { publicKey: t, signTransaction: s, signAllTransactions: n },
                { commitment: r }
              )
            : new a.Y7(e, window.solana, { commitment: r });
        };
    },
    89152: function (e, t, s) {
      "use strict";
      s.d(t, {
        e: function () {
          return l;
        },
      });
      var a = s(90743);
      let l = (e) => {
        var t;
        return (0, a.jsx)("svg", {
          width: "15",
          height: "22",
          viewBox: "0 0 15 22",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: (0, a.jsx)("path", {
            d: "M14.4138 10.6207L1.13793 22L-1.98962e-07 17.4483L10.2414 10.6207L-8.12429e-07 3.41379L2.27586 -9.94811e-08L14.4138 10.6207Z",
            fill: null !== (t = e.fill) && void 0 !== t ? t : "white",
          }),
        });
      };
    },
    72384: function (e, t, s) {
      "use strict";
      s.d(t, {
        z: function () {
          return l;
        },
      });
      var a = s(90743);
      let l = (e) =>
        (0, a.jsx)("svg", {
          width: "25",
          height: "24",
          viewBox: "0 0 25 24",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: (0, a.jsx)("path", {
            d: "M13.1005 4H15.2605C16.6046 4 17.2767 4 17.7901 4.26158C18.2417 4.49168 18.6088 4.85883 18.8389 5.31042C19.1005 5.82381 19.1005 6.49587 19.1005 7.84V16.16C19.1005 17.5041 19.1005 18.1762 18.8389 18.6896C18.6088 19.1412 18.2417 19.5083 17.7901 19.7384C17.2767 20 16.6046 20 15.2605 20H10.1405C8.79636 20 8.1243 20 7.61091 19.7384C7.15932 19.5083 6.79217 19.1412 6.56207 18.6896C6.30049 18.1762 6.30049 17.5041 6.30049 16.16V15.6M15.9005 12.8H12.3005M15.9005 9.6H13.1005M15.9005 16H9.50049M7.90049 10.4V6C7.90049 5.33726 8.43775 4.8 9.10049 4.8C9.76323 4.8 10.3005 5.33726 10.3005 6V10.4C10.3005 11.7255 9.22597 12.8 7.90049 12.8C6.575 12.8 5.50049 11.7255 5.50049 10.4V7.2",
            stroke: "black",
            strokeWidth: "1.5",
            strokeLinecap: "round",
            strokeLinejoin: "round",
          }),
        });
    },
    72286: function (e, t, s) {
      "use strict";
      s.d(t, {
        s: function () {
          return l;
        },
      });
      var a = s(90743);
      let l = (e) =>
        (0, a.jsxs)("svg", {
          xmlns: "http://www.w3.org/2000/svg",
          width: "18",
          height: "18",
          viewBox: "0 0 18 18",
          fill: "none",
          ...e,
          children: [
            (0, a.jsx)("path", {
              d: "M9 16.5C13.125 16.5 16.5 13.125 16.5 9C16.5 4.875 13.125 1.5 9 1.5C4.875 1.5 1.5 4.875 1.5 9C1.5 13.125 4.875 16.5 9 16.5Z",
              stroke: "#8D8D8D",
              strokeWidth: "1.5",
              strokeLinecap: "round",
              strokeLinejoin: "round",
            }),
            (0, a.jsx)("path", {
              d: "M9 6V9.75",
              stroke: "#8D8D8D",
              strokeWidth: "1.5",
              strokeLinecap: "round",
              strokeLinejoin: "round",
            }),
            (0, a.jsx)("path", {
              d: "M8.99561 12H9.00234",
              stroke: "#8D8D8D",
              strokeWidth: "1.5",
              strokeLinecap: "round",
              strokeLinejoin: "round",
            }),
          ],
        });
    },
    67575: function (e, t, s) {
      "use strict";
      s.d(t, {
        b: function () {
          return l;
        },
      });
      var a = s(90743);
      let l = (e) =>
        (0, a.jsxs)("svg", {
          width: "46",
          height: "54",
          viewBox: "0 0 46 54",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: [
            (0, a.jsx)("circle", {
              cx: "22.9972",
              cy: "22.9777",
              r: "21",
              transform: "rotate(3.51 22.9972 22.9777)",
              fill: "currentColor",
            }),
            (0, a.jsx)("path", {
              d: "M27.6795 14.0371C32.1169 14.3093 35.4539 18.4688 35.1542 23.3543C34.8561 28.2136 31.0343 31.9604 26.5968 31.6882L14.5549 30.9495C13.8533 30.9065 13.3194 30.3029 13.3624 29.6013L14.2893 14.4909C14.3323 13.7893 14.9359 13.2555 15.6375 13.2985L27.6795 14.0371ZM26.6237 25.784C28.2937 25.8864 29.7438 24.4989 29.8566 22.6603C29.9694 20.8216 28.7013 19.241 27.0313 19.1386L20.6435 18.7468C19.9419 18.7037 19.3383 19.2376 19.2953 19.9392L19.0435 24.0439C19.0004 24.7455 19.5343 25.3492 20.2359 25.3922L26.6237 25.784Z",
              fill: e.fill || "black",
            }),
            (0, a.jsx)("path", {
              d: "M19.4417 10.3768L17.4707 13.7803C16.9966 14.599 17.5498 15.6305 18.4942 15.6884L22.0053 15.9038C22.9497 15.9617 23.6248 15.0056 23.2543 14.135L21.7141 10.5162C21.3034 9.5512 19.9672 9.46924 19.4417 10.3768Z",
              fill: e.fill || "black",
            }),
            (0, a.jsx)("path", {
              d: "M20.2809 11.2816L19.2361 13.8752C19.1514 14.0855 19.3633 14.2933 19.572 14.2045L21.3909 13.4299C21.5202 13.3748 21.5805 13.2254 21.5254 13.096L20.7512 11.2771C20.6624 11.0684 20.3657 11.0713 20.2809 11.2816Z",
              fill: "currentColor",
            }),
            (0, a.jsx)("path", {
              d: "M25.7932 10.7664L23.8223 14.1698C23.3482 14.9885 23.9014 16.02 24.8457 16.0779L28.3569 16.2933C29.3012 16.3512 29.9764 15.3951 29.6059 14.5246L28.0657 10.9057C27.655 9.94072 26.3188 9.85876 25.7932 10.7664Z",
              fill: e.fill || "black",
            }),
            (0, a.jsx)("path", {
              d: "M26.6049 11.6361L25.6143 13.3468C25.5438 13.4685 25.5853 13.6242 25.7069 13.6946L27.4176 14.6857C27.6139 14.7994 27.8496 14.6191 27.7912 14.3999L27.0712 11.6981C27.0128 11.479 26.7186 11.4399 26.6049 11.6361Z",
              fill: "currentColor",
            }),
          ],
        });
    },
    90808: function (e, t, s) {
      "use strict";
      s.d(t, {
        b: function () {
          return r;
        },
      });
      var a = s(90743),
        l = s(85931),
        i = s.n(l);
      let r = (e) => {
        let { small: t, variant: s } = e;
        return (0, a.jsx)("div", {
          className: ""
            .concat(t ? i().buttonLoader : i().loader, " ")
            .concat("black" === s ? i().buttonLoaderBlack : null),
        });
      };
    },
    78274: function (e, t, s) {
      "use strict";
      s.r(t),
        s.d(t, {
          FAQ: function () {
            return h;
          },
        });
      var a = s(90743),
        l = s(21325),
        i = s(91936),
        r = s(89152),
        n = s(73633),
        o = s.n(n),
        c = s(4599),
        x = s.n(c),
        d = s(67575),
        p = s(75023);
      let h = () => {
          let [e, t] = (0, l.useState)(null),
            s = (0, i.useTranslations)("faq"),
            r = [
              {
                question: s("question1"),
                answer: (0, a.jsx)(a.Fragment, {
                  children: s.rich("answer1", {
                    br: () =>
                      (0, a.jsxs)(a.Fragment, {
                        children: [(0, a.jsx)("br", {}), (0, a.jsx)("br", {})],
                      }),
                  }),
                }),
              },
              {
                question: s("question2"),
                answer: (0, a.jsx)(a.Fragment, {
                  children: s.rich("answer2", {
                    email: (e) =>
                      (0, a.jsxs)("a", {
                        onClick: (e) => e.stopPropagation(),
                        href: "mailto:marketing@dogen.meme",
                        className: "!text-black",
                        children: [e, " "],
                      }),
                    tg: (e) =>
                      (0, a.jsxs)("a", {
                        onClick: (e) => e.stopPropagation(),
                        href: "https://t.me/Dogen_Portal",
                        className: "!text-black",
                        children: [e, " "],
                      }),
                  }),
                }),
              },
              {
                question: s("question3"),
                answer: (0, a.jsx)(a.Fragment, { children: s("answer3") }),
              },
              {
                question: s("question5"),
                answer: (0, a.jsx)(a.Fragment, { children: s("answer5") }),
              },
              {
                question: s("question6"),
                answer: (0, a.jsx)(a.Fragment, { children: s("answer6") }),
              },
              {
                question: s("question7"),
                answer: (0, a.jsx)(a.Fragment, {
                  children: s.rich("answer7", {
                    link: (e) =>
                      (0, a.jsxs)(p.rU, {
                        target: "_blank",
                        href: "https://docs.dogen.meme",
                        className:
                          "underline hover:text-[#FFD319] transition-all",
                        children: [e, "."],
                      }),
                  }),
                }),
              },
              {
                question: s("question8"),
                answer: (0, a.jsx)(a.Fragment, {
                  children: s.rich("answer8", {
                    br: () =>
                      (0, a.jsxs)(a.Fragment, {
                        children: [(0, a.jsx)("br", {}), (0, a.jsx)("br", {})],
                      }),
                    link: (e) =>
                      (0, a.jsxs)(p.rU, {
                        target: "_blank",
                        href: "https://docs.dogen.meme/how-to-buy/how-to-buy-usddogen-token-on-presale",
                        className:
                          "underline hover:text-[#FFD319] transition-all",
                        children: [e, "."],
                      }),
                  }),
                }),
              },
            ];
          return (0, a.jsxs)("section", {
            className: "".concat(
              o().bg,
              " py-[120px] md:py-[80px] md:pb-[140px] flex flex-col items-center gap-[50px] px-[20px] relative"
            ),
            id: "faq",
            children: [
              (0, a.jsx)("p", {
                className: "".concat(o().title, " ").concat(x().className),
                children: "FAQ",
              }),
              (0, a.jsx)("div", {
                className:
                  "flex flex-col items-center w-[calc(min(844px_,_100vw))] px-[12px]",
                children: r.map((s, l) =>
                  (0, a.jsx)(
                    m,
                    {
                      question: s.question,
                      answer: s.answer,
                      opened: l === e,
                      index: l,
                      setOpenedIndex: () => t((e) => (e === l ? null : l)),
                    },
                    l
                  )
                ),
              }),
              (0, a.jsxs)("div", {
                className:
                  "flex items-center justify-between bg-black absolute origin-left-top bottom-[-3.5vw] h-[7vw] min-h-[100px] rotate-[4deg] right-0 left-0 mx-[-30px] z-[2] md:min-h-[44px]",
                children: [
                  (0, a.jsx)(A, { lineStyle: o().animatedLine }),
                  (0, a.jsx)(A, { lineStyle: o().animatedLine2 }),
                ],
              }),
            ],
          });
        },
        m = (e) => {
          let {
              question: t,
              answer: s,
              opened: i,
              index: n,
              setOpenedIndex: c,
            } = e,
            [x, d] = (0, l.useState)(i);
          return (
            (0, l.useEffect)(() => {
              d(i);
            }, [i]),
            (0, a.jsx)("div", {
              className: "group cursor-pointer relative  w-full",
              onClick: c,
              children: (0, a.jsxs)("div", {
                className:
                  "relative flex flex-col p-[22px] pl-[30px] rounded-[25px] ".concat(
                    n % 2 ? "bg-[#ABE5E5]" : "bg-white"
                  ),
                children: [
                  (0, a.jsxs)("div", {
                    className:
                      "flex justify-between w-full items-center  gap-[65px]",
                    children: [
                      (0, a.jsx)("p", {
                        className: "text-[30px] md:text-[16px]",
                        children: t,
                      }),
                      (0, a.jsx)("button", {
                        className:
                          "bg-[#FFD319] rounded-[50%] w-[40px] h-[40px] flex items-center justify-center pointer flex-shrink-0",
                        children: (0, a.jsx)("div", {
                          className: o().arrowShadow,
                          children: (0, a.jsx)(r.e, {
                            className:
                              "rotate-90 h-[18px] transition-all md:h-[14px] ".concat(
                                x && "rotate-[270deg]"
                              ),
                          }),
                        }),
                      }),
                    ],
                  }),
                  (0, a.jsx)("p", {
                    className:
                      "text-[15px] opacity-60 transition-[max-height_,_margin] duration-200 overflow-hidden ".concat(
                        x ? "max-h-[3000px] mt-[13px]" : "max-h-[0px]"
                      ),
                    children: s,
                  }),
                ],
              }),
            })
          );
        },
        A = (e) => {
          let { lineStyle: t } = e;
          return (0, a.jsxs)("div", {
            className: ""
              .concat(t, " ")
              .concat(
                x().className,
                " text-white flex items-center justify-evenly gap-[40px] text-[50px] whitespace-nowrap uppercase font-normal leading-[50px] md:text-[22px] md:gap-[16px]"
              ),
            children: [
              (0, a.jsxs)("div", {
                className:
                  "flex gap-[40px] flex-shrink-0 items-end md:gap-[16px]",
                children: [
                  (0, a.jsx)("p", { children: "be the alpha" }),
                  (0, a.jsx)(d.b, {
                    className: "text-[#FFD319] md:w-[20px] rotate-[-2deg]",
                  }),
                ],
              }),
              (0, a.jsxs)("div", {
                className:
                  "flex gap-[40px] flex-shrink-0 items-end md:gap-[16px]",
                children: [
                  (0, a.jsx)("p", { children: "be the alpha" }),
                  (0, a.jsx)(d.b, {
                    className: "text-[#FFD319] md:w-[20px] rotate-[-2deg]",
                  }),
                ],
              }),
              (0, a.jsxs)("div", {
                className:
                  "flex gap-[40px] flex-shrink-0 items-end md:gap-[16px]",
                children: [
                  (0, a.jsx)("p", { children: "be the alpha" }),
                  (0, a.jsx)(d.b, {
                    className: "text-[#FFD319] md:w-[20px] rotate-[-2deg]",
                  }),
                ],
              }),
            ],
          });
        };
    },
    20113: function (e, t, s) {
      "use strict";
      s.r(t),
        s.d(t, {
          RandomFrases: function () {
            return r;
          },
        });
      var a = s(90743),
        l = s(21325);
      let i = [
          "Do Your Own Research and Buy $DOGEN",
          "Be DEGEN, buy $DOGEN",
          "Don’t be plebs – be Alpha with $DOGEN",
          "Don’t be a normie, be a Winner with $DOGEN",
          "Pump, Pump, Pump! Only $DOGEN!",
          "To The Moon with $DOGEN!",
          "Stop sitting on the fence. Be a Boss with $DOGEN.",
          "Only true Degens hold $DOGEN!",
          "Don’t be a loser, be a Whale with $DOGEN!",
          "Legends choose $DOGEN; the rest just watch.",
          "All aboard the $DOGEN rocket, next stop is THE MOON!",
          "F*ck the system, invest in $DOGEN!",
          "Make a life-changing move today, buy $DOGEN!",
          "Buy $DOGEN early and join the memecoin revolution!",
        ],
        r = () => {
          let [e, t] = (0, l.useState)(!1);
          return ((0, l.useEffect)(
            () => (
              t(!0),
              () => {
                t(!1);
              }
            ),
            []
          ),
          e)
            ? (0, a.jsx)("p", {
                className: "text-[24px] xl:text-[14px] pr-[20px] xl:pr-0",
                children: i[Math.ceil(Math.random() * i.length - 1)],
              })
            : null;
        };
    },
    28176: function (e, t, s) {
      "use strict";
      s.r(t),
        s.d(t, {
          default: function () {
            return v;
          },
        });
      var a = s(90743),
        l = s(47808),
        i = s.n(l),
        r = s(92087),
        n = {
          src: "/_next/static/media/dogen.f8d3db1d.png",
          height: 2426,
          width: 4305,
          blurDataURL:
            "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAFCAMAAABPT11nAAAAJFBMVEXl3Nz5+ens49CUeUtyXD3+9chdSjiXfl4yJhyuiVCsjmc9OCox0yLAAAAAC3RSTlMBCRRW9xx+rPyP7PMNJQ4AAAAJcEhZcwAAITgAACE4AUWWMWAAAAAqSURBVHicY2BgYGBkZWRkZAADJk5mMM3IxMXOwMTEyMjIzMICkWLj5gAABcYAV5AkqycAAAAASUVORK5CYII=",
          blurWidth: 8,
          blurHeight: 5,
        },
        o = {
          src: "/_next/static/media/dogenMobile.fe62c81f.png",
          height: 1833,
          width: 1122,
          blurDataURL:
            "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAAICAMAAAAGL8UJAAAALVBMVEX5+fZMaXH8/Nv//9L///+ri121lV20nHOBaESTeVl5Y0ZOOyVbTTdVSzSvj2MLhFskAAAADXRSTlMMABMEHYI8H+b8Rfy7YRCLFAAAAAlwSFlzAAAhOAAAITgBRZYxYAAAAClJREFUeJwFwYUBADAIwLAW5vb/uUuwoEhRIgOJMBOz14a0V4E1B3Lu/gkLAJJm/M+bAAAAAElFTkSuQmCC",
          blurWidth: 5,
          blurHeight: 8,
        },
        c = s(4599),
        x = s.n(c),
        d = {
          src: "/_next/static/media/firstLvlItem.67dfe229.png",
          height: 159,
          width: 78,
          blurDataURL:
            "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAAICAMAAADp7a43AAAAPFBMVEUAAACvkhGQeA5EOQePdw2ojA+dgA+Xfg8VEQJPQwejhxBSRgoAAAA2LgV0YwwAAAAkHQPIpROsjhHXsxUJ5c7iAAAAEXRSTlMBzvO2YqDWqqDeiHsNiIot3oAD9jEAAAAJcEhZcwAAITgAACE4AUWWMWAAAAAqSURBVHicBcGHAQAgCMCwusEN/v+rCbQB3QWaJwimk2rxUMw2+T2FdeUDFOkBL/twVHMAAAAASUVORK5CYII=",
          blurWidth: 4,
          blurHeight: 8,
        },
        p = {
          src: "/_next/static/media/star.43fe3610.png",
          height: 70,
          width: 67,
          blurDataURL:
            "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAMAAADz0U65AAAAXVBMVEVMaXHU4OZNUFOSmZ4AAABOU1bCx8oAAADK1+AAAAAaGhodHR28ytNNU1gAAAA+QD5ER0nj7fKvvcZma21CRkbD1N2BjZMqLS0hIyYAAAAaHR4AAAAAAACsvMYhJCUlWkZwAAAAHHRSTlMA/p/zF739Bf7QWyz8/fCSjv3+mnD88N7ckfuO31QsywAAAAlwSFlzAAAhOAAAITgBRZYxYAAAAEFJREFUeJwVwQcSgCAQALFFytHtHf3/Mx0TwNjETwZvDUKvnZq2TohuzOtzROiU96UFmL3OpSZY9na9AYSz3iHIB0qsAo5rQ+roAAAAAElFTkSuQmCC",
          blurWidth: 8,
          blurHeight: 8,
        },
        h = s(27085),
        m = s(72384),
        A = s(25177),
        u = s(21325),
        g = s(26699),
        f = s(38524),
        b = s(10194),
        w = s(25417),
        j = s(24231),
        v = () => {
          let [e, t] = (0, u.useState)(!1),
            { refCode: s } = (0, g.X)(),
            { currentBlockchain: l, setWalletChooseModalOpen: c } = (0,
            u.useContext)(w.h),
            { isConnected: v } = (0, f.m)(),
            { publicKey: _, connected: y } = (0, b.O)();
          return (
            (0, u.useEffect)(() => {
              _ && "sol" === l && (0, j.iE)(_.toString());
            }, [_, l]),
            (0, a.jsxs)("section", {
              className: "".concat(i().hero, " flex flex-col"),
              children: [
                (0, a.jsxs)("div", {
                  className:
                    "flex flex-col px-[117px] pt-[107px] z-[1] xl:px-[10px]",
                  children: [
                    (0, a.jsx)("div", {
                      className: "text-center w-fit ".concat(
                        x().className,
                        " text-[24px] md:text-[16px] h-[33px] md:h-[26px] uppercase px-[16px] md:px-[12px] py-[1px] rounded-[30px] bg-black text-white [-webkit-text-stroke-width:0.8px] [-webkit-text-stroke-color:#000]"
                      ),
                      children: "rewards every week",
                    }),
                    (0, a.jsxs)("p", {
                      className: ""
                        .concat(i().title, " ")
                        .concat(x().className, " mt-[30px] md:mt-[24px]"),
                      children: [
                        "ready to",
                        (0, a.jsx)("br", {}),
                        "earn more?",
                      ],
                    }),
                    (0, a.jsx)("p", {
                      className:
                        "max-w-[665px] mt-[20px] text-[22px] md:text-[14px]",
                      children:
                        "Get income from your friends' purchases—and their friends' too, up to three levels! Build your own DOGEN army!",
                    }),
                    (0, a.jsx)("div", {
                      className: "flex gap-[10px] mt-[40px] flex-wrap",
                      children: (0, a.jsx)(A.default, {
                        href: "https://docs.dogen.meme/general/usdt-referral-program",
                        target: "_blank",
                        children: (0, a.jsxs)("button", {
                          className:
                            "text-black border group border-black bg-white px-[20px] w-[210px] md:w-[186px] text-[18px] py-[15px] h-[69px] rounded-[12px] flex items-center drop-shadow-[3px_4px_0_#000] hover:text-opacity-50 transition-all ",
                          children: [
                            (0, a.jsx)(m.z, {
                              className:
                                "group-hover:opacity-50 transition-all",
                            }),
                            (0, a.jsx)("span", {
                              className: "whitespace-nowrap",
                              children: "Read more",
                            }),
                          ],
                        }),
                      }),
                    }),
                  ],
                }),
                (0, a.jsxs)("div", {
                  className: "".concat(
                    i().scroll,
                    " flex items-end gap-[16px] mt-[40px] px-[117px] z-[1] pb-[36px] xl:pb-[380px] sm:pb-[280px] xl:px-[10px] overflow-scroll"
                  ),
                  children: [
                    (0, a.jsxs)("div", {
                      className:
                        "bg-white pt-[15px] pb-[30px] px-[20px] rounded-[30px] drop-shadow-[4px_5px_0_#000] flex-shrink-0",
                      children: [
                        (0, a.jsx)("div", {
                          className: "text-center w-fit m-auto ".concat(
                            x().className,
                            " uppercase px-[10px] py-[6px] rounded-[30px] bg-black text-white [-webkit-text-stroke-width:0.8px] [-webkit-text-stroke-color:#000]"
                          ),
                          children: "1 level",
                        }),
                        (0, a.jsx)("p", {
                          className: "text-center mt-[16px] mb-[8px]",
                          children: "Get",
                        }),
                        (0, a.jsxs)("div", {
                          className:
                            "flex items-baseline justify-center gap-[20px]",
                          children: [
                            (0, a.jsx)(r.default, {
                              height: 47,
                              src: d,
                              alt: "firstLvlItemImg",
                              className: "",
                            }),
                            (0, a.jsx)("p", {
                              className: ""
                                .concat(i().lvl1, " ")
                                .concat(x().className),
                              children: "7%",
                            }),
                            (0, a.jsx)(r.default, {
                              src: d,
                              alt: "firstLvlItemImg",
                              className: "transform scale-x-[-1]",
                              height: 47,
                            }),
                          ],
                        }),
                        (0, a.jsxs)("div", {
                          className:
                            "max-w-[190px] text-center mt-[8px] mb-[22px]",
                          children: [
                            "in",
                            (0, a.jsx)("span", {
                              className: "text-[#26A17B] px-[3px]",
                              children: "USDT",
                            }),
                            "from every token bought by your direct bros",
                          ],
                        }),
                        (0, a.jsxs)("div", {
                          className:
                            "flex gap-[7px] items-baseline justify-center",
                          children: [
                            (0, a.jsx)("p", {
                              className: ""
                                .concat(i().lvl1Percent, " ")
                                .concat(x().className),
                              children: "+20%",
                            }),
                            (0, a.jsx)(h.Z, {
                              width: 24,
                              height: 24,
                              fill: "#FFCC19",
                              className: "drop-shadow-[1px_1.5px_0_#000]",
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, a.jsx)(N, { className: "mb-[80px] flex-shrink-0 " }),
                    (0, a.jsxs)("div", {
                      className:
                        "bg-white pt-[15px] pb-[30px] px-[20px] rounded-[30px] drop-shadow-[4px_5px_0_#000] flex-shrink-0",
                      children: [
                        (0, a.jsx)("div", {
                          className: "text-center w-fit m-auto ".concat(
                            x().className,
                            " uppercase px-[10px] py-[6px] rounded-[30px] bg-black text-white [-webkit-text-stroke-width:0.8px] [-webkit-text-stroke-color:#000]"
                          ),
                          children: "2 level",
                        }),
                        (0, a.jsx)("p", {
                          className: "text-center mt-[16px] mb-[8px]",
                          children: "Get",
                        }),
                        (0, a.jsxs)("div", {
                          className:
                            "flex items-center justify-center gap-[18px]",
                          children: [
                            (0, a.jsx)(r.default, {
                              height: 24,
                              src: p,
                              alt: "firstLvlItemImg",
                              className: "",
                            }),
                            (0, a.jsx)("p", {
                              className: ""
                                .concat(i().lvl2, " ")
                                .concat(x().className),
                              children: "2%",
                            }),
                            (0, a.jsx)(r.default, {
                              src: p,
                              alt: "firstLvlItemImg",
                              height: 24,
                            }),
                          ],
                        }),
                        (0, a.jsxs)("div", {
                          className:
                            "max-w-[190px] text-center mt-[8px] mb-[18px]",
                          children: [
                            "in",
                            (0, a.jsx)("span", {
                              className: "text-[#26A17B] px-[3px]",
                              children: "USDT",
                            }),
                            "from purchases by your bros' bros",
                          ],
                        }),
                      ],
                    }),
                    (0, a.jsx)(N, { className: "mb-[80px] flex-shrink-0" }),
                    (0, a.jsxs)("div", {
                      className:
                        "bg-white pt-[15px] pb-[30px] px-[20px] rounded-[30px] drop-shadow-[4px_5px_0_#000] flex-shrink-0",
                      children: [
                        (0, a.jsx)("div", {
                          className: "text-center w-fit m-auto ".concat(
                            x().className,
                            " uppercase px-[10px] py-[6px] rounded-[30px] bg-black text-white [-webkit-text-stroke-width:0.8px] [-webkit-text-stroke-color:#000]"
                          ),
                          children: "3 level",
                        }),
                        (0, a.jsx)("p", {
                          className: "text-center mt-[16px] mb-[8px]",
                          children: "Get",
                        }),
                        (0, a.jsx)("div", {
                          className:
                            "flex items-baseline justify-center gap-[20px]",
                          children: (0, a.jsx)("p", {
                            className: ""
                              .concat(i().lvl3, " ")
                              .concat(x().className),
                            children: "1%",
                          }),
                        }),
                        (0, a.jsxs)("div", {
                          className: "max-w-[205px] text-center mt-[8px]",
                          children: [
                            "in",
                            (0, a.jsx)("span", {
                              className: "text-[#26A17B] px-[3px]",
                              children: "USDT",
                            }),
                            "from purchases by the bros of your bros’ bros",
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                (0, a.jsx)(r.default, {
                  src: n,
                  alt: "bgImage",
                  className:
                    "absolute w-auto max-h-full h-auto pointer-events-none right-0 bottom-0 z-[0] xl:hidden",
                }),
                (0, a.jsx)(r.default, {
                  src: o,
                  alt: "bgImageMobile",
                  className:
                    "absolute w-auto max-h-full h-auto pointer-events-none right-0 bottom-0 z-[0] hidden xl:block xl:max-w-[70%] md:max-w-full",
                }),
              ],
            })
          );
        };
      let N = (e) =>
        (0, a.jsxs)("svg", {
          width: "38",
          height: "64",
          viewBox: "0 0 38 64",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: [
            (0, a.jsx)("path", {
              d: "M17.0371 2L34.3956 32.1887L17.0371 62",
              stroke: "url(#paint0_linear_331_5876)",
              strokeWidth: "5.0566",
            }),
            (0, a.jsx)("path", {
              opacity: "0.6",
              d: "M2.69824 2L20.0567 32.1887L2.69824 62",
              stroke: "url(#paint1_linear_331_5876)",
              strokeWidth: "5.0566",
            }),
            (0, a.jsxs)("defs", {
              children: [
                (0, a.jsxs)("linearGradient", {
                  id: "paint0_linear_331_5876",
                  x1: "25.7164",
                  y1: "2",
                  x2: "25.7164",
                  y2: "62",
                  gradientUnits: "userSpaceOnUse",
                  children: [
                    (0, a.jsx)("stop", { stopColor: "#FFD319" }),
                    (0, a.jsx)("stop", { offset: "0.5", stopColor: "white" }),
                    (0, a.jsx)("stop", { offset: "1", stopColor: "#FFD319" }),
                  ],
                }),
                (0, a.jsxs)("linearGradient", {
                  id: "paint1_linear_331_5876",
                  x1: "11.3775",
                  y1: "2",
                  x2: "11.3775",
                  y2: "62",
                  gradientUnits: "userSpaceOnUse",
                  children: [
                    (0, a.jsx)("stop", { stopColor: "#FFD319" }),
                    (0, a.jsx)("stop", { offset: "0.5", stopColor: "white" }),
                    (0, a.jsx)("stop", { offset: "1", stopColor: "#FFD319" }),
                  ],
                }),
              ],
            }),
          ],
        });
    },
    39388: function (e, t, s) {
      "use strict";
      s.r(t),
        s.d(t, {
          Roadmap: function () {
            return x;
          },
        });
      var a = s(90743),
        l = s(8392),
        i = s.n(l),
        r = s(4599),
        n = s.n(r);
      let o = (e) =>
        (0, a.jsx)("svg", {
          width: "18",
          height: "18",
          viewBox: "0 0 18 18",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: (0, a.jsx)("g", {
            id: "Group 1948757592",
            children: (0, a.jsx)("path", {
              id: "Star 4",
              d: "M9 1.16903L10.6957 4.75377L10.8687 5.11937L11.2624 5.02664L15.1223 4.11738L13.3769 7.67821L13.1989 8.04138L13.5169 8.29135L16.6344 10.7423L12.7622 11.5978L12.3673 11.6851L12.3701 12.0895L12.3976 16.055L9.31445 13.561L9 13.3067L8.68555 13.561L5.60238 16.055L5.62992 12.0895L5.63273 11.6851L5.23781 11.5978L1.36561 10.7423L4.48313 8.29135L4.80108 8.04138L4.62307 7.67821L2.87769 4.11738L6.73763 5.02664L7.13131 5.11937L7.30426 4.75377L9 1.16903Z",
              fill: "#FFD319",
              stroke: "black",
            }),
          }),
        });
      s(67575);
      var c = s(91936);
      let x = (e) => {
        let { locale: t } = e,
          s = (0, c.useTranslations)("roadmap"),
          l = [
            s("slide1.item1"),
            s("slide1.item2"),
            s("slide1.item3"),
            s("slide1.item4"),
            s("slide1.item5"),
          ],
          r = [
            s("slide2.item1"),
            s("slide2.item2"),
            s("slide2.item3"),
            s("slide2.item4"),
          ],
          x = [
            s("slide3.item1"),
            s("slide3.item2"),
            s("slide3.item3"),
            s("slide3.item4"),
          ],
          d = [s("slide4.item1"), s("slide4.item2"), s("slide4.item3")];
        return (0, a.jsx)("section", {
          className: i().hero,
          id: "roadmap",
          children: (0, a.jsxs)("div", {
            className:
              "h-full flex flex-col gap-[40px] md:gap-[20px] pt-[20vh] md:pb-[30vh] pb-[60vh]",
            children: [
              (0, a.jsx)("p", {
                className: ""
                  .concat(i().title, " ")
                  .concat(n().className, " md:pl-[19px]"),
                children: "Roadmap",
              }),
              (0, a.jsxs)("div", {
                className: "".concat(
                  i().scroll,
                  " flex items-center m-auto px-[30px] gap-[10px] cursor-pointer max-w-[100vw] overflow-x-auto md:px-0"
                ),
                children: [
                  (0, a.jsx)("div", {
                    className: "".concat(i().slide1, " md:ml-[-40px]"),
                    children: (0, a.jsxs)("div", {
                      className:
                        "z-[10] relative pl-[28px] pt-[46px] flex flex-col justify-between h-full pb-[23px]",
                      children: [
                        (0, a.jsx)("p", {
                          className: ""
                            .concat(i().slideTitle, " ")
                            .concat(n().className),
                          children: "Let’s start, mates!",
                        }),
                        (0, a.jsx)("div", {
                          className: "pr-[80px] flex flex-col gap-[4px]",
                          children: l.map((e) =>
                            (0, a.jsxs)(
                              "div",
                              {
                                className: "flex gap-[5px] items-center",
                                children: [
                                  (0, a.jsx)(o, {}),
                                  (0, a.jsx)("p", {
                                    className:
                                      "en" === t
                                        ? "text-[18px]"
                                        : "text-[16px]",
                                    children: e,
                                  }),
                                ],
                              },
                              e
                            )
                          ),
                        }),
                      ],
                    }),
                  }),
                  (0, a.jsx)("div", {
                    className: "".concat(
                      i().slide2,
                      " ml-[-80px] md:ml-[-170px]"
                    ),
                    children: (0, a.jsxs)("div", {
                      className:
                        "z-[10] relative pt-[46px] text-center pr-[30px] flex flex-col justify-between h-full pb-[23px]",
                      children: [
                        (0, a.jsx)("p", {
                          className: ""
                            .concat(i().slideTitle, " ")
                            .concat(n().className, " pl-[100px]"),
                          children: "Dogen tap",
                        }),
                        (0, a.jsx)("div", {
                          className:
                            "pt-[20px] pl-[40px] flex flex-col gap-[4px]",
                          children: r.map((e, t) =>
                            (0, a.jsxs)(
                              "div",
                              {
                                className: "flex gap-[5px]",
                                style: { marginLeft: -(8 * t) + 20 },
                                children: [
                                  (0, a.jsx)(o, {}),
                                  (0, a.jsx)("p", {
                                    className: "text-[18px]",
                                    children: e,
                                  }),
                                ],
                              },
                              e
                            )
                          ),
                        }),
                      ],
                    }),
                  }),
                  (0, a.jsx)("div", {
                    className: "".concat(
                      i().slide2,
                      " scale-x-[-1] md:ml-[-90px]"
                    ),
                    children: (0, a.jsxs)("div", {
                      className:
                        "z-[10] relative pl-[28px] pt-[46px]  scale-x-[-1] flex flex-col justify-between h-full pb-[23px]",
                      children: [
                        (0, a.jsx)("p", {
                          className: ""
                            .concat(i().slideTitle, " ")
                            .concat(n().className),
                          children: "Touch down",
                        }),
                        (0, a.jsx)("div", {
                          className:
                            "pr-[40px] pt-[20px] flex flex-col gap-[4px]",
                          children: x.map((e) =>
                            (0, a.jsxs)(
                              "div",
                              {
                                className: "flex gap-[5px] items-center",
                                children: [
                                  (0, a.jsx)(o, {}),
                                  (0, a.jsx)("p", {
                                    className: "text-[18px]",
                                    children: e,
                                  }),
                                ],
                              },
                              e
                            )
                          ),
                        }),
                      ],
                    }),
                  }),
                  (0, a.jsx)("div", {
                    className: "".concat(
                      i().slide4,
                      " ml-[-80px] scale-x-[-1] md:ml-[-170px]"
                    ),
                    children: (0, a.jsxs)("div", {
                      className:
                        "z-[10] relative pr-[28px] pl-[55px] pt-[46px] scale-x-[-1] flex flex-col justify-between h-full pb-[23px]",
                      children: [
                        (0, a.jsxs)("p", {
                          className: ""
                            .concat(i().slideTitle, " ")
                            .concat(n().className),
                          children: ["Air", (0, a.jsx)("br", {}), "\xa0drop"],
                        }),
                        (0, a.jsx)("div", {
                          className:
                            "pl-[40px] pt-[20px]  flex flex-col gap-[4px]",
                          children: d.map((e, t) =>
                            (0, a.jsxs)(
                              "div",
                              {
                                className: "flex gap-[5px] items-center",
                                style: { marginLeft: 8 * t },
                                children: [
                                  (0, a.jsx)(o, { className: "flex-shrink-0" }),
                                  (0, a.jsx)("p", {
                                    className: "text-[18px]",
                                    children: e,
                                  }),
                                ],
                              },
                              e
                            )
                          ),
                        }),
                      ],
                    }),
                  }),
                ],
              }),
            ],
          }),
        });
      };
    },
    2984: function (e, t, s) {
      "use strict";
      s.r(t),
        s.d(t, {
          default: function () {
            return O;
          },
        });
      var a = s(90743),
        l = s(21325),
        i = s(32819);
      s(36155), s(14285), s(83474), s(3767), s(68755);
      var r = s(8926),
        n = s(89152),
        o = s(24231),
        c = s(89876),
        x = s(61128);
      let d = (0, c.td)({ decimals: 18, latestAnswer: 0 }),
        p = (0, c.td)({ decimals: 18, latestAnswer: 0 }),
        h = (0, c.td)({ decimals: 18, latestAnswer: 0 }),
        m = (0, c.td)({ decimals: 18, latestAnswer: 0 }),
        A = (0, c.td)({ decimals: 18, latestAnswer: 0 });
      (0, c.Fl)(() => ({
        eth: d.value,
        bnb: p.value,
        matic: h.value,
        btc: m.value,
        sol: A.value,
      })),
        (x._n.value = "https://presale-api.dogen.meme"),
        Promise.all([
          (0, x.vd)("eth").then((e) => (d.value = e.data)),
          (0, x.vd)("bnb").then((e) => (p.value = e.data)),
          (0, x.vd)("sol").then((e) => (p.value = e.data)),
          (0, x.vd)("btc").then((e) => (m.value = e.data)),
          (0, x.vd)("matic").then((e) => (p.value = e.data)),
        ]);
      var u = s(31905);
      s(77593);
      let g = {
          basePrice: 0.005,
          discountsPerStage: {
            1: 0.94,
            2: 0.92,
            3: 0.9,
            4: 0.88,
            5: 0.86,
            6: 0.84,
            7: 0.82,
            8: 0.78,
            9: 0.74,
            10: 0.7,
            11: 0.66,
            12: 0.64,
            13: 0.62,
          },
        },
        f = (e) => (0, u.X8)(e, g.discountsPerStage, g.basePrice),
        b = () =>
          (0, o.Ow)({
            discountsPerStage: g.discountsPerStage,
            basePrice: g.basePrice,
          });
      var w = s(4599),
        j = s.n(w),
        v = s(88043),
        N = s.n(v),
        _ = {
          src: "/_next/static/media/dogeCoin.3e9f9954.png",
          height: 319,
          width: 305,
          blurDataURL:
            "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAMAAADz0U65AAAAXVBMVEVMaXH/HAnQHQmwKQjKRx38upHUdzvchj30snv/9N7Uay3PeDPPbR3tvIPGPQ7XbjfGTxTJLwjJMAbabxzej1j8w5vsvZTjl171w5vRYxnNSw/lo1P/0J3iXRrwkUn8qxMfAAAAGXRSTlMADx1JGCOQ/vsL6fv8/Wwz97GU7PO00fozQqkMUAAAAAlwSFlzAAAWJQAAFiUBSVIk8AAAAEBJREFUeJwdy8URgDAAAMGLO24J0n+ZDOx/gXAYPmbziw3AehX/WJC+JOdmjYhndjX1MN15r1GDGFsbuv8pJeEFV0ACb2p1imAAAAAASUVORK5CYII=",
          blurWidth: 8,
          blurHeight: 8,
        },
        y = {
          src: "/_next/static/media/dogeCoinSmall.159d22aa.png",
          height: 207,
          width: 203,
          blurDataURL:
            "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAMAAADz0U65AAAAV1BMVEVMaXHTmG20UCPTnVzfqGTQNiPamWfPm3Tzu37gMxfGZCvpwIXYnmvALBTVi07mzp29LRXeqHX0w326ckSvXCrptHuuUirLhEfDUSbsz4/2yIH/15ewQhPrmKaqAAAAF3RSTlMAMvj+/SjEBRkb/f2rrP4Vv+6mvvHrrhaSVggAAAAJcEhZcwAAITgAACE4AUWWMWAAAABBSURBVHicHcpHEoAgEADBIbkLmBOg/v+dlva5ATFGAOLmc6fAWXy+V9DdFteOiWif5NqiMNTkr/7Lcx3/jIQg8AJREAJMnW/H4AAAAABJRU5ErkJggg==",
          blurWidth: 8,
          blurHeight: 8,
        },
        C = s(92087),
        k = s(73216),
        L = s.n(k),
        B = {
          src: "/_next/static/media/step.2e1c794c.svg",
          height: 9,
          width: 9,
          blurWidth: 0,
          blurHeight: 0,
        },
        S = s(33448);
      let E = (e) => {
        let { percent: t } = e;
        return (0, a.jsx)("div", {
          className: L().wrapper,
          children: (0, a.jsxs)("div", {
            role: "progressbar progress-striped",
            style: { width: "".concat(t, "%") },
            className: L().bar,
            children: [
              (0, a.jsx)("div", {
                className: L().upper,
                children: Array.from({ length: 8 }).map((e, t) =>
                  (0, a.jsx)(C.default, { src: B, alt: "step" }, t)
                ),
              }),
              (0, a.jsx)("div", {
                className: L().lower,
                children: Array.from({ length: 8 }).map((e, t) =>
                  (0, a.jsx)(C.default, { src: B, alt: "step" }, t)
                ),
              }),
              (0, a.jsx)("div", {
                className:
                  "absolute right-0 translate-x-[50%] top-[50%] translate-y-[-50%] p-[2px] rounded-[40px] bg-black",
                children: (0, a.jsx)(S.T, { className: "w-[22px] h-auto" }),
              }),
            ],
          }),
        });
      };
      var D = s(91936);
      let M = (e) => {
          let { locale: t } = e,
            s = b(),
            l = (0, D.useTranslations)("stages");
          return (0, a.jsxs)("div", {
            className: "".concat(
              N().activeCard,
              " relative flex flex-col gap-[10px] rounded-[35px] md:rounded-[27px] px-[13px] py-[16px] w-[340px] overflow-visible mt-[50px] md:mt-[0] md:mb-[-20px]"
            ),
            children: [
              (0, a.jsxs)("div", {
                className:
                  "absolute bg-black right-[12px] top-[14px] p-[3.5px] pr-[7px] flex items-end gap-[6px] rounded-[30px] md:static md:w-max ".concat(
                    "en" !== t &&
                      "top-[55px] left-[50%] right-[auto] translate-x-[-50%] md:translate-x-0"
                  ),
                children: [
                  (0, a.jsxs)("svg", {
                    xmlns: "http://www.w3.org/2000/svg",
                    width: "19",
                    height: "19",
                    viewBox: "0 0 19 19",
                    fill: "none",
                    children: [
                      (0, a.jsx)("circle", {
                        cx: "9.65038",
                        cy: "9.46447",
                        r: "9.14062",
                        fill: "white",
                      }),
                      (0, a.jsx)("path", {
                        d: "M12.3935 8.34517H10.8628V4.77833C10.8628 3.94607 10.412 3.77764 9.86208 4.40183L9.46576 4.85264L6.11194 8.66718C5.65123 9.18734 5.84443 9.61338 6.53798 9.61338H8.06875V13.1802C8.06875 14.0125 8.51956 14.1809 9.06945 13.5567L9.46576 13.1059L12.8196 9.29138C13.2803 8.77121 13.0871 8.34517 12.3935 8.34517Z",
                        fill: "black",
                      }),
                    ],
                  }),
                  (0, a.jsx)("span", {
                    className: ""
                      .concat(N().badgeText, " ")
                      .concat(j().className, " uppercase"),
                    children: l("live"),
                  }),
                ],
              }),
              (0, a.jsx)(C.default, {
                src: y,
                alt: "doge-coin",
                width: 80,
                className: "absolute hidden md:block right-[100px] top-[-20px]",
              }),
              (0, a.jsx)(C.default, {
                src: _,
                alt: "doge-coin",
                width: 128,
                className:
                  "absolute top-0 translate-y-[-50%] left-[50%] translate-x-[-50%] md:left-auto md:right-[-20px] md:top-[0px] md:translate-x-0 md:translate-y-0",
              }),
              (0, a.jsxs)("p", {
                className: ""
                  .concat(N().activeStage, " ")
                  .concat(
                    j().className,
                    " mt-[70px] md:mt-0 md:!text-left md:!text-[16px]"
                  ),
                children: [l("stage"), " ", s.stage, " / ", 13],
              }),
              (0, a.jsxs)("p", {
                className: ""
                  .concat(N().activePrice, " ")
                  .concat(
                    j().className,
                    " md:!text-left md:!text-[42px] md:mb-[-9px]"
                  ),
                children: ["$", Number(s.currentBLPPrice).toFixed(4)],
              }),
              (0, a.jsxs)("div", {
                className: "".concat(
                  N().progressCard,
                  " bg-white rounded-[24px] p-[17px]"
                ),
                children: [
                  (0, a.jsxs)("div", {
                    children: [
                      (0, a.jsxs)("p", {
                        className: "text-[18px]",
                        children: [
                          Number(s.current_amount).toLocaleString("en-US"),
                          "/",
                          Number(s.target_amount).toLocaleString("en-US"),
                          " ",
                          (0, a.jsx)("span", {
                            className: "text-[12px]",
                            children: "$DOGEN",
                          }),
                        ],
                      }),
                      (0, a.jsxs)("div", {
                        className: "flex justify-between",
                        children: [
                          (0, a.jsxs)("p", {
                            className: "text-[14px] text-[#999]",
                            children: [
                              "$",
                              Number(s.current_amount_usd).toLocaleString(
                                "en-US",
                                { maximumFractionDigits: 2 }
                              ),
                              "/ $",
                              Number(s.targetUSD).toLocaleString("en-US"),
                            ],
                          }),
                          (0, a.jsxs)("p", {
                            className: "text-[14px] text-[#999]",
                            children: [
                              Number(
                                s.currentPercent.toLocaleString("en-GB", {
                                  maximumFractionDigits: 2,
                                })
                              ),
                              "%",
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, a.jsx)("div", {
                    className: "mt-[7px]",
                    children: (0, a.jsx)(E, {
                      percent: Number(
                        s.currentPercent.toLocaleString("en-GB", {
                          maximumFractionDigits: 2,
                        })
                      ),
                    }),
                  }),
                ],
              }),
            ],
          });
        },
        U = (e) => {
          let { stageNumber: t, currentPrice: s, prevPrice: l } = e,
            i = (0, D.useTranslations)("stages");
          return (0, a.jsxs)("div", {
            className: "".concat(
              N().nextCard,
              " relative flex flex-col gap-[10px] rounded-[30px] px-[13px] py-[16px] w-[340px] md:w-[266px] pb-[26px] md:p-[14px] overflow-visible mt-[50px]"
            ),
            children: [
              (0, a.jsxs)("div", {
                className:
                  "bg-black max-w-max m-auto p-[3.5px] pr-[7px] flex items-end gap-[6px] rounded-[30px]",
                children: [
                  (0, a.jsxs)("svg", {
                    xmlns: "http://www.w3.org/2000/svg",
                    width: "20",
                    height: "20",
                    viewBox: "0 0 20 20",
                    fill: "none",
                    children: [
                      (0, a.jsx)("circle", {
                        cx: "9.96435",
                        cy: "9.96447",
                        r: "9.14062",
                        fill: "white",
                      }),
                      (0, a.jsx)("path", {
                        d: "M13.2689 11.8156L10.8174 9.58867H9.17298L6.72148 11.8156C6.03579 12.4346 5.81127 13.3873 6.14502 14.2489C6.47876 15.1045 7.29188 15.6567 8.20815 15.6567H11.7822C12.7046 15.6567 13.5116 15.1045 13.8454 14.2489C14.1791 13.3873 13.9546 12.4346 13.2689 11.8156ZM11.1026 13.3145H8.89385C8.66326 13.3145 8.48122 13.1263 8.48122 12.9018C8.48122 12.6773 8.66933 12.4892 8.89385 12.4892H11.1026C11.3332 12.4892 11.5152 12.6773 11.5152 12.9018C11.5152 13.1263 11.3271 13.3145 11.1026 13.3145Z",
                        fill: "black",
                      }),
                      (0, a.jsx)("path", {
                        d: "M13.8515 4.92842C13.5177 4.07282 12.7046 3.52063 11.7883 3.52063H8.20818C7.2919 3.52063 6.47878 4.07282 6.14504 4.92842C5.81737 5.79008 6.04188 6.74277 6.72758 7.36171L9.17907 9.58869H10.8235L13.275 7.36171C13.9546 6.74277 14.1791 5.79008 13.8515 4.92842ZM11.1026 6.69422H8.89387C8.66329 6.69422 8.48124 6.50611 8.48124 6.2816C8.48124 6.05708 8.66935 5.86897 8.89387 5.86897H11.1026C11.3332 5.86897 11.5153 6.05708 11.5153 6.2816C11.5153 6.50611 11.3272 6.69422 11.1026 6.69422Z",
                        fill: "black",
                      }),
                    ],
                  }),
                  (0, a.jsx)("span", {
                    className: ""
                      .concat(N().badgeText, " ")
                      .concat(j().className, " uppercase"),
                    children: i("upcoming"),
                  }),
                ],
              }),
              (0, a.jsxs)("p", {
                className: ""
                  .concat(N().activeStage, " ")
                  .concat(j().className, " mt-[24px] md:!text-[15px]"),
                children: [i("stage"), " ", t, " / ", 13],
              }),
              (0, a.jsxs)("p", {
                className: ""
                  .concat(N().activePrice, " ")
                  .concat(j().className, " md:!text-[42px]"),
                children: ["$", Number(s).toFixed(4)],
              }),
              (0, a.jsxs)("div", {
                className: ""
                  .concat(N().increasePrice, " ")
                  .concat(j().className, " md:!text-[22px]"),
                children: [
                  "+",
                  " ",
                  (((s - l) / l) * 100).toLocaleString("en-US", {
                    maximumFractionDigits: 2,
                  }),
                  "%",
                ],
              }),
            ],
          });
        },
        P = (e) =>
          (0, a.jsxs)("svg", {
            xmlns: "http://www.w3.org/2000/svg",
            width: "58",
            height: "70",
            viewBox: "0 0 58 70",
            fill: "none",
            ...e,
            children: [
              (0, a.jsx)("path", {
                d: "M35.0254 1.38574L54.409 35.0964L35.0254 68.3857",
                stroke: "url(#paint0_linear_249_7945)",
                strokeWidth: "5.0566",
              }),
              (0, a.jsx)("path", {
                opacity: "0.6",
                d: "M19.0127 1.38574L38.3963 35.0964L19.0127 68.3857",
                stroke: "url(#paint1_linear_249_7945)",
                strokeWidth: "5.0566",
              }),
              (0, a.jsx)("path", {
                opacity: "0.2",
                d: "M3 1.38574L22.3836 35.0964L3 68.3857",
                stroke: "url(#paint2_linear_249_7945)",
                strokeWidth: "5.0566",
              }),
              (0, a.jsxs)("defs", {
                children: [
                  (0, a.jsxs)("linearGradient", {
                    id: "paint0_linear_249_7945",
                    x1: "44.7172",
                    y1: "1.38574",
                    x2: "44.7172",
                    y2: "68.3857",
                    gradientUnits: "userSpaceOnUse",
                    children: [
                      (0, a.jsx)("stop", {}),
                      (0, a.jsx)("stop", { offset: "0.5", stopColor: "white" }),
                      (0, a.jsx)("stop", { offset: "1" }),
                    ],
                  }),
                  (0, a.jsxs)("linearGradient", {
                    id: "paint1_linear_249_7945",
                    x1: "28.7045",
                    y1: "1.38574",
                    x2: "28.7045",
                    y2: "68.3857",
                    gradientUnits: "userSpaceOnUse",
                    children: [
                      (0, a.jsx)("stop", {}),
                      (0, a.jsx)("stop", { offset: "0.5", stopColor: "white" }),
                      (0, a.jsx)("stop", { offset: "1" }),
                    ],
                  }),
                  (0, a.jsxs)("linearGradient", {
                    id: "paint2_linear_249_7945",
                    x1: "12.6918",
                    y1: "1.38574",
                    x2: "12.6918",
                    y2: "68.3857",
                    gradientUnits: "userSpaceOnUse",
                    children: [
                      (0, a.jsx)("stop", {}),
                      (0, a.jsx)("stop", { offset: "0.5", stopColor: "white" }),
                      (0, a.jsx)("stop", { offset: "1" }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        F = (e) =>
          (0, a.jsxs)("svg", {
            width: "50",
            height: "51",
            viewBox: "0 0 50 51",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg",
            ...e,
            children: [
              (0, a.jsx)("g", {
                filter: "url(#filter0_d_749_2531)",
                children: (0, a.jsx)("circle", {
                  cx: "24",
                  cy: "24.3857",
                  r: "24",
                  fill: "url(#paint0_linear_749_2531)",
                }),
              }),
              (0, a.jsx)("path", {
                d: "M28.7163 13.8595C33.7972 13.8595 37.8947 18.3708 37.8947 23.9648C37.8947 29.5287 33.7972 34.07 28.7163 34.07H14.9282C14.1249 34.07 13.4736 33.4188 13.4736 32.6155V15.314C13.4736 14.5107 14.1249 13.8595 14.9282 13.8595H28.7163ZM28.3339 27.3332C30.246 27.3332 31.8031 25.649 31.8031 23.5437C31.8031 21.4384 30.246 19.7242 28.3339 19.7242H21.0198C20.2165 19.7242 19.5652 20.3754 19.5652 21.1787V25.8786C19.5652 26.682 20.2165 27.3332 21.0198 27.3332H28.3339Z",
                fill: "#FFD319",
              }),
              (0, a.jsx)("path", {
                d: "M19.0627 10.2605L17.0525 14.2807C16.569 15.2479 17.2722 16.3858 18.3535 16.3858H22.3738C23.4551 16.3858 24.1583 15.2479 23.6748 14.2807L21.6646 10.2605C21.1286 9.18841 19.5987 9.18841 19.0627 10.2605Z",
                fill: "#FFD319",
              }),
              (0, a.jsx)("path", {
                d: "M20.0831 11.2338L19.0727 14.2654C18.9907 14.5113 19.247 14.7335 19.4788 14.6176L21.4996 13.6067C21.6432 13.5348 21.7014 13.3601 21.6296 13.2164L20.6192 11.1957C20.5033 10.9639 20.165 10.988 20.0831 11.2338Z",
                fill: "black",
              }),
              (0, a.jsx)("path", {
                d: "M26.3351 10.2605L24.325 14.2807C23.8414 15.2479 24.5447 16.3858 25.626 16.3858H29.6462C30.7275 16.3858 31.4308 15.2479 30.9472 14.2807L28.9371 10.2605C28.401 9.18841 26.8711 9.18841 26.3351 10.2605Z",
                fill: "#FFD319",
              }),
              (0, a.jsx)("path", {
                d: "M27.3221 11.1958L26.3117 13.2165C26.2399 13.3602 26.2981 13.5349 26.4418 13.6068L28.4625 14.6176C28.6943 14.7336 28.9506 14.5114 28.8686 14.2655L27.8583 11.2339C27.7763 10.988 27.438 10.964 27.3221 11.1958Z",
                fill: "black",
              }),
              (0, a.jsxs)("defs", {
                children: [
                  (0, a.jsxs)("filter", {
                    id: "filter0_d_749_2531",
                    x: "0",
                    y: "0.385742",
                    width: "50",
                    height: "50",
                    filterUnits: "userSpaceOnUse",
                    colorInterpolationFilters: "sRGB",
                    children: [
                      (0, a.jsx)("feFlood", {
                        floodOpacity: "0",
                        result: "BackgroundImageFix",
                      }),
                      (0, a.jsx)("feColorMatrix", {
                        in: "SourceAlpha",
                        type: "matrix",
                        values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",
                        result: "hardAlpha",
                      }),
                      (0, a.jsx)("feOffset", { dx: "2", dy: "2" }),
                      (0, a.jsx)("feComposite", {
                        in2: "hardAlpha",
                        operator: "out",
                      }),
                      (0, a.jsx)("feColorMatrix", {
                        type: "matrix",
                        values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0",
                      }),
                      (0, a.jsx)("feBlend", {
                        mode: "normal",
                        in2: "BackgroundImageFix",
                        result: "effect1_dropShadow_749_2531",
                      }),
                      (0, a.jsx)("feBlend", {
                        mode: "normal",
                        in: "SourceGraphic",
                        in2: "effect1_dropShadow_749_2531",
                        result: "shape",
                      }),
                    ],
                  }),
                  (0, a.jsxs)("linearGradient", {
                    id: "paint0_linear_749_2531",
                    x1: "24",
                    y1: "0.385742",
                    x2: "24",
                    y2: "48.3857",
                    gradientUnits: "userSpaceOnUse",
                    children: [
                      (0, a.jsx)("stop", { stopColor: "#666666" }),
                      (0, a.jsx)("stop", { offset: "1", stopColor: "#181818" }),
                    ],
                  }),
                ],
              }),
            ],
          });
      var R = s(34035);
      let T = (e) => {
        let { stageNumber: t, currentPrice: s } = e,
          l = (0, D.useTranslations)("stages");
        return (0, a.jsxs)("div", {
          className: "".concat(
            N().prevCard,
            " relative flex flex-col gap-[10px] rounded-[30px] px-[13px] py-[16px] w-[340px] md:w-[266px] pb-[26px] md:p-[14px] overflow-visible mt-[50px]"
          ),
          children: [
            (0, a.jsxs)("div", {
              className:
                "bg-black max-w-max m-auto p-[3.5px] pr-[7px] flex items-end gap-[6px] rounded-[30px]",
              children: [
                (0, a.jsxs)("svg", {
                  xmlns: "http://www.w3.org/2000/svg",
                  width: "19",
                  height: "19",
                  viewBox: "0 0 19 19",
                  fill: "none",
                  children: [
                    (0, a.jsx)("circle", {
                      cx: "9.46435",
                      cy: "9.46447",
                      r: "9.14062",
                      fill: "white",
                    }),
                    (0, a.jsx)("path", {
                      d: "M15.8744 6.57286L8.82533 13.622C8.65128 13.796 8.41506 13.8955 8.16642 13.8955C7.91777 13.8955 7.68156 13.796 7.50751 13.622L3.98917 10.1036C3.62863 9.7431 3.62863 9.14635 3.98917 8.78581C4.3497 8.42527 4.94645 8.42527 5.30699 8.78581L8.16642 11.6452L14.5566 5.25504C14.9172 4.89451 15.5139 4.89451 15.8744 5.25504C16.235 5.61558 16.235 6.19989 15.8744 6.57286Z",
                      fill: "black",
                    }),
                  ],
                }),
                (0, a.jsx)("span", {
                  className: ""
                    .concat(N().badgeText, " ")
                    .concat(j().className, " uppercase"),
                  children: l("soldout"),
                }),
              ],
            }),
            (0, a.jsxs)("p", {
              className: ""
                .concat(N().activeStage, " ")
                .concat(j().className, " mt-[24px] md:!text-[15px]"),
              children: [l("stage"), " ", t, " / ", 13],
            }),
            (0, a.jsxs)("p", {
              className: ""
                .concat(N().activePrice, " ")
                .concat(j().className, " md:!text-[42px]"),
              children: ["$", Number(s).toFixed(4)],
            }),
          ],
        });
      };
      var O = (e) => {
        let { locale: t } = e,
          [s, o] = (0, l.useState)(),
          c = b(),
          x = (0, R.ac)("(max-width: 767px)"),
          d = (0, D.useTranslations)("stages");
        return (
          (0, l.useEffect)(() => {
            null == s || s.slideTo(c.stage - 1);
          }, [s, c]),
          (0, a.jsxs)("div", {
            className:
              "py-[110px] md:py-[40px] md:pb-[100px] bg-[#04080E] z-[3] relative",
            children: [
              (0, a.jsxs)("div", {
                className:
                  "flex items-center gap-[40px] justify-center text-white mb-[20px] lg:flex-col lg:gap-0",
                children: [
                  (0, a.jsxs)("div", {
                    children: [
                      (0, a.jsx)("p", {
                        className:
                          "text-[22px] sm:text-[15px] opacity-60 lg:text-center",
                        children: d("total"),
                      }),
                      (0, a.jsxs)("div", {
                        className: "flex items-center gap-[13px] relative",
                        children: [
                          (0, a.jsx)("p", {
                            className: "text-[48px]",
                            children: "10,000,000,000",
                          }),
                          (0, a.jsx)(F, {
                            className:
                              "sm:absolute right-[-10px] top-0 sm:rotate-[-13deg] sm:w-[31px] h-auto",
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, a.jsx)(P, { className: "lg:rotate-90 sm:h-[30px]" }),
                  (0, a.jsxs)("div", {
                    className:
                      "flex items-center gap-[20px] lg:flex-col lg:gap-[5px]",
                    children: [
                      (0, a.jsx)("p", {
                        className: "text-[78px] sm:text-[32px]",
                        children: "60%",
                      }),
                      (0, a.jsx)("p", {
                        className: "text-[22px] sm:text-[15px] opacity-60",
                        children: d.rich("forPresale", {
                          br: () =>
                            (0, a.jsx)("br", { className: "lg:hidden" }),
                        }),
                      }),
                    ],
                  }),
                ],
              }),
              x &&
                (0, a.jsx)("div", {
                  className: "m-auto w-fit",
                  children: (0, a.jsx)(M, { locale: t }),
                }),
              (0, a.jsx)(i.tq, {
                navigation: {
                  nextEl: ".next-btn",
                  prevEl: ".prev-btn",
                  disabledClass: "disabledBtn",
                },
                pagination: {
                  clickable: !0,
                  el: ".swiper-pagination",
                  renderBullet: (e, t) =>
                    '<span class="'.concat(
                      t,
                      ' w-[6px] h-[6px] bg-accent rounded-none m-0"></span>'
                    ),
                  horizontalClass: "paginationDots",
                },
                spaceBetween: 0,
                onSwiper: o,
                centeredSlides: !0,
                modules: [r.W_, r.tl],
                slidesPerView: "auto",
                className: "mySwiper",
                slideActiveClass: "stages-slide-active",
                children: Array.from({ length: 13 }).map((e, s) =>
                  s + 1 < c.stage
                    ? (0, a.jsx)(
                        i.o5,
                        {
                          className: "stages-slide",
                          children: (0, a.jsx)(T, {
                            stageNumber: s + 1,
                            currentPrice: f(s + 1),
                          }),
                        },
                        s
                      )
                    : s + 1 !== c.stage || x
                    ? s + 1 > c.stage
                      ? (0, a.jsx)(
                          i.o5,
                          {
                            className: "stages-slide",
                            children: (0, a.jsx)(U, {
                              stageNumber: s + 1,
                              currentPrice: f(s + 1),
                              prevPrice: f(s),
                            }),
                          },
                          s
                        )
                      : void 0
                    : (0, a.jsx)(
                        i.o5,
                        {
                          className: "stages-slide",
                          children: (0, a.jsx)(M, { locale: t }),
                        },
                        s
                      )
                ),
              }),
              (0, a.jsxs)("div", {
                className:
                  "flex items-center justify-center gap-[16px] mt-[55px] sm:gap-[10px]",
                children: [
                  (0, a.jsx)("button", {
                    className:
                      "bg-[#FFD319] rounded-[50%] w-[40px] h-[40px] flex items-center justify-center prev-btn flex-shrink-0",
                    children: (0, a.jsx)("div", {
                      className: "shadow-swiper",
                      children: (0, a.jsx)(n.e, {
                        className: "rotate-[180deg]",
                      }),
                    }),
                  }),
                  (0, a.jsx)("div", { className: "swiper-pagination" }),
                  (0, a.jsx)("button", {
                    className:
                      "bg-[#FFD319] rounded-[50%] w-[40px] h-[40px] flex items-center justify-center next-btn flex-shrink-0",
                    children: (0, a.jsx)(n.e, { className: "shadow-swiper" }),
                  }),
                ],
              }),
            ],
          })
        );
      };
    },
    86100: function (e, t, s) {
      "use strict";
      s.r(t),
        s.d(t, {
          TokenInfo: function () {
            return k;
          },
        });
      var a = s(90743),
        l = s(21325),
        i = s(32819);
      s(36155), s(14285), s(83474), s(3767), s(42418);
      var r = s(45773),
        n = s.n(r),
        o = s(8926),
        c = s(89152),
        x = s(92087),
        d = s(34035),
        p = {
          src: "/_next/static/media/coinscope.fde511c3.svg",
          height: 53,
          width: 182,
          blurWidth: 0,
          blurHeight: 0,
        },
        h = {
          src: "/_next/static/media/coinsniper.c4ccca0c.svg",
          height: 42,
          width: 195,
          blurWidth: 0,
          blurHeight: 0,
        },
        m = {
          src: "/_next/static/media/cryptototem.c9b58929.svg",
          height: 49,
          width: 206,
          blurWidth: 0,
          blurHeight: 0,
        },
        A = {
          src: "/_next/static/media/icoholder.57923e42.svg",
          height: 61,
          width: 142,
          blurWidth: 0,
          blurHeight: 0,
        },
        u = {
          src: "/_next/static/media/foundico.66adae60.svg",
          height: 58,
          width: 188,
          blurWidth: 0,
          blurHeight: 0,
        },
        g = {
          src: "/_next/static/media/toptoken.ae7222a1.svg",
          height: 35,
          width: 178,
          blurWidth: 0,
          blurHeight: 0,
        },
        f = {
          src: "/_next/static/media/coinCarp.5130a7aa.svg",
          height: 44,
          width: 186,
          blurWidth: 0,
          blurHeight: 0,
        },
        b = {
          src: "/_next/static/media/solscan.fad67ee9.svg",
          height: 30,
          width: 181,
          blurWidth: 0,
          blurHeight: 0,
        },
        w = {
          src: "/_next/static/media/token.dd0653f6.png",
          height: 396,
          width: 378,
          blurDataURL:
            "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAMAAADz0U65AAAAS1BMVEVMaXH/5Dv/7Y7x0FT621L92jn/7qP43nP21l304aD0zB351jH79Mj/6nj63mb61B391Rfw2pL75o760BT60yX/5kv70ij/52L/4ivjPuvIAAAAFXRSTlMATQ39/Zwl/hL99/JG3Nc83fr81am3+GvHAAAACXBIWXMAACE4AAAhOAFFljFgAAAAPUlEQVR4nEXFSRKAIAwAwQECScBdQf//UsuTfWn4lRK/YhZZJiD3Q+/ZoKm79wBNVPcRID8pjc3ArlrPFV4vSQHC3rz48AAAAABJRU5ErkJggg==",
          blurWidth: 8,
          blurHeight: 8,
        },
        j = s(86131);
      let v = (e) =>
          (0, a.jsx)("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg",
            ...e,
            children: (0, a.jsx)("path", {
              d: "M4 12.6111L8.92308 17.5L20 6.5",
              stroke: "currentColor",
              strokeWidth: "2",
              strokeLinecap: "round",
              strokeLinejoin: "round",
            }),
          }),
        N = (e) =>
          (0, a.jsxs)("svg", {
            width: "20",
            height: "20",
            viewBox: "0 0 20 20",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg",
            ...e,
            children: [
              (0, a.jsx)("g", {
                clipPath: "url(#clip0_331_6109)",
                children: (0, a.jsx)("path", {
                  d: "M8.75033 1.66835C8.18778 1.67597 7.85008 1.70854 7.57701 1.84767C7.2634 2.00746 7.00844 2.26243 6.84865 2.57603C6.70951 2.8491 6.67695 3.18681 6.66932 3.74935M16.2503 1.66835C16.8129 1.67597 17.1506 1.70854 17.4236 1.84767C17.7372 2.00746 17.9922 2.26243 18.152 2.57603C18.2911 2.8491 18.3237 3.1868 18.3313 3.74934M18.3313 11.2493C18.3237 11.8119 18.2911 12.1496 18.152 12.4227C17.9922 12.7363 17.7372 12.9912 17.4236 13.151C17.1506 13.2902 16.8129 13.3227 16.2503 13.3304M18.3337 6.66601V8.33268M11.667 1.66602H13.3336M4.33366 18.3327H10.667C11.6004 18.3327 12.0671 18.3327 12.4236 18.151C12.7372 17.9912 12.9922 17.7363 13.152 17.4227C13.3337 17.0661 13.3337 16.5994 13.3337 15.666V9.33268C13.3337 8.39926 13.3337 7.93255 13.152 7.57603C12.9922 7.26243 12.7372 7.00746 12.4236 6.84767C12.0671 6.66602 11.6004 6.66602 10.667 6.66602H4.33366C3.40024 6.66602 2.93353 6.66602 2.57701 6.84767C2.2634 7.00746 2.00844 7.26243 1.84865 7.57603C1.66699 7.93255 1.66699 8.39926 1.66699 9.33268V15.666C1.66699 16.5994 1.66699 17.0661 1.84865 17.4227C2.00844 17.7363 2.2634 17.9912 2.57701 18.151C2.93353 18.3327 3.40024 18.3327 4.33366 18.3327Z",
                  stroke: "currentColor",
                  strokeWidth: "2",
                  strokeLinecap: "round",
                  strokeLinejoin: "round",
                }),
              }),
              (0, a.jsx)("defs", {
                children: (0, a.jsx)("clipPath", {
                  id: "clip0_331_6109",
                  children: (0, a.jsx)("rect", {
                    width: "20",
                    height: "20",
                    fill: "white",
                  }),
                }),
              }),
            ],
          });
      var _ = s(4599),
        y = s.n(_),
        C = s(25177);
      let k = () => {
        let [e, t] = (0, l.useState)(!1),
          s = (0, d.ac)("(max-width: 767px)"),
          r = [
            {
              title: "Solscan",
              link: "https://solscan.io/token/B7xavrAozTa1msQxu8YAcvPftf76x1fJYyLrYdTnbrah",
              color: "#C74AE3",
              img: b,
            },
            {
              title: "Coinscope",
              link: "https://www.coinscope.co/coin/dogen",
              color: "#44DEEE",
              img: p,
            },
            {
              title: "Coinsniper",
              link: "https://coinsniper.net/coin/71484",
              color: "#FE1A1A",
              img: h,
            },
            {
              title: "CryptoTotem",
              link: "https://cryptototem.com/dogen/",
              color: "#E8BB46",
              img: m,
            },
            {
              title: "ICOHolder",
              link: "https://icoholder.com/en/dogen-1083218",
              color: "#fff",
              img: A,
            },
            {
              title: "FoundICO",
              link: "https://foundico.com/ico/dogen.html",
              color: "#DF7E35",
              img: u,
            },
            {
              title: "Top100Token",
              link: "https://top100token.com/address/B7xavrAozTa1msQxu8YAcvPftf76x1fJYyLrYdTnbrah",
              color: "#F99316",
              img: g,
            },
            {
              title: "CoinCarp",
              link: "https://www.coincarp.com/currencies/dogen/",
              color: "#3E89EE",
              img: f,
            },
          ],
          _ = s ? r : [...r, ...r];
        return (0, a.jsxs)(a.Fragment, {
          children: [
            (0, a.jsx)("section", {
              className: n().hero,
              id: "token",
              children: (0, a.jsxs)("div", {
                className: "m-auto pt-[120px] pb-[150px] md:pt-[90px]",
                children: [
                  (0, a.jsxs)("div", {
                    className: "flex flex-col items-center",
                    children: [
                      (0, a.jsx)(x.default, {
                        alt: "tokenIcon",
                        src: w,
                        className:
                          "ml-[26px] h-[132px] md:h-[76px] md:ml-[16px] w-auto",
                      }),
                      (0, a.jsxs)("p", {
                        className: "".concat(
                          y().className,
                          " text-white text-[70px] mt-[50px] leading-[60px] [-webkit-text-stroke-width:2px] [-webkit-text-stroke-color:#000] md:[-webkit-text-stroke-width:0.1px] md:text-[42px] text-center md:leading-[42px] md:mt-[30px]"
                        ),
                        children: [
                          "about ",
                          (0, a.jsx)("br", { className: "hidden md:block" }),
                          (0, a.jsx)("span", {
                            className: "text-[#FFD319]",
                            children: "dogen",
                          }),
                          " ",
                          (0, a.jsx)("br", { className: "hidden md:block" }),
                          (0, a.jsx)("span", {
                            className: "text-[#FFD319] md:text-white",
                            children: "token",
                          }),
                        ],
                      }),
                      (0, a.jsxs)("div", {
                        className:
                          "flex gap-[18px] flex-col items-center mt-[40px]",
                        children: [
                          (0, a.jsxs)("div", {
                            className:
                              "flex gap-[18px] md:gap-[12px] items-center sm:flex-wrap justify-center",
                            children: [
                              (0, a.jsx)(C.default, {
                                href: "https://dexscreener.com/solana/3hsn6jardlykl7ssar69vxadjw4y9zgz9ysn5s6ngl1b",
                                target: "_blank",
                                className:
                                  "hover:brightness-125 transition-all",
                                children: (0, a.jsx)(x.default, {
                                  alt: "dexScreener",
                                  src: "/dexScreener1.svg",
                                  width: 220,
                                  height: 95,
                                  className: "md:w-[140px] h-auto",
                                }),
                              }),
                              (0, a.jsx)("hr", {
                                className:
                                  "border-l-[#383838] border-l border-solid h-[80px] w-[1px] md:hidden",
                              }),
                            ],
                          }),
                          (0, a.jsxs)("div", {
                            className:
                              "flex gap-[18px] md:gap-[12px] items-center sm:flex-wrap justify-center",
                            children: [
                              (0, a.jsx)(C.default, {
                                href: "https://github.com/SpyWolfNetwork/Smart_Contract_Audits/blob/main/September_2024/Dogen_B7xavrAozTa1msQxu8YAcvPftf76x1fJYyLrYdTnbrah.pdf",
                                target: "_blank",
                                className:
                                  "hover:brightness-125 transition-all",
                                children: (0, a.jsx)(x.default, {
                                  alt: "spyWolf",
                                  src: "/spyWolf1.svg",
                                  width: 220,
                                  height: 95,
                                  className: "md:w-[140px] h-auto",
                                }),
                              }),
                              (0, a.jsx)("hr", {
                                className:
                                  "border-l-[#383838] border-l border-solid h-[80px] w-[1px] md:hidden",
                              }),
                              (0, a.jsx)(C.default, {
                                href: "https://www.cyberscope.io/audits/2-dogen",
                                target: "_blank",
                                className:
                                  "hover:brightness-125 transition-all",
                                children: (0, a.jsx)(x.default, {
                                  alt: "cyberscope",
                                  src: "/cyberscope.png",
                                  className: "md:w-[140px] h-auto",
                                  width: 220,
                                  height: 95,
                                }),
                              }),
                              (0, a.jsx)("hr", {
                                className:
                                  "border-l-[#383838] border-l border-solid h-[80px] w-[1px] md:hidden",
                              }),
                              (0, a.jsx)(C.default, {
                                href: "https://smartstate.tech/reports/dogen-token-audit-report-08102024.html",
                                target: "_blank",
                                className:
                                  "hover:brightness-125 transition-all",
                                children: (0, a.jsx)(x.default, {
                                  alt: "smartstate",
                                  src: "/smartState1.svg",
                                  className: "md:w-[140px] h-auto",
                                  width: 220,
                                  height: 95,
                                }),
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, a.jsx)("div", {
                        className: "md:px-[15px] w-full flex justify-center",
                        children: (0, a.jsxs)("div", {
                          className:
                            "text-white bg-black w-[860px] lg:w-full h-[100px] md:h-[64px] border-[#FFD319] border text-[28px] md:text-[18px] p-[10px] md:p-[6px] pl-[30px]  md:pl-[24px] rounded-[20px] md:rounded-[16px] flex items-center drop-shadow-[3px_5px_0_#FFD319] md:drop-shadow-[2px_4px_0_#FFD319] mt-[34px]",
                          children: [
                            s
                              ? "B7xavr...Tnbrah"
                              : "B7xavrAozTa1msQxu8YAcvPftf76x1fJYyLrYdTnbrah",
                            (0, a.jsx)("button", {
                              onClick: (e) => {
                                (0, j.v)(
                                  "B7xavrAozTa1msQxu8YAcvPftf76x1fJYyLrYdTnbrah"
                                ),
                                  t(!0);
                              },
                              className:
                                "ml-auto group bg-white rounded-[20px] w-[80px] h-[80px] md:h-[52px] md:w-[52px] md:rounded-[12px]",
                              children: e
                                ? (0, a.jsx)(v, {
                                    className: "m-auto text-black",
                                    width: 24,
                                  })
                                : (0, a.jsx)(N, {
                                    className:
                                      "m-auto text-black group-hover:text-[#FFD31A] transition-all",
                                  }),
                            }),
                          ],
                        }),
                      }),
                    ],
                  }),
                  (0, a.jsx)(i.tq, {
                    navigation: {
                      nextEl: ".next-btn-token-info",
                      prevEl: ".prev-btn-token-info",
                      disabledClass: "disabledBtn",
                    },
                    pagination: {
                      clickable: !0,
                      el: ".swiper-pagination-token",
                      renderBullet: (e, t) =>
                        '<span class="'.concat(
                          t,
                          ' w-[6px] h-[6px] bg-accent rounded-none m-0"></span>'
                        ),
                      horizontalClass: "paginationDots",
                    },
                    spaceBetween: s ? 10 : 20,
                    centeredSlides: !0,
                    modules: [o.W_, o.tl],
                    slidesPerView: "auto",
                    className: "mySwiper mt-[40px]",
                    loop: !0,
                    autoplay: !0,
                    children: _.map((e, t) => {
                      let { img: s, link: l, color: r, title: n } = e;
                      return (0, a.jsx)(
                        i.o5,
                        {
                          className: "token-info-slide",
                          children: (0, a.jsx)(C.default, {
                            href: l,
                            target: "_blank",
                            className: "transition-all hover:brightness-[130%]",
                            children: (0, a.jsx)("div", {
                              className:
                                "h-[calc(100%-4px)] w-full bg-black rounded-[30px] flex items-center justify-center ",
                              style: {
                                border: "1px solid ".concat(r),
                                filter: "drop-shadow(0 4px 0 ".concat(r, ")"),
                              },
                              children: (0, a.jsx)(x.default, {
                                src: s,
                                alt: n,
                                className: "px-[20px]",
                              }),
                            }),
                          }),
                        },
                        t
                      );
                    }),
                  }),
                  (0, a.jsxs)("div", {
                    className:
                      "flex items-center justify-center gap-[16px] mt-[55px] sm:gap-[10px] z-[3] relative",
                    children: [
                      (0, a.jsx)("button", {
                        className:
                          "bg-[#FFD319] rounded-[50%] w-[40px] h-[40px] flex items-center justify-center prev-btn-token-info flex-shrink-0",
                        children: (0, a.jsx)("div", {
                          className: "shadow-swiper",
                          children: (0, a.jsx)(c.e, {
                            className: "rotate-[180deg] mb-[2px]",
                          }),
                        }),
                      }),
                      (0, a.jsx)("div", {
                        className: "swiper-pagination-token",
                      }),
                      (0, a.jsx)("button", {
                        className:
                          "bg-[#FFD319] rounded-[50%] w-[40px] h-[40px] flex items-center justify-center next-btn-token-info flex-shrink-0",
                        children: (0, a.jsx)(c.e, {
                          className: "shadow-swiper mb-[2px]",
                        }),
                      }),
                    ],
                  }),
                ],
              }),
            }),
            (0, a.jsx)("div", {
              className: "".concat(
                n().bottomGold,
                " rotate-[-4deg] m-[-12vh_-50px] w-[120%] bg-black z-[2] h-[30vh] relative overflow-hidden border-b-[10px] md:h-[20vh]"
              ),
            }),
          ],
        });
      };
    },
    69891: function (e, t, s) {
      "use strict";
      s.r(t),
        s.d(t, {
          Whitelist: function () {
            return p;
          },
        });
      var a = s(90743),
        l = s(26259),
        i = s.n(l),
        r = s(92087),
        n = {
          src: "/_next/static/media/dogen.3e97c0d4.webp",
          height: 750,
          width: 2198,
          blurDataURL:
            "data:image/webp;base64,UklGRpIAAABXRUJQVlA4WAoAAAAQAAAABwAAAgAAQUxQSBkAAAAAAAC3SocCAAB3uPnu4B4AAP///////+hSAFZQOCBSAAAA8AEAnQEqCAADAAJAOCWwAnS6AAK6anrAAP7SoX6Y6KO3nrFa3doJwhFTiQroNPzk9+rxGIbmgC9zg/+JYIbtf4+0E4NvP/5OST5osh/g3+oAAA==",
          blurWidth: 8,
          blurHeight: 3,
        },
        o = {
          src: "/_next/static/media/dogenMobile.22a52d53.webp",
          height: 932,
          width: 1500,
          blurDataURL:
            "data:image/webp;base64,UklGRrAAAABXRUJQVlA4WAoAAAAQAAAABwAABAAAQUxQSCkAAAAAAAB/jy2nAAARV9XsmrkDAP//////+Ylh/////////////////////wBWUDggYAAAABACAJ0BKggABQACQDglsAJ0ugADN5kA3wgA/t40q62EshXpi8ZwZ1+EofqQPZ6kgTzxPr0hqv/3upVEvkkOilfVHLtNHW33/4jJv8b2UsmT0eev/ycmWb9hwn+Tf8gAAA==",
          blurWidth: 8,
          blurHeight: 5,
        },
        c = s(33034),
        x = s(21325),
        d = s(91936);
      let p = (e) => {
        let { locale: t } = e;
        (0, d.useTranslations)("whitelist");
        let s = (0, x.createRef)(),
          [l, p] = (0, x.useState)(""),
          [h, m] = (0, x.useState)(!1);
        return (0, a.jsxs)("section", {
          className: "".concat(
            i().hero,
            " pt-[240px] lg:pt-[100px] md:pt-[50px]"
          ),
          children: [
            (0, a.jsx)(r.default, {
              src: n,
              alt: "dogen",
              className: "h-[375px] w-auto m-auto xl:hidden",
            }),
            (0, a.jsx)(r.default, {
              src: o,
              alt: "dogen",
              className: "h-auto w-full m-auto hidden xl:block",
            }),
            (0, a.jsx)(c.Z, {
              ref: s,
              size: "invisible",
              sitekey: "6LfwGjYqAAAAAG67Fo7sOdwQ3Pm2f5wUrujaoNcD",
            }),
          ],
        });
      };
    },
    25682: function (e, t, s) {
      "use strict";
      s.r(t),
        s.d(t, {
          default: function () {
            return j;
          },
        });
      var a = s(90743),
        l = s(92087),
        i = s(33448),
        r = s(62049),
        n = s(8826),
        o = s(43339),
        c = s.n(o),
        x = s(82114);
      let d = (e) => {
        let { percent: t } = e;
        return (0, a.jsx)("div", {
          className: c().wrapper,
          children: (0, a.jsxs)("div", {
            role: "progressbar progress-striped",
            style: { width: "".concat(t, "%") },
            className: c().bar,
            children: [
              (0, a.jsx)("div", {
                className: c().upper,
                children: Array.from({ length: 8 }).map((e, t) =>
                  (0, a.jsx)(l.default, { src: x.default, alt: "step" }, t)
                ),
              }),
              (0, a.jsx)("div", {
                className: c().lower,
                children: Array.from({ length: 8 }).map((e, t) =>
                  (0, a.jsx)(l.default, { src: x.default, alt: "step" }, t)
                ),
              }),
              (0, a.jsxs)("div", {
                className:
                  "absolute right-0 translate-x-[50%] top-[50%] translate-y-[-50%] text-[12px] px-2 py-1 rounded-[40px] bg-black text-white",
                children: [t, "%"],
              }),
            ],
          }),
        });
      };
      var p = s(93225),
        h = s.n(p),
        m = s(72286),
        A = s(91936);
      let u = () => {
        let e = (0, A.useTranslations)("form");
        return (0, a.jsxs)("div", {
          className:
            "flex flex-col rounded-[35px] w-full max-w-[345px] bg-white shadow-[4.268px_5.121px_0px_0px_#000]",
          children: [
            (0, a.jsxs)("div", {
              className: "".concat(
                h().bg,
                " flex flex-col rounded-[35px] p-[20px] rounded-b-none border-2 border-solid border-black"
              ),
              children: [
                (0, a.jsxs)("div", {
                  className: "flex justify-between w-full",
                  children: [
                    (0, a.jsxs)("p", {
                      className: "text-[18px] font-bold",
                      children: [
                        e("buy"),
                        " $",
                        (0, a.jsx)("span", {
                          className: "uppercase",
                          children: r.A,
                        }),
                        " Token",
                      ],
                    }),
                    (0, a.jsxs)("p", {
                      className:
                        "px-[10px] py-[5px] uppercase text-[12px] font-bold bg-white rounded-[40px] flex items-center justify-center gap-3",
                      children: [
                        e("stage"),
                        " ",
                        (0, a.jsx)("span", {
                          className:
                            "w-[40px] h-[14px] animate-pulse rounded-md bg-[#707070bd] inline-block",
                        }),
                      ],
                    }),
                  ],
                }),
                (0, a.jsxs)("div", {
                  className: "flex flex-col gap-[7px] mt-[12px]",
                  children: [
                    (0, a.jsx)("p", {
                      className: "text-[14px] font-bold",
                      children: e("totalUsd"),
                    }),
                    (0, a.jsx)("div", {
                      className: "flex items-baseline",
                      children: (0, a.jsx)("span", {
                        className:
                          "w-[140px] h-[24px] animate-pulse rounded-md bg-[#ffffffbd]",
                      }),
                    }),
                  ],
                }),
                (0, a.jsx)("span", {
                  className: "opacity-[0.65] text-[15px] font-bold",
                  children: (0, a.jsx)("span", {
                    className:
                      "w-[70px] h-[16px] block animate-pulse rounded-md bg-[#ffffffbd]",
                  }),
                }),
                (0, a.jsx)("div", {
                  children: (0, a.jsx)("hr", { className: "my-[10px]" }),
                }),
                (0, a.jsx)("div", {
                  children: (0, a.jsxs)("div", {
                    className: "flex items-center justify-between text-[13px]",
                    children: [
                      (0, a.jsxs)("div", {
                        className: "flex gap-2",
                        children: [
                          (0, a.jsx)("p", { children: e("currentPrice") }),
                          (0, a.jsx)("div", {
                            className:
                              "text-[#996E00] rounded-[2px] px-[2px] bg-opacity-60 bg-white flex items-center justify-center",
                            children: (0, a.jsx)("span", {
                              className:
                                "w-[40px] h-[14px] animate-pulse rounded-md bg-[#707070bd] block",
                            }),
                          }),
                        ],
                      }),
                      (0, a.jsxs)("div", {
                        className: "flex gap-2",
                        children: [
                          (0, a.jsx)("p", { children: e("nextPrice") }),
                          (0, a.jsx)("div", {
                            className:
                              "text-[#996E00] rounded-[2px] px-[2px] bg-opacity-60 bg-white flex items-center justify-center",
                            children: (0, a.jsx)("span", {
                              className:
                                "w-[40px] h-[14px] animate-pulse rounded-md bg-[#707070bd]  block",
                            }),
                          }),
                        ],
                      }),
                    ],
                  }),
                }),
                (0, a.jsx)("div", {
                  className: "my-[7px]",
                  children: (0, a.jsx)(d, { percent: 50 }),
                }),
                (0, a.jsxs)("p", {
                  className: "text-[11px] opacity-[65%]",
                  children: [
                    e.rich("buyBefore", {
                      token: () =>
                        (0, a.jsx)("span", {
                          className: "uppercase",
                          children: r.A,
                        }),
                    }),
                    " ",
                    (0, a.jsx)("span", {
                      className:
                        "w-[100px] h-[14px] animate-pulse rounded-md bg-gray",
                    }),
                    "%",
                  ],
                }),
              ],
            }),
            (0, a.jsxs)("div", {
              className:
                "relative p-[20px] border-2 border-black border-t-0 rounded-[35px] rounded-t-none flex gap-[12px] flex-col",
              children: [
                (0, a.jsxs)("div", {
                  children: [
                    (0, a.jsxs)("div", {
                      className: "flex flex-col gap-[6px]",
                      children: [
                        (0, a.jsx)("p", {
                          className: "text-[12px]",
                          children: e("selectMethod"),
                        }),
                        (0, a.jsxs)("div", {
                          className:
                            "bg-[#EBEBEB] px-[10px] py-[12px] rounded-[40px] cursor-pointer flex gap-[6px] items-center z-[8] h-[54px]",
                          children: [
                            (0, a.jsx)(l.default, {
                              src: n.default,
                              alt: "eth",
                              className: "h-[30px] w-[30px]",
                            }),
                            (0, a.jsx)("p", {
                              className: "text-[18px]",
                              children: "ETH",
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, a.jsxs)("div", {
                      className: "flex flex-col gap-[6px] mt-[12px]",
                      children: [
                        (0, a.jsx)("p", {
                          className: "text-[12px]",
                          children: e("selectToken"),
                        }),
                        (0, a.jsxs)("div", {
                          className:
                            "bg-[#EBEBEB] px-[10px] py-[12px] rounded-[40px] cursor-pointer flex gap-[6px] transition-all items-center z-[3]",
                          children: [
                            (0, a.jsx)(l.default, {
                              src: n.default,
                              alt: "eth",
                              className: "h-[30px] w-[30px]",
                            }),
                            (0, a.jsx)("p", {
                              className: "text-[18px]",
                              children: "ETH",
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                (0, a.jsxs)("div", {
                  className: "grid grid-cols-2 gap-[10px]",
                  children: [
                    (0, a.jsxs)("div", {
                      className: "flex flex-col gap-[6px]",
                      children: [
                        (0, a.jsxs)("div", {
                          className: "flex gap-[2px] text-[12px]",
                          children: [
                            (0, a.jsx)("p", { children: e("youPay") }),
                            (0, a.jsx)("p", {
                              className:
                                "text-white bg-[#53AE94] rounded-[2px] px-[2px]",
                              children: "ETH",
                            }),
                          ],
                        }),
                        (0, a.jsxs)("div", {
                          className:
                            "pl-[10px] pr-[14px] py-[8px] flex gap-[6px] rounded-[40px] bg-[#EBEBEB] h-[54px]",
                          children: [
                            (0, a.jsx)(l.default, {
                              src: n.default,
                              alt: "eth",
                              className: "w-[30px]",
                            }),
                            (0, a.jsxs)("div", {
                              className: "flex flex-col gap-[2px]",
                              children: [
                                (0, a.jsx)("input", {
                                  id: "pay-amount",
                                  placeholder: "0.0",
                                  autoComplete: "off",
                                  maxLength: 7,
                                  type: "number",
                                  className:
                                    "bg-[transparent] w-full h-[22px] outline-none text-[18px] [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none placeholder:font-light",
                                }),
                                (0, a.jsx)("p", {
                                  className: "opacity-50 text-[12px]",
                                  children: "$0.00",
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, a.jsxs)("div", {
                      className: "flex flex-col gap-[6px]",
                      children: [
                        (0, a.jsxs)("div", {
                          className: "flex gap-[2px] text-[12px]",
                          children: [
                            (0, a.jsx)("p", { children: e("youReceive") }),
                            (0, a.jsx)("p", {
                              className:
                                "bg-[#FFD319] rounded-[2px] px-[2px] uppercase",
                              children: r.A,
                            }),
                          ],
                        }),
                        (0, a.jsxs)("div", {
                          className:
                            "pl-[10px] pr-[14px] py-[8px] flex gap-[6px] items-center rounded-[40px] bg-[#F9F9F9] h-[54px]",
                          children: [
                            (0, a.jsx)(i.T, {
                              className: "w-[30px] flex-shrink-0",
                            }),
                            (0, a.jsx)("div", {
                              className: "flex flex-col gap-[2px]",
                              children: (0, a.jsx)("input", {
                                id: "receive-amount",
                                type: "number",
                                placeholder: "0.0",
                                autoComplete: "off",
                                className:
                                  "bg-[transparent] w-full outline-none text-[18px] [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none placeholder:font-light",
                              }),
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                (0, a.jsx)("div", {
                  className:
                    "text-[#0003] text-[12px] p-[12px] rounded-[14px] bg-[#FAFAFA]",
                  children: e("connectWalletToBalance"),
                }),
                (0, a.jsxs)("div", {
                  className: "flex flex-col gap-[11px]",
                  children: [
                    (0, a.jsx)("button", {
                      className:
                        "bg-[#019697] rounded-[77px] px-[30px] py-[17px] text-[15px] text-white uppercase transition-all",
                      children: "Loading...",
                    }),
                    (0, a.jsxs)("a", {
                      target: "_blank",
                      href: "https://docs.dogen.meme/dogen/presale/how-to-buy-usddogen-token-on-presale",
                      className:
                        "cursor-pointer text-center text-[14px] text-[#8D8D8D] flex items-center gap-1 justify-center",
                      children: [(0, a.jsx)(m.s, {}), e("howToBuy")],
                    }),
                  ],
                }),
              ],
            }),
          ],
        });
      };
      var g = s(86201),
        f = s(25177);
      let b = (e) =>
          (0, a.jsxs)("svg", {
            xmlns: "http://www.w3.org/2000/svg",
            width: "43",
            height: "43",
            viewBox: "0 0 150 150",
            ...e,
            children: [
              (0, a.jsx)("script", {}),
              (0, a.jsx)("path", {
                d: "M67 .55C40.648 3.3 17.102 20.649 6.398 45.2-.5 61.05-1.648 79.3 3.25 96.101c6.05 20.949 21.7 38.648 41.95 47.5 15.85 6.898 34.1 8.046 50.902 3.148 25.148-7.25 44.949-27.898 51.449-53.55C157.699 53 132.8 11.897 92.5 2.3 83.648.2 75.852-.351 67 .55ZM68 47c6.398 8.5 11.8 15.5 12 15.5.2 0 6.852-7 14.7-15.5l14.35-15.5h8.15l-1.75 1.852c-1 1.046-7.5 8.097-14.45 15.648-6.95 7.55-13.75 14.898-15.102 16.25L83.5 67.8l18.75 24.95c10.3 13.75 18.75 25.148 18.75 25.352 0 .25-6.148.398-13.602.398l-13.648-.05-12.7-17C72.3 89.7 68.2 84.647 67.8 84.95c-.3.25-7.402 7.902-15.8 17L36.75 118.5h-3.852c-2.148 0-3.898-.102-3.898-.25 0-.148 7.95-8.852 17.648-19.3 9.653-10.45 17.653-19.2 17.75-19.348C64.45 79.398 56.5 68.55 46.75 55.5 37 42.5 29 31.75 29 31.648c0-.097 6.148-.148 13.7-.148h13.698Zm0 0",
                style: { stroke: "none", fillRule: "nonzero", fillOpacity: 1 },
                fill: "currentColor",
              }),
              (0, a.jsx)("path", {
                d: "M41.352 38.2c.199.35 12.796 17.25 27.898 37.448l27.5 36.801 6.148.051c3.801 0 6.102-.2 6-.5-.046-.25-12.597-17.148-27.796-37.5l-27.704-37H47.2c-5.148 0-6.199.102-5.847.7Zm0 0",
                style: { stroke: "none", fillRule: "nonzero", fillOpacity: 1 },
                fill: "currentColor",
              }),
            ],
          }),
        w = (e) =>
          (0, a.jsxs)("svg", {
            xmlns: "http://www.w3.org/2000/svg",
            width: "43",
            height: "43",
            viewBox: "0 0 43 43",
            fill: "none",
            ...e,
            children: [
              (0, a.jsx)("g", {
                clipPath: "url(#clip0_249_7824)",
                children: (0, a.jsx)("path", {
                  fillRule: "evenodd",
                  clipRule: "evenodd",
                  d: "M42.0741 21.037C42.0741 32.6555 32.6555 42.0741 21.037 42.0741C9.4186 42.0741 0 32.6555 0 21.037C0 9.4186 9.4186 0 21.037 0C32.6555 0 42.0741 9.4186 42.0741 21.037ZM21.791 15.5306C19.7448 16.3817 15.6554 18.1432 9.52267 20.8151C8.52682 21.2111 8.00514 21.5985 7.95765 21.9774C7.87739 22.6176 8.67912 22.8697 9.77088 23.213C9.91938 23.2597 10.0733 23.3081 10.231 23.3593C11.3051 23.7085 12.75 24.117 13.5011 24.1332C14.1825 24.1479 14.9429 23.867 15.7825 23.2905C21.5125 19.4226 24.4703 17.4676 24.656 17.4254C24.7871 17.3957 24.9686 17.3583 25.0916 17.4676C25.2146 17.577 25.2025 17.784 25.1895 17.8396C25.1101 18.1781 21.963 21.104 20.3344 22.6181C19.8266 23.0901 19.4665 23.4249 19.3929 23.5014C19.228 23.6727 19.0599 23.8347 18.8983 23.9904C17.9005 24.9524 17.1521 25.6738 18.9398 26.8518C19.7988 27.4179 20.4862 27.886 21.172 28.3531C21.921 28.8631 22.668 29.3718 23.6345 30.0054C23.8808 30.1668 24.116 30.3345 24.345 30.4978C25.2166 31.1191 25.9997 31.6774 26.9671 31.5884C27.5292 31.5366 28.1099 31.0081 28.4048 29.4316C29.1017 25.7059 30.4716 17.6335 30.7882 14.307C30.8159 14.0156 30.781 13.6426 30.753 13.4789C30.725 13.3151 30.6664 13.0819 30.4536 12.9092C30.2016 12.7047 29.8124 12.6615 29.6384 12.6646C28.8472 12.6785 27.6332 13.1006 21.791 15.5306Z",
                  fill: "currentColor",
                }),
              }),
              (0, a.jsx)("defs", {
                children: (0, a.jsx)("clipPath", {
                  id: "clip0_249_7824",
                  children: (0, a.jsx)("rect", {
                    width: "42.0741",
                    height: "42.0741",
                    fill: "white",
                  }),
                }),
              }),
            ],
          });
      var j = () => (
        (0, g.ZH)(),
        (0, a.jsxs)("div", {
          className: "relative rounded-[35px]",
          children: [
            (0, a.jsx)(u, {}),
            (0, a.jsx)("div", {
              className:
                "absolute inset-0 flex items-center justify-center backdrop-blur-sm z-[8] rounded-[35px]",
              children: (0, a.jsxs)("div", {
                className:
                  "flex flex-col items-center justify-center mx-[10px] border-2 p-[20px] bg-white rounded-[35px] shadow-[4.268px_5.121px_0px_0px_#000]",
                children: [
                  (0, a.jsx)("p", {
                    className: "text-[17px] font-bold uppercase text-center",
                    children: "The presale is now complete",
                  }),
                  (0, a.jsxs)("p", {
                    className: "text-[15px] font-bold mt-[16px] text-center",
                    children: [
                      "Thank you for your participation. We just need a bit of time to prepare the token claims.",
                      (0, a.jsx)("br", {}),
                      (0, a.jsx)("br", {}),
                      "Stay tuned for updates",
                    ],
                  }),
                  (0, a.jsxs)("div", {
                    className: "flex gap-[20px] mt-[10px]",
                    children: [
                      (0, a.jsx)(f.default, {
                        href: "https://x.com/dogenmeme",
                        target: "_blank",
                        children: (0, a.jsx)("div", {
                          className: "hover:text-[#FFD319] transition-all",
                          children: (0, a.jsx)(b, { className: "w-[30px]" }),
                        }),
                      }),
                      (0, a.jsx)(f.default, {
                        href: "https://t.me/Dogen_Portal",
                        target: "_blank",
                        children: (0, a.jsx)("div", {
                          className: "hover:text-[#FFD319] transition-all",
                          children: (0, a.jsx)(w, { className: "w-[30px]" }),
                        }),
                      }),
                    ],
                  }),
                ],
              }),
            }),
          ],
        })
      );
    },
    86131: function (e, t, s) {
      "use strict";
      s.d(t, {
        v: function () {
          return a;
        },
      }),
        s(90743),
        s(21325);
      let a = (e) => {
        var t;
        let s = document.createElement("input");
        document.body.appendChild(s),
          (s.value = e),
          s.select(),
          s.setSelectionRange(0, 99999),
          navigator.clipboard.writeText(s.value),
          null === (t = document.body) || void 0 === t || t.removeChild(s);
      };
    },
    40912: function (e, t, s) {
      "use strict";
      s.d(t, {
        i: function () {
          return p;
        },
      });
      var a = s(90743),
        l = s(21325),
        i = s(91936),
        r = s(36305),
        n = s(77593),
        o = s(13730),
        c = s(92087),
        x = {
          src: "/_next/static/media/successImg.ec15e5d1.png",
          height: 247,
          width: 251,
          blurDataURL:
            "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAMAAADz0U65AAAARVBMVEVrt6Gb6NJMaXGF3MNBe2qz/eiU38oODg6P38gAAQEAAwNAemkAAAAqT0QAAABLhHNIfm8AAAAzZ1qX4s1grJaS48w3YFSMB+InAAAAE3RSTlP6/gD+t/3+B/0kGpw672jE106nJelUygAAAAlwSFlzAAAsSwAALEsBpT2WqQAAAEBJREFUeJwFwQcCwCAIBLADQYajQ+3/n9oEbCESxrALRLgTAS2ueNDIi9cjaMtXqT6QUK+6J0z2Ovvr4OzvmGE/QkYCObEq44IAAAAASUVORK5CYII=",
          blurWidth: 8,
          blurHeight: 8,
        },
        d = s(25417);
      let p = (e) => {
        let {
            txHash: t,
            isVisible: s,
            setIsVisible: p,
            usdAmount: h,
            currency: m,
            hideLink: A,
            claim: u,
          } = e,
          g = (0, i.useTranslations)("form"),
          { appChain: f, networkType: b } = (0, n.hD)(),
          { currentBlockchain: w } = (0, l.useContext)(d.h),
          j =
            "sol" === w
              ? "https://solscan.io/tx/".concat(t).concat("")
              : "".concat(null == f ? void 0 : f.explorer[b], "tx/").concat(t);
        return (
          (0, l.useEffect)(() => {
            s &&
              t &&
              o.co.trackSuccessPopup({
                network: f.name,
                currency: m,
                usd_amount: h,
              });
          }, [s]),
          (0, a.jsxs)(r.Z, {
            isOpen: s,
            onClose: () => p(!1),
            style: { width: 340 },
            children: [
              (0, a.jsx)(c.default, {
                src: x,
                alt: "successImg",
                className: "m-auto w-[60px] h-auto",
              }),
              (0, a.jsx)("p", {
                className: "text-[22px] text-center",
                children: g(u ? "successClaim" : "success"),
              }),
              (0, a.jsx)("p", {
                className: "text-center mt-[8px]",
                children: g(u ? "claimTokensWillAppear" : "tokensWillAppear"),
              }),
              (0, a.jsxs)("div", {
                className: "flex justify-between gap-[24px] flex-col mt-[12px]",
                children: [
                  !A &&
                    (0, a.jsxs)("a", {
                      className:
                        " text-[14px] text-center opacity-50 flex items-center justify-center gap-1",
                      href: j,
                      target: "_blank",
                      onClick: () => {
                        o.co.trackSuccessPopupDetailsClick({ network: f.name });
                      },
                      children: [
                        g("viewTransaction"),
                        (0, a.jsx)("svg", {
                          xmlns: "http://www.w3.org/2000/svg",
                          width: "20",
                          height: "21",
                          viewBox: "0 0 20 21",
                          fill: "none",
                          children: (0, a.jsx)("path", {
                            d: "M10.8337 9.66663L17.667 2.83329M18.3337 6.16663V2.16663H14.3337M9.16699 2.16663H7.50033C3.33366 2.16663 1.66699 3.83329 1.66699 7.99996V13C1.66699 17.1666 3.33366 18.8333 7.50033 18.8333H12.5003C16.667 18.8333 18.3337 17.1666 18.3337 13V11.3333",
                            stroke: "black",
                            strokeOpacity: "0.5",
                            strokeWidth: "2",
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                          }),
                        }),
                      ],
                    }),
                  (0, a.jsx)("div", {
                    className: "flex flex-col gap-2",
                    children: (0, a.jsx)("button", {
                      className:
                        "text-white text-[15px] bg-[#019697] w-full uppercase py-[17px] rounded-[77px] hover:bg-[#00D7DB]",
                      onClick: () => p(!1),
                      children: g(u ? "close" : "back"),
                    }),
                  }),
                ],
              }),
            ],
          })
        );
      };
    },
    31776: function (e, t, s) {
      "use strict";
      s.r(t),
        s.d(t, {
          StickyBuyButton: function () {
            return r;
          },
        });
      var a = s(90743),
        l = s(75023),
        i = s(21325);
      let r = () => {
        let [e, t] = (0, i.useState)(!1),
          [s, r] = (0, i.useState)(!1),
          [n, o] = (0, i.useState)(0),
          c = [
            "Do Your Own Research and Buy $DOGEN",
            "Be DEGEN, buy $DOGEN",
            "Don’t be plebs, Be Alpha with $DOGEN",
            "Don’t be normies, Be Winner with $DOGEN",
            "\uD83D\uDE80Pump, Pump, Pump! Only $DOGEN!",
            "To The Moon with $DOGEN",
            "Stop sitting on the fence, be a boss with $DOGEN.",
            "Only true Degens hold $DOGEN!",
            "Don’t be a loser, be a whale with $DOGEN!",
            "Legends choose $DOGEN, the rest just watch.",
            "All aboard the $DOGEN rocket, next stop — the Moon!",
            "F*ck the system, invest in $DOGEN! ",
            "Make a life changing move today, buy in $DOGEN!",
            "Buy $DOGEN early and join the memecoin revolution!",
          ],
          x = () => {
            let e = document.querySelectorAll("section")[1];
            if (e) {
              let s = e.offsetTop + e.offsetHeight;
              window.scrollY + window.innerHeight >= s ? t(!0) : t(!1);
            }
          };
        return (
          (0, i.useEffect)(
            () => (
              x(),
              window.addEventListener("scroll", x),
              r(!0),
              o(Math.ceil(Math.random() * c.length - 1)),
              () => {
                window.removeEventListener("scroll", x), r(!1);
              }
            ),
            []
          ),
          (0, a.jsxs)("div", {
            className:
              "fixed bottom-0 left-[10px] md:left-[5px] right-[10px] md:right-[5px] z-[5] bg-white gap-4 md:gap-2 bg-opacity-70 backdrop-blur-md p-2 px-20 md:px-2 transition-transform duration-300 flex md:flex-col items-center md:items-start justify-between ".concat(
                e ? "translate-y-0" : "translate-y-full"
              ),
            children: [
              s && (0, a.jsx)("p", { children: c[n] }),
              (0, a.jsx)(l.rU, {
                href: "https://app.uniswap.org",
                children: (0, a.jsx)("button", {
                  className:
                    "bg-[#019697] rounded-[78px] w-[230px] text-white h-[50px] uppercase text-[18px]",
                  children: "Buy $Dogen",
                }),
              }),
              (0, a.jsx)("div", { className: "w-[25%] md:hidden" }),
            ],
          })
        );
      };
    },
    66715: function (e, t, s) {
      "use strict";
      let a;
      s.r(t),
        s.d(t, {
          default: function () {
            return W;
          },
        });
      var l = s(90743),
        i = s(39598),
        r = s(85929),
        n = s(75010);
      let o = async (e) => {
          let { loadToken: t, connection: s, owner: l } = e;
          return (
            a ||
            (a = await n.kk0.load({
              owner: l || void 0,
              connection: s,
              cluster: "mainnet",
              disableFeatureCheck: !0,
              disableLoadToken: !t,
              blockhashCommitment: "finalized",
            }))
          );
        },
        c = async (e, t) => {
          let s = await e.getAccountInfo(t),
            a = await e.getTokenAccountsByOwner(t, { programId: r.H_ }),
            l = await e.getTokenAccountsByOwner(t, { programId: r.nA }),
            i = (0, n.Pl1)({
              owner: t,
              solAccountResp: s,
              tokenAccountResp: {
                context: a.context,
                value: [...a.value, ...l.value],
              },
            });
          return console.log(i), i;
        };
      var x = s(13730),
        d = s(31048).Buffer;
      async function p(e, t) {
        let s = await fetch(e, t);
        if (!s.ok) throw Error("Failed to fetch: ".concat(e));
        return s.json();
      }
      let h = async (e) => {
          var t, s;
          let {
              inputMint: a,
              outputMint: l,
              amount: o,
              slippage: h,
              connection: m,
              owner: u,
              provider: g,
            } = e,
            [f, b] = [a === r.Gd.toBase58(), l === r.Gd.toBase58()],
            { tokenAccounts: w } = await c(m, u),
            j =
              null === (t = w.find((e) => e.mint.toBase58() === a)) ||
              void 0 === t
                ? void 0
                : t.publicKey,
            v =
              null === (s = w.find((e) => e.mint.toBase58() === l)) ||
              void 0 === s
                ? void 0
                : s.publicKey;
          if (!j && !f) {
            console.error("Do not have input token account");
            return;
          }
          let N = await p(
              "".concat(n.Y9z.BASE_HOST).concat(n.Y9z.PRIORITY_FEE)
            ),
            _ = await p(
              ""
                .concat(n.Y9z.SWAP_HOST, "/compute/swap-base-in?inputMint=")
                .concat(a, "&outputMint=")
                .concat(l, "&amount=")
                .concat(o, "&slippageBps=")
                .concat(100 * h, "&txVersion=V0")
            );
          for (let e of (
            await p("".concat(n.Y9z.SWAP_HOST, "/transaction/swap-base-in"), {
              method: "POST",
              body: JSON.stringify({
                computeUnitPriceMicroLamports: String(N.data.default.h),
                swapResponse: _,
                txVersion: "V0",
                wallet: u.toBase58(),
                wrapSol: f,
                unwrapSol: b,
                inputAccount: f ? void 0 : null == j ? void 0 : j.toBase58(),
                outputAccount: b ? void 0 : null == v ? void 0 : v.toBase58(),
              }),
              headers: { "Content-Type": "application/json" },
            })
          ).data
            .map((e) => d.from(e.transaction, "base64"))
            .map((e) => i.VersionedTransaction.deserialize(new Uint8Array(e))))
            try {
              let t = await g.wallet.signTransaction(e),
                s = await m.sendRawTransaction(t.serialize(), {
                  skipPreflight: !1,
                  preflightCommitment: "confirmed",
                }),
                a = await A(m, s);
              if (!a || a.err)
                throw (x.co.trackSwapError(), Error("Transaction failed"));
              if ((null == a ? void 0 : a.confirmationStatus) === "confirmed")
                return s;
            } catch (e) {
              if ("User rejected the request." === e.message)
                throw (x.co.trackSwapRejected(), Error("Transaction failed"));
              throw (x.co.trackSwapError(), Error("Transaction failed"));
            }
        },
        m = (e) => new Promise((t) => setTimeout(t, e));
      async function A(e, t) {
        arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        let s = null,
          a = new Date().getTime();
        for (
          ;
          new Date().getTime() - a < 3e4 &&
          (!(s = (await e.getSignatureStatuses([t])).value[0]) ||
            "confirmed" !== s.confirmationStatus) &&
          (null == s || !s.err);

        )
          await m(750);
        return s;
      }
      var u = s(37652),
        g = s(92680),
        f = s(10194),
        b = s(21325),
        w = s(84344),
        j = s.n(w),
        v = s(92087),
        N = s(85908),
        _ = s(81603),
        y = s(33448),
        C = s(64115);
      let k = (e, t, s, a) => {
          let [l, n] = (0, b.useState)({ out: null, computeIn: null });
          return (
            (0, b.useEffect)(() => {
              (async () => {
                let l = await o({ connection: e, owner: s }),
                  c = {
                    [r.Gd.toString()]:
                      "3hsN6JardLYKL7SSAR69vXAdJw4y9zgz9YSN5s6nGL1b",
                  }[t],
                  x = await l.liquidity.getRpcPoolInfo(c),
                  [d, p, h] = [
                    x.baseReserve,
                    x.quoteReserve,
                    x.status.toNumber(),
                  ],
                  m = (await l.api.fetchPoolById({ ids: c }))[0];
                n({
                  out: (e) =>
                    l.liquidity.computeAmountOut({
                      poolInfo: {
                        ...m,
                        baseReserve: d,
                        quoteReserve: p,
                        status: h,
                        version: 4,
                      },
                      amountIn: new C.BN(Number(e) * i.LAMPORTS_PER_SOL),
                      mintIn: t,
                      mintOut: "B7xavrAozTa1msQxu8YAcvPftf76x1fJYyLrYdTnbrah",
                      slippage: a,
                    }),
                  computeIn: (e) =>
                    l.liquidity.computeAmountIn({
                      poolInfo: {
                        ...m,
                        baseReserve: d,
                        quoteReserve: p,
                        status: h,
                        version: 4,
                      },
                      amountOut: new C.BN(Number(e)),
                      mintIn: t,
                      mintOut: "B7xavrAozTa1msQxu8YAcvPftf76x1fJYyLrYdTnbrah",
                      slippage: a,
                    }),
                });
              })();
            }, [e, t, s]),
            l
          );
        },
        L = (e) =>
          (0, l.jsxs)("svg", {
            width: "24",
            height: "24",
            viewBox: "0 0 24 24",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg",
            ...e,
            children: [
              (0, l.jsx)("path", {
                d: "M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z",
                stroke: "#7D7D7D",
                strokeWidth: "1.5",
                strokeMiterlimit: "10",
                strokeLinecap: "round",
                strokeLinejoin: "round",
              }),
              (0, l.jsx)("path", {
                d: "M2 12.8794V11.1194C2 10.0794 2.85 9.21945 3.9 9.21945C5.71 9.21945 6.45 7.93945 5.54 6.36945C5.02 5.46945 5.33 4.29945 6.24 3.77945L7.97 2.78945C8.76 2.31945 9.78 2.59945 10.25 3.38945L10.36 3.57945C11.26 5.14945 12.74 5.14945 13.65 3.57945L13.76 3.38945C14.23 2.59945 15.25 2.31945 16.04 2.78945L17.77 3.77945C18.68 4.29945 18.99 5.46945 18.47 6.36945C17.56 7.93945 18.3 9.21945 20.11 9.21945C21.15 9.21945 22.01 10.0694 22.01 11.1194V12.8794C22.01 13.9194 21.16 14.7794 20.11 14.7794C18.3 14.7794 17.56 16.0594 18.47 17.6294C18.99 18.5394 18.68 19.6994 17.77 20.2194L16.04 21.2094C15.25 21.6794 14.23 21.3994 13.76 20.6094L13.65 20.4194C12.75 18.8494 11.27 18.8494 10.36 20.4194L10.25 20.6094C9.78 21.3994 8.76 21.6794 7.97 21.2094L6.24 20.2194C5.33 19.6994 5.02 18.5294 5.54 17.6294C6.45 16.0594 5.71 14.7794 3.9 14.7794C2.85 14.7794 2 13.9194 2 12.8794Z",
                stroke: "#7D7D7D",
                strokeWidth: "1.5",
                strokeMiterlimit: "10",
                strokeLinecap: "round",
                strokeLinejoin: "round",
              }),
            ],
          });
      var B = s(24231),
        S = s(90808),
        E = s(36305);
      let D = {
          getItem(e) {
            try {
              return localStorage.getItem(e);
            } catch (e) {
              return null;
            }
          },
          setItem(e, t) {
            try {
              return localStorage.setItem(e, t);
            } catch (e) {
              return null;
            }
          },
          removeItem(e) {
            try {
              return localStorage.removeItem(e);
            } catch (e) {
              return null;
            }
          },
          clear() {
            try {
              return localStorage.clear();
            } catch (e) {
              return null;
            }
          },
          get length() {
            try {
              return localStorage.length;
            } catch (e) {
              return 0;
            }
          },
          key(e) {
            try {
              return localStorage.key(e);
            } catch (e) {
              return null;
            }
          },
        },
        M = (e) => {
          let {
              isVisible: t,
              setIsVisible: s,
              slippage: a,
              setSlippage: i,
            } = e,
            [r, n] = (0, b.useState)(a);
          return (0, l.jsx)(E.Z, {
            isOpen: t,
            onClose: () => s(!1),
            style: { width: "345px" },
            closable: !0,
            children: (0, l.jsxs)("div", {
              className: "flex flex-col gap-[30px]",
              children: [
                (0, l.jsx)("div", {
                  className: "text-[18px] font-bold",
                  children: "Swap slippage tolerance",
                }),
                (0, l.jsx)("div", {
                  className: "flex gap-2",
                  children: [0.5, 1, 5].map((e) =>
                    (0, l.jsx)(
                      "div",
                      {
                        className:
                          "bg-[#F8F8F8] cursor-pointer w-[60px] flex items-center justify-center h-[35px] rounded-[40px] ".concat(
                            e === r ? "border" : null
                          ),
                        onClick: () => n(e),
                        children: e,
                      },
                      e
                    )
                  ),
                }),
                (0, l.jsxs)("div", {
                  className: "flex gap-[10px] items-center mt-[-10px]",
                  children: [
                    (0, l.jsx)("p", {
                      className: "font-bold opacity-50",
                      children: "Custom",
                    }),
                    (0, l.jsx)("input", {
                      value: r,
                      onChange: (e) => n(Number(e.target.value)),
                      className:
                        "bg-[#EBEBEB] w-[80px] h-[35px] text-end px-3 rounded-[10px] outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none",
                      type: "number",
                    }),
                    (0, l.jsx)("p", { className: "opacity-50", children: "%" }),
                  ],
                }),
                (0, l.jsx)("button", {
                  className:
                    "text-[15px] bg-black w-full uppercase py-[17px] rounded-[77px] text-white hover:opacity-90 transition-all",
                  onClick: () => {
                    i(r), s(!1), D.setItem("slippage", r.toString());
                  },
                  children: "Save",
                }),
              ],
            }),
          });
        };
      var U = s(75023),
        P = s(50421),
        F = s(70962),
        R = s(91936),
        T = {
          src: "/_next/static/media/errorImage.ea68928c.png",
          height: 62,
          width: 62,
          blurDataURL:
            "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAMAAADz0U65AAAASFBMVEUGAwMBAACSTEybUlLahIT/w8NMaXH9np4DAQH8paWPT0/3nJx2Pj4AAABLJyf8r6+nXl5fNjb9qan+kpKzamr/sLC8amq4Z2dyLK9BAAAAEnRSTlMPNqm7/f4A/ib9yf2wVOb+0POprdMIAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAQklEQVR4nBXLWxaAIAgFwIuCgK8Krfa/007zPyiwnAwFOPkIrgCxqMsm5LupanSk0LVcJ4zFXfYA6uPtvf5HfQ4rH0eUAjeus/M2AAAAAElFTkSuQmCC",
          blurWidth: 8,
          blurHeight: 8,
        };
      let O = (e) => {
        let { isVisible: t, setIsVisible: s } = e,
          a = (0, R.useTranslations)("form");
        return (0, l.jsxs)(E.Z, {
          isOpen: t,
          onClose: () => s(!1),
          style: { width: 340 },
          children: [
            (0, l.jsx)(v.default, {
              src: T,
              alt: "successImg",
              className: "m-auto w-[60px] h-auto",
            }),
            (0, l.jsx)("p", {
              className: "text-[22px] text-center",
              children: "Error",
            }),
            (0, l.jsx)("p", {
              className: "text-center mt-[8px]",
              children: "Failed to confirm transaction",
            }),
            (0, l.jsx)("div", {
              className: "flex justify-between gap-[24px] flex-col mt-[12px]",
              children: (0, l.jsx)("div", {
                className: "flex flex-col gap-2",
                children: (0, l.jsx)("button", {
                  className:
                    "text-white text-[15px] bg-[#019697] w-full uppercase py-[17px] rounded-[77px] hover:bg-[#00D7DB]",
                  onClick: () => s(!1),
                  children: a("close"),
                }),
              }),
            }),
          ],
        });
      };
      var V = s(40912);
      let H = [
        { value: "SOL", label: "SOL", icon: N.default, mint: r.Gd.toBase58() },
      ];
      var W = () => {
        let e = (0, P.y)(),
          { connection: t } = (0, g.R)(),
          { publicKey: s, connected: a } = (0, f.O)(),
          { setVisible: n } = (0, _.h)(),
          [o, c] = (0, b.useState)(""),
          [d, p] = (0, b.useState)(""),
          [m, A] = (0, b.useState)(Number(D.getItem("slippage")) || 1),
          [w, N] = (0, b.useState)(!1),
          [C, E] = (0, b.useState)(!1),
          [R, T] = (0, b.useState)(!1),
          [W, z] = (0, b.useState)(H[0]),
          [Q, q] = (0, b.useState)(!1),
          [J, Z] = (0, b.useState)(null),
          [X, K] = (0, b.useState)(null),
          [$, ee] = (0, b.useState)(!1),
          et = (0, b.useRef)(null),
          { out: es, computeIn: ea } = k(t, r.Gd.toString(), s, m),
          el = async () => {
            ee(!0),
              await h({
                inputMint: W.mint,
                outputMint: "B7xavrAozTa1msQxu8YAcvPftf76x1fJYyLrYdTnbrah",
                amount: Number(o) * i.LAMPORTS_PER_SOL,
                slippage: m,
                owner: s,
                provider: e,
                connection: t,
              })
                .then(() => {
                  T(!0), x.co.trackSwapSuccess(Number(o));
                })
                .catch((e) => {
                  E(!0);
                })
                .finally(() => ee(!1));
          },
          ei = async () => {
            if (s) {
              try {
                (0, B.iE)(s.toString());
                let e = (await t.getBalance(s)) / i.LAMPORTS_PER_SOL;
                Z(e);
              } catch (e) {
                console.error("Error fetching balance:", e), Z(0);
              }
              try {
                let e = await (0, u.Am)(new i.PublicKey(F.wr), s),
                  a = await t.getTokenAccountBalance(new i.PublicKey(e));
                K(Number(a.value.amount) / 1e6);
              } catch (e) {
                console.error("Error fetching balance:", e), K(0);
              }
            } else Z(0), K(0);
          };
        return (
          (0, b.useEffect)(() => {
            ei();
          }, [s]),
          (0, l.jsxs)("form", {
            className:
              "flex flex-col rounded-[35px] w-[344px] max-w-[345px] bg-white shadow-[4.268px_5.121px_0px_0px_#000]",
            id: "form",
            onSubmit: (e) => e.preventDefault(),
            children: [
              (0, l.jsx)("div", {
                className: "".concat(
                  j().bg,
                  " flex flex-col rounded-[35px] p-[20px] rounded-b-none border-2 border-solid border-black"
                ),
                children: (0, l.jsxs)("a", {
                  href: "https://app.uniswap.org",
                  target: "_blank",
                  className:
                    "font-bold text-lg hover:translate-y-[-2px] transition-all",
                  children: ["Buy $DOGEN Now on Uniswap", " "],
                }),
              }),
          
              (0, l.jsx)(M, {
                isVisible: w,
                setIsVisible: () => N(!1),
                slippage: m,
                setSlippage: A,
              }),
              (0, l.jsx)(O, { isVisible: C, setIsVisible: E }),
              (0, l.jsx)(V.i, { isVisible: R, setIsVisible: T, hideLink: !0 }),
            ],
          })
        );
      };
      let G = (e) =>
          (0, l.jsxs)("svg", {
            width: "36",
            height: "36",
            viewBox: "0 0 36 36",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg",
            ...e,
            children: [
              (0, l.jsx)("rect", {
                x: "35",
                y: "1",
                width: "34",
                height: "34",
                rx: "17",
                transform: "rotate(90 35 1)",
                fill: "#EBEBEB",
              }),
              (0, l.jsx)("rect", {
                x: "35",
                y: "1",
                width: "34",
                height: "34",
                rx: "17",
                transform: "rotate(90 35 1)",
                stroke: "white",
                strokeWidth: "2",
              }),
              (0, l.jsx)("path", {
                d: "M24.0703 18.4297L18.0003 24.4997L11.9303 18.4297",
                stroke: "black",
                strokeWidth: "1.5",
                strokeMiterlimit: "10",
                strokeLinecap: "round",
                strokeLinejoin: "round",
              }),
              (0, l.jsx)("path", {
                d: "M18 11L18 24",
                stroke: "black",
                strokeWidth: "1.5",
                strokeMiterlimit: "10",
                strokeLinecap: "round",
                strokeLinejoin: "round",
              }),
            ],
          }),
        I = (e) =>
          (0, l.jsxs)("svg", {
            width: "20",
            height: "20",
            viewBox: "0 0 20 20",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg",
            children: [
              (0, l.jsx)("path", {
                d: "M10 7.5V11.6667",
                stroke: "#7D7D7D",
                strokeWidth: "1.25",
                strokeLinecap: "round",
                strokeLinejoin: "round",
              }),
              (0, l.jsx)("path", {
                d: "M10.0008 17.8414H4.95084C2.05917 17.8414 0.850839 15.7747 2.25084 13.2497L4.85084 8.56641L7.30084 4.16641C8.78417 1.49141 11.2175 1.49141 12.7008 4.16641L15.1508 8.57474L17.7508 13.2581C19.1508 15.7831 17.9342 17.8497 15.0508 17.8497H10.0008V17.8414Z",
                stroke: "#7D7D7D",
                strokeWidth: "1.25",
                strokeLinecap: "round",
                strokeLinejoin: "round",
              }),
              (0, l.jsx)("path", {
                d: "M9.99609 14.166H10.0036",
                stroke: "#7D7D7D",
                strokeWidth: "1.66667",
                strokeLinecap: "round",
                strokeLinejoin: "round",
              }),
            ],
          }),
        Y = (e) =>
          (0, l.jsxs)("svg", {
            width: "16",
            height: "16",
            viewBox: "0 0 16 16",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg",
            ...e,
            children: [
              (0, l.jsx)("path", {
                d: "M12.5 3.62109L7.60318 2.03607C6.48654 1.67462 5.92822 1.4939 5.43208 1.58472C5.05024 1.65461 4.69699 1.83411 4.41542 2.10133C4.04956 2.44854 3.86638 3.00606 3.5 4.12109V4.12109",
                stroke: "black",
                strokeWidth: "1.5",
              }),
              (0, l.jsx)("rect", {
                width: "14",
                height: "11",
                rx: "2",
                transform: "matrix(-1 0 0 1 15 3.62109)",
                stroke: "black",
                strokeWidth: "1.5",
              }),
              (0, l.jsx)("path", {
                d: "M15 6.62109H13.5C13.0353 6.62109 12.803 6.62109 12.6098 6.65952C11.8164 6.81734 11.1962 7.43753 11.0384 8.23091C11 8.42411 11 8.65644 11 9.12109V9.12109C11 9.58575 11 9.81808 11.0384 10.0113C11.1962 10.8047 11.8164 11.4249 12.6098 11.5827C12.803 11.6211 13.0353 11.6211 13.5 11.6211H15V6.62109Z",
                stroke: "black",
                strokeWidth: "1.5",
              }),
            ],
          });
    },
    68755: function () {},
    42418: function () {},
    85931: function (e) {
      e.exports = {
        loader: "styles_loader__cIimP",
        l13: "styles_l13__MJDMN",
        buttonLoader: "styles_buttonLoader__tmcoo",
        buttonLoaderBlack: "styles_buttonLoaderBlack__bUdBf",
      };
    },
    73633: function (e) {
      e.exports = {
        bg: "styles_bg__Th44x",
        title: "styles_title__A20UD",
        arrowShadow: "styles_arrowShadow__zAHF6",
        animatedLine: "styles_animatedLine__Em3bA",
        animatedLine2: "styles_animatedLine2__rRAm5",
        marquee: "styles_marquee__UsmB2",
        marquee2: "styles_marquee2__7VsLr",
        marqueeMobile: "styles_marqueeMobile__tdBkT",
        marquee2Mobile: "styles_marquee2Mobile__Yg7Mi",
      };
    },
    94884: function (e) {
      e.exports = { hero: "styles_hero__WMVBb", title: "styles_title__a22vp" };
    },
    87182: function (e) {
      e.exports = {
        hero: "styles_hero__4An0m",
        headingShadow: "styles_headingShadow__FP2Lu",
        animatedLine: "styles_animatedLine__uhDTq",
        animatedLine2: "styles_animatedLine2__lHGRL",
        marquee: "styles_marquee__eRM3k",
        marquee2: "styles_marquee2__qoCEm",
        marqueeMobile: "styles_marqueeMobile__s3OQe",
        marquee2Mobile: "styles_marquee2Mobile__g1Xs6",
      };
    },
    23336: function (e) {
      e.exports = {
        hero: "styles_hero__DuZTi",
        headingShadow: "styles_headingShadow__m46Ok",
      };
    },
    81891: function (e) {
      e.exports = {
        hero: "styles_hero__EyWft",
        title: "styles_title__aonhe",
        subtitle: "styles_subtitle__Vro5s",
        animatedLine: "styles_animatedLine__Bcw99",
        animatedLine2: "styles_animatedLine2__m11HZ",
        marquee: "styles_marquee__yJxXc",
        marquee2: "styles_marquee2__fI_qg",
        marqueeMobile: "styles_marqueeMobile__eM7K1",
        marquee2Mobile: "styles_marquee2Mobile__X4wki",
      };
    },
    47808: function (e) {
      e.exports = {
        hero: "styles_hero__TvrKx",
        title: "styles_title__pPm2B",
        lvl1: "styles_lvl1__fvWA_",
        lvl1Percent: "styles_lvl1Percent__TsH9u",
        lvl2: "styles_lvl2__pd6dv",
        lvl3: "styles_lvl3__14xsq",
        scroll: "styles_scroll__fXDdw",
      };
    },
    8392: function (e) {
      e.exports = {
        hero: "styles_hero__85OMU",
        scroll: "styles_scroll__FQ10P",
        title: "styles_title__cpY3P",
        slide1: "styles_slide1__oUReq",
        slide2: "styles_slide2__lfzXi",
        slide4: "styles_slide4__diyah",
        slideTitle: "styles_slideTitle__7lIse",
        animatedLine: "styles_animatedLine__OHg1Y",
        animatedLine2: "styles_animatedLine2__AyMik",
        marquee: "styles_marquee__b76jA",
        marquee2: "styles_marquee2__kZr6F",
        marqueeMobile: "styles_marqueeMobile__ZUpUV",
        marquee2Mobile: "styles_marquee2Mobile__4mvN_",
      };
    },
    73216: function (e) {
      e.exports = {
        bar: "styles_bar__0rODS",
        wrapper: "styles_wrapper__tssBW",
        upper: "styles_upper__kchSl",
        lower: "styles_lower__uNQB4",
        fadeIn: "styles_fadeIn__YKnMh",
      };
    },
    88043: function (e) {
      e.exports = {
        activeCard: "styles_activeCard__a9ARl",
        nextCard: "styles_nextCard__1aOSN",
        prevCard: "styles_prevCard__MGydk",
        badgeText: "styles_badgeText__sERka",
        activeStage: "styles_activeStage__SwP_Y",
        activePrice: "styles_activePrice__nMbre",
        progressCard: "styles_progressCard__JKVne",
        increasePrice: "styles_increasePrice__Oer_J",
      };
    },
    45773: function (e) {
      e.exports = {
        hero: "styles_hero__gNqc6",
        bottomGold: "styles_bottomGold__U2met",
        title: "styles_title__ZH_EP",
      };
    },
    53462: function (e) {
      e.exports = { hero: "styles_hero__VbyCo", title: "styles_title__HC1gh" };
    },
    26259: function (e) {
      e.exports = { hero: "styles_hero__utbeN" };
    },
    93225: function (e) {
      e.exports = { bg: "styles_bg___fCLR" };
    },
    43339: function (e) {
      e.exports = {
        bar: "styles_bar__VQD1U",
        wrapper: "styles_wrapper__t4ghB",
        upper: "styles_upper__h7_Af",
        lower: "styles_lower__nzBkx",
        fadeIn: "styles_fadeIn__B17kL",
      };
    },
    84344: function (e) {
      e.exports = { bg: "styles_bg__aLiNU", amount: "styles_amount__GVMcK" };
    },
    98065: function (e) {
      e.exports = { bg: "styles_bg__Rqjpd", amount: "styles_amount__fKxTV" };
    },
    96948: function (e, t, s) {
      "use strict";
      s.r(t),
        (t.default = {
          src: "/_next/static/media/dogen.4d313d6c.png",
          height: 2194,
          width: 2880,
          blurDataURL:
            "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAGCAMAAADJ2y/JAAAATlBMVEVMaXGvektNOzEuJilyTzq/jVqITDp/VTiSXEl4PCvCkVusgFN9Z1h2Sj2fYkOve0+cfU6pa068dExnPjqxd03js22sblCWXkrCnn+YcEdaCNc/AAAAFnRSTlMApfjsruloCfYXftWIOq7wgtHx80L+14E9MgAAAAlwSFlzAAALEwAACxMBAJqcGAAAADVJREFUeJwlwccBgCAQAMFFMqgo4YD+G/XhDHjPL+VLPUC063Slg9nDqvrCMUVEbtAhNOMiHyZ4AbDKyqnyAAAAAElFTkSuQmCC",
          blurWidth: 8,
          blurHeight: 6,
        });
    },
    41108: function (e, t, s) {
      "use strict";
      s.r(t),
        (t.default = {
          src: "/_next/static/media/dogen.f979429f.webp",
          height: 3168,
          width: 3188,
          blurDataURL:
            "data:image/webp;base64,UklGRrgAAABXRUJQVlA4WAoAAAAQAAAABwAABwAAQUxQSEEAAAAAAAAAZbyrJAAAAACW//8yAAAACK//8RYAAFjm///zUQAZ5//////8C4f///////gE3cLS/////zbPnI/////86gBWUDggUAAAABACAJ0BKggACAACQDgliAJ0BigGTN08lQAA/vWeFH6sr7v5/P29AO394cbZat/LLko0amifFr6bV7Rn3e7WKsC8jN2jFbtZXBJNCLgAzYAA",
          blurWidth: 8,
          blurHeight: 8,
        });
    },
    25203: function (e, t, s) {
      "use strict";
      s.r(t),
        (t.default = {
          src: "/_next/static/media/dogenMobile.a267efe1.webp",
          height: 1096,
          width: 1112,
          blurDataURL:
            "data:image/webp;base64,UklGRrwAAABXRUJQVlA4WAoAAAAQAAAABwAABwAAQUxQSEEAAAAAAAAq17MAAAAAAEX/5wAAAABT1P/GCAAAK/z///+LAACq+f///4wAANuC////4B0B0z/+//+o6p64tv///10oXgBWUDggVAAAADACAJ0BKggACAACQDglkAJ0fwAXH/OvsCwAAP7zXZG/vAk15ln9hUjkmLpIUKqIFjxgV9pmz6JJUYR+MTDKehY/Xq/jgrBnRJ9ezBRUpmwlvxRQAA==",
          blurWidth: 8,
          blurHeight: 8,
        });
    },
    9049: function (e, t, s) {
      "use strict";
      s.r(t),
        (t.default = {
          src: "/_next/static/media/partner1.4d8179ca.svg",
          height: 82,
          width: 242,
          blurWidth: 0,
          blurHeight: 0,
        });
    },
    34228: function (e, t, s) {
      "use strict";
      s.r(t),
        (t.default = {
          src: "/_next/static/media/partner2.db0cef38.png",
          height: 312,
          width: 791,
          blurDataURL:
            "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAADCAMAAACZFr56AAAAD1BMVEX///////////////////+Rd1MVAAAABXRSTlMGURVBu5Gm7g0AAAAJcEhZcwAAITgAACE4AUWWMWAAAAAeSURBVHicY2BgYmBgABGMLMzMjIyMTAxMjCARBgYAAWwAGNX6+OAAAAAASUVORK5CYII=",
          blurWidth: 8,
          blurHeight: 3,
        });
    },
    74922: function (e, t, s) {
      "use strict";
      s.r(t),
        (t.default = {
          src: "/_next/static/media/partner3.0cde7d1b.png",
          height: 157,
          width: 384,
          blurDataURL:
            "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAADCAMAAACZFr56AAAAKlBMVEX7+fnTq3z///9MaXH////////////38PC/lGr+///19fX////Rq3rJoHY8WBlVAAAADnRSTlM9NE4AKkiTIiR+GmCeiiNNuLEAAAAJcEhZcwAAEJwAABCcASbNOjQAAAAjSURBVHicY2Bk5GJgYmFmZuDlYeBkY2PiZuBgZGdlYGVgBwAGCAB1n/JVKQAAAABJRU5ErkJggg==",
          blurWidth: 8,
          blurHeight: 3,
        });
    },
    94006: function (e, t, s) {
      "use strict";
      s.r(t),
        (t.default = {
          src: "/_next/static/media/partner4.0dde5ff4.svg",
          height: 49,
          width: 179,
          blurWidth: 0,
          blurHeight: 0,
        });
    },
    5236: function (e, t, s) {
      "use strict";
      s.r(t),
        (t.default = {
          src: "/_next/static/media/partner5.4ae0682c.png",
          height: 164,
          width: 793,
          blurDataURL:
            "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAACCAMAAABSSm3fAAAAHlBMVEX//v7+/v7////////////+/v7////fy8v////awcHDavoQAAAACnRSTlNKVYRfEnE5WS6/9Cr2jAAAAAlwSFlzAAAhOAAAITgBRZYxYAAAABpJREFUeJxjYGdkZGBlYmJm4GRmYGBg42ABAAG4ADQ/z9C7AAAAAElFTkSuQmCC",
          blurWidth: 8,
          blurHeight: 2,
        });
    },
    31969: function (e, t, s) {
      "use strict";
      s.r(t),
        (t.default = {
          src: "/_next/static/media/dogenCoin.3896f6da.png",
          height: 487,
          width: 487,
          blurDataURL:
            "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAMAAADz0U65AAAALVBMVEVMaXE1Pm4kJjAUFhopKCRuaExmZmlAPS9oY05KSD0RFSKPeyq8oS/NsjGEe1WgSojdAAAAC3RSTlMAHUzd1++O6frYC6xByz0AAAAJcEhZcwAAITgAACE4AUWWMWAAAAAnSURBVHicY2DAChgZITQbHysTmM/By8MJZrBzc7OApZiYmcFSEAAADV4AdbXxIdcAAAAASUVORK5CYII=",
          blurWidth: 8,
          blurHeight: 8,
        });
    },
    3943: function (e, t, s) {
      "use strict";
      s.r(t),
        (t.default = {
          src: "/_next/static/media/dogen.53bebb8a.webp",
          height: 1284,
          width: 1170,
          blurDataURL:
            "data:image/webp;base64,UklGRqQAAABXRUJQVlA4WAoAAAAQAAAABgAABwAAQUxQSDkAAAAAAABOJjq0lgAA3f91AAAAAOr/RwAAFp/7/6cZAJj/////eADF/////1EA3P///8wOADH///9YAAAAVlA4IEQAAADQAQCdASoHAAgAAkA4JZwCw7D0Pn0ogAD+9f7XlVj/YHfuZpelVzBTZq1MYsXvkPgtfryL5pPDeu8umPYybKFklMAAAA==",
          blurWidth: 7,
          blurHeight: 8,
        });
    },
    13905: function (e, t, s) {
      "use strict";
      s.r(t),
        (t.default = {
          src: "/_next/static/media/dogenRight.0a052f8b.png",
          height: 1092,
          width: 1092,
          blurDataURL:
            "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAMAAADz0U65AAAAWlBMVEVMaXFcWFYdHx95SCMXGBkpIRgRFBgYFhQ9QHobHSIUFBsWGiEXHCY/Sl/CvKIhKjUSEhLEuIybm6rQyarJrJAhISGPTzfl7u6fXziWgW+ydjIZHB/oxavLn3LRutL8AAAAG3RSTlMA+U0+sv2g/QbmJb2FGMH77+Ek97Hdjj2+q3/vG+FdAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAQUlEQVR4nBXKRxaAIBTF0CDg+9h7Q/e/TQ+Z3mD+8ec6D3B9ty1mcLwbpSo5V/fArjzmDiMoKoZCk6S2TLVSauAHYbACQPzwA9YAAAAASUVORK5CYII=",
          blurWidth: 8,
          blurHeight: 8,
        });
    },
    50439: function (e, t, s) {
      "use strict";
      s.r(t),
        (t.default = {
          src: "/_next/static/media/tokenomics.82258b1b.png",
          height: 1657,
          width: 2241,
          blurDataURL:
            "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAGCAMAAADJ2y/JAAAAWlBMVEVriaglZH7G3NiriQXDk0pki6KzyM2YwNYQeMO6zNoAeOGltLvL1cN9zsXsyKOZ6tLo3LHMt5bS5OxVf4vj4eDGxs6LnFXnvrgAa/+qggB4t+resXZqeUOihQnggLQzAAAAHnRSTlMBQEvBLiaoKUW2IiJjbkaK8at9VozYXaoaopZ2fJ2WzbVNAAAACXBIWXMAACE4AAAhOAFFljFgAAAAOUlEQVR4nBXKWxaAEABAwetN9KRSsv9tOs33AIu8TwfQdm08rOW4uvoqsw3yUWLCpc2K7P+jzRsiAzThAeHmS2i0AAAAAElFTkSuQmCC",
          blurWidth: 8,
          blurHeight: 6,
        });
    },
    26983: function (e, t, s) {
      "use strict";
      s.r(t),
        (t.default = {
          src: "/_next/static/media/tokenomicsMobile.a3001145.png",
          height: 721,
          width: 1040,
          blurDataURL:
            "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAGCAMAAADJ2y/JAAAAWlBMVEVMaXGlhwL////fiiXS09WpggMhbqUOeuCcqJLN0tEIctMA/wAJes/j1dmW3st/q7jW0bNlZSzX29exy9y5yb+oihKghAzWwaRKqvnjtp7n3NyFjKSsvqfD1dN1G2DPAAAAHnRSTlMAkwFgV2VIMxnEHQEbxNV0zj9BsbW99ZaCxGBrfuaZI8xgAAAACXBIWXMAACE4AAAhOAFFljFgAAAAOUlEQVR4nAXBBwKAIAwAsUMKbRX3Fv3/N00Y+u+Np4D7ZvF2YRrDHuqzYJqOdK0CmuesZjRdqwX4AT+dAgoptQUzAAAAAElFTkSuQmCC",
          blurWidth: 8,
          blurHeight: 6,
        });
    },
    82114: function (e, t, s) {
      "use strict";
      s.r(t),
        (t.default = {
          src: "/_next/static/media/step.163abaf3.svg",
          height: 9,
          width: 9,
          blurWidth: 0,
          blurHeight: 0,
        });
    },
  },
  function (e) {
    e.O(
      0,
      [
        4894, 6926, 204, 2652, 7020, 1104, 3865, 7791, 227, 3678, 7316, 1129,
        4883, 8705, 7055, 1744,
      ],
      function () {
        return e((e.s = 97611));
      }
    ),
      (_N_E = e.O());
  },
]);
