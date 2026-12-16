(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e4) {
      throw mod = 0, e4;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // node_modules/.pnpm/recaptcha-v3@1.11.3/node_modules/recaptcha-v3/dist/ReCaptchaInstance.js
  var require_ReCaptchaInstance = __commonJS({
    "node_modules/.pnpm/recaptcha-v3@1.11.3/node_modules/recaptcha-v3/dist/ReCaptchaInstance.js"(exports) {
      "use strict";
      var __awaiter = exports && exports.__awaiter || function(thisArg, _arguments, P3, generator) {
        function adopt(value) {
          return value instanceof P3 ? value : new P3(function(resolve2) {
            resolve2(value);
          });
        }
        return new (P3 || (P3 = Promise))(function(resolve2, reject) {
          function fulfilled(value) {
            try {
              step(generator.next(value));
            } catch (e4) {
              reject(e4);
            }
          }
          function rejected(value) {
            try {
              step(generator["throw"](value));
            } catch (e4) {
              reject(e4);
            }
          }
          function step(result) {
            result.done ? resolve2(result.value) : adopt(result.value).then(fulfilled, rejected);
          }
          step((generator = generator.apply(thisArg, _arguments || [])).next());
        });
      };
      var __generator = exports && exports.__generator || function(thisArg, body) {
        var _3 = { label: 0, sent: function() {
          if (t4[0] & 1) throw t4[1];
          return t4[1];
        }, trys: [], ops: [] }, f3, y2, t4, g4;
        return g4 = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g4[Symbol.iterator] = function() {
          return this;
        }), g4;
        function verb(n4) {
          return function(v2) {
            return step([n4, v2]);
          };
        }
        function step(op) {
          if (f3) throw new TypeError("Generator is already executing.");
          while (g4 && (g4 = 0, op[0] && (_3 = 0)), _3) try {
            if (f3 = 1, y2 && (t4 = op[0] & 2 ? y2["return"] : op[0] ? y2["throw"] || ((t4 = y2["return"]) && t4.call(y2), 0) : y2.next) && !(t4 = t4.call(y2, op[1])).done) return t4;
            if (y2 = 0, t4) op = [op[0] & 2, t4.value];
            switch (op[0]) {
              case 0:
              case 1:
                t4 = op;
                break;
              case 4:
                _3.label++;
                return { value: op[1], done: false };
              case 5:
                _3.label++;
                y2 = op[1];
                op = [0];
                continue;
              case 7:
                op = _3.ops.pop();
                _3.trys.pop();
                continue;
              default:
                if (!(t4 = _3.trys, t4 = t4.length > 0 && t4[t4.length - 1]) && (op[0] === 6 || op[0] === 2)) {
                  _3 = 0;
                  continue;
                }
                if (op[0] === 3 && (!t4 || op[1] > t4[0] && op[1] < t4[3])) {
                  _3.label = op[1];
                  break;
                }
                if (op[0] === 6 && _3.label < t4[1]) {
                  _3.label = t4[1];
                  t4 = op;
                  break;
                }
                if (t4 && _3.label < t4[2]) {
                  _3.label = t4[2];
                  _3.ops.push(op);
                  break;
                }
                if (t4[2]) _3.ops.pop();
                _3.trys.pop();
                continue;
            }
            op = body.call(thisArg, _3);
          } catch (e4) {
            op = [6, e4];
            y2 = 0;
          } finally {
            f3 = t4 = 0;
          }
          if (op[0] & 5) throw op[1];
          return { value: op[0] ? op[1] : void 0, done: true };
        }
      };
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.ReCaptchaInstance = void 0;
      var ReCaptchaInstance = (function() {
        function ReCaptchaInstance2(siteKey, recaptchaID, recaptcha) {
          this.siteKey = siteKey;
          this.recaptchaID = recaptchaID;
          this.recaptcha = recaptcha;
          this.styleContainer = null;
        }
        ReCaptchaInstance2.prototype.execute = function(action) {
          return __awaiter(this, void 0, void 0, function() {
            var _a;
            return __generator(this, function(_b) {
              switch (_b.label) {
                case 0:
                  if (!this.recaptcha.enterprise) return [3, 2];
                  return [4, this.recaptcha.enterprise.execute(this.recaptchaID, { action })];
                case 1:
                  _a = _b.sent();
                  return [3, 4];
                case 2:
                  return [4, this.recaptcha.execute(this.recaptchaID, { action })];
                case 3:
                  _a = _b.sent();
                  _b.label = 4;
                case 4:
                  return [2, _a];
              }
            });
          });
        };
        ReCaptchaInstance2.prototype.getSiteKey = function() {
          return this.siteKey;
        };
        ReCaptchaInstance2.prototype.hideBadge = function() {
          if (this.styleContainer !== null) {
            return;
          }
          this.styleContainer = document.createElement("style");
          this.styleContainer.innerHTML = ".grecaptcha-badge{visibility:hidden !important;}";
          document.head.appendChild(this.styleContainer);
        };
        ReCaptchaInstance2.prototype.showBadge = function() {
          if (this.styleContainer === null) {
            return;
          }
          document.head.removeChild(this.styleContainer);
          this.styleContainer = null;
        };
        return ReCaptchaInstance2;
      })();
      exports.ReCaptchaInstance = ReCaptchaInstance;
    }
  });

  // node_modules/.pnpm/recaptcha-v3@1.11.3/node_modules/recaptcha-v3/dist/ReCaptchaLoader.js
  var require_ReCaptchaLoader = __commonJS({
    "node_modules/.pnpm/recaptcha-v3@1.11.3/node_modules/recaptcha-v3/dist/ReCaptchaLoader.js"(exports) {
      "use strict";
      var __assign = exports && exports.__assign || function() {
        __assign = Object.assign || function(t4) {
          for (var s3, i3 = 1, n4 = arguments.length; i3 < n4; i3++) {
            s3 = arguments[i3];
            for (var p4 in s3) if (Object.prototype.hasOwnProperty.call(s3, p4))
              t4[p4] = s3[p4];
          }
          return t4;
        };
        return __assign.apply(this, arguments);
      };
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.getInstance = exports.load = void 0;
      var ReCaptchaInstance_1 = require_ReCaptchaInstance();
      var ELoadingState;
      (function(ELoadingState2) {
        ELoadingState2[ELoadingState2["NOT_LOADED"] = 0] = "NOT_LOADED";
        ELoadingState2[ELoadingState2["LOADING"] = 1] = "LOADING";
        ELoadingState2[ELoadingState2["LOADED"] = 2] = "LOADED";
      })(ELoadingState || (ELoadingState = {}));
      var ReCaptchaLoader = (function() {
        function ReCaptchaLoader2() {
        }
        ReCaptchaLoader2.load = function(siteKey, options) {
          if (options === void 0) {
            options = {};
          }
          if (typeof document === "undefined") {
            return Promise.reject(new Error("This is a library for the browser!"));
          }
          if (ReCaptchaLoader2.getLoadingState() === ELoadingState.LOADED) {
            if (ReCaptchaLoader2.instance.getSiteKey() === siteKey) {
              return Promise.resolve(ReCaptchaLoader2.instance);
            } else {
              return Promise.reject(new Error("reCAPTCHA already loaded with different site key!"));
            }
          }
          if (ReCaptchaLoader2.getLoadingState() === ELoadingState.LOADING) {
            if (siteKey !== ReCaptchaLoader2.instanceSiteKey) {
              return Promise.reject(new Error("reCAPTCHA already loaded with different site key!"));
            }
            return new Promise(function(resolve2, reject) {
              ReCaptchaLoader2.successfulLoadingConsumers.push(function(instance) {
                return resolve2(instance);
              });
              ReCaptchaLoader2.errorLoadingRunnable.push(function(reason) {
                return reject(reason);
              });
            });
          }
          ReCaptchaLoader2.instanceSiteKey = siteKey;
          ReCaptchaLoader2.setLoadingState(ELoadingState.LOADING);
          var loader = new ReCaptchaLoader2();
          return new Promise(function(resolve2, reject) {
            loader.loadScript(siteKey, options.useRecaptchaNet || false, options.useEnterprise || false, options.renderParameters ? options.renderParameters : {}, options.customUrl).then(function() {
              ReCaptchaLoader2.setLoadingState(ELoadingState.LOADED);
              var widgetID = loader.doExplicitRender(grecaptcha, siteKey, options.explicitRenderParameters ? options.explicitRenderParameters : {}, options.useEnterprise || false);
              var instance = new ReCaptchaInstance_1.ReCaptchaInstance(siteKey, widgetID, grecaptcha);
              ReCaptchaLoader2.successfulLoadingConsumers.forEach(function(v2) {
                return v2(instance);
              });
              ReCaptchaLoader2.successfulLoadingConsumers = [];
              if (options.autoHideBadge) {
                instance.hideBadge();
              }
              ReCaptchaLoader2.instance = instance;
              resolve2(instance);
            }).catch(function(error) {
              ReCaptchaLoader2.errorLoadingRunnable.forEach(function(v2) {
                return v2(error);
              });
              ReCaptchaLoader2.errorLoadingRunnable = [];
              reject(error);
            });
          });
        };
        ReCaptchaLoader2.getInstance = function() {
          return ReCaptchaLoader2.instance;
        };
        ReCaptchaLoader2.setLoadingState = function(state) {
          ReCaptchaLoader2.loadingState = state;
        };
        ReCaptchaLoader2.getLoadingState = function() {
          if (ReCaptchaLoader2.loadingState === null) {
            return ELoadingState.NOT_LOADED;
          } else {
            return ReCaptchaLoader2.loadingState;
          }
        };
        ReCaptchaLoader2.prototype.loadScript = function(siteKey, useRecaptchaNet, useEnterprise, renderParameters, customUrl) {
          var _this = this;
          if (useRecaptchaNet === void 0) {
            useRecaptchaNet = false;
          }
          if (useEnterprise === void 0) {
            useEnterprise = false;
          }
          if (renderParameters === void 0) {
            renderParameters = {};
          }
          if (customUrl === void 0) {
            customUrl = "";
          }
          var scriptElement = document.createElement("script");
          scriptElement.setAttribute("recaptcha-v3-script", "");
          scriptElement.setAttribute("async", "");
          scriptElement.setAttribute("defer", "");
          var scriptBase = "https://www.google.com/recaptcha/api.js";
          if (useRecaptchaNet) {
            if (useEnterprise) {
              scriptBase = "https://recaptcha.net/recaptcha/enterprise.js";
            } else {
              scriptBase = "https://recaptcha.net/recaptcha/api.js";
            }
          } else if (useEnterprise) {
            scriptBase = "https://www.google.com/recaptcha/enterprise.js";
          }
          if (customUrl) {
            scriptBase = customUrl;
          }
          if (renderParameters.render) {
            renderParameters.render = void 0;
          }
          var parametersQuery = this.buildQueryString(renderParameters);
          scriptElement.src = scriptBase + "?render=explicit" + parametersQuery;
          return new Promise(function(resolve2, reject) {
            scriptElement.addEventListener("load", _this.waitForScriptToLoad(function() {
              resolve2(scriptElement);
            }, useEnterprise), false);
            scriptElement.onerror = function(error) {
              ReCaptchaLoader2.setLoadingState(ELoadingState.NOT_LOADED);
              reject(error);
            };
            document.head.appendChild(scriptElement);
          });
        };
        ReCaptchaLoader2.prototype.buildQueryString = function(parameters) {
          var parameterKeys = Object.keys(parameters);
          if (parameterKeys.length < 1) {
            return "";
          }
          return "&" + Object.keys(parameters).filter(function(parameterKey) {
            return !!parameters[parameterKey];
          }).map(function(parameterKey) {
            return parameterKey + "=" + parameters[parameterKey];
          }).join("&");
        };
        ReCaptchaLoader2.prototype.waitForScriptToLoad = function(callback, useEnterprise) {
          var _this = this;
          return function() {
            if (window.grecaptcha === void 0) {
              setTimeout(function() {
                _this.waitForScriptToLoad(callback, useEnterprise);
              }, ReCaptchaLoader2.SCRIPT_LOAD_DELAY);
            } else {
              if (useEnterprise) {
                window.grecaptcha.enterprise.ready(function() {
                  callback();
                });
              } else {
                window.grecaptcha.ready(function() {
                  callback();
                });
              }
            }
          };
        };
        ReCaptchaLoader2.prototype.doExplicitRender = function(grecaptcha2, siteKey, parameters, isEnterprise) {
          var augmentedParameters = __assign({ sitekey: siteKey }, parameters);
          if (parameters.container) {
            if (isEnterprise) {
              return grecaptcha2.enterprise.render(parameters.container, augmentedParameters);
            } else {
              return grecaptcha2.render(parameters.container, augmentedParameters);
            }
          } else {
            if (isEnterprise) {
              return grecaptcha2.enterprise.render(augmentedParameters);
            } else {
              return grecaptcha2.render(augmentedParameters);
            }
          }
        };
        ReCaptchaLoader2.loadingState = null;
        ReCaptchaLoader2.instance = null;
        ReCaptchaLoader2.instanceSiteKey = null;
        ReCaptchaLoader2.successfulLoadingConsumers = [];
        ReCaptchaLoader2.errorLoadingRunnable = [];
        ReCaptchaLoader2.SCRIPT_LOAD_DELAY = 25;
        return ReCaptchaLoader2;
      })();
      exports.load = ReCaptchaLoader.load;
      exports.getInstance = ReCaptchaLoader.getInstance;
    }
  });

  // node_modules/.pnpm/recaptcha-v3@1.11.3/node_modules/recaptcha-v3/dist/ReCaptcha.js
  var require_ReCaptcha = __commonJS({
    "node_modules/.pnpm/recaptcha-v3@1.11.3/node_modules/recaptcha-v3/dist/ReCaptcha.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.ReCaptchaInstance = exports.getInstance = exports.load = void 0;
      var ReCaptchaLoader_1 = require_ReCaptchaLoader();
      Object.defineProperty(exports, "load", { enumerable: true, get: function() {
        return ReCaptchaLoader_1.load;
      } });
      Object.defineProperty(exports, "getInstance", { enumerable: true, get: function() {
        return ReCaptchaLoader_1.getInstance;
      } });
      var ReCaptchaInstance_1 = require_ReCaptchaInstance();
      Object.defineProperty(exports, "ReCaptchaInstance", { enumerable: true, get: function() {
        return ReCaptchaInstance_1.ReCaptchaInstance;
      } });
    }
  });

  // node_modules/.pnpm/@waline+api@1.2.0/node_modules/@waline/api/dist/index.js
  var e = { "Content-Type": `application/json` };
  var t = (e4) => `${e4.replace(/\/?$/u, `/`)}api/`;
  var n = (e4, t4 = ``) => {
    if (typeof e4 == `object` && e4.errno) throw TypeError(`${t4} failed with ${e4.errno}: ${e4.errmsg}`);
    return e4;
  };
  var r = ({ serverURL: e4, lang: r4, paths: i3, type: a5, signal: o4 }) => fetch(`${t(e4)}article?path=${encodeURIComponent(i3.join(`,`))}&type=${encodeURIComponent(a5.join(`,`))}&lang=${r4}`, { signal: o4 }).then((e5) => e5.json()).then((e5) => n(e5, `Get counter`).data);
  var i = ({ serverURL: r4, lang: i3, path: a5, type: o4, action: s3 }) => fetch(`${t(r4)}article?lang=${i3}`, { method: `POST`, headers: e, body: JSON.stringify({ path: a5, type: o4, action: s3 }) }).then((e4) => e4.json()).then((e4) => n(e4, `Update counter`).data);
  var a = ({ serverURL: e4, lang: r4, path: i3, page: a5, pageSize: o4, sortBy: s3, signal: c3, token: l3 }) => {
    let u3 = {};
    return l3 && (u3.Authorization = `Bearer ${l3}`), fetch(`${t(e4)}comment?path=${encodeURIComponent(i3)}&pageSize=${o4}&page=${a5}&lang=${r4}&sortBy=${s3}`, { signal: c3, headers: u3 }).then((e5) => e5.json()).then((e5) => n(e5, `Get comment data`).data);
  };
  var o = ({ serverURL: e4, lang: n4, token: r4, comment: i3 }) => {
    let a5 = { "Content-Type": `application/json` };
    return r4 && (a5.Authorization = `Bearer ${r4}`), fetch(`${t(e4)}comment?lang=${n4}`, { method: `POST`, headers: a5, body: JSON.stringify(i3) }).then((e5) => e5.json());
  };
  var s = ({ serverURL: e4, lang: r4, token: i3, objectId: a5 }) => fetch(`${t(e4)}comment/${a5}?lang=${r4}`, { method: `DELETE`, headers: { Authorization: `Bearer ${i3}` } }).then((e5) => e5.json()).then((e5) => n(e5, `Delete comment`));
  var c = ({ serverURL: r4, lang: i3, token: a5, objectId: o4, comment: s3 }) => fetch(`${t(r4)}comment/${o4}?lang=${i3}`, { method: `PUT`, headers: { ...e, Authorization: `Bearer ${a5}` }, body: JSON.stringify(s3) }).then((e4) => e4.json()).then((e4) => n(e4, `Update comment`));
  var l = ({ serverURL: e4, lang: r4, paths: i3, signal: a5 }) => fetch(`${t(e4)}comment?type=count&url=${encodeURIComponent(i3.join(`,`))}&lang=${r4}`, { signal: a5 }).then((e5) => e5.json()).then((e5) => n(e5, `Get comment count`).data);
  var u = () => {
    let e4 = navigator.userAgent;
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/iu.test(e4);
  };
  var d = ({ lang: e4, serverURL: t4 }) => {
    let n4 = 1024, r4 = (window.innerWidth - n4) / 2, i3 = (window.innerHeight - 600) / 2;
    if (u()) return location.href = `${t4.replace(/\/$/u, ``)}/ui/login?lng=${encodeURIComponent(e4)}&redirect=${encodeURIComponent(location.href)}`, new Promise(() => {
    });
    let a5 = window.open(`${t4.replace(/\/$/u, ``)}/ui/login?lng=${encodeURIComponent(e4)}`, `_blank`, `width=${n4},height=600,left=${r4},top=${i3},scrollbars=no,resizable=no,status=no,location=no,toolbar=no,menubar=no`);
    return a5?.postMessage({ type: `TOKEN`, data: null }, `*`), new Promise((e5) => {
      let t5 = ({ data: n5 }) => {
        n5 && typeof n5 == `object` && n5.type === `userInfo` && n5.data.token && (a5?.close(), window.removeEventListener(`message`, t5), e5(n5.data));
      };
      window.addEventListener(`message`, t5);
    });
  };
  var f = ({ serverURL: e4, lang: t4, paths: n4, signal: i3 }) => r({ serverURL: e4, lang: t4, paths: n4, type: [`time`], signal: i3 });
  var p = (e4) => i({ ...e4, type: `time`, action: `inc` });
  var m = async (e4, n4) => {
    let r4 = await fetch(`${t(e4)}pow`, { signal: n4 });
    if (!r4.ok) throw Error(`PoW unavailable`);
    let { errno: i3, data: a5 } = await r4.json(), { salt: o4, challenge: s3, max: c3, expires: l3, signature: u3 } = a5 ?? {};
    if (i3 !== 0 || typeof o4 != `string` || !/^[\w-]{22}$/u.test(o4) || typeof s3 != `string` || !/^[\w-]{43}$/u.test(s3) || typeof u3 != `string` || !/^[\w-]{43}$/u.test(u3) || typeof l3 != `number` || !Number.isSafeInteger(l3) || typeof c3 != `number` || !Number.isInteger(c3) || c3 < 1 || c3 > 4096) throw Error(`Invalid PoW challenge`);
    let d3 = atob(s3.replaceAll(`-`, `+`).replaceAll(`_`, `/`)), f3 = new TextEncoder();
    for (let e5 = 0; e5 < c3; e5++) {
      n4?.throwIfAborted();
      let t4 = await crypto.subtle.digest(`SHA-256`, f3.encode(`${o4}:${e5}`));
      if (new Uint8Array(t4).every((e6, t5) => e6 === d3.codePointAt(t5))) return { salt: o4, answer: e5, expires: l3, signature: u3 };
    }
    throw Error(`PoW verification failed`);
  };

  // node_modules/.pnpm/@webc.site+math@0.1.41/node_modules/@webc.site/math/mathml.js
  var e2 = `transparent 47%,currentColor 47%,currentColor 53%,transparent 53%)`;
  var [t2, n2, r2] = [`border:1px solid;padding:2px 3px`, `background:linear-gradient(to top right,` + e2, `background:linear-gradient(` + e2].map((e4) => ` style="display:inline-block;` + e4 + `"`);
  var i2 = (e4, t4) => e4.charCodeAt(t4) <= 32 ? i2(e4, t4 + 1) : t4;
  var a2 = /\d+(?:\.\d+)?|\.\d+/y;
  var o2 = /\\(?:[a-zA-Z]+|.)/y;
  var s2 = (e4) => {
    let t4 = [], n4 = e4.length, r4 = 0;
    for (; r4 < n4 && (r4 = i2(e4, r4), !(r4 >= n4)); ) {
      o2.lastIndex = r4;
      let s3 = o2.exec(e4);
      if (s3) {
        let a5 = s3[0];
        r4 += a5.length;
        let o4 = /^\\text(?:rm|bf|it|sf|tt)?$/.test(a5);
        if (o4 && (a5 = `\\text`), t4.push(4, a5), o4) {
          let a6 = i2(e4, r4);
          if (e4.charCodeAt(a6) === 123) {
            let i3 = 1, o5 = a6;
            for (; o5 < n4 && i3; ) {
              let t5 = e4.charCodeAt(++o5);
              t5 === 123 ? ++i3 : t5 === 125 && --i3;
            }
            i3 || (t4.push(7, ``, 2, e4.slice(a6 + 1, o5), 8, ``), r4 = o5 + 1);
          }
        }
        continue;
      }
      if (a2.lastIndex = r4, s3 = a2.exec(e4), s3) {
        let e5 = s3[0];
        t4.push(1, e5), r4 += e5.length;
        continue;
      }
      let c3 = e4[r4], l3 = `_^{}`.indexOf(c3);
      t4.push((c3.charCodeAt(0) | 32) - 97 >>> 0 < 26 ? 2 : l3 >= 0 ? l3 + 5 : 3, c3), ++r4;
    }
    return t4.push(0, ``), t4;
  };
  var c2 = (e4) => ` lspace="` + e4 + `px" rspace="` + e4 + `px"`;
  var l2 = (e4) => ` mathvariant="` + e4 + `"`;
  var u2 = l2(`normal`);
  var d2 = l2(`bold`);
  var f2 = l2(`double-struck`);
  var p2 = l2(`script`);
  var m2 = l2(`fraktur`);
  var h = l2(`sans-serif`);
  var g = l2(`monospace`);
  var _ = l2(`italic`);
  var v = l2(`bold-italic`);
  var ee = ` stretchy="false"` + c2(0);
  var te = c2(4);
  var ne = c2(5);
  var y = { __proto__: null };
  var b = (e4, t4, n4) => {
    e4.replace(/([a-zA-Z]+)([^a-zA-Z]+)/g, (e5, r4, i3) => {
      y[r4] = n4 ? [t4, i3, n4] : [t4, i3];
    });
  };
  b(`alpha\u03B1beta\u03B2gamma\u03B3theta\u03B8pi\u03C0delta\u03B4epsilon\u03F5zeta\u03B6eta\u03B7iota\u03B9kappa\u03BAlambda\u03BBmu\u03BCnu\u03BDxi\u03BErho\u03C1sigma\u03C3tau\u03C4upsilon\u03C5phi\u03D5chi\u03C7psi\u03C8omega\u03C9ell\u2113hbar\u210Fneg\xACvarphi\u03C6varpi\u03D6varrho\u03F1vartheta\u03D1varepsilon\u03B5varsigma\u03C2`, 1), b(`Delta\u0394Gamma\u0393Theta\u0398Lambda\u039BXi\u039EPi\u03A0Sigma\u03A3Upsilon\u03A5Phi\u03A6Psi\u03A8Omega\u03A9infty\u221Enabla\u2207partial\u2202forall\u2200exists\u2203emptyset\u2205degree\xB0aleph\u2135wp\u2118top\u22A4bot\u22A5angle\u2220`, 1, u2), b(`prime\u2032cdot\u22C5times\xD7pm\xB1div\xF7sum\u2211prod\u220Fcoprod\u2210int\u222Biint\u222Ciiint\u222Doint\u222Eleftrightarrow\u2194Leftarrow\u21D0Rightarrow\u21D2Leftrightarrow\u21D4cdots\u22EFin\u2208notin\u2209subset\u2282supset\u2283subseteq\u2286supseteq\u2287cup\u222Acap\u2229to\u2192rightarrow\u2192leftarrow\u2190gets\u2190dots\u2026ldots\u2026le\u2264leq\u2264ge\u2265geq\u2265bigcap\u22C2bigcup\u22C3bigvee\u22C1bigwedge\u22C0bigoplus\u2A01bigotimes\u2A02bigodot\u2A00biguplus\u2A04bigsqcup\u2A06downarrow\u2193uparrow\u2191updownarrow\u2195Downarrow\u21D3Uparrow\u21D1Updownarrow\u21D5longrightarrow\u27F6longleftarrow\u27F5longleftrightarrow\u27F7Longrightarrow\u27F9Longleftarrow\u27F8Longleftrightarrow\u27FAmapsto\u21A6longmapsto\u27FCnearrow\u2197searrow\u2198nwarrow\u2196swarrow\u2199hookrightarrow\u21AAhookleftarrow\u21A9rightharpoonup\u21C0rightharpoondown\u21C1leftharpoonup\u21BCleftharpoondown\u21BD`, 3), b(`neq\u2260ne\u2260lt<gt>`, 3, u2), b(`mp\u2213lor\u2228land\u2227oplus\u2295ominus\u2296otimes\u2297oslash\u2298odot\u2299circ\u2218bullet\u2219star\u22C6ast\u2217setminus\u2216wr\u2240diamond\u22C4sqcap\u2293sqcup\u2294triangleleft\u25C1triangleright\u25B7`, 3, te), b(`approx\u2248sim\u223Ccong\u2245propto\u221Dequiv\u2261ni\u220Bperp\u27C2parallel\u2225mid\u2223nmid\u2224ll\u226Agg\u226Bsimeq\u2243prec\u227Asucc\u227Bpreceq\u2AAFsucceq\u2AB0vdash\u22A2dashv\u22A3models\u22A8owns\u220Bsqsubset\u228Fsqsupset\u2290sqsubseteq\u2291sqsupseteq\u2292`, 3, ne), `sin cos tan cot sec csc log lg ln lim exp max min sup inf det gcd arcsin arccos arctan sinh cosh tanh coth deg arg`.replace(/\w+/g, (e4) => y[e4] = [9, e4]), [[`,`, 3], [`:`, 4], [`;`, 5], [`!`, -3], [` `, 4], [`quad`, 16], [`qquad`, 32], [`thinspace`, 3], [`medspace`, 4], [`thickspace`, 5], [`enspace`, 8], [`negthinspace`, -3], [`negmedspace`, -4], [`negthickspace`, -5]].map(([e4, t4]) => y[e4] = [17, t4 + `px`]);
  var re = { __proto__: null, boxed: 1, cancel: 2, sout: 3 };
  var x = { "-": [3, `\u2212`], "*": [3, `\u2217`], "/": [3, `/`, u2], "|": [3, `|`, ee], ".": [3, `.`, u2], "'": [3, `\u2032`] };
  var S = (e4, t4, n4, r4) => e4[t4] === n4 && e4[t4 + 1] === r4;
  var C = (e4) => (t4, n4, r4, i3) => {
    throw [e4, i3];
  };
  var w = (e4, t4) => {
    let n4 = t4[0];
    if (e4[n4] == null) return null;
    t4[0] += 2;
    let r4 = e4[n4 + 1];
    return r4 === `.` ? [3, ``, ` fence="true" stretchy="true" symmetric="true"`] : [3, r4 === `<` ? `\u27E8` : r4 === `>` ? `\u27E9` : r4[0] === `\\` ? r4.slice(1) : r4];
  };
  var T = (e4, t4, n4) => {
    let r4 = t4[0];
    if (S(e4, r4, 3, `[`) && (!n4 || e4[r4 + 2] === 1)) {
      for (r4 += 2; e4[r4] > 0 && !S(e4, r4, 3, `]`); ) r4 += 2;
      e4[r4] > 0 && (r4 += 2), t4[0] = r4;
    }
  };
  var E = (e4, t4) => {
    let n4 = t4[0], r4 = ``;
    if (e4[n4] === 7) {
      for (n4 += 2; e4[n4] > 0 && e4[n4] !== 8; n4 += 2) r4 += e4[n4 + 1];
      e4[n4] > 0 && (n4 += 2), t4[0] = n4;
    }
    return r4;
  };
  var D = (e4, t4, n4, r4) => {
    let i3 = [], a5 = [], o4 = [];
    for (; e4[t4[0]] > 0; ) {
      let s3 = e4[t4[0]], c3 = e4[t4[0] + 1];
      if (!n4 && s3 === 8) break;
      if (n4 && s3 === 4 && c3 === `\\end`) {
        let n5 = t4[0];
        if (t4[0] += 2, E(e4, t4) === r4) break;
        t4[0] = n5;
      }
      if (c3 === `&` || c3 === `\\\\`) {
        t4[0] += 2, a5.push(o4), o4 = [], c3 === `\\\\` && (T(e4, t4, 1), i3.push(a5), a5 = []);
        continue;
      }
      let l3 = L(e4, t4);
      l3 && o4.push(l3);
    }
    return o4.length && a5.push(o4), a5.length && i3.push(a5), i3.length && !i3[i3.length - 1][1] && !i3[i3.length - 1][0][0] && i3.pop(), i3;
  };
  var ie = (e4, t4, n4) => {
    if (e4[t4[0]] === 7) {
      t4[0] += 2;
      let r5 = D(e4, t4, 0, n4);
      return e4[t4[0]] > 0 && (t4[0] += 2), [14, n4, r5];
    }
    let r4 = I(e4, t4, 1);
    return r4 ? [14, n4, [[[r4]]]] : null;
  };
  var ae = (e4, t4) => {
    if (e4[t4[0]] === 7) {
      let n5 = E(e4, t4);
      if (n5 === ``) return [8, []];
      let r4 = n5.split(`\\\\`);
      return r4.length > 1 ? [8, r4.flatMap((e5, t5) => [...t5 ? [[15]] : [], ...e5 ? [[16, e5]] : []])] : [16, n5];
    }
    let n4 = I(e4, t4, 1);
    if (n4) return [16, n4[1]];
    throw [3, `text`];
  };
  var oe = (e4, t4, n4) => {
    if (e4[t4[0]] === 7) {
      let n5 = E(e4, t4);
      return n5 === `array` && (T(e4, t4), e4[t4[0]] === 7 ? E(e4, t4) : I(e4, t4)), [14, n5, D(e4, t4, 1, n5)];
    }
    return [1, n4];
  };
  var se = (e4, t4) => {
    if (S(e4, t4[0], 3, `[`)) {
      t4[0] += 2;
      let n4 = [];
      for (; e4[t4[0]] > 0 && !S(e4, t4[0], 3, `]`); ) {
        let r4 = L(e4, t4);
        r4 && n4.push(r4);
      }
      return e4[t4[0]] === 3 && (t4[0] += 2), [11, I(e4, t4, 1), [8, n4]];
    }
    return [10, I(e4, t4, 1)];
  };
  var ce = (e4, t4) => {
    let n4 = w(e4, t4), r4 = R(e4, t4);
    if (S(e4, t4[0], 4, `\\right`)) return t4[0] += 2, [12, [n4, ...r4, w(e4, t4)].filter(Boolean)];
    throw [1, n4];
  };
  var O = (e4, t4) => {
    if (!e4) return e4;
    let [n4, r4] = e4;
    if (n4 === 1 || n4 === 2) return [n4, r4, t4];
    if (n4 === 8) return [n4, r4.map((e5) => O(e5, t4))];
    if (n4 >= 4 && n4 <= 6 || n4 === 13) {
      let n5 = [...e4];
      return n5[1] = O(n5[1], t4), n5;
    }
    return e4;
  };
  var k = (e4) => (t4, n4) => O(I(t4, n4, 1), e4);
  var A = (e4) => (t4, n4) => [13, I(t4, n4, 1), e4];
  var j = A(`\xAF`);
  var M = (e4) => (t4, n4) => {
    let r4 = I(t4, n4, 1);
    return [e4, I(t4, n4, 1), r4, 1];
  };
  var N = M(4);
  var le = M(5);
  var P = (e4, t4) => [7, I(e4, t4, 1), I(e4, t4, 1)];
  var F = { __proto__: null, "\\": (e4, t4) => (S(e4, t4[0], 3, `*`) && (t4[0] += 2), T(e4, t4, 1), [15]), text: ae, frac: P, dfrac: P, tfrac: P, cfrac: P, overline: j, bar: j, hat: A(`^`), tilde: A(`~`), vec: A(`\u2192`), dot: A(`\u02D9`), ddot: A(`\xA8`), check: A(`\u02C7`), acute: A(`\xB4`), grave: A("`"), breve: A(`\u02D8`), mathring: A(`\u02DA`), stackrel: N, overset: N, underset: le, mathbf: k(d2), boldsymbol: k(v), bm: k(v), mathrm: k(u2), mathbb: k(f2), bb: k(f2), mathcal: k(p2), cal: k(p2), mathfrak: k(m2), frak: k(m2), mathsf: k(h), sf: k(h), mathtt: k(g), tt: k(g), mathit: k(_), it: k(_), rm: k(u2), bf: k(d2), operatorname: (e4, t4) => {
    S(e4, t4[0], 3, `*`) && (t4[0] += 2);
    let n4 = I(e4, t4, 1);
    return [9, n4 ? n4[0] === 8 ? n4[1].map((e5) => e5[1]).join(``) : n4[1] : ``];
  }, tag: (e4, t4) => [8, [[17, `2em`], x[`(`], I(e4, t4, 1), x[`)`]]], sqrt: se, left: ce, phantom: (e4, t4) => [19, I(e4, t4, 1)], pmod: (e4, t4) => [8, [[17, `8px`], x[`(`], [16, `mod`], [17, `4px`], I(e4, t4, 1), x[`)`]]], begin: oe, end: C(0), right: C(2) };
  var ue = [, (e4) => [2, e4], (e4) => [1, e4], (e4) => x[e4] ?? [3, e4], (e4, t4, n4) => {
    let r4 = e4.slice(1), i3 = F[r4] || F[r4.replace(/^wide/, ``)];
    if (i3) return i3(t4, n4, e4, r4);
    if (/^(?:[pbvV]?matrix|cases|array)$/.test(r4)) {
      let e5 = ie(t4, n4, r4);
      if (e5) return e5;
    }
    if (re[r4]) return [18, re[r4], I(t4, n4, 1)];
    let a5 = y[r4];
    if (a5) return a5;
    throw [4, e4];
  }, , , (e4, t4, n4) => {
    let r4 = [8, R(t4, n4)];
    return t4[n4[0]] > 0 && (n4[0] += 2), r4;
  }];
  var I = (e4, t4, n4) => {
    let r4 = t4[0], i3 = e4[r4], a5 = t4[1];
    if (!i3) return null;
    let o4 = e4[r4 + 1];
    return a5 && (o4 = o4.slice(a5)), n4 && i3 === 1 && o4[1] ? (t4[1] = a5 + 1, o4 = o4[0]) : (t4[0] += 2, t4[1] = 0), ue[i3](o4, e4, t4);
  };
  var L = (e4, t4) => {
    let n4 = I(e4, t4), r4 = t4[0];
    if (!n4) return null;
    let i3 = e4[r4 + 1] === `\\limits` ? 1 : e4[r4 + 1] === `\\nolimits` ? 2 : 0, a5, o4, s3;
    for (i3 && (t4[0] += 2); (s3 = e4[t4[0]]) > 0; ) {
      let n5 = 0;
      for (; e4[t4[0] + 1] === `'`; t4[0] += 2) ++n5;
      if (n5) {
        o4 = [3, `\u2032`.repeat(n5)];
        continue;
      }
      if (s3 !== 5 && s3 !== 6) break;
      t4[0] += 2, s3 === 5 ? a5 = I(e4, t4, 1) : o4 = I(e4, t4, 1);
    }
    return a5 ? o4 ? [6, n4, a5, o4, i3] : [5, n4, a5, i3] : o4 ? [4, n4, o4, i3] : n4;
  };
  var R = (e4, t4) => {
    let n4 = [], r4;
    for (; (r4 = e4[t4[0]]) > 0 && !(r4 === 8 || S(e4, t4[0], 4, `\\right`)); ) {
      let r5 = L(e4, t4);
      r5 && n4.push(r5);
    }
    return n4;
  };
  for (let e4 of `()[]`) x[e4] = [3, e4, ` stretchy="false"`];
  var z = `mrow`;
  var B = `left`;
  var V = `start`;
  var H = [null, t2, n2, r2];
  var de = [`right`, B];
  var U = [`;padding-right:0`, `;padding-left:0`];
  var W = ` style="justify-items:`;
  var fe = U.map((e4, t4) => W + (t4 ? V : `end`) + e4 + `"`);
  var pe = U.map((e4) => W + V + e4 + `"`);
  var me = [null, `mi`, `mn`, `mo`];
  var G = (e4) => e4.replace(/[&<>"]/g, (e5) => `&#` + e5.charCodeAt(0) + `;`);
  var K = (e4, t4, n4) => `<` + e4 + (n4 || ``) + `>` + t4 + `</` + e4 + `>`;
  var q = (e4, t4, n4) => K(e4, G(t4), n4);
  var J = (e4, t4, n4 = `.2em`, r4 = ``) => r4 + ` columnalign="` + e4 + `" rowspacing="` + n4 + `" columnspacing="` + t4 + `"`;
  var Y = (e4, ...t4) => K(e4, t4.map(Q).join(``));
  var X = (e4) => K(z, e4.map($).join(``));
  var Z = (e4, t4, n4, r4, [, i3] = e4[1], a5 = e4[t4]) => Y(a5 === 1 || !a5 && /^([∑∏∐⋂⋃⨁⨂⋁⋀]|lim|max|min|sup|inf)$/.test(i3) ? n4 : r4, ...e4.slice(1, t4));
  var Q = (e4) => {
    if (!e4) return K(z, ``);
    let [t4, n4] = e4;
    return t4 === 8 && !n4[1] ? Q(n4[0]) : t4 === 8 || t4 === 9 ? K(z, $(e4)) : $(e4);
  };
  var he = [, , , , (e4) => Z(e4, 3, `mover`, `msup`), (e4) => Z(e4, 3, `munder`, `msub`), (e4) => Z(e4, 4, `munderover`, `msubsup`), ([, e4, t4]) => Y(`mfrac`, e4, t4), ([, e4]) => e4.map($).join(``), ([, e4]) => q(`mi`, e4) + K(`mo`, `\u2061`), ([, e4]) => K(`msqrt`, Q(e4)), ([, e4, t4]) => Y(`mroot`, e4, t4), ([, e4]) => X(e4), ([, e4, t4]) => Y(`mover`, e4, [3, t4]), (e4) => {
    let [, t4, n4] = e4, r4 = t4 === `cases`, i3 = /^align|split/.test(t4), a5 = r4 && n4.every((e5) => {
      let [t5, n5] = e5[1]?.[0] || [];
      return !t5 || t5 === 3 && `=<\u2264\u2265\u2260\u2248\u2261\u221D>`.includes(n5);
    }), o4 = n4[0] || [], s3 = o4.map((e5, t5) => r4 ? a5 ? pe[t5 % 2] : ` style="justify-items:start"` : i3 ? fe[t5 % 2] : ``), c3 = n4.map((e5) => K(`mtr`, e5.map((e6, t5) => {
      let n5 = e6.map($).join(``);
      return K(`mtd`, e6[1] ? K(z, n5) : n5, s3[t5] || ``);
    }).join(``))).join(``), l3 = r4 ? J(B, a5 ? `0` : `1em`) : i3 ? J(o4.map((e5, t5) => de[t5 % 2]).join(` `), o4.slice(1).map((e5, t5) => t5 % 2 ? `2em` : `0`).join(` `), `.6em`, ` displaystyle="true"`) : ``, u3 = K(`mtable`, c3, l3), d3 = `pbvVc`.indexOf(t4[0]);
    return d3 >= 0 ? K(z, q(`mo`, `([|\u2016{`[d3]) + u3 + (d3 < 4 ? q(`mo`, `)]\u2016\u2016`[d3]) : ``)) : u3;
  }, () => K(`mspace`, ``, ` linebreak="newline"`), ([, e4]) => q(`mtext`, e4.replace(/ /g, `\xA0`)), ([, e4]) => K(`mspace`, ``, ` width="` + e4 + `"`), ([, e4, t4]) => H[e4] ? K(z, Q(t4), H[e4]) : Q(t4), ([, e4]) => K(`mphantom`, Q(e4))];
  var $ = (e4) => e4 ? e4[0] <= 3 ? q(me[e4[0]], e4[1], e4[2]) : he[e4[0]](e4) : ``;
  var ge = (e4, t4) => {
    let n4 = e4.replace(/[\r\n]+/g, ` `);
    return K(`math`, K(`semantics`, X(R(s2(n4), [0, 0])) + K(`annotation`, G(n4), ` encoding="application/x-tex"`)), ` xmlns="http://www.w3.org/1998/Math/MathML"` + (t4 ? ` display="block"` : ``));
  };

  // node_modules/.pnpm/@vue+shared@3.5.47/node_modules/@vue/shared/dist/shared.esm-bundler.js
  // @__NO_SIDE_EFFECTS__
  function makeMap(str) {
    const map2 = /* @__PURE__ */ Object.create(null);
    for (const key of str.split(",")) map2[key] = 1;
    return (val) => val in map2;
  }
  var EMPTY_OBJ = true ? Object.freeze({}) : {};
  var EMPTY_ARR = true ? Object.freeze([]) : [];
  var NOOP = () => {
  };
  var NO = () => false;
  var isOn = (key) => key.charCodeAt(0) === 111 && key.charCodeAt(1) === 110 && // uppercase letter
  (key.charCodeAt(2) > 122 || key.charCodeAt(2) < 97);
  var isModelListener = (key) => key.startsWith("onUpdate:");
  var extend = Object.assign;
  var remove = (arr, el2) => {
    const i3 = arr.indexOf(el2);
    if (i3 > -1) {
      arr.splice(i3, 1);
    }
  };
  var hasOwnProperty = Object.prototype.hasOwnProperty;
  var hasOwn = (val, key) => hasOwnProperty.call(val, key);
  var isArray = Array.isArray;
  var isMap = (val) => toTypeString(val) === "[object Map]";
  var isSet = (val) => toTypeString(val) === "[object Set]";
  var isDate = (val) => toTypeString(val) === "[object Date]";
  var isFunction = (val) => typeof val === "function";
  var isString = (val) => typeof val === "string";
  var isSymbol = (val) => typeof val === "symbol";
  var isObject = (val) => val !== null && typeof val === "object";
  var isPromise = (val) => {
    return (isObject(val) || isFunction(val)) && isFunction(val.then) && isFunction(val.catch);
  };
  var objectToString = Object.prototype.toString;
  var toTypeString = (value) => objectToString.call(value);
  var toRawType = (value) => {
    return toTypeString(value).slice(8, -1);
  };
  var isPlainObject = (val) => toTypeString(val) === "[object Object]";
  var isIntegerKey = (key) => isString(key) && key !== "NaN" && key[0] !== "-" && "" + parseInt(key, 10) === key;
  var isReservedProp = /* @__PURE__ */ makeMap(
    // the leading comma is intentional so empty string "" is also included
    ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
  );
  var isBuiltInDirective = /* @__PURE__ */ makeMap(
    "bind,cloak,else-if,else,for,html,if,model,on,once,pre,show,slot,text,memo"
  );
  var STRING_CACHE_MAX_SIZE = 1e4;
  var cacheStringFunction = (fn3) => {
    let cache = /* @__PURE__ */ Object.create(null);
    let size = 0;
    return ((str) => {
      const hit = cache[str];
      if (hit !== void 0) return hit;
      if (++size > STRING_CACHE_MAX_SIZE) {
        cache = /* @__PURE__ */ Object.create(null);
        size = 1;
      }
      return cache[str] = fn3(str);
    });
  };
  var camelizeRE = /-\w/g;
  var camelize = /* @__PURE__ */ cacheStringFunction((str) => {
    return str.replace(camelizeRE, (c3) => c3.slice(1).toUpperCase());
  });
  var hyphenateRE = /\B([A-Z])/g;
  var hyphenate = /* @__PURE__ */ cacheStringFunction(
    (str) => str.replace(hyphenateRE, "-$1").toLowerCase()
  );
  var capitalize = /* @__PURE__ */ cacheStringFunction((str) => {
    return str.charAt(0).toUpperCase() + str.slice(1);
  });
  var toHandlerKey = /* @__PURE__ */ cacheStringFunction((str) => {
    const s3 = str ? `on${capitalize(str)}` : ``;
    return s3;
  });
  var hasChanged = (value, oldValue) => !Object.is(value, oldValue);
  var invokeArrayFns = (fns, ...arg) => {
    for (let i3 = 0; i3 < fns.length; i3++) {
      fns[i3](...arg);
    }
  };
  var def = (obj, key, value, writable = false) => {
    Object.defineProperty(obj, key, {
      configurable: true,
      enumerable: false,
      writable,
      value
    });
  };
  var looseToNumber = (val) => {
    const n4 = parseFloat(val);
    return isNaN(n4) ? val : n4;
  };
  var _globalThis;
  var getGlobalThis = () => {
    return _globalThis || (_globalThis = typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : {});
  };
  function normalizeStyle(value) {
    if (isArray(value)) {
      const res = {};
      for (let i3 = 0; i3 < value.length; i3++) {
        const item = value[i3];
        const normalized = isString(item) ? parseStringStyle(item) : normalizeStyle(item);
        if (normalized) {
          for (const key in normalized) {
            res[key] = normalized[key];
          }
        }
      }
      return res;
    } else if (isString(value) || isObject(value)) {
      return value;
    }
  }
  var listDelimiterRE = /;(?![^(]*\))/g;
  var propertyDelimiterRE = /:([^]+)/;
  var styleCommentRE = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
  function parseStringStyle(cssText) {
    const ret = {};
    cssText.replace(styleCommentRE, (match) => match.startsWith("/*") ? "" : match).split(listDelimiterRE).forEach((item) => {
      if (item) {
        const tmp = item.split(propertyDelimiterRE);
        tmp.length > 1 && (ret[tmp[0].trim()] = tmp[1].trim());
      }
    });
    return ret;
  }
  function normalizeClass(value) {
    let res = "";
    if (isString(value)) {
      res = value;
    } else if (isArray(value)) {
      for (let i3 = 0; i3 < value.length; i3++) {
        const normalized = normalizeClass(value[i3]);
        if (normalized) {
          res += normalized + " ";
        }
      }
    } else if (isObject(value)) {
      for (const name in value) {
        if (value[name]) {
          res += name + " ";
        }
      }
    }
    return res.trim();
  }
  var HTML_TAGS = "html,body,base,head,link,meta,style,title,address,article,aside,footer,header,hgroup,h1,h2,h3,h4,h5,h6,nav,section,div,dd,dl,dt,figcaption,figure,picture,hr,img,li,main,ol,p,pre,ul,a,b,abbr,bdi,bdo,br,cite,code,data,dfn,em,i,kbd,mark,q,rp,rt,ruby,s,samp,small,span,strong,sub,sup,time,u,var,wbr,area,audio,map,track,video,embed,object,param,source,canvas,script,noscript,del,ins,caption,col,colgroup,table,thead,tbody,td,th,tr,button,datalist,fieldset,form,input,label,legend,meter,optgroup,option,output,progress,select,textarea,details,dialog,menu,summary,template,blockquote,iframe,tfoot";
  var SVG_TAGS = "svg,animate,animateMotion,animateTransform,circle,clipPath,color-profile,defs,desc,discard,ellipse,feBlend,feColorMatrix,feComponentTransfer,feComposite,feConvolveMatrix,feDiffuseLighting,feDisplacementMap,feDistantLight,feDropShadow,feFlood,feFuncA,feFuncB,feFuncG,feFuncR,feGaussianBlur,feImage,feMerge,feMergeNode,feMorphology,feOffset,fePointLight,feSpecularLighting,feSpotLight,feTile,feTurbulence,filter,foreignObject,g,hatch,hatchpath,image,line,linearGradient,marker,mask,mesh,meshgradient,meshpatch,meshrow,metadata,mpath,path,pattern,polygon,polyline,radialGradient,rect,set,solidcolor,stop,switch,symbol,text,textPath,title,tspan,unknown,use,view";
  var MATH_TAGS = "annotation,annotation-xml,maction,maligngroup,malignmark,math,menclose,merror,mfenced,mfrac,mfraction,mglyph,mi,mlabeledtr,mlongdiv,mmultiscripts,mn,mo,mover,mpadded,mphantom,mprescripts,mroot,mrow,ms,mscarries,mscarry,msgroup,msline,mspace,msqrt,msrow,mstack,mstyle,msub,msubsup,msup,mtable,mtd,mtext,mtr,munder,munderover,none,semantics";
  var isHTMLTag = /* @__PURE__ */ makeMap(HTML_TAGS);
  var isSVGTag = /* @__PURE__ */ makeMap(SVG_TAGS);
  var isMathMLTag = /* @__PURE__ */ makeMap(MATH_TAGS);
  var specialBooleanAttrs = `itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly`;
  var isSpecialBooleanAttr = /* @__PURE__ */ makeMap(specialBooleanAttrs);
  var isBooleanAttr = /* @__PURE__ */ makeMap(
    specialBooleanAttrs + `,async,autofocus,autoplay,controls,default,defer,disabled,inert,loop,open,required,reversed,scoped,seamless,checked,muted,multiple,selected,webkitdirectory`
  );
  function includeBooleanAttr(value) {
    return !!value || value === "";
  }
  function looseCompareArrays(a5, b2, seen) {
    if (a5.length !== b2.length) return false;
    let equal = true;
    for (let i3 = 0; equal && i3 < a5.length; i3++) {
      equal = looseEqual(a5[i3], b2[i3], seen);
    }
    return equal;
  }
  function looseCompareCollections(a5, b2, seen) {
    if (a5.size !== b2.size) return false;
    const candidates = Array.from(b2);
    const matched = new Uint8Array(candidates.length);
    for (const item of a5) {
      let index = -1;
      for (let i3 = 0; i3 < candidates.length; i3++) {
        if (!matched[i3] && looseEqual(item, candidates[i3], seen)) {
          index = i3;
          break;
        }
      }
      if (index < 0) return false;
      matched[index] = 1;
    }
    return true;
  }
  function looseCompareObjects(a5, b2, seen) {
    let aValidType = isMap(a5);
    let bValidType = isMap(b2);
    if (aValidType || bValidType) {
      return aValidType && bValidType ? looseCompareCollections(a5, b2, seen) : false;
    }
    aValidType = isSet(a5);
    bValidType = isSet(b2);
    if (aValidType || bValidType) {
      return aValidType && bValidType ? looseCompareCollections(a5, b2, seen) : false;
    }
    const aKeysCount = Object.keys(a5).length;
    const bKeysCount = Object.keys(b2).length;
    if (aKeysCount !== bKeysCount) {
      return false;
    }
    for (const key in a5) {
      const aHasKey = hasOwn(a5, key);
      const bHasKey = hasOwn(b2, key);
      if (aHasKey && !bHasKey || !aHasKey && bHasKey || !looseEqual(a5[key], b2[key], seen)) {
        return false;
      }
    }
    return toComparableString(a5) === toComparableString(b2);
  }
  function looseCompareNested(a5, b2, seen, compare) {
    if (!seen) {
      seen = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
    }
    const [seenA, seenB] = seen;
    if (seenA.has(a5) || seenB.has(b2)) {
      return seenA.get(a5) === b2 && seenB.get(b2) === a5;
    }
    seenA.set(a5, b2);
    seenB.set(b2, a5);
    const equal = compare(a5, b2, seen);
    seenA.delete(a5);
    seenB.delete(b2);
    return equal;
  }
  function looseEqual(a5, b2, seen) {
    if (a5 === b2) return true;
    let aValidType = isDate(a5);
    let bValidType = isDate(b2);
    if (aValidType || bValidType) {
      return aValidType && bValidType ? a5.getTime() === b2.getTime() : false;
    }
    aValidType = isSymbol(a5);
    bValidType = isSymbol(b2);
    if (aValidType || bValidType) {
      return a5 === b2;
    }
    aValidType = isArray(a5);
    bValidType = isArray(b2);
    if (aValidType || bValidType) {
      return aValidType && bValidType ? looseCompareNested(a5, b2, seen, looseCompareArrays) : false;
    }
    aValidType = isObject(a5);
    bValidType = isObject(b2);
    if (aValidType || bValidType) {
      if (!aValidType || !bValidType) {
        return false;
      }
      return looseCompareNested(a5, b2, seen, looseCompareObjects);
    }
    return String(a5) === String(b2);
  }
  function looseIndexOf(arr, val) {
    return arr.findIndex((item) => looseEqual(item, val));
  }
  function toComparableString(value) {
    return Object.getPrototypeOf(value) === null && value[Symbol.toPrimitive] == null && typeof value.toString !== "function" && typeof value.valueOf !== "function" ? toTypeString(value) : String(value);
  }
  var isRef = (val) => {
    return !!(val && val["__v_isRef"] === true);
  };
  var toDisplayString = (val) => {
    return isString(val) ? val : val == null ? "" : isArray(val) || isObject(val) && (val.toString === objectToString || !isFunction(val.toString)) ? isRef(val) ? toDisplayString(val.value) : JSON.stringify(val, replacer, 2) : String(val);
  };
  var replacer = (_key, val) => {
    if (isRef(val)) {
      return replacer(_key, val.value);
    } else if (isMap(val)) {
      return {
        [`Map(${val.size})`]: [...val.entries()].reduce(
          (entries, [key, val2], i3) => {
            entries[stringifySymbol(key, i3) + " =>"] = val2;
            return entries;
          },
          {}
        )
      };
    } else if (isSet(val)) {
      return {
        [`Set(${val.size})`]: [...val.values()].map((v2) => stringifySymbol(v2))
      };
    } else if (isSymbol(val)) {
      return stringifySymbol(val);
    } else if (isObject(val) && !isArray(val) && !isPlainObject(val)) {
      return String(val);
    }
    return val;
  };
  var stringifySymbol = (v2, i3 = "") => {
    var _a;
    return (
      // Symbol.description in es2019+ so we need to cast here to pass
      // the lib: es2016 check
      isSymbol(v2) ? `Symbol(${(_a = v2.description) != null ? _a : i3})` : v2
    );
  };

  // node_modules/.pnpm/@vue+reactivity@3.5.47/node_modules/@vue/reactivity/dist/reactivity.esm-bundler.js
  function warn(msg, ...args) {
    console.warn(`[Vue warn] ${msg}`, ...args);
  }
  var activeEffectScope;
  var EffectScope = class {
    // TODO isolatedDeclarations "__v_skip"
    constructor(detached = false) {
      this.detached = detached;
      this._active = true;
      this._on = 0;
      this.effects = [];
      this.cleanups = [];
      this._isPaused = false;
      this._warnOnRun = true;
      this.__v_skip = true;
      if (!detached && activeEffectScope) {
        if (activeEffectScope.active) {
          this.parent = activeEffectScope;
          this.index = (activeEffectScope.scopes || (activeEffectScope.scopes = [])).push(
            this
          ) - 1;
        } else {
          this._active = false;
          this._warnOnRun = false;
        }
      }
    }
    get active() {
      return this._active;
    }
    pause() {
      if (this._active) {
        this._isPaused = true;
        let i3, l3;
        if (this.scopes) {
          const scopes = this.scopes.slice();
          for (i3 = 0, l3 = scopes.length; i3 < l3; i3++) {
            scopes[i3].pause();
          }
        }
        for (i3 = 0, l3 = this.effects.length; i3 < l3; i3++) {
          this.effects[i3].pause();
        }
      }
    }
    /**
     * Resumes the effect scope, including all child scopes and effects.
     */
    resume() {
      if (this._active) {
        if (this._isPaused) {
          this._isPaused = false;
          let i3, l3;
          if (this.scopes) {
            const scopes = this.scopes.slice();
            for (i3 = 0, l3 = scopes.length; i3 < l3; i3++) {
              scopes[i3].resume();
            }
          }
          const effects = this.effects.slice();
          for (i3 = 0, l3 = effects.length; i3 < l3; i3++) {
            effects[i3].resume();
          }
        }
      }
    }
    run(fn3) {
      if (this._active) {
        const currentEffectScope = activeEffectScope;
        try {
          activeEffectScope = this;
          return fn3();
        } finally {
          activeEffectScope = currentEffectScope;
        }
      } else if (this._warnOnRun) {
        warn(`cannot run an inactive effect scope.`);
      }
    }
    /**
     * This should only be called on non-detached scopes
     * @internal
     */
    on() {
      if (++this._on === 1) {
        this.prevScope = activeEffectScope;
        activeEffectScope = this;
      }
    }
    /**
     * This should only be called on non-detached scopes
     * @internal
     */
    off() {
      if (this._on > 0 && --this._on === 0) {
        if (activeEffectScope === this) {
          activeEffectScope = this.prevScope;
        } else {
          let current = activeEffectScope;
          while (current) {
            if (current.prevScope === this) {
              current.prevScope = this.prevScope;
              break;
            }
            current = current.prevScope;
          }
        }
        this.prevScope = void 0;
      }
    }
    stop(fromParent) {
      if (this._active) {
        this._active = false;
        let i3, l3;
        for (i3 = 0, l3 = this.effects.length; i3 < l3; i3++) {
          this.effects[i3].stop();
        }
        this.effects.length = 0;
        for (i3 = 0, l3 = this.cleanups.length; i3 < l3; i3++) {
          this.cleanups[i3]();
        }
        this.cleanups.length = 0;
        if (this.scopes) {
          const scopes = this.scopes.slice();
          for (i3 = 0, l3 = scopes.length; i3 < l3; i3++) {
            scopes[i3].stop(true);
          }
          this.scopes.length = 0;
        }
        if (!this.detached && this.parent && !fromParent) {
          const last = this.parent.scopes.pop();
          if (last && last !== this) {
            this.parent.scopes[this.index] = last;
            last.index = this.index;
          }
        }
        this.parent = void 0;
      }
    }
  };
  function getCurrentScope() {
    return activeEffectScope;
  }
  function onScopeDispose(fn3, failSilently = false) {
    if (activeEffectScope) {
      if (activeEffectScope.active) {
        activeEffectScope.cleanups.push(fn3);
      } else {
        fn3();
      }
    } else if (!failSilently) {
      warn(
        `onScopeDispose() is called when there is no active effect scope to be associated with.`
      );
    }
  }
  var activeSub;
  var pausedQueueEffects = /* @__PURE__ */ new WeakSet();
  var ReactiveEffect = class {
    constructor(fn3) {
      this.fn = fn3;
      this.deps = void 0;
      this.depsTail = void 0;
      this.flags = 1 | 4;
      this.next = void 0;
      this.cleanup = void 0;
      this.scheduler = void 0;
      if (activeEffectScope) {
        if (activeEffectScope.active) {
          activeEffectScope.effects.push(this);
        } else {
          this.flags &= -2;
        }
      }
    }
    pause() {
      this.flags |= 64;
    }
    resume() {
      if (this.flags & 64) {
        this.flags &= -65;
        if (pausedQueueEffects.has(this)) {
          pausedQueueEffects.delete(this);
          this.trigger();
        }
      }
    }
    /**
     * @internal
     */
    notify() {
      if (this.flags & 2 && !(this.flags & 32)) {
        return;
      }
      if (!(this.flags & 8)) {
        batch(this);
      }
    }
    run() {
      if (!(this.flags & 1)) {
        return this.fn();
      }
      this.flags |= 2;
      cleanupEffect(this);
      prepareDeps(this);
      const prevEffect = activeSub;
      const prevShouldTrack = shouldTrack;
      activeSub = this;
      shouldTrack = true;
      try {
        return this.fn();
      } finally {
        if (activeSub !== this) {
          warn(
            "Active effect was not restored correctly - this is likely a Vue internal bug."
          );
        }
        cleanupDeps(this);
        activeSub = prevEffect;
        shouldTrack = prevShouldTrack;
        this.flags &= -3;
      }
    }
    stop() {
      if (this.flags & 1) {
        for (let link = this.deps; link; link = link.nextDep) {
          removeSub(link);
        }
        this.deps = this.depsTail = void 0;
        cleanupEffect(this);
        this.onStop && this.onStop();
        this.flags &= -2;
      }
    }
    trigger() {
      if (this.flags & 64) {
        pausedQueueEffects.add(this);
      } else if (this.scheduler) {
        this.scheduler();
      } else {
        this.runIfDirty();
      }
    }
    /**
     * @internal
     */
    runIfDirty() {
      if (isDirty(this)) {
        this.run();
      }
    }
    get dirty() {
      return isDirty(this);
    }
  };
  var batchDepth = 0;
  var batchedSub;
  var batchedComputed;
  function batch(sub, isComputed = false) {
    sub.flags |= 8;
    if (isComputed) {
      sub.next = batchedComputed;
      batchedComputed = sub;
      return;
    }
    sub.next = batchedSub;
    batchedSub = sub;
  }
  function startBatch() {
    batchDepth++;
  }
  function endBatch() {
    if (--batchDepth > 0) {
      return;
    }
    if (batchedComputed) {
      let e4 = batchedComputed;
      batchedComputed = void 0;
      while (e4) {
        const next = e4.next;
        e4.next = void 0;
        e4.flags &= -9;
        e4 = next;
      }
    }
    let error;
    while (batchedSub) {
      let e4 = batchedSub;
      batchedSub = void 0;
      while (e4) {
        const next = e4.next;
        e4.next = void 0;
        e4.flags &= -9;
        if (e4.flags & 1) {
          try {
            ;
            e4.trigger();
          } catch (err) {
            if (!error) error = err;
          }
        }
        e4 = next;
      }
    }
    if (error) throw error;
  }
  function prepareDeps(sub) {
    for (let link = sub.deps; link; link = link.nextDep) {
      link.version = -1;
      link.prevActiveLink = link.dep.activeLink;
      link.dep.activeLink = link;
    }
  }
  function cleanupDeps(sub) {
    let head;
    let tail = sub.depsTail;
    let link = tail;
    while (link) {
      const prev = link.prevDep;
      if (link.version === -1) {
        if (link === tail) tail = prev;
        removeSub(link);
        removeDep(link);
      } else {
        head = link;
      }
      link.dep.activeLink = link.prevActiveLink;
      link.prevActiveLink = void 0;
      link = prev;
    }
    sub.deps = head;
    sub.depsTail = tail;
  }
  function isDirty(sub) {
    for (let link = sub.deps; link; link = link.nextDep) {
      if (link.dep.version !== link.version || link.dep.computed && (refreshComputed(link.dep.computed) || link.dep.version !== link.version)) {
        return true;
      }
    }
    if (sub._dirty) {
      return true;
    }
    return false;
  }
  function refreshComputed(computed3) {
    if (computed3.flags & 4 && !(computed3.flags & 16)) {
      return;
    }
    computed3.flags &= -17;
    if (computed3.globalVersion === globalVersion) {
      return;
    }
    computed3.globalVersion = globalVersion;
    if (!computed3.isSSR && computed3.flags & 128 && (!computed3.deps && !computed3._dirty || !isDirty(computed3))) {
      return;
    }
    computed3.flags |= 2;
    const dep = computed3.dep;
    const prevSub = activeSub;
    const prevShouldTrack = shouldTrack;
    activeSub = computed3;
    shouldTrack = true;
    try {
      prepareDeps(computed3);
      const value = computed3.fn(computed3._value);
      if (dep.version === 0 || hasChanged(value, computed3._value)) {
        computed3.flags |= 128;
        computed3._value = value;
        dep.version++;
      }
    } catch (err) {
      dep.version++;
      throw err;
    } finally {
      activeSub = prevSub;
      shouldTrack = prevShouldTrack;
      cleanupDeps(computed3);
      computed3.flags &= -3;
    }
  }
  function removeSub(link, soft = false) {
    const { dep, prevSub, nextSub } = link;
    if (prevSub) {
      prevSub.nextSub = nextSub;
      link.prevSub = void 0;
    }
    if (nextSub) {
      nextSub.prevSub = prevSub;
      link.nextSub = void 0;
    }
    if (dep.subsHead === link) {
      dep.subsHead = nextSub;
    }
    if (dep.subs === link) {
      dep.subs = prevSub;
      if (!prevSub && dep.computed) {
        dep.computed.flags &= -5;
        for (let l3 = dep.computed.deps; l3; l3 = l3.nextDep) {
          removeSub(l3, true);
        }
      }
    }
    if (!soft && !--dep.sc && dep.map) {
      dep.map.delete(dep.key);
    }
  }
  function removeDep(link) {
    const { prevDep, nextDep } = link;
    if (prevDep) {
      prevDep.nextDep = nextDep;
      link.prevDep = void 0;
    }
    if (nextDep) {
      nextDep.prevDep = prevDep;
      link.nextDep = void 0;
    }
  }
  var shouldTrack = true;
  var trackStack = [];
  function pauseTracking() {
    trackStack.push(shouldTrack);
    shouldTrack = false;
  }
  function resetTracking() {
    const last = trackStack.pop();
    shouldTrack = last === void 0 ? true : last;
  }
  function cleanupEffect(e4) {
    const { cleanup } = e4;
    e4.cleanup = void 0;
    if (cleanup) {
      const prevSub = activeSub;
      activeSub = void 0;
      try {
        cleanup();
      } finally {
        activeSub = prevSub;
      }
    }
  }
  var globalVersion = 0;
  var Link = class {
    constructor(sub, dep) {
      this.sub = sub;
      this.dep = dep;
      this.version = dep.version;
      this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
    }
  };
  var Dep = class {
    // TODO isolatedDeclarations "__v_skip"
    constructor(computed3) {
      this.computed = computed3;
      this.version = 0;
      this.activeLink = void 0;
      this.subs = void 0;
      this.map = void 0;
      this.key = void 0;
      this.sc = 0;
      this.__v_skip = true;
      if (true) {
        this.subsHead = void 0;
      }
    }
    track(debugInfo) {
      if (!activeSub || !shouldTrack || activeSub === this.computed) {
        return;
      }
      let link = this.activeLink;
      if (link === void 0 || link.sub !== activeSub) {
        link = this.activeLink = new Link(activeSub, this);
        if (!activeSub.deps) {
          activeSub.deps = activeSub.depsTail = link;
        } else {
          link.prevDep = activeSub.depsTail;
          activeSub.depsTail.nextDep = link;
          activeSub.depsTail = link;
        }
        addSub(link);
      } else if (link.version === -1) {
        link.version = this.version;
        if (link.nextDep) {
          const next = link.nextDep;
          next.prevDep = link.prevDep;
          if (link.prevDep) {
            link.prevDep.nextDep = next;
          }
          link.prevDep = activeSub.depsTail;
          link.nextDep = void 0;
          activeSub.depsTail.nextDep = link;
          activeSub.depsTail = link;
          if (activeSub.deps === link) {
            activeSub.deps = next;
          }
        }
      }
      if (activeSub.onTrack) {
        activeSub.onTrack(
          extend(
            {
              effect: activeSub
            },
            debugInfo
          )
        );
      }
      return link;
    }
    trigger(debugInfo) {
      this.version++;
      globalVersion++;
      this.notify(debugInfo);
    }
    notify(debugInfo) {
      startBatch();
      try {
        if (true) {
          for (let head = this.subsHead; head; head = head.nextSub) {
            if (head.sub.onTrigger && !(head.sub.flags & 8)) {
              head.sub.onTrigger(
                extend(
                  {
                    effect: head.sub
                  },
                  debugInfo
                )
              );
            }
          }
        }
        for (let link = this.subs; link; link = link.prevSub) {
          if (link.sub.notify()) {
            ;
            link.sub.dep.notify();
          }
        }
      } finally {
        endBatch();
      }
    }
  };
  function addSub(link) {
    link.dep.sc++;
    if (link.sub.flags & 4) {
      const computed3 = link.dep.computed;
      if (computed3 && !link.dep.subs) {
        computed3.flags |= 4 | 16;
        for (let l3 = computed3.deps; l3; l3 = l3.nextDep) {
          addSub(l3);
        }
      }
      const currentTail = link.dep.subs;
      if (currentTail !== link) {
        link.prevSub = currentTail;
        if (currentTail) currentTail.nextSub = link;
      }
      if (link.dep.subsHead === void 0) {
        link.dep.subsHead = link;
      }
      link.dep.subs = link;
    }
  }
  var targetMap = /* @__PURE__ */ new WeakMap();
  var ITERATE_KEY = /* @__PURE__ */ Symbol(
    true ? "Object iterate" : ""
  );
  var MAP_KEY_ITERATE_KEY = /* @__PURE__ */ Symbol(
    true ? "Map keys iterate" : ""
  );
  var ARRAY_ITERATE_KEY = /* @__PURE__ */ Symbol(
    true ? "Array iterate" : ""
  );
  function track(target, type, key) {
    if (shouldTrack && activeSub) {
      let depsMap = targetMap.get(target);
      if (!depsMap) {
        targetMap.set(target, depsMap = /* @__PURE__ */ new Map());
      }
      let dep = depsMap.get(key);
      if (!dep) {
        depsMap.set(key, dep = new Dep());
        dep.map = depsMap;
        dep.key = key;
      }
      if (true) {
        dep.track({
          target,
          type,
          key
        });
      } else {
        dep.track();
      }
    }
  }
  function trigger(target, type, key, newValue, oldValue, oldTarget) {
    const depsMap = targetMap.get(target);
    if (!depsMap) {
      globalVersion++;
      return;
    }
    const run = (dep) => {
      if (dep) {
        if (true) {
          dep.trigger({
            target,
            type,
            key,
            newValue,
            oldValue,
            oldTarget
          });
        } else {
          dep.trigger();
        }
      }
    };
    startBatch();
    if (type === "clear") {
      depsMap.forEach(run);
    } else {
      const targetIsArray = isArray(target);
      const isArrayIndex = targetIsArray && isIntegerKey(key);
      if (targetIsArray && key === "length") {
        const newLength = Number(newValue);
        depsMap.forEach((dep, key2) => {
          if (key2 === "length" || key2 === ARRAY_ITERATE_KEY || !isSymbol(key2) && key2 >= newLength) {
            run(dep);
          }
        });
      } else {
        if (key !== void 0 || depsMap.has(void 0)) {
          run(depsMap.get(key));
        }
        if (isArrayIndex) {
          run(depsMap.get(ARRAY_ITERATE_KEY));
        }
        switch (type) {
          case "add":
            if (!targetIsArray) {
              run(depsMap.get(ITERATE_KEY));
              if (isMap(target)) {
                run(depsMap.get(MAP_KEY_ITERATE_KEY));
              }
            } else if (isArrayIndex) {
              run(depsMap.get("length"));
            }
            break;
          case "delete":
            if (!targetIsArray) {
              run(depsMap.get(ITERATE_KEY));
              if (isMap(target)) {
                run(depsMap.get(MAP_KEY_ITERATE_KEY));
              }
            }
            break;
          case "set":
            if (isMap(target)) {
              run(depsMap.get(ITERATE_KEY));
            }
            break;
        }
      }
    }
    endBatch();
  }
  function getDepFromReactive(object, key) {
    const depMap = targetMap.get(object);
    return depMap && depMap.get(key);
  }
  function reactiveReadArray(array) {
    const raw = /* @__PURE__ */ toRaw(array);
    if (raw === array) return raw;
    track(raw, "iterate", ARRAY_ITERATE_KEY);
    if (/* @__PURE__ */ isShallow(array)) return raw;
    if (!/* @__PURE__ */ isReadonly(array)) return raw.map(toReactive);
    return /* @__PURE__ */ isReactive(array) ? raw.map((item) => toReadonly(toReactive(item))) : raw.map(toReadonly);
  }
  function shallowReadArray(arr) {
    track(arr = /* @__PURE__ */ toRaw(arr), "iterate", ARRAY_ITERATE_KEY);
    return arr;
  }
  var toReadonlyReactive = (item) => toReadonly(toReactive(item));
  function getWrapper(target) {
    if (/* @__PURE__ */ isReadonly(target)) {
      return /* @__PURE__ */ isReactive(target) ? toReadonlyReactive : toReadonly;
    }
    return toReactive;
  }
  var arrayInstrumentations = {
    __proto__: null,
    [Symbol.iterator]() {
      return iterator(this, Symbol.iterator, getWrapper(this));
    },
    concat(...args) {
      return reactiveReadArray(this).concat(
        ...args.map((x2) => isArray(x2) ? reactiveReadArray(x2) : x2)
      );
    },
    entries() {
      const wrap = getWrapper(this);
      return iterator(this, "entries", (value) => {
        value[1] = wrap(value[1]);
        return value;
      });
    },
    every(fn3, thisArg) {
      return apply(this, "every", fn3, thisArg, void 0, arguments);
    },
    filter(fn3, thisArg) {
      return apply(
        this,
        "filter",
        fn3,
        thisArg,
        (v2) => v2.map(getWrapper(this)),
        arguments
      );
    },
    find(fn3, thisArg) {
      return apply(
        this,
        "find",
        fn3,
        thisArg,
        // only the found item is wrapped, so read the flags only then
        (item) => getWrapper(this)(item),
        arguments
      );
    },
    findIndex(fn3, thisArg) {
      return apply(this, "findIndex", fn3, thisArg, void 0, arguments);
    },
    findLast(fn3, thisArg) {
      return apply(
        this,
        "findLast",
        fn3,
        thisArg,
        // only the found item is wrapped, so read the flags only then
        (item) => getWrapper(this)(item),
        arguments
      );
    },
    findLastIndex(fn3, thisArg) {
      return apply(this, "findLastIndex", fn3, thisArg, void 0, arguments);
    },
    // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
    forEach(fn3, thisArg) {
      return apply(this, "forEach", fn3, thisArg, void 0, arguments);
    },
    includes(...args) {
      return searchProxy(this, "includes", args);
    },
    indexOf(...args) {
      return searchProxy(this, "indexOf", args);
    },
    join(separator) {
      return reactiveReadArray(this).join(separator);
    },
    // keys() iterator only reads `length`, no optimization required
    lastIndexOf(...args) {
      return searchProxy(this, "lastIndexOf", args);
    },
    map(fn3, thisArg) {
      return apply(this, "map", fn3, thisArg, void 0, arguments);
    },
    pop() {
      return noTracking(this, "pop");
    },
    push(...args) {
      return noTracking(this, "push", args);
    },
    reduce(fn3, ...args) {
      return reduce(this, "reduce", fn3, args);
    },
    reduceRight(fn3, ...args) {
      return reduce(this, "reduceRight", fn3, args);
    },
    shift() {
      return noTracking(this, "shift");
    },
    // slice could use ARRAY_ITERATE but also seems to beg for range tracking
    some(fn3, thisArg) {
      return apply(this, "some", fn3, thisArg, void 0, arguments);
    },
    splice(...args) {
      return noTracking(this, "splice", args);
    },
    toReversed() {
      return reactiveReadArray(this).toReversed();
    },
    toSorted(comparer) {
      return reactiveReadArray(this).toSorted(comparer);
    },
    toSpliced(...args) {
      return reactiveReadArray(this).toSpliced(...args);
    },
    unshift(...args) {
      return noTracking(this, "unshift", args);
    },
    values() {
      return iterator(this, "values", getWrapper(this));
    }
  };
  function iterator(self2, method, wrapValue) {
    const arr = shallowReadArray(self2);
    const methodFn = arr[method];
    const iter = methodFn.call(arr);
    if (arr !== self2 && !/* @__PURE__ */ isShallow(self2)) {
      if (iter[Symbol.toStringTag] === "Array Iterator") {
        const wrapped = Object.create(Object.getPrototypeOf(iter));
        wrapped.next = () => wrapResult(iter.next(), wrapValue);
        if (methodFn !== arrayProto[method]) {
          Object.defineProperties(wrapped, {
            return: {
              get() {
                const fn3 = iter.return;
                return typeof fn3 === "function" ? fn3.bind(iter) : fn3;
              }
            },
            throw: {
              get() {
                const fn3 = iter.throw;
                return typeof fn3 === "function" ? fn3.bind(iter) : fn3;
              }
            }
          });
        }
        return wrapped;
      }
      iter._next = iter.next;
      iter.next = () => wrapResult(iter._next(), wrapValue);
    }
    return iter;
  }
  function wrapResult(result, wrapValue) {
    if (!result.done) {
      result.value = wrapValue(result.value);
    }
    return result;
  }
  var arrayProto = Array.prototype;
  function apply(self2, method, fn3, thisArg, wrappedRetFn, args) {
    const arr = shallowReadArray(self2);
    const needsWrap = arr !== self2 && !/* @__PURE__ */ isShallow(self2);
    const methodFn = arr[method];
    if (methodFn !== arrayProto[method]) {
      const result2 = methodFn.apply(self2, args);
      return needsWrap ? toReactive(result2) : result2;
    }
    let wrappedFn = fn3;
    if (arr !== self2) {
      if (needsWrap) {
        const wrap = getWrapper(self2);
        wrappedFn = function(item, index) {
          return fn3.call(this, wrap(item), index, self2);
        };
      } else if (fn3.length > 2) {
        wrappedFn = function(item, index) {
          return fn3.call(this, item, index, self2);
        };
      }
    }
    const result = methodFn.call(arr, wrappedFn, thisArg);
    return needsWrap && wrappedRetFn ? wrappedRetFn(result) : result;
  }
  function reduce(self2, method, fn3, args) {
    const arr = shallowReadArray(self2);
    const needsWrap = arr !== self2 && !/* @__PURE__ */ isShallow(self2);
    let wrappedFn = fn3;
    let wrapInitialAccumulator = false;
    if (arr !== self2) {
      if (needsWrap) {
        const wrap = getWrapper(self2);
        wrapInitialAccumulator = args.length === 0;
        wrappedFn = function(acc, item, index) {
          if (wrapInitialAccumulator) {
            wrapInitialAccumulator = false;
            acc = wrap(acc);
          }
          return fn3.call(this, acc, wrap(item), index, self2);
        };
      } else if (fn3.length > 3) {
        wrappedFn = function(acc, item, index) {
          return fn3.call(this, acc, item, index, self2);
        };
      }
    }
    const result = arr[method](wrappedFn, ...args);
    return wrapInitialAccumulator ? getWrapper(self2)(result) : result;
  }
  function searchProxy(self2, method, args) {
    const arr = /* @__PURE__ */ toRaw(self2);
    track(arr, "iterate", ARRAY_ITERATE_KEY);
    const res = arr[method](...args);
    if ((res === -1 || res === false) && /* @__PURE__ */ isProxy(args[0])) {
      args[0] = /* @__PURE__ */ toRaw(args[0]);
      return arr[method](...args);
    }
    return res;
  }
  function noTracking(self2, method, args = []) {
    pauseTracking();
    startBatch();
    const res = (/* @__PURE__ */ toRaw(self2))[method].apply(self2, args);
    endBatch();
    resetTracking();
    return res;
  }
  var isNonTrackableKeys = /* @__PURE__ */ makeMap(`__proto__,__v_isRef,__isVue`);
  var builtInSymbols = /* @__PURE__ */ new Set(
    /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((key) => key !== "arguments" && key !== "caller").map((key) => Symbol[key]).filter(isSymbol)
  );
  function hasOwnProperty2(key) {
    if (!isSymbol(key)) key = String(key);
    const obj = /* @__PURE__ */ toRaw(this);
    track(obj, "has", key);
    return obj.hasOwnProperty(key);
  }
  var BaseReactiveHandler = class {
    constructor(_isReadonly = false, _isShallow = false) {
      this._isReadonly = _isReadonly;
      this._isShallow = _isShallow;
    }
    get(target, key, receiver) {
      if (key === "__v_skip") return target["__v_skip"];
      const isReadonly2 = this._isReadonly, isShallow2 = this._isShallow;
      if (key === "__v_isReactive") {
        return !isReadonly2;
      } else if (key === "__v_isReadonly") {
        return isReadonly2;
      } else if (key === "__v_isShallow") {
        return isShallow2;
      } else if (key === "__v_raw") {
        if (receiver === (isReadonly2 ? isShallow2 ? shallowReadonlyMap : readonlyMap : isShallow2 ? shallowReactiveMap : reactiveMap).get(target) || // receiver is not the reactive proxy, but has the same prototype
        // this means the receiver is a user proxy of the reactive proxy
        Object.getPrototypeOf(target) === Object.getPrototypeOf(receiver)) {
          return target;
        }
        return;
      }
      const targetIsArray = isArray(target);
      if (!isReadonly2) {
        let fn3;
        if (targetIsArray && (fn3 = arrayInstrumentations[key])) {
          return fn3;
        }
        if (key === "hasOwnProperty") {
          return hasOwnProperty2;
        }
      }
      const res = Reflect.get(
        target,
        key,
        // if this is a proxy wrapping a ref, return methods using the raw ref
        // as receiver so that we don't have to call `toRaw` on the ref in all
        // its class methods
        /* @__PURE__ */ isRef2(target) ? target : receiver
      );
      if (isSymbol(key) ? builtInSymbols.has(key) : isNonTrackableKeys(key)) {
        return res;
      }
      if (!isReadonly2) {
        track(target, "get", key);
      }
      if (isShallow2) {
        return res;
      }
      if (/* @__PURE__ */ isRef2(res)) {
        const value = targetIsArray && isIntegerKey(key) ? res : res.value;
        return isReadonly2 && isObject(value) ? /* @__PURE__ */ readonly(value) : value;
      }
      if (isObject(res)) {
        return isReadonly2 ? /* @__PURE__ */ readonly(res) : /* @__PURE__ */ reactive(res);
      }
      return res;
    }
  };
  var MutableReactiveHandler = class extends BaseReactiveHandler {
    constructor(isShallow2 = false) {
      super(false, isShallow2);
    }
    set(target, key, value, receiver) {
      let oldValue = target[key];
      const isArrayWithIntegerKey = isArray(target) && isIntegerKey(key);
      if (!this._isShallow) {
        const isOldValueReadonly = /* @__PURE__ */ isReadonly(oldValue);
        if (!/* @__PURE__ */ isShallow(value) && !/* @__PURE__ */ isReadonly(value)) {
          oldValue = /* @__PURE__ */ toRaw(oldValue);
          value = /* @__PURE__ */ toRaw(value);
        }
        if (!isArrayWithIntegerKey && /* @__PURE__ */ isRef2(oldValue) && !/* @__PURE__ */ isRef2(value)) {
          if (isOldValueReadonly) {
            if (true) {
              warn(
                `Set operation on key "${String(key)}" failed: target is readonly.`,
                target[key]
              );
            }
            return true;
          } else {
            oldValue.value = value;
            return true;
          }
        }
      }
      const hadKey = isArrayWithIntegerKey ? Number(key) < target.length : hasOwn(target, key);
      const result = Reflect.set(
        target,
        key,
        value,
        /* @__PURE__ */ isRef2(target) ? target : receiver
      );
      if (target === /* @__PURE__ */ toRaw(receiver) && result) {
        if (!hadKey) {
          trigger(target, "add", key, value);
        } else if (hasChanged(value, oldValue)) {
          trigger(target, "set", key, value, oldValue);
        }
      }
      return result;
    }
    deleteProperty(target, key) {
      const hadKey = hasOwn(target, key);
      const oldValue = target[key];
      const result = Reflect.deleteProperty(target, key);
      if (result && hadKey) {
        trigger(target, "delete", key, void 0, oldValue);
      }
      return result;
    }
    has(target, key) {
      const result = Reflect.has(target, key);
      if (!isSymbol(key) || !builtInSymbols.has(key)) {
        track(target, "has", key);
      }
      return result;
    }
    ownKeys(target) {
      track(
        target,
        "iterate",
        isArray(target) ? "length" : ITERATE_KEY
      );
      return Reflect.ownKeys(target);
    }
  };
  var ReadonlyReactiveHandler = class extends BaseReactiveHandler {
    constructor(isShallow2 = false) {
      super(true, isShallow2);
    }
    set(target, key) {
      if (true) {
        warn(
          `Set operation on key "${String(key)}" failed: target is readonly.`,
          target
        );
      }
      return true;
    }
    deleteProperty(target, key) {
      if (true) {
        warn(
          `Delete operation on key "${String(key)}" failed: target is readonly.`,
          target
        );
      }
      return true;
    }
  };
  var mutableHandlers = /* @__PURE__ */ new MutableReactiveHandler();
  var readonlyHandlers = /* @__PURE__ */ new ReadonlyReactiveHandler();
  var shallowReactiveHandlers = /* @__PURE__ */ new MutableReactiveHandler(true);
  var shallowReadonlyHandlers = /* @__PURE__ */ new ReadonlyReactiveHandler(true);
  var toShallow = (value) => value;
  var getProto = (v2) => Reflect.getPrototypeOf(v2);
  function createIterableMethod(method, isReadonly2, isShallow2) {
    return function(...args) {
      const target = this["__v_raw"];
      const rawTarget = /* @__PURE__ */ toRaw(target);
      const targetIsMap = isMap(rawTarget);
      const isPair = method === "entries" || method === Symbol.iterator && targetIsMap;
      const isKeyOnly = method === "keys" && targetIsMap;
      const innerIterator = target[method](...args);
      const wrap = isShallow2 ? toShallow : isReadonly2 ? toReadonly : toReactive;
      !isReadonly2 && track(
        rawTarget,
        "iterate",
        isKeyOnly ? MAP_KEY_ITERATE_KEY : ITERATE_KEY
      );
      return extend(
        // inheriting all iterator properties
        Object.create(innerIterator),
        {
          // iterator protocol
          next() {
            const { value, done } = innerIterator.next();
            return done ? { value, done } : {
              value: isPair ? [wrap(value[0]), wrap(value[1])] : wrap(value),
              done
            };
          }
        }
      );
    };
  }
  function createReadonlyMethod(type) {
    return function(...args) {
      if (true) {
        const key = args[0] ? `on key "${args[0]}" ` : ``;
        warn(
          `${capitalize(type)} operation ${key}failed: target is readonly.`,
          /* @__PURE__ */ toRaw(this)
        );
      }
      return type === "delete" ? false : type === "clear" ? void 0 : this;
    };
  }
  function createInstrumentations(readonly2, shallow) {
    const instrumentations = {
      get(key) {
        const target = this["__v_raw"];
        const rawTarget = /* @__PURE__ */ toRaw(target);
        const rawKey = /* @__PURE__ */ toRaw(key);
        if (!readonly2) {
          if (hasChanged(key, rawKey)) {
            track(rawTarget, "get", key);
          }
          track(rawTarget, "get", rawKey);
        }
        const { has } = getProto(rawTarget);
        const wrap = shallow ? toShallow : readonly2 ? toReadonly : toReactive;
        if (has.call(rawTarget, key)) {
          return wrap(target.get(key));
        } else if (has.call(rawTarget, rawKey)) {
          return wrap(target.get(rawKey));
        } else if (target !== rawTarget) {
          target.get(key);
        }
      },
      get size() {
        const target = this["__v_raw"];
        !readonly2 && track(/* @__PURE__ */ toRaw(target), "iterate", ITERATE_KEY);
        return target.size;
      },
      has(key) {
        const target = this["__v_raw"];
        const rawTarget = /* @__PURE__ */ toRaw(target);
        const rawKey = /* @__PURE__ */ toRaw(key);
        if (!readonly2) {
          if (hasChanged(key, rawKey)) {
            track(rawTarget, "has", key);
          }
          track(rawTarget, "has", rawKey);
        }
        return key === rawKey ? target.has(key) : target.has(key) || target.has(rawKey);
      },
      forEach(callback, thisArg) {
        const observed = this;
        const target = observed["__v_raw"];
        const rawTarget = /* @__PURE__ */ toRaw(target);
        const wrap = shallow ? toShallow : readonly2 ? toReadonly : toReactive;
        !readonly2 && track(rawTarget, "iterate", ITERATE_KEY);
        return target.forEach((value, key) => {
          return callback.call(thisArg, wrap(value), wrap(key), observed);
        });
      }
    };
    extend(
      instrumentations,
      readonly2 ? {
        add: createReadonlyMethod("add"),
        set: createReadonlyMethod("set"),
        delete: createReadonlyMethod("delete"),
        clear: createReadonlyMethod("clear")
      } : {
        add(value) {
          const target = /* @__PURE__ */ toRaw(this);
          const proto = getProto(target);
          const rawValue = /* @__PURE__ */ toRaw(value);
          const valueToAdd = !shallow && !/* @__PURE__ */ isShallow(value) && !/* @__PURE__ */ isReadonly(value) ? rawValue : value;
          const hadKey = proto.has.call(target, valueToAdd) || hasChanged(value, valueToAdd) && proto.has.call(target, value) || hasChanged(rawValue, valueToAdd) && proto.has.call(target, rawValue);
          if (!hadKey) {
            target.add(valueToAdd);
            trigger(target, "add", valueToAdd, valueToAdd);
          }
          return this;
        },
        set(key, value) {
          if (!shallow && !/* @__PURE__ */ isShallow(value) && !/* @__PURE__ */ isReadonly(value)) {
            value = /* @__PURE__ */ toRaw(value);
          }
          const target = /* @__PURE__ */ toRaw(this);
          const { has, get } = getProto(target);
          let hadKey = has.call(target, key);
          if (!hadKey) {
            key = /* @__PURE__ */ toRaw(key);
            hadKey = has.call(target, key);
          } else if (true) {
            checkIdentityKeys(target, has, key);
          }
          const oldValue = get.call(target, key);
          target.set(key, value);
          if (!hadKey) {
            trigger(target, "add", key, value);
          } else if (hasChanged(value, oldValue)) {
            trigger(target, "set", key, value, oldValue);
          }
          return this;
        },
        delete(key) {
          const target = /* @__PURE__ */ toRaw(this);
          const { has, get } = getProto(target);
          let hadKey = has.call(target, key);
          if (!hadKey) {
            key = /* @__PURE__ */ toRaw(key);
            hadKey = has.call(target, key);
          } else if (true) {
            checkIdentityKeys(target, has, key);
          }
          const oldValue = get ? get.call(target, key) : void 0;
          const result = target.delete(key);
          if (hadKey) {
            trigger(target, "delete", key, void 0, oldValue);
          }
          return result;
        },
        clear() {
          const target = /* @__PURE__ */ toRaw(this);
          const hadItems = target.size !== 0;
          const oldTarget = true ? isMap(target) ? new Map(target) : new Set(target) : void 0;
          const result = target.clear();
          if (hadItems) {
            trigger(
              target,
              "clear",
              void 0,
              void 0,
              oldTarget
            );
          }
          return result;
        }
      }
    );
    const iteratorMethods = [
      "keys",
      "values",
      "entries",
      Symbol.iterator
    ];
    iteratorMethods.forEach((method) => {
      instrumentations[method] = createIterableMethod(method, readonly2, shallow);
    });
    return instrumentations;
  }
  function createInstrumentationGetter(isReadonly2, shallow) {
    const instrumentations = createInstrumentations(isReadonly2, shallow);
    return (target, key, receiver) => {
      if (key === "__v_isReactive") {
        return !isReadonly2;
      } else if (key === "__v_isReadonly") {
        return isReadonly2;
      } else if (key === "__v_isShallow") {
        return shallow;
      } else if (key === "__v_raw") {
        return target;
      }
      return Reflect.get(
        hasOwn(instrumentations, key) && key in target ? instrumentations : target,
        key,
        receiver
      );
    };
  }
  var mutableCollectionHandlers = {
    get: /* @__PURE__ */ createInstrumentationGetter(false, false)
  };
  var shallowCollectionHandlers = {
    get: /* @__PURE__ */ createInstrumentationGetter(false, true)
  };
  var readonlyCollectionHandlers = {
    get: /* @__PURE__ */ createInstrumentationGetter(true, false)
  };
  var shallowReadonlyCollectionHandlers = {
    get: /* @__PURE__ */ createInstrumentationGetter(true, true)
  };
  function checkIdentityKeys(target, has, key) {
    const rawKey = /* @__PURE__ */ toRaw(key);
    if (rawKey !== key && has.call(target, rawKey)) {
      const type = toRawType(target);
      warn(
        `Reactive ${type} contains both the raw and reactive versions of the same object${type === `Map` ? ` as keys` : ``}, which can lead to inconsistencies. Avoid differentiating between the raw and reactive versions of an object and only use the reactive version if possible.`
      );
    }
  }
  var reactiveMap = /* @__PURE__ */ new WeakMap();
  var shallowReactiveMap = /* @__PURE__ */ new WeakMap();
  var readonlyMap = /* @__PURE__ */ new WeakMap();
  var shallowReadonlyMap = /* @__PURE__ */ new WeakMap();
  function targetTypeMap(rawType) {
    switch (rawType) {
      case "Object":
      case "Array":
        return 1;
      case "Map":
      case "Set":
      case "WeakMap":
      case "WeakSet":
        return 2;
      default:
        return 0;
    }
  }
  // @__NO_SIDE_EFFECTS__
  function reactive(target) {
    if (/* @__PURE__ */ isReadonly(target)) {
      return target;
    }
    return createReactiveObject(
      target,
      false,
      mutableHandlers,
      mutableCollectionHandlers,
      reactiveMap
    );
  }
  // @__NO_SIDE_EFFECTS__
  function shallowReactive(target) {
    return createReactiveObject(
      target,
      false,
      shallowReactiveHandlers,
      shallowCollectionHandlers,
      shallowReactiveMap
    );
  }
  // @__NO_SIDE_EFFECTS__
  function readonly(target) {
    return createReactiveObject(
      target,
      true,
      readonlyHandlers,
      readonlyCollectionHandlers,
      readonlyMap
    );
  }
  // @__NO_SIDE_EFFECTS__
  function shallowReadonly(target) {
    return createReactiveObject(
      target,
      true,
      shallowReadonlyHandlers,
      shallowReadonlyCollectionHandlers,
      shallowReadonlyMap
    );
  }
  function createReactiveObject(target, isReadonly2, baseHandlers, collectionHandlers, proxyMap) {
    if (!isObject(target)) {
      if (true) {
        warn(
          `value cannot be made ${isReadonly2 ? "readonly" : "reactive"}: ${String(
            target
          )}`
        );
      }
      return target;
    }
    if (target["__v_raw"] && !(isReadonly2 && target["__v_isReactive"])) {
      return target;
    }
    if (target["__v_skip"] || !Object.isExtensible(target)) {
      return target;
    }
    const existingProxy = proxyMap.get(target);
    if (existingProxy) {
      return existingProxy;
    }
    const targetType = targetTypeMap(toRawType(target));
    if (targetType === 0) {
      return target;
    }
    const proxy = new Proxy(
      target,
      targetType === 2 ? collectionHandlers : baseHandlers
    );
    proxyMap.set(target, proxy);
    return proxy;
  }
  // @__NO_SIDE_EFFECTS__
  function isReactive(value) {
    if (/* @__PURE__ */ isReadonly(value)) {
      return /* @__PURE__ */ isReactive(value["__v_raw"]);
    }
    return !!(value && value["__v_isReactive"]);
  }
  // @__NO_SIDE_EFFECTS__
  function isReadonly(value) {
    return !!(value && value["__v_isReadonly"]);
  }
  // @__NO_SIDE_EFFECTS__
  function isShallow(value) {
    return !!(value && value["__v_isShallow"]);
  }
  // @__NO_SIDE_EFFECTS__
  function isProxy(value) {
    return value ? !!value["__v_raw"] : false;
  }
  // @__NO_SIDE_EFFECTS__
  function toRaw(observed) {
    const raw = observed && observed["__v_raw"];
    return raw ? /* @__PURE__ */ toRaw(raw) : observed;
  }
  function markRaw(value) {
    if (!hasOwn(value, "__v_skip") && Object.isExtensible(value)) {
      def(value, "__v_skip", true);
    }
    return value;
  }
  var toReactive = (value) => isObject(value) ? /* @__PURE__ */ reactive(value) : value;
  var toReadonly = (value) => isObject(value) ? /* @__PURE__ */ readonly(value) : value;
  // @__NO_SIDE_EFFECTS__
  function isRef2(r4) {
    return r4 ? r4["__v_isRef"] === true : false;
  }
  // @__NO_SIDE_EFFECTS__
  function ref(value) {
    return createRef(value, false);
  }
  // @__NO_SIDE_EFFECTS__
  function shallowRef(value) {
    return createRef(value, true);
  }
  function createRef(rawValue, shallow) {
    if (/* @__PURE__ */ isRef2(rawValue)) {
      return rawValue;
    }
    return new RefImpl(rawValue, shallow);
  }
  var RefImpl = class {
    constructor(value, isShallow2) {
      this.dep = new Dep();
      this["__v_isRef"] = true;
      this["__v_isShallow"] = false;
      this._rawValue = isShallow2 ? value : /* @__PURE__ */ toRaw(value);
      this._value = isShallow2 ? value : toReactive(value);
      this["__v_isShallow"] = isShallow2;
    }
    get value() {
      if (true) {
        this.dep.track({
          target: this,
          type: "get",
          key: "value"
        });
      } else {
        this.dep.track();
      }
      return this._value;
    }
    set value(newValue) {
      const oldValue = this._rawValue;
      const useDirectValue = this["__v_isShallow"] || /* @__PURE__ */ isShallow(newValue) || /* @__PURE__ */ isReadonly(newValue);
      newValue = useDirectValue ? newValue : /* @__PURE__ */ toRaw(newValue);
      if (hasChanged(newValue, oldValue)) {
        this._rawValue = newValue;
        this._value = useDirectValue ? newValue : toReactive(newValue);
        if (true) {
          this.dep.trigger({
            target: this,
            type: "set",
            key: "value",
            newValue,
            oldValue
          });
        } else {
          this.dep.trigger();
        }
      }
    }
  };
  function unref(ref2) {
    return /* @__PURE__ */ isRef2(ref2) ? ref2.value : ref2;
  }
  function toValue(source) {
    return isFunction(source) ? source() : unref(source);
  }
  var shallowUnwrapHandlers = {
    get: (target, key, receiver) => key === "__v_raw" ? target : unref(Reflect.get(target, key, receiver)),
    set: (target, key, value, receiver) => {
      const oldValue = target[key];
      if (/* @__PURE__ */ isRef2(oldValue) && !/* @__PURE__ */ isRef2(value)) {
        oldValue.value = value;
        return true;
      } else {
        return Reflect.set(target, key, value, receiver);
      }
    }
  };
  function proxyRefs(objectWithRefs) {
    return /* @__PURE__ */ isReactive(objectWithRefs) ? objectWithRefs : new Proxy(objectWithRefs, shallowUnwrapHandlers);
  }
  var CustomRefImpl = class {
    constructor(factory) {
      this["__v_isRef"] = true;
      this._value = void 0;
      const dep = this.dep = new Dep();
      const { get, set } = factory(dep.track.bind(dep), dep.trigger.bind(dep));
      this._get = get;
      this._set = set;
    }
    get value() {
      return this._value = this._get();
    }
    set value(newVal) {
      this._set(newVal);
    }
  };
  function customRef(factory) {
    return new CustomRefImpl(factory);
  }
  var ObjectRefImpl = class {
    constructor(_object, key, _defaultValue) {
      this._object = _object;
      this._defaultValue = _defaultValue;
      this["__v_isRef"] = true;
      this._value = void 0;
      this._key = isSymbol(key) ? key : String(key);
      this._raw = /* @__PURE__ */ toRaw(_object);
      let shallow = true;
      let obj = _object;
      if (!isArray(_object) || isSymbol(this._key) || !isIntegerKey(this._key)) {
        do {
          shallow = !/* @__PURE__ */ isProxy(obj) || /* @__PURE__ */ isShallow(obj);
        } while (shallow && (obj = obj["__v_raw"]));
      }
      this._shallow = shallow;
    }
    get value() {
      let val = this._object[this._key];
      if (this._shallow) {
        val = unref(val);
      }
      return this._value = val === void 0 ? this._defaultValue : val;
    }
    set value(newVal) {
      if (this._shallow && /* @__PURE__ */ isRef2(this._raw[this._key])) {
        const nestedRef = this._object[this._key];
        if (/* @__PURE__ */ isRef2(nestedRef)) {
          nestedRef.value = newVal;
          return;
        }
      }
      this._object[this._key] = newVal;
    }
    get dep() {
      return getDepFromReactive(this._raw, this._key);
    }
  };
  var GetterRefImpl = class {
    constructor(_getter) {
      this._getter = _getter;
      this["__v_isRef"] = true;
      this["__v_isReadonly"] = true;
      this._value = void 0;
    }
    get value() {
      return this._value = this._getter();
    }
  };
  // @__NO_SIDE_EFFECTS__
  function toRef(source, key, defaultValue) {
    if (/* @__PURE__ */ isRef2(source)) {
      return source;
    } else if (isFunction(source)) {
      return new GetterRefImpl(source);
    } else if (isObject(source) && arguments.length > 1) {
      return propertyToRef(source, key, defaultValue);
    } else {
      return /* @__PURE__ */ ref(source);
    }
  }
  function propertyToRef(source, key, defaultValue) {
    return new ObjectRefImpl(source, key, defaultValue);
  }
  var ComputedRefImpl = class {
    constructor(fn3, setter, isSSR) {
      this.fn = fn3;
      this.setter = setter;
      this._value = void 0;
      this.dep = new Dep(this);
      this.__v_isRef = true;
      this.deps = void 0;
      this.depsTail = void 0;
      this.flags = 16;
      this.globalVersion = globalVersion - 1;
      this.next = void 0;
      this.effect = this;
      this["__v_isReadonly"] = !setter;
      this.isSSR = isSSR;
    }
    /**
     * @internal
     */
    notify() {
      this.flags |= 16;
      if (!(this.flags & 8) && // avoid infinite self recursion
      activeSub !== this) {
        batch(this, true);
        return true;
      } else if (true) ;
    }
    get value() {
      const link = true ? this.dep.track({
        target: this,
        type: "get",
        key: "value"
      }) : this.dep.track();
      refreshComputed(this);
      if (link) {
        link.version = this.dep.version;
      }
      return this._value;
    }
    set value(newValue) {
      if (this.setter) {
        this.setter(newValue);
      } else if (true) {
        warn("Write operation failed: computed value is readonly");
      }
    }
  };
  // @__NO_SIDE_EFFECTS__
  function computed(getterOrOptions, debugOptions, isSSR = false) {
    let getter;
    let setter;
    if (isFunction(getterOrOptions)) {
      getter = getterOrOptions;
    } else {
      getter = getterOrOptions.get;
      setter = getterOrOptions.set;
    }
    const cRef = new ComputedRefImpl(getter, setter, isSSR);
    if (debugOptions && !isSSR) {
      cRef.onTrack = debugOptions.onTrack;
      cRef.onTrigger = debugOptions.onTrigger;
    }
    return cRef;
  }
  var INITIAL_WATCHER_VALUE = {};
  var cleanupMap = /* @__PURE__ */ new WeakMap();
  var activeWatcher = void 0;
  function onWatcherCleanup(cleanupFn, failSilently = false, owner = activeWatcher) {
    if (owner) {
      let cleanups = cleanupMap.get(owner);
      if (!cleanups) cleanupMap.set(owner, cleanups = []);
      cleanups.push(cleanupFn);
    } else if (!failSilently) {
      warn(
        `onWatcherCleanup() was called when there was no active watcher to associate with.`
      );
    }
  }
  function watch(source, cb, options = EMPTY_OBJ) {
    const { immediate, deep, once, scheduler, augmentJob, call, onStop } = options;
    const warnInvalidSource = (s3) => {
      (options.onWarn || warn)(
        `Invalid watch source: `,
        s3,
        `A watch source can only be a getter/effect function, a ref, a reactive object, or an array of these types.`
      );
    };
    const reactiveGetter = (source2) => {
      if (deep) return source2;
      if (/* @__PURE__ */ isShallow(source2) || deep === false || deep === 0)
        return traverse(source2, 1);
      return traverse(source2);
    };
    let effect2;
    let getter;
    let cleanup;
    let boundCleanup;
    let forceTrigger = false;
    let isMultiSource = false;
    if (/* @__PURE__ */ isRef2(source)) {
      getter = () => source.value;
      forceTrigger = /* @__PURE__ */ isShallow(source);
    } else if (/* @__PURE__ */ isReactive(source)) {
      getter = () => reactiveGetter(source);
      forceTrigger = true;
    } else if (isArray(source)) {
      isMultiSource = true;
      forceTrigger = source.some((s3) => /* @__PURE__ */ isReactive(s3) || /* @__PURE__ */ isShallow(s3));
      getter = () => source.map((s3) => {
        if (/* @__PURE__ */ isRef2(s3)) {
          return s3.value;
        } else if (/* @__PURE__ */ isReactive(s3)) {
          return reactiveGetter(s3);
        } else if (isFunction(s3)) {
          return call ? call(s3, 2) : s3();
        } else {
          warnInvalidSource(s3);
        }
      });
    } else if (isFunction(source)) {
      if (cb) {
        getter = call ? () => call(source, 2) : source;
      } else {
        getter = () => {
          if (cleanup) {
            pauseTracking();
            try {
              cleanup();
            } finally {
              resetTracking();
            }
          }
          const currentEffect = activeWatcher;
          activeWatcher = effect2;
          try {
            return call ? call(source, 3, [boundCleanup]) : source(boundCleanup);
          } finally {
            activeWatcher = currentEffect;
          }
        };
      }
    } else {
      getter = NOOP;
      warnInvalidSource(source);
    }
    if (cb && deep) {
      const baseGetter = getter;
      const depth = deep === true ? Infinity : deep;
      getter = () => traverse(baseGetter(), isMultiSource ? depth + 1 : depth);
    }
    const scope = getCurrentScope();
    const watchHandle = () => {
      effect2.stop();
      if (scope && scope.active) {
        remove(scope.effects, effect2);
      }
    };
    let onceCallbackInvoked = false;
    if (once && cb) {
      const _cb = cb;
      cb = (...args) => {
        onceCallbackInvoked = true;
        try {
          return _cb(...args);
        } finally {
          watchHandle();
        }
      };
    }
    let oldValue = isMultiSource ? new Array(source.length).fill(INITIAL_WATCHER_VALUE) : INITIAL_WATCHER_VALUE;
    const job = (immediateFirstRun) => {
      if (onceCallbackInvoked || !(effect2.flags & 1) || !effect2.dirty && !immediateFirstRun) {
        return;
      }
      if (cb) {
        const newValue = effect2.run();
        if (immediateFirstRun || deep || forceTrigger || (isMultiSource ? newValue.some((v2, i3) => hasChanged(v2, oldValue[i3])) : hasChanged(newValue, oldValue))) {
          const currentWatcher = activeWatcher;
          pauseTracking();
          try {
            if (cleanup) {
              cleanup();
            }
            activeWatcher = effect2;
            const args = [
              newValue,
              // pass undefined as the old value when it's changed for the first time
              oldValue === INITIAL_WATCHER_VALUE ? void 0 : isMultiSource && oldValue[0] === INITIAL_WATCHER_VALUE ? [] : oldValue,
              boundCleanup
            ];
            oldValue = newValue;
            call ? call(cb, 3, args) : (
              // @ts-expect-error
              cb(...args)
            );
          } finally {
            activeWatcher = currentWatcher;
            resetTracking();
          }
        }
      } else {
        effect2.run();
      }
    };
    if (augmentJob) {
      augmentJob(job);
    }
    effect2 = new ReactiveEffect(getter);
    effect2.scheduler = scheduler ? () => scheduler(job, false) : job;
    boundCleanup = (fn3) => onWatcherCleanup(fn3, false, effect2);
    cleanup = effect2.onStop = () => {
      const cleanups = cleanupMap.get(effect2);
      if (cleanups) {
        if (call) {
          call(cleanups, 4);
        } else {
          for (const cleanup2 of cleanups) cleanup2();
        }
        cleanupMap.delete(effect2);
      }
    };
    if (onStop) {
      effect2.onStop = () => {
        cleanup();
        onStop();
      };
    }
    if (true) {
      effect2.onTrack = options.onTrack;
      effect2.onTrigger = options.onTrigger;
    }
    if (cb) {
      if (immediate) {
        job(true);
      } else {
        oldValue = effect2.run();
      }
    } else if (scheduler) {
      scheduler(job.bind(null, true), true);
    } else {
      effect2.run();
    }
    watchHandle.pause = effect2.pause.bind(effect2);
    watchHandle.resume = effect2.resume.bind(effect2);
    watchHandle.stop = watchHandle;
    return watchHandle;
  }
  function traverse(value, depth = Infinity, seen) {
    if (depth <= 0 || !isObject(value) || value["__v_skip"]) {
      return value;
    }
    seen = seen || /* @__PURE__ */ new Map();
    if ((seen.get(value) || 0) >= depth) {
      return value;
    }
    seen.set(value, depth);
    depth--;
    if (/* @__PURE__ */ isRef2(value)) {
      traverse(value.value, depth, seen);
    } else if (isArray(value)) {
      if (/* @__PURE__ */ isReactive(value) && !/* @__PURE__ */ isReadonly(value) && !/* @__PURE__ */ isShallow(value)) {
        const raw = /* @__PURE__ */ toRaw(value);
        track(raw, "iterate", ARRAY_ITERATE_KEY);
        for (let i3 = 0; i3 < raw.length; i3++) {
          const item = raw[i3];
          traverse(/* @__PURE__ */ isRef2(item) ? item : toReactive(item), depth, seen);
        }
      } else {
        for (let i3 = 0; i3 < value.length; i3++) {
          traverse(value[i3], depth, seen);
        }
      }
    } else if (isSet(value) || isMap(value)) {
      value.forEach((v2) => {
        traverse(v2, depth, seen);
      });
    } else if (isPlainObject(value)) {
      for (const key in value) {
        traverse(value[key], depth, seen);
      }
      const raw = /* @__PURE__ */ toRaw(value);
      for (const key of Object.getOwnPropertySymbols(raw)) {
        if (Object.prototype.propertyIsEnumerable.call(raw, key)) {
          traverse(value[key], depth, seen);
        }
      }
    }
    return value;
  }

  // node_modules/.pnpm/@vue+runtime-core@3.5.47/node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
  var stack = [];
  function pushWarningContext(vnode) {
    stack.push(vnode);
  }
  function popWarningContext() {
    stack.pop();
  }
  var isWarning = false;
  function warn$1(msg, ...args) {
    if (isWarning) return;
    isWarning = true;
    pauseTracking();
    const instance = stack.length ? stack[stack.length - 1].component : null;
    const appWarnHandler = instance && instance.appContext.config.warnHandler;
    const trace = getComponentTrace();
    if (appWarnHandler) {
      callWithErrorHandling(
        appWarnHandler,
        instance,
        11,
        [
          // eslint-disable-next-line no-restricted-syntax
          msg + args.map((a5) => {
            var _a, _b;
            return (_b = (_a = a5.toString) == null ? void 0 : _a.call(a5)) != null ? _b : JSON.stringify(a5);
          }).join(""),
          instance && instance.proxy,
          trace.map(
            ({ vnode }) => `at <${formatComponentName(instance, vnode.type)}>`
          ).join("\n"),
          trace
        ]
      );
    } else {
      const warnArgs = [`[Vue warn]: ${msg}`, ...args];
      if (trace.length && // avoid spamming console during tests
      true) {
        warnArgs.push(`
`, ...formatTrace(trace));
      }
      console.warn(...warnArgs);
    }
    resetTracking();
    isWarning = false;
  }
  function getComponentTrace() {
    let currentVNode = stack[stack.length - 1];
    if (!currentVNode) {
      return [];
    }
    const normalizedStack = [];
    while (currentVNode) {
      const last = normalizedStack[0];
      if (last && last.vnode === currentVNode) {
        last.recurseCount++;
      } else {
        normalizedStack.push({
          vnode: currentVNode,
          recurseCount: 0
        });
      }
      const parentInstance = currentVNode.component && currentVNode.component.parent;
      currentVNode = parentInstance && parentInstance.vnode;
    }
    return normalizedStack;
  }
  function formatTrace(trace) {
    const logs = [];
    trace.forEach((entry, i3) => {
      logs.push(...i3 === 0 ? [] : [`
`], ...formatTraceEntry(entry));
    });
    return logs;
  }
  function formatTraceEntry({ vnode, recurseCount }) {
    const postfix = recurseCount > 0 ? `... (${recurseCount} recursive calls)` : ``;
    const isRoot = vnode.component ? vnode.component.parent == null : false;
    const open = ` at <${formatComponentName(
      vnode.component,
      vnode.type,
      isRoot
    )}`;
    const close = `>` + postfix;
    return vnode.props ? [open, ...formatProps(vnode.props), close] : [open + close];
  }
  function formatProps(props) {
    const res = [];
    const keys = Object.keys(props);
    keys.slice(0, 3).forEach((key) => {
      res.push(...formatProp(key, props[key]));
    });
    if (keys.length > 3) {
      res.push(` ...`);
    }
    return res;
  }
  function formatProp(key, value, raw) {
    if (isString(value)) {
      value = JSON.stringify(value);
      return raw ? value : [`${key}=${value}`];
    } else if (typeof value === "number" || typeof value === "boolean" || value == null) {
      return raw ? value : [`${key}=${value}`];
    } else if (isRef2(value)) {
      value = formatProp(key, toRaw(value.value), true);
      return raw ? value : [`${key}=Ref<`, value, `>`];
    } else if (isFunction(value)) {
      return [`${key}=fn${value.name ? `<${value.name}>` : ``}`];
    } else {
      value = toRaw(value);
      return raw ? value : [`${key}=`, value];
    }
  }
  var ErrorTypeStrings$1 = {
    ["sp"]: "serverPrefetch hook",
    ["bc"]: "beforeCreate hook",
    ["c"]: "created hook",
    ["bm"]: "beforeMount hook",
    ["m"]: "mounted hook",
    ["bu"]: "beforeUpdate hook",
    ["u"]: "updated",
    ["bum"]: "beforeUnmount hook",
    ["um"]: "unmounted hook",
    ["a"]: "activated hook",
    ["da"]: "deactivated hook",
    ["ec"]: "errorCaptured hook",
    ["rtc"]: "renderTracked hook",
    ["rtg"]: "renderTriggered hook",
    [0]: "setup function",
    [1]: "render function",
    [2]: "watcher getter",
    [3]: "watcher callback",
    [4]: "watcher cleanup function",
    [5]: "native event handler",
    [6]: "component event handler",
    [7]: "vnode hook",
    [8]: "directive hook",
    [9]: "transition hook",
    [10]: "app errorHandler",
    [11]: "app warnHandler",
    [12]: "ref function",
    [13]: "async component loader",
    [14]: "scheduler flush",
    [15]: "component update",
    [16]: "app unmount cleanup function"
  };
  function callWithErrorHandling(fn3, instance, type, args) {
    try {
      return args ? fn3(...args) : fn3();
    } catch (err) {
      handleError(err, instance, type);
    }
  }
  function callWithAsyncErrorHandling(fn3, instance, type, args) {
    if (isFunction(fn3)) {
      const res = callWithErrorHandling(fn3, instance, type, args);
      if (res && isPromise(res)) {
        res.catch((err) => {
          handleError(err, instance, type, void 0, true);
        });
      }
      return res;
    }
    if (isArray(fn3)) {
      const values = [];
      for (let i3 = 0; i3 < fn3.length; i3++) {
        values.push(callWithAsyncErrorHandling(fn3[i3], instance, type, args));
      }
      return values;
    } else if (true) {
      warn$1(
        `Invalid value type passed to callWithAsyncErrorHandling(): ${typeof fn3}`
      );
    }
  }
  function handleError(err, instance, type, throwInDev = true, isAsyncError = false) {
    const contextVNode = instance ? instance.vnode : null;
    const { errorHandler, throwUnhandledErrorInProduction } = instance && instance.appContext.config || EMPTY_OBJ;
    if (instance) {
      let cur = instance.parent;
      const exposedInstance = instance.proxy;
      const errorInfo = true ? ErrorTypeStrings$1[type] : `https://vuejs.org/error-reference/#runtime-${type}`;
      while (cur) {
        const errorCapturedHooks = cur.ec;
        if (errorCapturedHooks && !cur.isUnmounted && // Async failures may outlive stopped scopes whose unmount effects
        // are deferred or discarded by Suspense.
        (!isAsyncError || cur.scope.active)) {
          for (let i3 = 0; i3 < errorCapturedHooks.length; i3++) {
            if (errorCapturedHooks[i3](err, exposedInstance, errorInfo) === false) {
              return;
            }
          }
        }
        cur = cur.parent;
      }
      if (errorHandler) {
        pauseTracking();
        callWithErrorHandling(errorHandler, null, 10, [
          err,
          exposedInstance,
          errorInfo
        ]);
        resetTracking();
        return;
      }
    }
    logError(err, type, contextVNode, throwInDev, throwUnhandledErrorInProduction);
  }
  function logError(err, type, contextVNode, throwInDev = true, throwInProd = false) {
    if (true) {
      const info = ErrorTypeStrings$1[type];
      if (contextVNode) {
        pushWarningContext(contextVNode);
      }
      warn$1(`Unhandled error${info ? ` during execution of ${info}` : ``}`);
      if (contextVNode) {
        popWarningContext();
      }
      if (throwInDev) {
        throw err;
      } else {
        console.error(err);
      }
    } else if (throwInProd) {
      throw err;
    } else {
      console.error(err);
    }
  }
  var queue = [];
  var flushIndex = -1;
  var pendingPostFlushCbs = [];
  var activePostFlushCbs = null;
  var postFlushIndex = 0;
  var resolvedPromise = /* @__PURE__ */ Promise.resolve();
  var currentFlushPromise = null;
  var RECURSION_LIMIT = 100;
  function nextTick(fn3) {
    const p4 = currentFlushPromise || resolvedPromise;
    return fn3 ? p4.then(this ? fn3.bind(this) : fn3) : p4;
  }
  function findInsertionIndex(id) {
    let start = flushIndex + 1;
    let end = queue.length;
    while (start < end) {
      const middle = start + end >>> 1;
      const middleJob = queue[middle];
      const middleJobId = getId(middleJob);
      if (middleJobId < id || middleJobId === id && middleJob.flags & 2) {
        start = middle + 1;
      } else {
        end = middle;
      }
    }
    return start;
  }
  function queueJob(job) {
    if (!(job.flags & 1)) {
      const jobId = getId(job);
      const lastJob = queue[queue.length - 1];
      if (!lastJob || // fast path when the job id is larger than the tail
      !(job.flags & 2) && jobId >= getId(lastJob)) {
        queue.push(job);
      } else {
        queue.splice(findInsertionIndex(jobId), 0, job);
      }
      job.flags |= 1;
      queueFlush();
    }
  }
  function queueFlush() {
    if (!currentFlushPromise) {
      currentFlushPromise = resolvedPromise.then(flushJobs);
    }
  }
  function queuePostFlushCb(cb) {
    if (!isArray(cb)) {
      if (activePostFlushCbs && cb.id === -1) {
        activePostFlushCbs.splice(postFlushIndex + 1, 0, cb);
      } else if (!(cb.flags & 1)) {
        pendingPostFlushCbs.push(cb);
        cb.flags |= 1;
      }
    } else {
      for (let i3 = 0; i3 < cb.length; i3++) {
        pendingPostFlushCbs.push(cb[i3]);
      }
    }
    queueFlush();
  }
  function flushPreFlushCbs(instance, minUid, seen, i3 = flushIndex + 1) {
    if (true) {
      seen = seen || /* @__PURE__ */ new Map();
    }
    for (; i3 < queue.length; i3++) {
      const cb = queue[i3];
      if (cb && cb.flags & 2) {
        if (instance && cb.id !== instance.uid || minUid !== void 0 && !(cb.id >= minUid)) {
          continue;
        }
        if (checkRecursiveUpdates(seen, cb)) {
          continue;
        }
        queue.splice(i3, 1);
        i3 = instance ? i3 - 1 : flushIndex;
        if (cb.flags & 4) {
          cb.flags &= -2;
        }
        cb();
        if (!(cb.flags & 4)) {
          cb.flags &= -2;
        }
      }
    }
  }
  function flushPostFlushCbs(seen, skip, minUid = 0) {
    if (pendingPostFlushCbs.length) {
      let cbs = pendingPostFlushCbs;
      let kept = 0;
      if (skip) {
        cbs = [];
        for (let i3 = 0; i3 < pendingPostFlushCbs.length; i3++) {
          const cb = pendingPostFlushCbs[i3];
          if (cb.i !== void 0 ? !cb.i || cb.i.uid < minUid : skip.has(cb)) {
            pendingPostFlushCbs[kept++] = cb;
          } else {
            cbs.push(cb);
          }
        }
      }
      const deduped = [...new Set(cbs)].sort((a5, b2) => getId(a5) - getId(b2));
      pendingPostFlushCbs.length = kept;
      if (activePostFlushCbs) {
        for (let i3 = 0; i3 < deduped.length; i3++) {
          activePostFlushCbs.push(deduped[i3]);
        }
        return;
      }
      activePostFlushCbs = deduped;
      if (true) {
        seen = seen || /* @__PURE__ */ new Map();
      }
      for (postFlushIndex = 0; postFlushIndex < activePostFlushCbs.length; postFlushIndex++) {
        const cb = activePostFlushCbs[postFlushIndex];
        if (checkRecursiveUpdates(seen, cb)) {
          continue;
        }
        if (cb.flags & 4) {
          cb.flags &= -2;
        }
        if (!(cb.flags & 8)) cb();
        cb.flags &= -2;
      }
      activePostFlushCbs = null;
      postFlushIndex = 0;
    }
  }
  var isFlushing = false;
  function flushOnAppMount(fn3, minUid) {
    if (isFlushing) {
      fn3();
      return;
    }
    const queued = minUid === void 0 ? void 0 : new Set(pendingPostFlushCbs);
    fn3();
    isFlushing = true;
    try {
      flushPreFlushCbs(void 0, minUid);
      flushPostFlushCbs(void 0, queued, minUid);
    } finally {
      isFlushing = false;
    }
  }
  var getId = (job) => job.id == null ? job.flags & 2 ? -1 : Infinity : job.id;
  function flushJobs(seen) {
    if (true) {
      seen = seen || /* @__PURE__ */ new Map();
    }
    const check = true ? (job) => checkRecursiveUpdates(seen, job) : NOOP;
    try {
      for (flushIndex = 0; flushIndex < queue.length; flushIndex++) {
        const job = queue[flushIndex];
        if (job && !(job.flags & 8)) {
          if (check(job)) {
            continue;
          }
          if (job.flags & 4) {
            job.flags &= ~1;
          }
          callWithErrorHandling(
            job,
            job.i,
            job.i ? 15 : 14
          );
          if (!(job.flags & 4)) {
            job.flags &= ~1;
          }
        }
      }
    } finally {
      for (; flushIndex < queue.length; flushIndex++) {
        const job = queue[flushIndex];
        if (job) {
          job.flags &= -2;
        }
      }
      flushIndex = -1;
      queue.length = 0;
      flushPostFlushCbs(seen);
      currentFlushPromise = null;
      if (queue.length || pendingPostFlushCbs.length) {
        flushJobs(seen);
      }
    }
  }
  function checkRecursiveUpdates(seen, fn3) {
    const count = seen.get(fn3) || 0;
    if (count > RECURSION_LIMIT) {
      const instance = fn3.i;
      const componentName = instance && getComponentName(instance.type);
      handleError(
        `Maximum recursive updates exceeded${componentName ? ` in component <${componentName}>` : ``}. This means you have a reactive effect that is mutating its own dependencies and thus recursively triggering itself. Possible sources include component template, render function, updated hook or watcher source function.`,
        null,
        10
      );
      return true;
    }
    seen.set(fn3, count + 1);
    return false;
  }
  var isHmrUpdating = false;
  var setHmrUpdating = (v2) => {
    try {
      return isHmrUpdating;
    } finally {
      isHmrUpdating = v2;
    }
  };
  var hmrDirtyComponents = /* @__PURE__ */ new Map();
  if (true) {
    getGlobalThis().__VUE_HMR_RUNTIME__ = {
      createRecord: tryWrap(createRecord),
      rerender: tryWrap(rerender),
      reload: tryWrap(reload)
    };
  }
  var map = /* @__PURE__ */ new Map();
  function registerHMR(instance) {
    const id = instance.type.__hmrId;
    let record = map.get(id);
    if (!record) {
      createRecord(id, instance.type);
      record = map.get(id);
    }
    record.instances.add(instance);
  }
  function unregisterHMR(instance) {
    map.get(instance.type.__hmrId).instances.delete(instance);
  }
  function createRecord(id, initialDef) {
    if (map.has(id)) {
      return false;
    }
    map.set(id, {
      initialDef: normalizeClassComponent(initialDef),
      instances: /* @__PURE__ */ new Set()
    });
    return true;
  }
  function normalizeClassComponent(component) {
    return isClassComponent(component) ? component.__vccOpts : component;
  }
  function rerender(id, newRender) {
    const record = map.get(id);
    if (!record) {
      return;
    }
    record.initialDef.render = newRender;
    [...record.instances].forEach((instance) => {
      if (newRender) {
        instance.render = newRender;
        normalizeClassComponent(instance.type).render = newRender;
      }
      instance.renderCache = [];
      isHmrUpdating = true;
      if (!(instance.job.flags & 8)) {
        instance.update();
      }
      isHmrUpdating = false;
    });
  }
  function reload(id, newComp) {
    const record = map.get(id);
    if (!record) return;
    newComp = normalizeClassComponent(newComp);
    updateComponentDef(record.initialDef, newComp);
    const instances = [...record.instances];
    for (let i3 = 0; i3 < instances.length; i3++) {
      const instance = instances[i3];
      const oldComp = normalizeClassComponent(instance.type);
      let dirtyInstances = hmrDirtyComponents.get(oldComp);
      if (!dirtyInstances) {
        if (oldComp !== record.initialDef) {
          updateComponentDef(oldComp, newComp);
        }
        hmrDirtyComponents.set(oldComp, dirtyInstances = /* @__PURE__ */ new Set());
      }
      dirtyInstances.add(instance);
      instance.appContext.propsCache.delete(instance.type);
      instance.appContext.emitsCache.delete(instance.type);
      instance.appContext.optionsCache.delete(instance.type);
      if (instance.ceReload) {
        dirtyInstances.add(instance);
        instance.ceReload(newComp.styles);
        dirtyInstances.delete(instance);
      } else if (instance.parent) {
        const update = () => {
          if (!instance.scope.active) return;
          const pending = instance.asyncDep && !instance.asyncResolved ? instance : locateUnresolvedAsyncRoot(instance.parent);
          if (pending) {
            pending.asyncDep.catch(NOOP).then(() => {
              if (instance.scope.active && (pending.asyncResolved || !pending.scope.active)) {
                queueJob(update);
              }
            });
            return;
          }
          dirtyInstances = hmrDirtyComponents.get(oldComp);
          if (!dirtyInstances) {
            hmrDirtyComponents.set(oldComp, dirtyInstances = /* @__PURE__ */ new Set());
          }
          dirtyInstances.add(instance);
          isHmrUpdating = true;
          try {
            instance.parent.update();
          } finally {
            isHmrUpdating = false;
            dirtyInstances.delete(instance);
            queuePostFlushCb(() => hmrDirtyComponents.clear());
          }
        };
        queueJob(update);
      } else if (instance.appContext.reload) {
        instance.appContext.reload();
      } else if (typeof window !== "undefined") {
        window.location.reload();
      } else {
        console.warn(
          "[HMR] Root or manually mounted instance modified. Full reload required."
        );
      }
      if (instance.root.ce && instance !== instance.root) {
        instance.root.ce._removeChildStyle(oldComp);
      }
    }
    queuePostFlushCb(() => {
      hmrDirtyComponents.clear();
    });
  }
  function updateComponentDef(oldComp, newComp) {
    extend(oldComp, newComp);
    for (const key in oldComp) {
      if (key !== "__file" && !(key in newComp)) {
        delete oldComp[key];
      }
    }
  }
  function tryWrap(fn3) {
    return (id, arg) => {
      try {
        return fn3(id, arg);
      } catch (e4) {
        console.error(e4);
        console.warn(
          `[HMR] Something went wrong during Vue component hot-reload. Full reload required.`
        );
      }
    };
  }
  var devtools$1;
  var buffer = [];
  var devtoolsNotInstalled = false;
  function emit$1(event, ...args) {
    if (devtools$1) {
      devtools$1.emit(event, ...args);
    } else if (!devtoolsNotInstalled) {
      buffer.push({ event, args });
    }
  }
  function setDevtoolsHook$1(hook, target) {
    var _a, _b;
    devtools$1 = hook;
    if (devtools$1) {
      devtools$1.enabled = true;
      buffer.forEach(({ event, args }) => devtools$1.emit(event, ...args));
      buffer = [];
    } else if (
      // handle late devtools injection - only do this if we are in an actual
      // browser environment to avoid the timer handle stalling test runner exit
      // (#4815)
      typeof window !== "undefined" && // some envs mock window but not fully
      window.HTMLElement && // also exclude jsdom
      // eslint-disable-next-line no-restricted-syntax
      !((_b = (_a = window.navigator) == null ? void 0 : _a.userAgent) == null ? void 0 : _b.includes("jsdom"))
    ) {
      const replay = target.__VUE_DEVTOOLS_HOOK_REPLAY__ = target.__VUE_DEVTOOLS_HOOK_REPLAY__ || [];
      replay.push((newHook) => {
        setDevtoolsHook$1(newHook, target);
      });
      setTimeout(() => {
        if (!devtools$1) {
          target.__VUE_DEVTOOLS_HOOK_REPLAY__ = null;
          devtoolsNotInstalled = true;
          buffer = [];
        }
      }, 3e3);
    } else {
      devtoolsNotInstalled = true;
      buffer = [];
    }
  }
  function devtoolsInitApp(app, version2) {
    emit$1("app:init", app, version2, {
      Fragment,
      Text,
      Comment,
      Static
    });
  }
  function devtoolsUnmountApp(app) {
    emit$1("app:unmount", app);
  }
  var devtoolsComponentAdded = /* @__PURE__ */ createDevtoolsComponentHook(
    "component:added"
    /* COMPONENT_ADDED */
  );
  var devtoolsComponentUpdated = /* @__PURE__ */ createDevtoolsComponentHook(
    "component:updated"
    /* COMPONENT_UPDATED */
  );
  var _devtoolsComponentRemoved = /* @__PURE__ */ createDevtoolsComponentHook(
    "component:removed"
    /* COMPONENT_REMOVED */
  );
  var devtoolsComponentRemoved = (component) => {
    if (devtools$1 && typeof devtools$1.cleanupBuffer === "function" && // remove the component if it wasn't buffered
    !devtools$1.cleanupBuffer(component)) {
      _devtoolsComponentRemoved(component);
    }
  };
  // @__NO_SIDE_EFFECTS__
  function createDevtoolsComponentHook(hook) {
    return (component) => {
      emit$1(
        hook,
        component.appContext.app,
        component.uid,
        component.parent ? component.parent.uid : void 0,
        component
      );
    };
  }
  var devtoolsPerfStart = /* @__PURE__ */ createDevtoolsPerformanceHook(
    "perf:start"
    /* PERFORMANCE_START */
  );
  var devtoolsPerfEnd = /* @__PURE__ */ createDevtoolsPerformanceHook(
    "perf:end"
    /* PERFORMANCE_END */
  );
  function createDevtoolsPerformanceHook(hook) {
    return (component, type, time) => {
      emit$1(hook, component.appContext.app, component.uid, component, type, time);
    };
  }
  function devtoolsComponentEmit(component, event, params) {
    emit$1(
      "component:emit",
      component.appContext.app,
      component,
      event,
      params
    );
  }
  var currentRenderingInstance = null;
  var currentScopeId = null;
  function setCurrentRenderingInstance(instance) {
    const prev = currentRenderingInstance;
    currentRenderingInstance = instance;
    currentScopeId = instance && instance.type.__scopeId || null;
    return prev;
  }
  function withCtx(fn3, ctx = currentRenderingInstance, isNonScopedSlot) {
    if (!ctx) return fn3;
    if (fn3._n) {
      return fn3;
    }
    const renderFnWithContext = (...args) => {
      if (renderFnWithContext._d) {
        setBlockTracking(-1);
      }
      const prevInstance = setCurrentRenderingInstance(ctx);
      const prevStackSize = blockStack.length;
      let res;
      try {
        res = fn3(...args);
      } finally {
        for (let i3 = blockStack.length; i3 > prevStackSize; i3--) closeBlock();
        setCurrentRenderingInstance(prevInstance);
        if (renderFnWithContext._d) {
          setBlockTracking(1);
        }
      }
      if (true) {
        devtoolsComponentUpdated(ctx);
      }
      return res;
    };
    renderFnWithContext._n = true;
    renderFnWithContext._c = true;
    renderFnWithContext._d = true;
    return renderFnWithContext;
  }
  function validateDirectiveName(name) {
    if (isBuiltInDirective(name)) {
      warn$1("Do not use built-in directive ids as custom directive id: " + name);
    }
  }
  function withDirectives(vnode, directives) {
    if (currentRenderingInstance === null) {
      warn$1(`withDirectives can only be used inside render functions.`);
      return vnode;
    }
    const instance = getComponentPublicInstance(currentRenderingInstance);
    const bindings = vnode.dirs || (vnode.dirs = []);
    for (let i3 = 0; i3 < directives.length; i3++) {
      let [dir, value, arg, modifiers = EMPTY_OBJ] = directives[i3];
      if (dir) {
        if (isFunction(dir)) {
          dir = {
            mounted: dir,
            updated: dir
          };
        }
        if (dir.deep) {
          traverse(value);
        }
        bindings.push({
          dir,
          instance,
          value,
          oldValue: void 0,
          arg,
          modifiers
        });
      }
    }
    return vnode;
  }
  function invokeDirectiveHook(vnode, prevVNode, instance, name) {
    let hookVNode = vnode;
    if (name === "beforeMount") {
      vnode._mount = vnode;
    } else if (name === "beforeUpdate") {
      const mount = prevVNode && prevVNode._mount;
      if (mount) {
        mount._latest = vnode;
        vnode._mount = mount;
      }
    } else if (name === "mounted") {
      const latest = vnode._latest;
      vnode._mount = vnode._latest = void 0;
      if (latest) {
        hookVNode = latest;
        latest._mount = void 0;
      }
    }
    const bindings = hookVNode.dirs;
    const oldBindings = prevVNode && prevVNode.dirs;
    for (let i3 = 0; i3 < bindings.length; i3++) {
      let binding = bindings[i3];
      if (oldBindings) {
        binding.oldValue = oldBindings[i3].value;
      } else if (name === "mounted" && binding.oldValue !== void 0) {
        binding = extend({}, binding, { oldValue: void 0 });
      }
      let hook = binding.dir[name];
      if (hook) {
        pauseTracking();
        callWithAsyncErrorHandling(hook, instance, 8, [
          vnode.el,
          binding,
          hookVNode,
          prevVNode
        ]);
        resetTracking();
      }
    }
  }
  function provide(key, value) {
    if (true) {
      if (!currentInstance || currentInstance.isMounted) {
        warn$1(`provide() can only be used inside setup().`);
      }
    }
    if (currentInstance) {
      let provides = currentInstance.provides;
      const parentProvides = currentInstance.parent && currentInstance.parent.provides;
      if (parentProvides === provides) {
        provides = currentInstance.provides = Object.create(parentProvides);
      }
      provides[key] = value;
    }
  }
  function inject(key, defaultValue, treatDefaultAsFactory = false) {
    const instance = getCurrentInstance();
    if (instance || currentApp) {
      let provides = currentApp ? currentApp._context.provides : instance ? instance.parent == null || instance.ce ? instance.vnode.appContext && instance.vnode.appContext.provides : instance.parent.provides : void 0;
      if (provides && key in provides) {
        return provides[key];
      } else if (arguments.length > 1) {
        return treatDefaultAsFactory && isFunction(defaultValue) ? defaultValue.call(instance && instance.proxy) : defaultValue;
      } else if (true) {
        warn$1(`injection "${String(key)}" not found.`);
      }
    } else if (true) {
      warn$1(`inject() can only be used inside setup() or functional components.`);
    }
  }
  var ssrContextKey = /* @__PURE__ */ Symbol.for("v-scx");
  var useSSRContext = () => {
    {
      const ctx = inject(ssrContextKey);
      if (!ctx) {
        warn$1(
          `Server rendering context not provided. Make sure to only call useSSRContext() conditionally in the server build.`
        );
      }
      return ctx;
    }
  };
  function watchEffect(effect2, options) {
    return doWatch(effect2, null, options);
  }
  function watch2(source, cb, options) {
    if (!isFunction(cb)) {
      warn$1(
        `\`watch(fn, options?)\` signature has been moved to a separate API. Use \`watchEffect(fn, options?)\` instead. \`watch\` now only supports \`watch(source, cb, options?) signature.`
      );
    }
    return doWatch(source, cb, options);
  }
  function doWatch(source, cb, options = EMPTY_OBJ) {
    const { immediate, deep, flush, once } = options;
    if (!cb) {
      if (immediate !== void 0) {
        warn$1(
          `watch() "immediate" option is only respected when using the watch(source, callback, options?) signature.`
        );
      }
      if (deep !== void 0) {
        warn$1(
          `watch() "deep" option is only respected when using the watch(source, callback, options?) signature.`
        );
      }
      if (once !== void 0) {
        warn$1(
          `watch() "once" option is only respected when using the watch(source, callback, options?) signature.`
        );
      }
    }
    const baseWatchOptions = extend({}, options);
    if (true) baseWatchOptions.onWarn = warn$1;
    const runsImmediately = cb && immediate || !cb && flush !== "post";
    let ssrCleanup;
    if (isInSSRComponentSetup) {
      if (flush === "sync") {
        const ctx = useSSRContext();
        ssrCleanup = ctx.__watcherHandles || (ctx.__watcherHandles = []);
      } else if (!runsImmediately) {
        const watchStopHandle = () => {
        };
        watchStopHandle.stop = NOOP;
        watchStopHandle.resume = NOOP;
        watchStopHandle.pause = NOOP;
        return watchStopHandle;
      }
    }
    let instance = currentInstance;
    let watcherJob;
    if (instance && getCurrentScope() !== instance.scope) {
      if (instance.scope.active) {
        const ownerScope = instance.scope.run(() => new EffectScope());
        ownerScope.run(
          () => onScopeDispose(
            () => (
              // deferred: the watchers this unmount stops still report to the owner
              Promise.resolve().then(() => {
                instance = null;
                if (watcherJob) watcherJob.i = null;
              })
            )
          )
        );
        baseWatchOptions.onStop = () => ownerScope.stop();
      } else {
        instance = null;
      }
    }
    baseWatchOptions.call = (fn3, type, args) => callWithAsyncErrorHandling(fn3, instance, type, args);
    let isPre = false;
    if (flush === "post") {
      baseWatchOptions.scheduler = (job) => {
        job.i = instance;
        queuePostRenderEffect(job, instance && instance.suspense);
      };
    } else if (flush !== "sync") {
      isPre = true;
      baseWatchOptions.scheduler = (job, isFirstRun) => {
        if (isFirstRun) {
          job();
        } else {
          queueJob(job);
        }
      };
    }
    baseWatchOptions.augmentJob = (job) => {
      watcherJob = job;
      if (cb) {
        job.flags |= 4;
      }
      if (isPre) {
        job.flags |= 2;
        if (instance) {
          job.id = instance.uid;
          job.i = instance;
        }
      }
    };
    const watchHandle = watch(source, cb, baseWatchOptions);
    if (isInSSRComponentSetup) {
      if (ssrCleanup) {
        ssrCleanup.push(watchHandle);
      } else if (runsImmediately) {
        watchHandle();
      }
    }
    return watchHandle;
  }
  function instanceWatch(source, value, options) {
    const publicThis = this.proxy;
    const getter = isString(source) ? source.includes(".") ? createPathGetter(publicThis, source) : () => publicThis[source] : source.bind(publicThis, publicThis);
    let cb;
    if (isFunction(value)) {
      cb = value;
    } else {
      cb = value.handler;
      options = value;
    }
    const reset = setCurrentInstance(this);
    const res = doWatch(getter, cb.bind(publicThis), options);
    reset();
    return res;
  }
  function createPathGetter(ctx, path) {
    const segments = path.split(".");
    return () => {
      let cur = ctx;
      for (let i3 = 0; i3 < segments.length && cur; i3++) {
        cur = cur[segments[i3]];
      }
      return cur;
    };
  }
  var TeleportEndKey = /* @__PURE__ */ Symbol("_vte");
  var isTeleport = (type) => type.__isTeleport;
  var leaveCbKey = /* @__PURE__ */ Symbol("_leaveCb");
  function findNonCommentChild(children) {
    let child = children[0];
    if (children.length > 1) {
      let hasFound = false;
      for (const c3 of children) {
        if (c3.type !== Comment) {
          if (hasFound) {
            warn$1(
              "<transition> can only be used on a single element or component. Use <transition-group> for lists."
            );
            break;
          }
          child = c3;
          hasFound = true;
          if (false) break;
        }
      }
    }
    return child;
  }
  function getInnerChild$1(vnode) {
    if (!isKeepAlive(vnode)) {
      if (isTeleport(vnode.type) && vnode.children) {
        return findNonCommentChild(vnode.children);
      }
      return vnode;
    }
    if (vnode.component) {
      return vnode.component.subTree;
    }
    const { shapeFlag, children } = vnode;
    if (children) {
      if (shapeFlag & 16) {
        return children[0];
      }
      if (shapeFlag & 32 && isFunction(children.default)) {
        return children.default();
      }
    }
  }
  function setTransitionHooks(vnode, hooks) {
    if (vnode.shapeFlag & 6 && vnode.component) {
      vnode.transition = hooks;
      const subTree = vnode.component.subTree;
      setTransitionHooks(
        isTeleport(subTree.type) ? getInnerChild$1(subTree) || subTree : subTree,
        hooks
      );
    } else if (vnode.shapeFlag & 128) {
      const suspense = vnode.suspense;
      if (suspense) {
        const branch = suspense.isHydrating ? suspense.pendingBranch : suspense.activeBranch;
        if (branch) {
          setTransitionHooks(branch, hooks.clone(branch));
        }
      } else {
        vnode.ssContent.transition = hooks.clone(vnode.ssContent);
        vnode.ssFallback.transition = hooks.clone(vnode.ssFallback);
      }
    } else {
      vnode.transition = hooks;
      if (vnode.type === Fragment && isArray(vnode.children)) {
        const child = filterSingleRoot(vnode.children, false);
        if (child) {
          setTransitionHooks(child, hooks);
        }
      }
    }
  }
  function getTransitionRoot(vnode) {
    if (vnode.component) {
      return getTransitionRoot(vnode.component.subTree);
    }
    if (vnode.type === Fragment) {
      const child = isArray(vnode.children) && filterSingleRoot(vnode.children, false);
      return child ? getTransitionRoot(child) : void 0;
    }
    if (vnode.type !== Comment) {
      return vnode;
    }
  }
  // @__NO_SIDE_EFFECTS__
  function defineComponent(options, extraOptions) {
    return isFunction(options) ? (
      // #8236: extend call and options.name access are considered side-effects
      // by Rollup, so we have to wrap it in a pure-annotated IIFE.
      /* @__PURE__ */ (() => extend({ name: options.name }, extraOptions, { setup: options }))()
    ) : options;
  }
  function markAsyncBoundary(instance) {
    instance.ids = [instance.ids[0] + instance.ids[2]++ + "-", 0, 0];
  }
  var knownTemplateRefs = /* @__PURE__ */ new WeakSet();
  function useTemplateRef(key) {
    const i3 = getCurrentInstance();
    const r4 = shallowRef(null);
    if (i3) {
      const refs = i3.refs === EMPTY_OBJ ? i3.refs = {} : i3.refs;
      if (isTemplateRefKey(refs, key)) {
        warn$1(`useTemplateRef('${key}') already exists.`);
      } else {
        Object.defineProperty(refs, key, {
          enumerable: true,
          get: () => r4.value,
          set: (val) => r4.value = val
        });
      }
    } else if (true) {
      warn$1(
        `useTemplateRef() is called when there is no active component instance to be associated with.`
      );
    }
    const ret = true ? readonly(r4) : r4;
    if (true) {
      knownTemplateRefs.add(ret);
    }
    return ret;
  }
  function isTemplateRefKey(refs, key) {
    let desc;
    return !!((desc = Object.getOwnPropertyDescriptor(refs, key)) && !desc.configurable);
  }
  var pendingSetRefMap = /* @__PURE__ */ new WeakMap();
  function setRef(rawRef, oldRawRef, parentSuspense, vnode, isUnmount = false) {
    if (isArray(rawRef)) {
      rawRef.forEach(
        (r4, i3) => setRef(
          r4,
          oldRawRef && (isArray(oldRawRef) ? oldRawRef[i3] : oldRawRef),
          parentSuspense,
          vnode,
          isUnmount
        )
      );
      return;
    }
    if (isAsyncWrapper(vnode) && !isUnmount) {
      if (vnode.shapeFlag & 512 && vnode.type.__asyncResolved && vnode.component.subTree.component) {
        setRef(rawRef, oldRawRef, parentSuspense, vnode.component.subTree);
      }
      return;
    }
    const refValue = vnode.shapeFlag & 4 ? getComponentPublicInstance(vnode.component) : vnode.el;
    const value = isUnmount ? null : refValue;
    const { i: owner, r: ref2 } = rawRef;
    if (!owner) {
      warn$1(
        `Missing ref owner context. ref cannot be used on hoisted vnodes. A vnode with ref must be created inside the render function.`
      );
      return;
    }
    const oldRef = oldRawRef && oldRawRef.r;
    const refs = owner.refs === EMPTY_OBJ ? owner.refs = {} : owner.refs;
    const setupState = owner.setupState;
    const rawSetupState = toRaw(setupState);
    const canSetSetupRef = setupState === EMPTY_OBJ ? NO : (key) => {
      if (true) {
        if (hasOwn(rawSetupState, key) && !isRef2(rawSetupState[key])) {
          warn$1(
            `Template ref "${key}" used on a non-ref value. It will not work in the production build.`
          );
        }
        if (knownTemplateRefs.has(rawSetupState[key])) {
          return false;
        }
      }
      if (isTemplateRefKey(refs, key)) {
        return false;
      }
      return hasOwn(rawSetupState, key);
    };
    const canSetRef = (ref22, key) => {
      if (knownTemplateRefs.has(ref22)) {
        return false;
      }
      if (key && isTemplateRefKey(refs, key)) {
        return false;
      }
      return true;
    };
    if (oldRef != null && oldRef !== ref2) {
      invalidatePendingSetRef(oldRawRef);
      if (isString(oldRef)) {
        refs[oldRef] = null;
        if (canSetSetupRef(oldRef)) {
          setupState[oldRef] = null;
        }
      } else if (isRef2(oldRef)) {
        const oldRawRefAtom = oldRawRef;
        if (canSetRef(oldRef, oldRawRefAtom.k)) {
          oldRef.value = null;
        }
        if (oldRawRefAtom.k) refs[oldRawRefAtom.k] = null;
      }
    }
    if (isFunction(ref2)) {
      callWithErrorHandling(ref2, owner, 12, [value, refs]);
    } else {
      const _isString = isString(ref2);
      const _isRef = isRef2(ref2);
      if (_isString || _isRef) {
        const doSet = () => {
          if (rawRef.f) {
            const existing = _isString ? canSetSetupRef(ref2) ? setupState[ref2] : refs[ref2] : canSetRef(ref2) || !rawRef.k ? ref2.value : refs[rawRef.k];
            if (isUnmount) {
              isArray(existing) && remove(existing, refValue);
            } else {
              if (!isArray(existing)) {
                if (_isString) {
                  refs[ref2] = [refValue];
                  if (canSetSetupRef(ref2)) {
                    setupState[ref2] = refs[ref2];
                  }
                } else {
                  const newVal = [refValue];
                  if (canSetRef(ref2, rawRef.k)) {
                    ref2.value = newVal;
                  }
                  if (rawRef.k) refs[rawRef.k] = newVal;
                }
              } else if (!existing.includes(refValue)) {
                existing.push(refValue);
              }
            }
          } else if (_isString) {
            refs[ref2] = value;
            if (canSetSetupRef(ref2)) {
              setupState[ref2] = value;
            }
          } else if (_isRef) {
            if (canSetRef(ref2, rawRef.k)) {
              ref2.value = value;
            }
            if (rawRef.k) refs[rawRef.k] = value;
          } else if (true) {
            warn$1("Invalid template ref type:", ref2, `(${typeof ref2})`);
          }
        };
        if (value) {
          const job = () => {
            doSet();
            pendingSetRefMap.delete(rawRef);
          };
          job.id = -1;
          pendingSetRefMap.set(rawRef, job);
          queuePostRenderEffect(job, parentSuspense);
        } else {
          invalidatePendingSetRef(rawRef);
          doSet();
        }
      } else if (true) {
        warn$1("Invalid template ref type:", ref2, `(${typeof ref2})`);
      }
    }
  }
  function invalidatePendingSetRef(rawRef) {
    const pendingSetRef = pendingSetRefMap.get(rawRef);
    if (pendingSetRef) {
      pendingSetRef.flags |= 8;
      pendingSetRefMap.delete(rawRef);
    }
  }
  var requestIdleCallback = getGlobalThis().requestIdleCallback || ((cb) => setTimeout(cb, 1));
  var cancelIdleCallback = getGlobalThis().cancelIdleCallback || ((id) => clearTimeout(id));
  var isAsyncWrapper = (i3) => !!i3.type.__asyncLoader;
  var isKeepAlive = (vnode) => vnode.type.__isKeepAlive;
  function onActivated(hook, target) {
    registerKeepAliveHook(hook, "a", target);
  }
  function onDeactivated(hook, target) {
    registerKeepAliveHook(hook, "da", target);
  }
  function registerKeepAliveHook(hook, type, target = currentInstance) {
    const wrappedHook = hook.__wdc || (hook.__wdc = () => {
      let current = target;
      while (current) {
        if (current.isDeactivated) {
          return;
        }
        current = current.parent;
      }
      return hook();
    });
    injectHook(type, wrappedHook, target);
    if (target) {
      let current = target.parent;
      while (current && current.parent) {
        if (isKeepAlive(current.parent.vnode)) {
          injectToKeepAliveRoot(wrappedHook, type, target, current);
        }
        current = current.parent;
      }
    }
  }
  function injectToKeepAliveRoot(hook, type, target, keepAliveRoot) {
    const injected = injectHook(
      type,
      hook,
      keepAliveRoot,
      true
      /* prepend */
    );
    const removal = injectHook(
      "um",
      () => remove(keepAliveRoot[type], injected),
      target
    );
    removal.flags = 16;
  }
  function injectHook(type, hook, target = currentInstance, prepend = false) {
    if (target) {
      const hooks = target[type] || (target[type] = []);
      const wrappedHook = hook.__weh || (hook.__weh = (...args) => {
        pauseTracking();
        const reset = setCurrentInstance(target);
        const res = callWithAsyncErrorHandling(hook, target, type, args);
        reset();
        resetTracking();
        return res;
      });
      if (prepend) {
        hooks.unshift(wrappedHook);
      } else {
        hooks.push(wrappedHook);
      }
      return wrappedHook;
    } else if (true) {
      const apiName = toHandlerKey(ErrorTypeStrings$1[type].replace(/ hook$/, ""));
      warn$1(
        `${apiName} is called when there is no active component instance to be associated with. Lifecycle injection APIs can only be used during execution of setup(). If you are using async setup(), make sure to register lifecycle hooks before the first await statement.`
      );
    }
  }
  var createHook = (lifecycle) => (hook, target = currentInstance) => {
    if (!isInSSRComponentSetup || lifecycle === "sp") {
      injectHook(lifecycle, (...args) => hook(...args), target);
    }
  };
  var onBeforeMount = createHook("bm");
  var onMounted = createHook("m");
  var onBeforeUpdate = createHook(
    "bu"
  );
  var onUpdated = createHook("u");
  var onBeforeUnmount = createHook(
    "bum"
  );
  var onUnmounted = createHook("um");
  var onServerPrefetch = createHook(
    "sp"
  );
  var onRenderTriggered = createHook("rtg");
  var onRenderTracked = createHook("rtc");
  function onErrorCaptured(hook, target = currentInstance) {
    injectHook("ec", hook, target);
  }
  var COMPONENTS = "components";
  function resolveComponent(name, maybeSelfReference) {
    return resolveAsset(COMPONENTS, name, true, maybeSelfReference) || name;
  }
  var NULL_DYNAMIC_COMPONENT = /* @__PURE__ */ Symbol.for("v-ndc");
  function resolveAsset(type, name, warnMissing = true, maybeSelfReference = false) {
    const instance = currentRenderingInstance || currentInstance;
    if (instance) {
      const Component = instance.type;
      if (type === COMPONENTS) {
        const selfName = getComponentName(
          Component,
          false
        );
        if (selfName && (selfName === name || selfName === camelize(name) || selfName === capitalize(camelize(name)))) {
          return Component;
        }
      }
      const res = (
        // local registration
        // check instance[type] first which is resolved for options API
        resolve(instance[type] || Component[type], name) || // global registration
        resolve(instance.appContext[type], name)
      );
      if (!res && maybeSelfReference) {
        return Component;
      }
      if (warnMissing && !res) {
        const extra = type === COMPONENTS ? `
If this is a native custom element, make sure to exclude it from component resolution via compilerOptions.isCustomElement.` : ``;
        warn$1(`Failed to resolve ${type.slice(0, -1)}: ${name}${extra}`);
      }
      return res;
    } else if (true) {
      warn$1(
        `resolve${capitalize(type.slice(0, -1))} can only be used in render() or setup().`
      );
    }
  }
  function resolve(registry, name) {
    return registry && (registry[name] || registry[camelize(name)] || registry[capitalize(camelize(name))]);
  }
  function renderList(source, renderItem, cache, index) {
    let ret;
    const cached = cache && cache[index];
    const sourceIsArray = isArray(source);
    if (sourceIsArray || isString(source)) {
      const sourceIsReactiveArray = sourceIsArray && isReactive(source);
      let needsWrap = false;
      let isReadonlySource = false;
      if (sourceIsReactiveArray) {
        needsWrap = !isShallow(source);
        isReadonlySource = isReadonly(source);
        source = shallowReadArray(source);
      }
      ret = new Array(source.length);
      for (let i3 = 0, l3 = source.length; i3 < l3; i3++) {
        ret[i3] = renderItem(
          needsWrap ? isReadonlySource ? toReadonly(toReactive(source[i3])) : toReactive(source[i3]) : source[i3],
          i3,
          void 0,
          cached && cached[i3]
        );
      }
    } else if (typeof source === "number") {
      if (!Number.isInteger(source) || source < 0) {
        if (true) {
          warn$1(
            `The v-for range expects a positive integer value but got ${source}.`
          );
        }
        ret = [];
      } else {
        ret = new Array(source);
        for (let i3 = 0; i3 < source; i3++) {
          ret[i3] = renderItem(i3 + 1, i3, void 0, cached && cached[i3]);
        }
      }
    } else if (isObject(source)) {
      if (source[Symbol.iterator]) {
        ret = Array.from(
          source,
          (item, i3) => renderItem(item, i3, void 0, cached && cached[i3])
        );
      } else {
        const keys = Object.keys(source);
        ret = new Array(keys.length);
        for (let i3 = 0, l3 = keys.length; i3 < l3; i3++) {
          const key = keys[i3];
          ret[i3] = renderItem(source[key], key, i3, cached && cached[i3]);
        }
      }
    } else {
      ret = [];
    }
    if (cache) {
      cache[index] = ret;
    }
    return ret;
  }
  var getPublicInstance = (i3) => {
    if (!i3) return null;
    if (isStatefulComponent(i3)) return getComponentPublicInstance(i3);
    return getPublicInstance(i3.parent);
  };
  var resolveDevRootEl = (vnode) => {
    let found = false;
    while (true) {
      if (vnode.patchFlag > 0 && vnode.patchFlag & 2048) {
        const root = filterSingleRoot(vnode.children);
        if (!root) {
          return;
        }
        vnode = root;
        found = true;
        continue;
      }
      const component = vnode.component;
      if (component && component.subTree) {
        vnode = component.subTree;
        continue;
      }
      const suspense = vnode.suspense;
      if (suspense && suspense.activeBranch) {
        vnode = suspense.activeBranch;
        continue;
      }
      return found ? vnode.el : void 0;
    }
  };
  var getDevRootFragmentEl = (i3) => {
    const el2 = i3.subTree && resolveDevRootEl(i3.subTree);
    return el2 === void 0 ? i3.vnode.el : el2;
  };
  var publicPropertiesMap = (
    // Move PURE marker to new line to workaround compiler discarding it
    // due to type annotation
    /* @__PURE__ */ extend(/* @__PURE__ */ Object.create(null), {
      $: (i3) => i3,
      $el: (i3) => true ? getDevRootFragmentEl(i3) : i3.vnode.el,
      $data: (i3) => i3.data,
      $props: (i3) => true ? shallowReadonly(i3.props) : i3.props,
      $attrs: (i3) => true ? shallowReadonly(i3.attrs) : i3.attrs,
      $slots: (i3) => true ? shallowReadonly(i3.slots) : i3.slots,
      $refs: (i3) => true ? shallowReadonly(i3.refs) : i3.refs,
      $parent: (i3) => getPublicInstance(i3.parent),
      $root: (i3) => getPublicInstance(i3.root),
      $host: (i3) => i3.ce,
      $emit: (i3) => i3.emit,
      $options: (i3) => __VUE_OPTIONS_API__ ? resolveMergedOptions(i3) : i3.type,
      $forceUpdate: (i3) => i3.f || (i3.f = () => {
        queueJob(i3.update);
      }),
      $nextTick: (i3) => i3.n || (i3.n = nextTick.bind(i3.proxy)),
      $watch: (i3) => __VUE_OPTIONS_API__ ? instanceWatch.bind(i3) : NOOP
    })
  );
  var isReservedPrefix = (key) => key === "_" || key === "$";
  var hasSetupBinding = (state, key) => state !== EMPTY_OBJ && !state.__isScriptSetup && hasOwn(state, key);
  var PublicInstanceProxyHandlers = {
    get({ _: instance }, key) {
      if (key === "__v_skip") {
        return true;
      }
      const { ctx, setupState, data, props, accessCache, type, appContext } = instance;
      if (key === "__isVue") {
        return true;
      }
      if (key[0] !== "$") {
        const n4 = accessCache[key];
        if (n4 !== void 0) {
          switch (n4) {
            case 1:
              return setupState[key];
            case 2:
              return data[key];
            case 4:
              return ctx[key];
            case 3:
              return props[key];
          }
        } else if (hasSetupBinding(setupState, key)) {
          accessCache[key] = 1;
          return setupState[key];
        } else if (__VUE_OPTIONS_API__ && data !== EMPTY_OBJ && hasOwn(data, key)) {
          accessCache[key] = 2;
          return data[key];
        } else if (hasOwn(props, key)) {
          accessCache[key] = 3;
          return props[key];
        } else if (ctx !== EMPTY_OBJ && hasOwn(ctx, key)) {
          accessCache[key] = 4;
          return ctx[key];
        } else if (!__VUE_OPTIONS_API__ || shouldCacheAccess) {
          accessCache[key] = 0;
        }
      }
      const publicGetter = publicPropertiesMap[key];
      let cssModule, globalProperties;
      if (publicGetter) {
        if (key === "$attrs") {
          track(instance.attrs, "get", "");
          markAttrsAccessed();
        } else if (key === "$slots") {
          track(instance, "get", key);
        }
        return publicGetter(instance);
      } else if (
        // css module (injected by vue-loader)
        (cssModule = type.__cssModules) && (cssModule = cssModule[key])
      ) {
        return cssModule;
      } else if (ctx !== EMPTY_OBJ && hasOwn(ctx, key)) {
        accessCache[key] = 4;
        return ctx[key];
      } else if (
        // global properties
        globalProperties = appContext.config.globalProperties, hasOwn(globalProperties, key)
      ) {
        {
          return globalProperties[key];
        }
      } else if (currentRenderingInstance && (!isString(key) || // #1091 avoid internal isRef/isVNode checks on component instance leading
      // to infinite warning loop
      key.indexOf("__v") !== 0)) {
        if (data !== EMPTY_OBJ && isReservedPrefix(key[0]) && hasOwn(data, key)) {
          warn$1(
            `Property ${JSON.stringify(
              key
            )} must be accessed via $data because it starts with a reserved character ("$" or "_") and is not proxied on the render context.`
          );
        } else if (instance === currentRenderingInstance) {
          warn$1(
            `Property ${JSON.stringify(key)} was accessed during render but is not defined on instance.`
          );
        }
      }
    },
    set({ _: instance }, key, value) {
      const { data, setupState, ctx } = instance;
      if (hasSetupBinding(setupState, key)) {
        setupState[key] = value;
        return true;
      } else if (setupState.__isScriptSetup && hasOwn(setupState, key)) {
        warn$1(`Cannot mutate <script setup> binding "${key}" from Options API.`);
        return false;
      } else if (__VUE_OPTIONS_API__ && data !== EMPTY_OBJ && hasOwn(data, key)) {
        data[key] = value;
        return true;
      } else if (hasOwn(instance.props, key)) {
        warn$1(`Attempting to mutate prop "${key}". Props are readonly.`);
        return false;
      }
      if (key[0] === "$" && key.slice(1) in instance) {
        warn$1(
          `Attempting to mutate public property "${key}". Properties starting with $ are reserved and readonly.`
        );
        return false;
      } else {
        if (key in instance.appContext.config.globalProperties) {
          Object.defineProperty(ctx, key, {
            enumerable: true,
            configurable: true,
            value
          });
        } else {
          ctx[key] = value;
        }
      }
      return true;
    },
    has({
      _: { data, setupState, accessCache, ctx, appContext, props, type }
    }, key) {
      let cssModules;
      return !!(accessCache[key] || __VUE_OPTIONS_API__ && data !== EMPTY_OBJ && key[0] !== "$" && hasOwn(data, key) || hasSetupBinding(setupState, key) || hasOwn(props, key) || hasOwn(ctx, key) || hasOwn(publicPropertiesMap, key) || hasOwn(appContext.config.globalProperties, key) || (cssModules = type.__cssModules) && cssModules[key]);
    },
    defineProperty(target, key, descriptor) {
      if (descriptor.get != null) {
        target._.accessCache[key] = 0;
      } else if (hasOwn(descriptor, "value")) {
        this.set(target, key, descriptor.value, null);
      }
      return Reflect.defineProperty(target, key, descriptor);
    }
  };
  if (true) {
    PublicInstanceProxyHandlers.ownKeys = (target) => {
      warn$1(
        `Avoid app logic that relies on enumerating keys on a component instance. The keys will be empty in production mode to avoid performance overhead.`
      );
      return Reflect.ownKeys(target);
    };
  }
  function createDevRenderContext(instance) {
    const target = {};
    Object.defineProperty(target, `_`, {
      configurable: true,
      enumerable: false,
      get: () => instance
    });
    Object.keys(publicPropertiesMap).forEach((key) => {
      Object.defineProperty(target, key, {
        configurable: true,
        enumerable: false,
        get: () => publicPropertiesMap[key](instance),
        // intercepted by the proxy so no need for implementation,
        // but needed to prevent set errors
        set: NOOP
      });
    });
    return target;
  }
  function exposePropsOnRenderContext(instance) {
    const {
      ctx,
      propsOptions: [propsOptions]
    } = instance;
    if (propsOptions) {
      Object.keys(propsOptions).forEach((key) => {
        Object.defineProperty(ctx, key, {
          enumerable: true,
          configurable: true,
          get: () => instance.props[key],
          set: NOOP
        });
      });
    }
  }
  function exposeSetupStateOnRenderContext(instance) {
    const { ctx, setupState } = instance;
    Object.keys(toRaw(setupState)).forEach((key) => {
      if (!setupState.__isScriptSetup) {
        if (isReservedPrefix(key[0])) {
          warn$1(
            `setup() return property ${JSON.stringify(
              key
            )} should not start with "$" or "_" which are reserved prefixes for Vue internals.`
          );
          return;
        }
        Object.defineProperty(ctx, key, {
          enumerable: true,
          configurable: true,
          get: () => setupState[key],
          set: NOOP
        });
      }
    });
  }
  function normalizePropsOrEmits(props) {
    return isArray(props) ? props.reduce(
      (normalized, p4) => (normalized[p4] = null, normalized),
      {}
    ) : props;
  }
  function createDuplicateChecker() {
    const cache = /* @__PURE__ */ Object.create(null);
    return (type, key) => {
      if (cache[key]) {
        warn$1(`${type} property "${key}" is already defined in ${cache[key]}.`);
      } else {
        cache[key] = type;
      }
    };
  }
  var shouldCacheAccess = true;
  function applyOptions(instance) {
    const options = resolveMergedOptions(instance);
    const publicThis = instance.proxy;
    const ctx = instance.ctx;
    shouldCacheAccess = false;
    if (options.beforeCreate) {
      callHook(options.beforeCreate, instance, "bc");
    }
    const {
      // state
      data: dataOptions,
      computed: computedOptions,
      methods,
      watch: watchOptions,
      provide: provideOptions,
      inject: injectOptions,
      // lifecycle
      created,
      beforeMount,
      mounted,
      beforeUpdate,
      updated,
      activated,
      deactivated,
      beforeDestroy,
      beforeUnmount,
      destroyed,
      unmounted,
      render,
      renderTracked,
      renderTriggered,
      errorCaptured,
      serverPrefetch,
      // public API
      expose,
      inheritAttrs,
      // assets
      components,
      directives,
      filters
    } = options;
    const checkDuplicateProperties = true ? createDuplicateChecker() : null;
    if (true) {
      const [propsOptions] = instance.propsOptions;
      if (propsOptions) {
        for (const key in propsOptions) {
          checkDuplicateProperties("Props", key);
        }
      }
    }
    if (injectOptions) {
      resolveInjections(injectOptions, ctx, checkDuplicateProperties);
    }
    if (methods) {
      for (const key in methods) {
        const methodHandler = methods[key];
        if (isFunction(methodHandler)) {
          if (true) {
            Object.defineProperty(ctx, key, {
              value: methodHandler.bind(publicThis),
              configurable: true,
              enumerable: true,
              writable: true
            });
          } else {
            ctx[key] = methodHandler.bind(publicThis);
          }
          if (true) {
            checkDuplicateProperties("Methods", key);
          }
        } else if (true) {
          warn$1(
            `Method "${key}" has type "${typeof methodHandler}" in the component definition. Did you reference the function correctly?`
          );
        }
      }
    }
    if (dataOptions) {
      if (!isFunction(dataOptions)) {
        warn$1(
          `The data option must be a function. Plain object usage is no longer supported.`
        );
      }
      const data = dataOptions.call(publicThis, publicThis);
      if (isPromise(data)) {
        warn$1(
          `data() returned a Promise - note data() cannot be async; If you intend to perform data fetching before component renders, use async setup() + <Suspense>.`
        );
      }
      if (!isObject(data)) {
        warn$1(`data() should return an object.`);
      } else {
        instance.data = reactive(data);
        if (true) {
          for (const key in data) {
            checkDuplicateProperties("Data", key);
            if (!isReservedPrefix(key[0])) {
              Object.defineProperty(ctx, key, {
                configurable: true,
                enumerable: true,
                get: () => data[key],
                set: NOOP
              });
            }
          }
        }
      }
    }
    shouldCacheAccess = true;
    if (computedOptions) {
      for (const key in computedOptions) {
        const opt = computedOptions[key];
        const get = isFunction(opt) ? opt.bind(publicThis, publicThis) : isFunction(opt.get) ? opt.get.bind(publicThis, publicThis) : NOOP;
        if (get === NOOP) {
          warn$1(`Computed property "${key}" has no getter.`);
        }
        const set = !isFunction(opt) && isFunction(opt.set) ? opt.set.bind(publicThis) : true ? () => {
          warn$1(
            `Write operation failed: computed property "${key}" is readonly.`
          );
        } : NOOP;
        const c3 = computed2({
          get,
          set
        });
        Object.defineProperty(ctx, key, {
          enumerable: true,
          configurable: true,
          get: () => c3.value,
          set: (v2) => c3.value = v2
        });
        if (true) {
          checkDuplicateProperties("Computed", key);
        }
      }
    }
    if (watchOptions) {
      for (const key in watchOptions) {
        createWatcher(watchOptions[key], ctx, publicThis, key);
      }
    }
    if (provideOptions) {
      const provides = isFunction(provideOptions) ? provideOptions.call(publicThis) : provideOptions;
      Reflect.ownKeys(provides).forEach((key) => {
        provide(key, provides[key]);
      });
    }
    if (created) {
      callHook(created, instance, "c");
    }
    function registerLifecycleHook(register, hook) {
      if (isArray(hook)) {
        hook.forEach((_hook) => register(_hook.bind(publicThis)));
      } else if (hook) {
        register(hook.bind(publicThis));
      }
    }
    registerLifecycleHook(onBeforeMount, beforeMount);
    registerLifecycleHook(onMounted, mounted);
    registerLifecycleHook(onBeforeUpdate, beforeUpdate);
    registerLifecycleHook(onUpdated, updated);
    registerLifecycleHook(onActivated, activated);
    registerLifecycleHook(onDeactivated, deactivated);
    registerLifecycleHook(onErrorCaptured, errorCaptured);
    registerLifecycleHook(onRenderTracked, renderTracked);
    registerLifecycleHook(onRenderTriggered, renderTriggered);
    registerLifecycleHook(onBeforeUnmount, beforeUnmount);
    registerLifecycleHook(onUnmounted, unmounted);
    registerLifecycleHook(onServerPrefetch, serverPrefetch);
    if (isArray(expose)) {
      if (expose.length) {
        const exposed = instance.exposed || (instance.exposed = {});
        expose.forEach((key) => {
          Object.defineProperty(exposed, key, {
            get: () => publicThis[key],
            set: (val) => publicThis[key] = val,
            enumerable: true
          });
        });
      } else if (!instance.exposed) {
        instance.exposed = {};
      }
    }
    if (render && instance.render === NOOP) {
      instance.render = render;
    }
    if (inheritAttrs != null) {
      instance.inheritAttrs = inheritAttrs;
    }
    if (components) instance.components = components;
    if (directives) instance.directives = directives;
    if (serverPrefetch) {
      markAsyncBoundary(instance);
    }
  }
  function resolveInjections(injectOptions, ctx, checkDuplicateProperties = NOOP) {
    if (isArray(injectOptions)) {
      injectOptions = normalizeInject(injectOptions);
    }
    for (const key in injectOptions) {
      const opt = injectOptions[key];
      let injected;
      if (isObject(opt)) {
        if ("default" in opt) {
          injected = inject(
            opt.from || key,
            opt.default,
            true
          );
        } else {
          injected = inject(opt.from || key);
        }
      } else {
        injected = inject(opt);
      }
      if (isRef2(injected)) {
        Object.defineProperty(ctx, key, {
          enumerable: true,
          configurable: true,
          get: () => injected.value,
          set: (v2) => injected.value = v2
        });
      } else {
        ctx[key] = injected;
      }
      if (true) {
        checkDuplicateProperties("Inject", key);
      }
    }
  }
  function callHook(hook, instance, type) {
    callWithAsyncErrorHandling(
      isArray(hook) ? hook.map((h4) => h4.bind(instance.proxy)) : hook.bind(instance.proxy),
      instance,
      type
    );
  }
  function createWatcher(raw, ctx, publicThis, key) {
    let getter = key.includes(".") ? createPathGetter(publicThis, key) : () => publicThis[key];
    if (isString(raw)) {
      const handler = ctx[raw];
      if (isFunction(handler)) {
        {
          watch2(getter, handler);
        }
      } else if (true) {
        warn$1(`Invalid watch handler specified by key "${raw}"`, handler);
      }
    } else if (isFunction(raw)) {
      {
        watch2(getter, raw.bind(publicThis));
      }
    } else if (isObject(raw)) {
      if (isArray(raw)) {
        raw.forEach((r4) => createWatcher(r4, ctx, publicThis, key));
      } else {
        const handler = isFunction(raw.handler) ? raw.handler.bind(publicThis) : ctx[raw.handler];
        if (isFunction(handler)) {
          watch2(getter, handler, raw);
        } else if (true) {
          warn$1(`Invalid watch handler specified by key "${raw.handler}"`, handler);
        }
      }
    } else if (true) {
      warn$1(`Invalid watch option: "${key}"`, raw);
    }
  }
  function resolveMergedOptions(instance) {
    const base = instance.type;
    const { mixins, extends: extendsOptions } = base;
    const {
      mixins: globalMixins,
      optionsCache: cache,
      config: { optionMergeStrategies }
    } = instance.appContext;
    const cached = cache.get(base);
    let resolved;
    if (cached) {
      resolved = cached;
    } else if (!globalMixins.length && !mixins && !extendsOptions) {
      {
        resolved = base;
      }
    } else {
      resolved = {};
      if (globalMixins.length) {
        globalMixins.forEach(
          (m3) => mergeOptions(resolved, m3, optionMergeStrategies, true)
        );
      }
      mergeOptions(resolved, base, optionMergeStrategies);
    }
    if (isObject(base)) {
      cache.set(base, resolved);
    }
    return resolved;
  }
  function mergeOptions(to, from, strats, asMixin = false) {
    const { mixins, extends: extendsOptions } = from;
    if (extendsOptions) {
      mergeOptions(to, extendsOptions, strats, true);
    }
    if (mixins) {
      mixins.forEach(
        (m3) => mergeOptions(to, m3, strats, true)
      );
    }
    for (const key in from) {
      if (asMixin && key === "expose") {
        warn$1(
          `"expose" option is ignored when declared in mixins or extends. It should only be declared in the base component itself.`
        );
      } else {
        const strat = internalOptionMergeStrats[key] || strats && strats[key];
        to[key] = strat ? strat(to[key], from[key]) : from[key];
      }
    }
    return to;
  }
  var internalOptionMergeStrats = {
    data: mergeDataFn,
    props: mergeEmitsOrPropsOptions,
    emits: mergeEmitsOrPropsOptions,
    // objects
    methods: mergeObjectOptions,
    computed: mergeObjectOptions,
    // lifecycle
    beforeCreate: mergeAsArray,
    created: mergeAsArray,
    beforeMount: mergeAsArray,
    mounted: mergeAsArray,
    beforeUpdate: mergeAsArray,
    updated: mergeAsArray,
    beforeDestroy: mergeAsArray,
    beforeUnmount: mergeAsArray,
    destroyed: mergeAsArray,
    unmounted: mergeAsArray,
    activated: mergeAsArray,
    deactivated: mergeAsArray,
    errorCaptured: mergeAsArray,
    serverPrefetch: mergeAsArray,
    // assets
    components: mergeObjectOptions,
    directives: mergeObjectOptions,
    // watch
    watch: mergeWatchOptions,
    // provide / inject
    provide: mergeDataFn,
    inject: mergeInject
  };
  function mergeDataFn(to, from) {
    if (!from) {
      return to;
    }
    if (!to) {
      return from;
    }
    return function mergedDataFn() {
      return extend(
        isFunction(to) ? to.call(this, this) : to,
        isFunction(from) ? from.call(this, this) : from
      );
    };
  }
  function mergeInject(to, from) {
    return mergeObjectOptions(normalizeInject(to), normalizeInject(from));
  }
  function normalizeInject(raw) {
    if (isArray(raw)) {
      const res = {};
      for (let i3 = 0; i3 < raw.length; i3++) {
        res[raw[i3]] = raw[i3];
      }
      return res;
    }
    return raw;
  }
  function mergeAsArray(to, from) {
    return to ? [...new Set([].concat(to, from))] : from;
  }
  function mergeObjectOptions(to, from) {
    return to ? extend(/* @__PURE__ */ Object.create(null), to, from) : from;
  }
  function mergeEmitsOrPropsOptions(to, from) {
    if (to) {
      if (isArray(to) && isArray(from)) {
        return [.../* @__PURE__ */ new Set([...to, ...from])];
      }
      return extend(
        /* @__PURE__ */ Object.create(null),
        normalizePropsOrEmits(to),
        normalizePropsOrEmits(from != null ? from : {})
      );
    } else {
      return from;
    }
  }
  function mergeWatchOptions(to, from) {
    if (!to) return from;
    if (!from) return to;
    const merged = extend(/* @__PURE__ */ Object.create(null), to);
    for (const key in from) {
      merged[key] = mergeAsArray(to[key], from[key]);
    }
    return merged;
  }
  function createAppContext() {
    return {
      app: null,
      config: {
        isNativeTag: NO,
        performance: false,
        globalProperties: {},
        optionMergeStrategies: {},
        errorHandler: void 0,
        warnHandler: void 0,
        compilerOptions: {}
      },
      mixins: [],
      components: {},
      directives: {},
      provides: /* @__PURE__ */ Object.create(null),
      optionsCache: /* @__PURE__ */ new WeakMap(),
      propsCache: /* @__PURE__ */ new WeakMap(),
      emitsCache: /* @__PURE__ */ new WeakMap()
    };
  }
  var uid$1 = 0;
  function createAppAPI(render, hydrate) {
    return function createApp2(rootComponent, rootProps = null) {
      if (!isFunction(rootComponent)) {
        rootComponent = extend({}, rootComponent);
      }
      if (rootProps != null && !isObject(rootProps)) {
        warn$1(`root props passed to app.mount() must be an object.`);
        rootProps = null;
      }
      const context = createAppContext();
      const installedPlugins = /* @__PURE__ */ new WeakSet();
      const pluginCleanupFns = [];
      let isMounted = false;
      const app = context.app = {
        _uid: uid$1++,
        _component: rootComponent,
        _props: rootProps,
        _container: null,
        _context: context,
        _instance: null,
        version,
        get config() {
          return context.config;
        },
        set config(v2) {
          if (true) {
            warn$1(
              `app.config cannot be replaced. Modify individual options instead.`
            );
          }
        },
        use(plugin, ...options) {
          if (installedPlugins.has(plugin)) {
            warn$1(`Plugin has already been applied to target app.`);
          } else if (plugin && isFunction(plugin.install)) {
            installedPlugins.add(plugin);
            plugin.install(app, ...options);
          } else if (isFunction(plugin)) {
            installedPlugins.add(plugin);
            plugin(app, ...options);
          } else if (true) {
            warn$1(
              `A plugin must either be a function or an object with an "install" function.`
            );
          }
          return app;
        },
        mixin(mixin) {
          if (__VUE_OPTIONS_API__) {
            if (!context.mixins.includes(mixin)) {
              context.mixins.push(mixin);
            } else if (true) {
              warn$1(
                "Mixin has already been applied to target app" + (mixin.name ? `: ${mixin.name}` : "")
              );
            }
          } else if (true) {
            warn$1("Mixins are only available in builds supporting Options API");
          }
          return app;
        },
        component(name, component) {
          if (true) {
            validateComponentName(name, context.config);
          }
          if (!component) {
            return context.components[name];
          }
          if (context.components[name]) {
            warn$1(`Component "${name}" has already been registered in target app.`);
          }
          context.components[name] = component;
          return app;
        },
        directive(name, directive) {
          if (true) {
            validateDirectiveName(name);
          }
          if (!directive) {
            return context.directives[name];
          }
          if (context.directives[name]) {
            warn$1(`Directive "${name}" has already been registered in target app.`);
          }
          context.directives[name] = directive;
          return app;
        },
        mount(rootContainer, isHydrate, namespace) {
          if (!isMounted) {
            if (rootContainer.__vue_app__) {
              warn$1(
                `There is already an app instance mounted on the host container.
 If you want to mount another app on the same host container, you need to unmount the previous app by calling \`app.unmount()\` first.`
              );
            }
            const vnode = app._ceVNode || createVNode(rootComponent, rootProps);
            vnode.appContext = context;
            if (namespace === true) {
              namespace = "svg";
            } else if (namespace === false) {
              namespace = void 0;
            }
            if (true) {
              context.reload = () => {
                const cloned = cloneVNode(vnode);
                cloned.el = null;
                render(cloned, rootContainer, namespace);
              };
            }
            if (isHydrate && hydrate) {
              hydrate(vnode, rootContainer);
            } else {
              render(vnode, rootContainer, namespace);
            }
            isMounted = true;
            app._container = rootContainer;
            rootContainer.__vue_app__ = app;
            if (true) {
              app._instance = vnode.component;
              devtoolsInitApp(app, version);
            }
            return getComponentPublicInstance(vnode.component);
          } else if (true) {
            warn$1(
              `App has already been mounted.
If you want to remount the same app, move your app creation logic into a factory function and create fresh app instances for each mount - e.g. \`const createMyApp = () => createApp(App)\``
            );
          }
        },
        onUnmount(cleanupFn) {
          if (typeof cleanupFn !== "function") {
            warn$1(
              `Expected function as first argument to app.onUnmount(), but got ${typeof cleanupFn}`
            );
          }
          pluginCleanupFns.push(cleanupFn);
        },
        unmount() {
          if (isMounted) {
            callWithAsyncErrorHandling(
              pluginCleanupFns,
              app._instance,
              16
            );
            render(null, app._container);
            if (true) {
              app._instance = null;
              devtoolsUnmountApp(app);
            }
            delete app._container.__vue_app__;
          } else if (true) {
            warn$1(`Cannot unmount an app that is not mounted.`);
          }
        },
        provide(key, value) {
          if (key in context.provides) {
            if (hasOwn(context.provides, key)) {
              warn$1(
                `App already provides property with key "${String(key)}". It will be overwritten with the new value.`
              );
            } else {
              warn$1(
                `App already provides property with key "${String(key)}" inherited from its parent element. It will be overwritten with the new value.`
              );
            }
          }
          context.provides[key] = value;
          return app;
        },
        runWithContext(fn3) {
          const lastApp = currentApp;
          currentApp = app;
          try {
            return fn3();
          } finally {
            currentApp = lastApp;
          }
        }
      };
      return app;
    };
  }
  var currentApp = null;
  var getModelModifiers = (props, modelName) => {
    return modelName === "modelValue" || modelName === "model-value" ? props.modelModifiers : props[`${modelName}Modifiers`] || props[`${camelize(modelName)}Modifiers`] || props[`${hyphenate(modelName)}Modifiers`];
  };
  function emit(instance, event, ...rawArgs) {
    if (instance.isUnmounted) return;
    const props = instance.vnode.props || EMPTY_OBJ;
    if (true) {
      const {
        emitsOptions,
        propsOptions: [propsOptions]
      } = instance;
      if (emitsOptions) {
        if (!(event in emitsOptions) && true) {
          if (!propsOptions || !(toHandlerKey(camelize(event)) in propsOptions)) {
            warn$1(
              `Component emitted event "${event}" but it is neither declared in the emits option nor as an "${toHandlerKey(camelize(event))}" prop.`
            );
          }
        } else {
          const validator = emitsOptions[event];
          if (isFunction(validator)) {
            const isValid = validator(...rawArgs);
            if (!isValid) {
              warn$1(
                `Invalid event arguments: event validation failed for event "${event}".`
              );
            }
          }
        }
      }
    }
    let args = rawArgs;
    const isModelListener2 = event.startsWith("update:");
    const modifiers = isModelListener2 && getModelModifiers(props, event.slice(7));
    if (modifiers) {
      if (modifiers.trim) {
        args = rawArgs.map((a5) => isString(a5) ? a5.trim() : a5);
      }
      if (modifiers.number) {
        args = args.map(looseToNumber);
      }
    }
    if (true) {
      devtoolsComponentEmit(instance, event, args);
    }
    if (true) {
      const lowerCaseEvent = event.toLowerCase();
      if (lowerCaseEvent !== event && props[toHandlerKey(lowerCaseEvent)]) {
        warn$1(
          `Event "${lowerCaseEvent}" is emitted in component ${formatComponentName(
            instance,
            instance.type
          )} but the handler is registered for "${event}". Note that HTML attributes are case-insensitive and you cannot use v-on to listen to camelCase events when using in-DOM templates. You should probably use "${hyphenate(
            event
          )}" instead of "${event}".`
        );
      }
    }
    let handlerName;
    let handler = props[handlerName = toHandlerKey(event)] || // also try camelCase event handler (#2249)
    props[handlerName = toHandlerKey(camelize(event))];
    if (!handler && isModelListener2) {
      handler = props[handlerName = toHandlerKey(hyphenate(event))];
    }
    if (handler) {
      callWithAsyncErrorHandling(
        handler,
        instance,
        6,
        args
      );
    }
    const onceHandler = props[handlerName + `Once`];
    if (onceHandler) {
      if (!instance.emitted) {
        instance.emitted = {};
      } else if (instance.emitted[handlerName]) {
        return;
      }
      instance.emitted[handlerName] = true;
      callWithAsyncErrorHandling(
        onceHandler,
        instance,
        6,
        args
      );
    }
  }
  var mixinEmitsCache = /* @__PURE__ */ new WeakMap();
  function normalizeEmitsOptions(comp, appContext, asMixin = false) {
    const cache = __VUE_OPTIONS_API__ && asMixin ? mixinEmitsCache : appContext.emitsCache;
    const cached = cache.get(comp);
    if (cached !== void 0) {
      return cached;
    }
    const raw = comp.emits;
    let normalized = {};
    let hasExtends = false;
    if (__VUE_OPTIONS_API__ && !isFunction(comp)) {
      const extendEmits = (raw2) => {
        const normalizedFromExtend = normalizeEmitsOptions(raw2, appContext, true);
        if (normalizedFromExtend) {
          hasExtends = true;
          extend(normalized, normalizedFromExtend);
        }
      };
      if (!asMixin && appContext.mixins.length) {
        appContext.mixins.forEach(extendEmits);
      }
      if (comp.extends) {
        extendEmits(comp.extends);
      }
      if (comp.mixins) {
        comp.mixins.forEach(extendEmits);
      }
    }
    if (!raw && !hasExtends) {
      if (isObject(comp)) {
        cache.set(comp, null);
      }
      return null;
    }
    if (isArray(raw)) {
      raw.forEach((key) => normalized[key] = null);
    } else {
      extend(normalized, raw);
    }
    if (isObject(comp)) {
      cache.set(comp, normalized);
    }
    return normalized;
  }
  function isEmitListener(options, key) {
    if (!options || !isOn(key)) {
      return false;
    }
    key = key.slice(2);
    key = key === "Once" ? key : key.replace(/Once$/, "");
    return hasOwn(options, key[0].toLowerCase() + key.slice(1)) || hasOwn(options, hyphenate(key)) || hasOwn(options, key);
  }
  var accessedAttrs = false;
  function markAttrsAccessed() {
    accessedAttrs = true;
  }
  function renderComponentRoot(instance) {
    const {
      type: Component,
      vnode,
      proxy,
      withProxy,
      propsOptions: [propsOptions],
      slots,
      attrs,
      emit: emit2,
      render,
      renderCache,
      props,
      data,
      setupState,
      ctx,
      inheritAttrs
    } = instance;
    const prev = setCurrentRenderingInstance(instance);
    let result;
    let fallthroughAttrs;
    if (true) {
      accessedAttrs = false;
    }
    try {
      if (vnode.shapeFlag & 4) {
        const proxyToUse = withProxy || proxy;
        const thisProxy = setupState.__isScriptSetup ? new Proxy(proxyToUse, {
          get(target, key, receiver) {
            warn$1(
              `Property '${String(
                key
              )}' was accessed via 'this'. Avoid using 'this' in templates.`
            );
            return Reflect.get(target, key, receiver);
          }
        }) : proxyToUse;
        result = normalizeVNode(
          render.call(
            thisProxy,
            proxyToUse,
            renderCache,
            true ? shallowReadonly(props) : props,
            setupState,
            data,
            ctx
          )
        );
        fallthroughAttrs = attrs;
      } else {
        const render2 = Component;
        if (attrs === props) {
          markAttrsAccessed();
        }
        result = normalizeVNode(
          render2.length > 1 ? render2(
            true ? shallowReadonly(props) : props,
            true ? {
              get attrs() {
                markAttrsAccessed();
                return shallowReadonly(attrs);
              },
              slots,
              emit: emit2
            } : { attrs, slots, emit: emit2 }
          ) : render2(
            true ? shallowReadonly(props) : props,
            null
          )
        );
        fallthroughAttrs = Component.props ? attrs : getFunctionalFallthrough(attrs);
      }
    } catch (err) {
      blockStack.length = 0;
      handleError(err, instance, 1);
      result = createVNode(Comment);
    }
    let root = result;
    let setRoot = void 0;
    if (result.patchFlag > 0 && result.patchFlag & 2048) {
      [root, setRoot] = getChildRoot(result);
    }
    if (fallthroughAttrs && inheritAttrs !== false) {
      const keys = Object.keys(fallthroughAttrs);
      const { shapeFlag } = root;
      if (keys.length) {
        if (shapeFlag & (1 | 6)) {
          if (propsOptions && keys.some(isModelListener)) {
            fallthroughAttrs = filterModelListeners(
              fallthroughAttrs,
              propsOptions
            );
          }
          root = cloneVNode(root, fallthroughAttrs, false, true);
        } else if (!accessedAttrs && root.type !== Comment) {
          const allAttrs = Object.keys(attrs);
          const eventAttrs = [];
          const extraAttrs = [];
          for (let i3 = 0, l3 = allAttrs.length; i3 < l3; i3++) {
            const key = allAttrs[i3];
            if (isOn(key)) {
              if (!isModelListener(key)) {
                eventAttrs.push(key[2].toLowerCase() + key.slice(3));
              }
            } else {
              extraAttrs.push(key);
            }
          }
          if (extraAttrs.length) {
            warn$1(
              `Extraneous non-props attributes (${extraAttrs.join(", ")}) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.`
            );
          }
          if (eventAttrs.length) {
            warn$1(
              `Extraneous non-emits event listeners (${eventAttrs.join(", ")}) were passed to component but could not be automatically inherited because component renders fragment or text root nodes. If the listener is intended to be a component custom event listener only, declare it using the "emits" option.`
            );
          }
        }
      }
    }
    if (vnode.dirs) {
      if (!isElementRoot(root)) {
        warn$1(
          `Runtime directive used on component with non-element root node. The directives will not function as intended.`
        );
      }
      root = cloneVNode(root, null, false, true);
      root.dirs = root.dirs ? root.dirs.concat(vnode.dirs) : vnode.dirs;
    }
    if (vnode.transition) {
      const child = isTeleport(root.type) ? getInnerChild$1(root) || root : root;
      if (!isElementRoot(child)) {
        warn$1(
          `Component inside <Transition> renders non-element root node that cannot be animated.`
        );
      }
      setTransitionHooks(child, vnode.transition);
    }
    if (setRoot) {
      setRoot(root);
    } else {
      result = root;
    }
    setCurrentRenderingInstance(prev);
    return result;
  }
  var getChildRoot = (vnode) => {
    const rawChildren = vnode.children;
    const dynamicChildren = vnode.dynamicChildren;
    const childRoot = filterSingleRoot(rawChildren, false);
    if (!childRoot) {
      return [vnode, void 0];
    } else if (childRoot.patchFlag > 0 && childRoot.patchFlag & 2048) {
      return getChildRoot(childRoot);
    }
    const index = rawChildren.indexOf(childRoot);
    const dynamicIndex = dynamicChildren ? dynamicChildren.indexOf(childRoot) : -1;
    const setRoot = (updatedRoot) => {
      rawChildren[index] = updatedRoot;
      if (dynamicChildren) {
        if (dynamicIndex > -1) {
          dynamicChildren[dynamicIndex] = updatedRoot;
        } else if (updatedRoot.patchFlag > 0) {
          vnode.dynamicChildren = [...dynamicChildren, updatedRoot];
        }
      }
    };
    return [normalizeVNode(childRoot), setRoot];
  };
  function filterSingleRoot(children, recurse = true) {
    let singleRoot;
    for (let i3 = 0; i3 < children.length; i3++) {
      const child = children[i3];
      if (isVNode(child)) {
        if (child.type !== Comment || child.children === "v-if") {
          if (singleRoot) {
            return;
          } else {
            singleRoot = child;
            if (recurse && singleRoot.patchFlag > 0 && singleRoot.patchFlag & 2048) {
              return filterSingleRoot(singleRoot.children);
            }
          }
        }
      } else {
        return;
      }
    }
    return singleRoot;
  }
  var getFunctionalFallthrough = (attrs) => {
    let res;
    for (const key in attrs) {
      if (key === "class" || key === "style" || isOn(key)) {
        (res || (res = {}))[key] = attrs[key];
      }
    }
    return res;
  };
  var filterModelListeners = (attrs, props) => {
    const res = {};
    for (const key in attrs) {
      if (!isModelListener(key) || !(key.slice(9) in props)) {
        res[key] = attrs[key];
      }
    }
    return res;
  };
  var isElementRoot = (vnode) => {
    return vnode.shapeFlag & (6 | 1) || vnode.type === Comment;
  };
  function shouldUpdateComponent(prevVNode, nextVNode, optimized) {
    const { props: prevProps, children: prevChildren, component } = prevVNode;
    const { props: nextProps, children: nextChildren, patchFlag } = nextVNode;
    const emits = component.emitsOptions;
    if ((prevChildren || nextChildren) && isHmrUpdating) {
      return true;
    }
    if (nextVNode.dirs || nextVNode.transition) {
      return true;
    }
    if (optimized && patchFlag >= 0) {
      if (patchFlag & 1024) {
        return true;
      }
      if (patchFlag & 16) {
        if (!prevProps) {
          return !!nextProps;
        }
        return hasPropsChanged(prevProps, nextProps, emits);
      } else if (patchFlag & 8) {
        const dynamicProps = nextVNode.dynamicProps;
        for (let i3 = 0; i3 < dynamicProps.length; i3++) {
          const key = dynamicProps[i3];
          if (hasPropValueChanged(nextProps, prevProps, key) && !isEmitListener(emits, key)) {
            return true;
          }
        }
      }
    } else {
      if (prevChildren || nextChildren) {
        if (!nextChildren || !nextChildren.$stable) {
          return true;
        }
      }
      if (prevProps === nextProps) {
        return false;
      }
      if (!prevProps) {
        return !!nextProps;
      }
      if (!nextProps) {
        return true;
      }
      return hasPropsChanged(prevProps, nextProps, emits);
    }
    return false;
  }
  function hasPropsChanged(prevProps, nextProps, emitsOptions) {
    const nextKeys = Object.keys(nextProps);
    if (nextKeys.length !== Object.keys(prevProps).length) {
      return true;
    }
    for (let i3 = 0; i3 < nextKeys.length; i3++) {
      const key = nextKeys[i3];
      if (!hasOwn(prevProps, key) || hasPropValueChanged(nextProps, prevProps, key) && !isEmitListener(emitsOptions, key)) {
        return true;
      }
    }
    return false;
  }
  function hasPropValueChanged(nextProps, prevProps, key) {
    const nextProp = nextProps[key];
    const prevProp = prevProps[key];
    if (key === "style" && isObject(nextProp) && isObject(prevProp)) {
      return !looseEqual(nextProp, prevProp);
    }
    return nextProp !== prevProp;
  }
  function updateHOCHostEl({ vnode, parent, suspense }, el2) {
    while (parent) {
      const root = parent.subTree;
      if (root.suspense && root.suspense.activeBranch === vnode) {
        root.suspense.vnode.el = root.el = el2;
        vnode = root;
      }
      if (root === vnode) {
        (vnode = parent.vnode).el = el2;
        parent = parent.parent;
      } else {
        break;
      }
    }
    if (suspense && suspense.activeBranch === vnode) {
      suspense.vnode.el = el2;
    }
  }
  var internalObjectProto = {};
  var createInternalObject = () => Object.create(internalObjectProto);
  var isInternalObject = (obj) => Object.getPrototypeOf(obj) === internalObjectProto;
  function initProps(instance, rawProps, isStateful, isSSR = false) {
    const props = {};
    const attrs = createInternalObject();
    instance.propsDefaults = /* @__PURE__ */ Object.create(null);
    setFullProps(instance, rawProps, props, attrs);
    for (const key in instance.propsOptions[0]) {
      if (!(key in props)) {
        props[key] = void 0;
      }
    }
    if (true) {
      validateProps(rawProps || {}, props, instance);
    }
    if (isStateful) {
      instance.props = isSSR ? props : shallowReactive(props);
    } else {
      if (!instance.type.props) {
        instance.props = attrs;
      } else {
        instance.props = props;
      }
    }
    instance.attrs = attrs;
  }
  function isInHmrContext(instance) {
    while (instance) {
      if (instance.type.__hmrId) return true;
      instance = instance.parent;
    }
  }
  function updateProps(instance, rawProps, rawPrevProps, optimized) {
    const {
      props,
      attrs,
      vnode: { patchFlag }
    } = instance;
    const rawCurrentProps = toRaw(props);
    const [options] = instance.propsOptions;
    let hasAttrsChanged = false;
    if (
      // always force full diff in dev
      // - #1942 if hmr is enabled with sfc component
      // - vite#872 non-sfc component used by sfc component
      !isInHmrContext(instance) && (optimized || patchFlag > 0) && !(patchFlag & 16)
    ) {
      if (patchFlag & 8) {
        const propsToUpdate = instance.vnode.dynamicProps;
        for (let i3 = 0; i3 < propsToUpdate.length; i3++) {
          let key = propsToUpdate[i3];
          if (isEmitListener(instance.emitsOptions, key)) {
            continue;
          }
          const value = rawProps[key];
          if (options) {
            if (hasOwn(attrs, key)) {
              if (value !== attrs[key]) {
                attrs[key] = value;
                hasAttrsChanged = true;
              }
            } else {
              const camelizedKey = camelize(key);
              props[camelizedKey] = resolvePropValue(
                options,
                rawCurrentProps,
                camelizedKey,
                value,
                instance,
                false
              );
            }
          } else {
            if (value !== attrs[key]) {
              attrs[key] = value;
              hasAttrsChanged = true;
            }
          }
        }
      }
    } else {
      if (setFullProps(instance, rawProps, props, attrs)) {
        hasAttrsChanged = true;
      }
      let kebabKey;
      for (const key in rawCurrentProps) {
        if (!rawProps || // for camelCase
        !hasOwn(rawProps, key) && // it's possible the original props was passed in as kebab-case
        // and converted to camelCase (#955)
        ((kebabKey = hyphenate(key)) === key || !hasOwn(rawProps, kebabKey))) {
          if (options) {
            if (rawPrevProps && // for camelCase
            (rawPrevProps[key] !== void 0 || // for kebab-case
            rawPrevProps[kebabKey] !== void 0)) {
              props[key] = resolvePropValue(
                options,
                rawCurrentProps,
                key,
                void 0,
                instance,
                true
              );
            }
          } else {
            delete props[key];
          }
        }
      }
      if (attrs !== rawCurrentProps) {
        for (const key in attrs) {
          if (!rawProps || !hasOwn(rawProps, key) && true) {
            delete attrs[key];
            hasAttrsChanged = true;
          }
        }
      }
    }
    if (hasAttrsChanged) {
      trigger(instance.attrs, "set", "");
    }
    if (true) {
      validateProps(rawProps || {}, props, instance);
    }
  }
  function setFullProps(instance, rawProps, props, attrs) {
    const [options, needCastKeys] = instance.propsOptions;
    let hasAttrsChanged = false;
    let rawCastValues;
    if (rawProps) {
      for (let key in rawProps) {
        if (isReservedProp(key)) {
          continue;
        }
        const value = rawProps[key];
        let camelKey;
        if (options && hasOwn(options, camelKey = camelize(key))) {
          if (!needCastKeys || !needCastKeys.includes(camelKey)) {
            props[camelKey] = value;
          } else {
            (rawCastValues || (rawCastValues = {}))[camelKey] = value;
          }
        } else if (!isEmitListener(instance.emitsOptions, key)) {
          if (!(key in attrs) || value !== attrs[key]) {
            attrs[key] = value;
            hasAttrsChanged = true;
          }
        }
      }
    }
    if (needCastKeys) {
      const rawCurrentProps = toRaw(props);
      const castValues = rawCastValues || EMPTY_OBJ;
      for (let i3 = 0; i3 < needCastKeys.length; i3++) {
        const key = needCastKeys[i3];
        props[key] = resolvePropValue(
          options,
          rawCurrentProps,
          key,
          castValues[key],
          instance,
          !hasOwn(castValues, key)
        );
      }
    }
    return hasAttrsChanged;
  }
  function resolvePropValue(options, props, key, value, instance, isAbsent) {
    const opt = options[key];
    if (opt != null) {
      const hasDefault = hasOwn(opt, "default");
      if (hasDefault && value === void 0) {
        const defaultValue = opt.default;
        if (opt.type !== Function && !opt.skipFactory && isFunction(defaultValue)) {
          const { propsDefaults } = instance;
          if (key in propsDefaults) {
            value = propsDefaults[key];
          } else {
            const reset = setCurrentInstance(instance);
            value = propsDefaults[key] = defaultValue.call(
              null,
              props
            );
            reset();
          }
        } else {
          value = defaultValue;
        }
        if (instance.ce) {
          instance.ce._setProp(key, value);
        }
      }
      if (opt[
        0
        /* shouldCast */
      ]) {
        if (isAbsent && !hasDefault) {
          value = false;
        } else if (opt[
          1
          /* shouldCastTrue */
        ] && (value === "" || value === hyphenate(key))) {
          value = true;
        }
      }
    }
    return value;
  }
  var mixinPropsCache = /* @__PURE__ */ new WeakMap();
  function normalizePropsOptions(comp, appContext, asMixin = false) {
    const cache = __VUE_OPTIONS_API__ && asMixin ? mixinPropsCache : appContext.propsCache;
    const cached = cache.get(comp);
    if (cached) {
      return cached;
    }
    const raw = comp.props;
    const normalized = {};
    const needCastKeys = [];
    let hasExtends = false;
    if (__VUE_OPTIONS_API__ && !isFunction(comp)) {
      const extendProps = (raw2) => {
        hasExtends = true;
        const [props, keys] = normalizePropsOptions(raw2, appContext, true);
        extend(normalized, props);
        if (keys) needCastKeys.push(...keys);
      };
      if (!asMixin && appContext.mixins.length) {
        appContext.mixins.forEach(extendProps);
      }
      if (comp.extends) {
        extendProps(comp.extends);
      }
      if (comp.mixins) {
        comp.mixins.forEach(extendProps);
      }
    }
    if (!raw && !hasExtends) {
      if (isObject(comp)) {
        cache.set(comp, EMPTY_ARR);
      }
      return EMPTY_ARR;
    }
    if (isArray(raw)) {
      for (let i3 = 0; i3 < raw.length; i3++) {
        if (!isString(raw[i3])) {
          warn$1(`props must be strings when using array syntax.`, raw[i3]);
        }
        const normalizedKey = camelize(raw[i3]);
        if (validatePropName(normalizedKey)) {
          normalized[normalizedKey] = EMPTY_OBJ;
        }
      }
    } else if (raw) {
      if (!isObject(raw)) {
        warn$1(`invalid props options`, raw);
      }
      for (const key in raw) {
        const normalizedKey = camelize(key);
        if (validatePropName(normalizedKey)) {
          const opt = raw[key];
          const prop = normalized[normalizedKey] = isArray(opt) || isFunction(opt) ? { type: opt } : extend({}, opt);
          const propType = prop.type;
          let shouldCast = false;
          let shouldCastTrue = true;
          if (isArray(propType)) {
            for (let index = 0; index < propType.length; ++index) {
              const type = propType[index];
              const typeName = isFunction(type) && type.name;
              if (typeName === "Boolean") {
                shouldCast = true;
                break;
              } else if (typeName === "String") {
                shouldCastTrue = false;
              }
            }
          } else {
            shouldCast = isFunction(propType) && propType.name === "Boolean";
          }
          prop[
            0
            /* shouldCast */
          ] = shouldCast;
          prop[
            1
            /* shouldCastTrue */
          ] = shouldCastTrue;
          if (shouldCast || hasOwn(prop, "default")) {
            needCastKeys.push(normalizedKey);
          }
        }
      }
    }
    const res = [normalized, needCastKeys];
    if (isObject(comp)) {
      cache.set(comp, res);
    }
    return res;
  }
  function validatePropName(key) {
    if (key[0] !== "$" && !isReservedProp(key)) {
      return true;
    } else if (true) {
      warn$1(`Invalid prop name: "${key}" is a reserved property.`);
    }
    return false;
  }
  function getType(ctor) {
    if (ctor === null) {
      return "null";
    }
    if (typeof ctor === "function") {
      return ctor.name || "";
    } else if (typeof ctor === "object") {
      const name = ctor.constructor && ctor.constructor.name;
      return name || "";
    }
    return "";
  }
  function validateProps(rawProps, props, instance) {
    const resolvedValues = toRaw(props);
    const options = instance.propsOptions[0];
    const camelizePropsKey = Object.keys(rawProps).map((key) => camelize(key));
    for (const key in options) {
      let opt = options[key];
      if (opt == null) continue;
      validateProp(
        key,
        resolvedValues[key],
        opt,
        true ? shallowReadonly(resolvedValues) : resolvedValues,
        !camelizePropsKey.includes(key)
      );
    }
  }
  function validateProp(name, value, prop, props, isAbsent) {
    const { type, required, validator, skipCheck } = prop;
    if (required && isAbsent) {
      warn$1('Missing required prop: "' + name + '"');
      return;
    }
    if (value == null && !required) {
      return;
    }
    if (type != null && type !== true && !skipCheck) {
      let isValid = false;
      const types = isArray(type) ? type : [type];
      const expectedTypes = [];
      for (let i3 = 0; i3 < types.length && !isValid; i3++) {
        const { valid, expectedType } = assertType(value, types[i3]);
        expectedTypes.push(expectedType || "");
        isValid = valid;
      }
      if (!isValid) {
        warn$1(getInvalidTypeMessage(name, value, expectedTypes));
        return;
      }
    }
    if (validator && !validator(value, props)) {
      warn$1('Invalid prop: custom validator check failed for prop "' + name + '".');
    }
  }
  var isSimpleType = /* @__PURE__ */ makeMap(
    "String,Number,Boolean,Function,Symbol,BigInt"
  );
  function assertType(value, type) {
    let valid;
    const expectedType = getType(type);
    if (expectedType === "null") {
      valid = value === null;
    } else if (isSimpleType(expectedType)) {
      const t4 = typeof value;
      valid = t4 === expectedType.toLowerCase();
      if (!valid && t4 === "object") {
        valid = value instanceof type;
      }
    } else if (expectedType === "Object") {
      valid = isObject(value);
    } else if (expectedType === "Array") {
      valid = isArray(value);
    } else {
      valid = value instanceof type;
    }
    return {
      valid,
      expectedType
    };
  }
  function getInvalidTypeMessage(name, value, expectedTypes) {
    if (expectedTypes.length === 0) {
      return `Prop type [] for prop "${name}" won't match anything. Did you mean to use type Array instead?`;
    }
    let message = `Invalid prop: type check failed for prop "${name}". Expected ${expectedTypes.map(capitalize).join(" | ")}`;
    const expectedType = expectedTypes[0];
    const receivedType = toRawType(value);
    const expectedValue = styleValue(value, expectedType);
    const receivedValue = styleValue(value, receivedType);
    if (expectedTypes.length === 1 && isExplicable(expectedType) && isCoercible(expectedType, receivedType)) {
      message += ` with value ${expectedValue}`;
    }
    message += `, got ${receivedType} `;
    if (isExplicable(receivedType)) {
      message += `with value ${receivedValue}.`;
    }
    return message;
  }
  function styleValue(value, type) {
    if (isSymbol(value)) {
      return value.toString();
    } else if (type === "String") {
      return `"${value}"`;
    } else if (type === "Number") {
      return `${Number(value)}`;
    } else {
      return `${value}`;
    }
  }
  function isExplicable(type) {
    const explicitTypes = ["string", "number", "boolean"];
    return explicitTypes.some((elem) => type.toLowerCase() === elem);
  }
  function isCoercible(...args) {
    return args.every((elem) => {
      const value = elem.toLowerCase();
      return value !== "boolean" && value !== "symbol";
    });
  }
  var isInternalKey = (key) => key === "_" || key === "_ctx" || key === "$stable";
  var normalizeSlotValue = (value) => isArray(value) ? value.map(normalizeVNode) : [normalizeVNode(value)];
  var normalizeSlot = (key, rawSlot, ctx) => {
    if (rawSlot._n) {
      return rawSlot;
    }
    const normalized = withCtx((...args) => {
      if (currentInstance && !(ctx === null && currentRenderingInstance) && !(ctx && ctx.root !== currentInstance.root)) {
        warn$1(
          `Slot "${key}" invoked outside of the render function: this will not track dependencies used in the slot. Invoke the slot function inside the render function instead.`
        );
      }
      return normalizeSlotValue(rawSlot(...args));
    }, ctx);
    normalized._c = false;
    return normalized;
  };
  var normalizeObjectSlots = (rawSlots, slots, instance) => {
    const ctx = rawSlots._ctx;
    for (const key in rawSlots) {
      if (isInternalKey(key)) continue;
      const value = rawSlots[key];
      if (isFunction(value)) {
        slots[key] = normalizeSlot(key, value, ctx);
      } else if (value != null) {
        if (true) {
          warn$1(
            `Non-function value encountered for slot "${key}". Prefer function slots for better performance.`
          );
        }
        const normalized = normalizeSlotValue(value);
        slots[key] = () => normalized;
      }
    }
  };
  var normalizeVNodeSlots = (instance, children) => {
    if (!isKeepAlive(instance.vnode) && true) {
      warn$1(
        `Non-function value encountered for default slot. Prefer function slots for better performance.`
      );
    }
    const normalized = normalizeSlotValue(children);
    instance.slots.default = () => normalized;
  };
  var assignSlots = (slots, children, optimized) => {
    for (const key in children) {
      if (optimized || !isInternalKey(key)) {
        slots[key] = children[key];
      }
    }
  };
  var initSlots = (instance, children, optimized) => {
    const slots = instance.slots = createInternalObject();
    if (instance.vnode.shapeFlag & 32) {
      const type = children._;
      if (type) {
        assignSlots(slots, children, optimized);
        if (optimized) {
          def(slots, "_", type, true);
        }
      } else {
        normalizeObjectSlots(children, slots);
      }
    } else if (children) {
      normalizeVNodeSlots(instance, children);
    }
  };
  var updateSlots = (instance, children, optimized) => {
    const { vnode, slots } = instance;
    let needDeletionCheck = true;
    let deletionComparisonTarget = EMPTY_OBJ;
    if (vnode.shapeFlag & 32) {
      const type = children._;
      if (type) {
        if (isHmrUpdating) {
          assignSlots(slots, children, optimized);
          trigger(instance, "set", "$slots");
        } else if (optimized && type === 1) {
          needDeletionCheck = false;
        } else {
          assignSlots(slots, children, optimized);
        }
      } else {
        needDeletionCheck = !children.$stable;
        normalizeObjectSlots(children, slots);
      }
      deletionComparisonTarget = children;
    } else if (children) {
      normalizeVNodeSlots(instance, children);
      deletionComparisonTarget = { default: 1 };
    }
    if (needDeletionCheck) {
      for (const key in slots) {
        if (!isInternalKey(key) && deletionComparisonTarget[key] == null) {
          delete slots[key];
        }
      }
    }
  };
  var supported;
  var perf;
  function startMeasure(instance, type) {
    if (instance.appContext.config.performance && isSupported()) {
      perf.mark(`vue-${type}-${instance.uid}`);
    }
    if (true) {
      devtoolsPerfStart(instance, type, isSupported() ? perf.now() : Date.now());
    }
  }
  function endMeasure(instance, type) {
    if (instance.appContext.config.performance && isSupported()) {
      const startTag = `vue-${type}-${instance.uid}`;
      const endTag = startTag + `:end`;
      const measureName = `<${formatComponentName(instance, instance.type)}> ${type}`;
      perf.mark(endTag);
      perf.measure(measureName, startTag, endTag);
      perf.clearMeasures(measureName);
      perf.clearMarks(startTag);
      perf.clearMarks(endTag);
    }
    if (true) {
      devtoolsPerfEnd(instance, type, isSupported() ? perf.now() : Date.now());
    }
  }
  function isSupported() {
    if (supported !== void 0) {
      return supported;
    }
    if (typeof window !== "undefined" && window.performance) {
      supported = true;
      perf = window.performance;
    } else {
      supported = false;
    }
    return supported;
  }
  function initFeatureFlags() {
    const needWarn = [];
    if (typeof __VUE_OPTIONS_API__ !== "boolean") {
      needWarn.push(`__VUE_OPTIONS_API__`);
      getGlobalThis().__VUE_OPTIONS_API__ = true;
    }
    if (typeof __VUE_PROD_DEVTOOLS__ !== "boolean") {
      needWarn.push(`__VUE_PROD_DEVTOOLS__`);
      getGlobalThis().__VUE_PROD_DEVTOOLS__ = false;
    }
    if (typeof __VUE_PROD_HYDRATION_MISMATCH_DETAILS__ !== "boolean") {
      needWarn.push(`__VUE_PROD_HYDRATION_MISMATCH_DETAILS__`);
      getGlobalThis().__VUE_PROD_HYDRATION_MISMATCH_DETAILS__ = false;
    }
    if (needWarn.length) {
      const multi = needWarn.length > 1;
      console.warn(
        `Feature flag${multi ? `s` : ``} ${needWarn.join(", ")} ${multi ? `are` : `is`} not explicitly defined. You are running the esm-bundler build of Vue, which expects these compile-time feature flags to be globally injected via the bundler config in order to get better tree-shaking in the production bundle.

For more details, see https://link.vuejs.org/feature-flags.`
      );
    }
  }
  var queuePostRenderEffect = queueEffectWithSuspense;
  function createRenderer(options) {
    return baseCreateRenderer(options);
  }
  function baseCreateRenderer(options, createHydrationFns) {
    {
      initFeatureFlags();
    }
    const target = getGlobalThis();
    target.__VUE__ = true;
    if (true) {
      setDevtoolsHook$1(target.__VUE_DEVTOOLS_GLOBAL_HOOK__, target);
    }
    const {
      insert: hostInsert,
      remove: hostRemove,
      patchProp: hostPatchProp,
      createElement: hostCreateElement,
      createText: hostCreateText,
      createComment: hostCreateComment,
      setText: hostSetText,
      setElementText: hostSetElementText,
      parentNode: hostParentNode,
      nextSibling: hostNextSibling,
      setScopeId: hostSetScopeId = NOOP,
      insertStaticContent: hostInsertStaticContent
    } = options;
    const patch = (n1, n22, container, anchor = null, parentComponent = null, parentSuspense = null, namespace = void 0, slotScopeIds = null, optimized = isHmrUpdating ? false : !!n22.dynamicChildren) => {
      if (n1 === n22) {
        return;
      }
      if (n1 && !isSameVNodeType(n1, n22)) {
        anchor = getNextHostNode(n1);
        unmount(n1, parentComponent, parentSuspense, true);
        n1 = null;
      }
      if (n22.patchFlag === -2) {
        optimized = false;
        n22.dynamicChildren = null;
      }
      if (n22.dynamicChildren && n1 && n1.dynamicChildren && n1.dynamicChildren.hasOnce) {
        if (n22.dynamicChildren === EMPTY_ARR) {
          n22.dynamicChildren = [];
        }
        n22.dynamicChildren.hasOnce = true;
      }
      const { type, ref: ref2, shapeFlag } = n22;
      switch (type) {
        case Text:
          processText(n1, n22, container, anchor);
          break;
        case Comment:
          processCommentNode(n1, n22, container, anchor);
          break;
        case Static:
          if (n1 == null) {
            mountStaticNode(n22, container, anchor, namespace);
          } else if (true) {
            patchStaticNode(n1, n22, container, namespace);
          }
          break;
        case Fragment:
          processFragment(
            n1,
            n22,
            container,
            anchor,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized
          );
          break;
        default:
          if (shapeFlag & 1) {
            processElement(
              n1,
              n22,
              container,
              anchor,
              parentComponent,
              parentSuspense,
              namespace,
              slotScopeIds,
              optimized
            );
          } else if (shapeFlag & 6) {
            processComponent(
              n1,
              n22,
              container,
              anchor,
              parentComponent,
              parentSuspense,
              namespace,
              slotScopeIds,
              optimized
            );
          } else if (shapeFlag & 64) {
            type.process(
              n1,
              n22,
              container,
              anchor,
              parentComponent,
              parentSuspense,
              namespace,
              slotScopeIds,
              optimized,
              internals
            );
          } else if (shapeFlag & 128) {
            type.process(
              n1,
              n22,
              container,
              anchor,
              parentComponent,
              parentSuspense,
              namespace,
              slotScopeIds,
              optimized,
              internals
            );
          } else if (true) {
            warn$1("Invalid VNode type:", type, `(${typeof type})`);
          }
      }
      if (ref2 != null && parentComponent) {
        setRef(ref2, n1 && n1.ref, parentSuspense, n22 || n1, !n22);
      } else if (ref2 == null && n1 && n1.ref != null) {
        setRef(n1.ref, null, parentSuspense, n1, true);
      }
    };
    const processText = (n1, n22, container, anchor) => {
      if (n1 == null) {
        hostInsert(
          n22.el = hostCreateText(n22.children),
          container,
          anchor
        );
      } else {
        const el2 = n22.el = n1.el;
        if (n22.children !== n1.children) {
          hostSetText(el2, n22.children);
        }
      }
    };
    const processCommentNode = (n1, n22, container, anchor) => {
      if (n1 == null) {
        hostInsert(
          n22.el = hostCreateComment(n22.children || ""),
          container,
          anchor
        );
      } else {
        n22.el = n1.el;
      }
    };
    const mountStaticNode = (n22, container, anchor, namespace) => {
      [n22.el, n22.anchor] = hostInsertStaticContent(
        n22.children,
        container,
        anchor,
        namespace,
        n22.el,
        n22.anchor
      );
    };
    const patchStaticNode = (n1, n22, container, namespace) => {
      if (n22.children !== n1.children) {
        const anchor = hostNextSibling(n1.anchor);
        removeStaticNode(n1);
        [n22.el, n22.anchor] = hostInsertStaticContent(
          n22.children,
          container,
          anchor,
          namespace
        );
      } else {
        n22.el = n1.el;
        n22.anchor = n1.anchor;
      }
    };
    const moveStaticNode = ({ el: el2, anchor }, container, nextSibling) => {
      let next;
      while (el2 && el2 !== anchor) {
        next = hostNextSibling(el2);
        hostInsert(el2, container, nextSibling);
        el2 = next;
      }
      hostInsert(anchor, container, nextSibling);
    };
    const removeStaticNode = ({ el: el2, anchor }) => {
      let next;
      while (el2 && el2 !== anchor) {
        next = hostNextSibling(el2);
        hostRemove(el2);
        el2 = next;
      }
      hostRemove(anchor);
    };
    const processElement = (n1, n22, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
      if (n22.type === "svg") {
        namespace = "svg";
      } else if (n22.type === "math") {
        namespace = "mathml";
      }
      if (n1 == null) {
        mountElement(
          n22,
          container,
          anchor,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          optimized
        );
      } else {
        const customElement = n1.el && n1.el._isVueCE ? n1.el : null;
        try {
          if (customElement) {
            customElement._beginPatch();
          }
          patchElement(
            n1,
            n22,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized
          );
        } finally {
          if (customElement) {
            customElement._endPatch();
          }
        }
      }
    };
    const mountElement = (vnode, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
      let el2;
      let vnodeHook;
      const { props, shapeFlag, transition, dirs } = vnode;
      el2 = vnode.el = hostCreateElement(
        vnode.type,
        namespace,
        props && props.is,
        props
      );
      if (shapeFlag & 8) {
        hostSetElementText(el2, vnode.children);
      } else if (shapeFlag & 16) {
        mountChildren(
          vnode.children,
          el2,
          null,
          parentComponent,
          parentSuspense,
          resolveChildrenNamespace(vnode, namespace),
          slotScopeIds,
          optimized
        );
      }
      if (dirs) {
        invokeDirectiveHook(vnode, null, parentComponent, "created");
      }
      setScopeId(el2, vnode, vnode.scopeId, slotScopeIds, parentComponent);
      if (props) {
        for (const key in props) {
          if (key !== "value" && !isReservedProp(key)) {
            hostPatchProp(el2, key, null, props[key], namespace, parentComponent);
          }
        }
        if ("value" in props) {
          hostPatchProp(el2, "value", null, props.value, namespace);
        }
        if (vnodeHook = props.onVnodeBeforeMount) {
          invokeVNodeHook(vnodeHook, parentComponent, vnode);
        }
      }
      if (true) {
        def(el2, "__vnode", vnode, true);
        def(el2, "__vueParentComponent", parentComponent, true);
      }
      if (dirs) {
        invokeDirectiveHook(vnode, null, parentComponent, "beforeMount");
      }
      const needCallTransitionHooks = needTransition(parentSuspense, transition);
      if (needCallTransitionHooks) {
        transition.beforeEnter(el2);
      } else if (transition && !transition.persisted) {
        el2[deferredEnterKey] = true;
      }
      hostInsert(el2, container, anchor);
      if ((vnodeHook = props && props.onVnodeMounted) || needCallTransitionHooks || dirs) {
        const isHmr = isHmrUpdating;
        queuePostRenderEffect(() => {
          let prev;
          if (true) prev = setHmrUpdating(isHmr);
          try {
            vnodeHook && invokeVNodeHook(vnodeHook, parentComponent, vnode);
            needCallTransitionHooks && transition.enter(el2);
            dirs && invokeDirectiveHook(vnode, null, parentComponent, "mounted");
          } finally {
            if (true) setHmrUpdating(prev);
          }
        }, parentSuspense);
      }
    };
    const setScopeId = (el2, vnode, scopeId, slotScopeIds, parentComponent) => {
      if (scopeId) {
        hostSetScopeId(el2, scopeId);
      }
      if (slotScopeIds) {
        for (let i3 = 0; i3 < slotScopeIds.length; i3++) {
          hostSetScopeId(el2, slotScopeIds[i3]);
        }
      }
      if (parentComponent) {
        let subTree = parentComponent.subTree;
        if (subTree.patchFlag > 0 && subTree.patchFlag & 2048) {
          subTree = filterSingleRoot(subTree.children) || subTree;
        }
        if (vnode === subTree || isSuspense(subTree.type) && (subTree.ssContent === vnode || subTree.ssFallback === vnode)) {
          const parentVNode = parentComponent.vnode;
          setScopeId(
            el2,
            parentVNode,
            parentVNode.scopeId,
            parentVNode.slotScopeIds,
            parentComponent.parent
          );
        }
      }
    };
    const mountChildren = (children, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized, start = 0) => {
      for (let i3 = start; i3 < children.length; i3++) {
        const child = children[i3] = optimized ? cloneIfMounted(children[i3]) : normalizeVNode(children[i3]);
        patch(
          null,
          child,
          container,
          anchor,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          optimized
        );
      }
    };
    const patchElement = (n1, n22, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
      const el2 = n22.el = n1.el;
      if (true) {
        el2.__vnode = n22;
      }
      let { patchFlag, dynamicChildren, dirs } = n22;
      patchFlag |= n1.patchFlag & 16;
      const oldProps = n1.props || EMPTY_OBJ;
      const newProps = n22.props || EMPTY_OBJ;
      let vnodeHook;
      parentComponent && toggleRecurse(parentComponent, false);
      if (vnodeHook = newProps.onVnodeBeforeUpdate) {
        invokeVNodeHook(vnodeHook, parentComponent, n22, n1);
      }
      if (dirs) {
        invokeDirectiveHook(n22, n1, parentComponent, "beforeUpdate");
      }
      parentComponent && toggleRecurse(parentComponent, true);
      if (
        // HMR updated, force full diff
        isHmrUpdating || // #6385 the old vnode may be a user-wrapped non-isomorphic block
        // Force full diff when block metadata is unstable.
        dynamicChildren && (!n1.dynamicChildren || n1.dynamicChildren.length !== dynamicChildren.length)
      ) {
        patchFlag = 0;
        optimized = false;
        dynamicChildren = null;
      }
      if (oldProps.innerHTML && newProps.innerHTML == null || oldProps.textContent && newProps.textContent == null) {
        hostSetElementText(el2, "");
      }
      if (dynamicChildren) {
        patchBlockChildren(
          n1.dynamicChildren,
          dynamicChildren,
          el2,
          parentComponent,
          parentSuspense,
          resolveChildrenNamespace(n22, namespace),
          slotScopeIds
        );
        if (true) {
          traverseStaticChildren(n1, n22);
        }
      } else if (!optimized) {
        patchChildren(
          n1,
          n22,
          el2,
          null,
          parentComponent,
          parentSuspense,
          resolveChildrenNamespace(n22, namespace),
          slotScopeIds,
          false
        );
      }
      if (patchFlag > 0) {
        if (patchFlag & 16) {
          patchProps(el2, oldProps, newProps, parentComponent, namespace);
        } else {
          if (patchFlag & 2) {
            if (oldProps.class !== newProps.class) {
              hostPatchProp(el2, "class", null, newProps.class, namespace);
            }
          }
          if (patchFlag & 4) {
            hostPatchProp(el2, "style", oldProps.style, newProps.style, namespace);
          }
          if (patchFlag & 8) {
            const propsToUpdate = n22.dynamicProps;
            for (let i3 = 0; i3 < propsToUpdate.length; i3++) {
              const key = propsToUpdate[i3];
              const prev = oldProps[key];
              const next = newProps[key];
              if (next !== prev || key === "value") {
                hostPatchProp(el2, key, prev, next, namespace, parentComponent);
              }
            }
          }
        }
        if (patchFlag & 1) {
          if (n1.children !== n22.children) {
            hostSetElementText(el2, n22.children);
          }
        }
      } else if (!optimized && dynamicChildren == null) {
        patchProps(el2, oldProps, newProps, parentComponent, namespace);
      }
      if ((vnodeHook = newProps.onVnodeUpdated) || dirs) {
        queuePostRenderEffect(() => {
          vnodeHook && invokeVNodeHook(vnodeHook, parentComponent, n22, n1);
          dirs && invokeDirectiveHook(n22, n1, parentComponent, "updated");
        }, parentSuspense);
      }
    };
    const patchBlockChildren = (oldChildren, newChildren, fallbackContainer, parentComponent, parentSuspense, namespace, slotScopeIds) => {
      for (let i3 = 0; i3 < newChildren.length; i3++) {
        const oldVNode = oldChildren[i3];
        const newVNode = newChildren[i3];
        const oldEl = oldVNode.el || resolveAsyncComponentPlaceholder(oldVNode);
        const container = (
          // oldVNode may be an errored async setup() component inside Suspense
          // which will not have a mounted element
          oldEl && // - In the case of a Fragment, we need to provide the actual parent
          // of the Fragment itself so it can move its children.
          (oldVNode.type === Fragment || // - In the case of different nodes, there is going to be a replacement
          // which also requires the correct parent container
          !isSameVNodeType(oldVNode, newVNode) || // - In the case of a component, it could contain anything.
          oldVNode.shapeFlag & (6 | 64 | 128)) ? hostParentNode(oldEl) : (
            // In other cases, the parent container is not actually used so we
            // just pass the block element here to avoid a DOM parentNode call.
            fallbackContainer
          )
        );
        patch(
          oldVNode,
          newVNode,
          container,
          null,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          true
        );
      }
    };
    const patchProps = (el2, oldProps, newProps, parentComponent, namespace) => {
      if (oldProps !== newProps) {
        if (oldProps !== EMPTY_OBJ) {
          for (const key in oldProps) {
            if (!isReservedProp(key) && !(key in newProps)) {
              hostPatchProp(
                el2,
                key,
                oldProps[key],
                null,
                namespace,
                parentComponent
              );
            }
          }
        }
        for (const key in newProps) {
          if (isReservedProp(key)) continue;
          const next = newProps[key];
          const prev = oldProps[key];
          if (next !== prev && key !== "value") {
            hostPatchProp(el2, key, prev, next, namespace, parentComponent);
          }
        }
        if ("value" in newProps) {
          hostPatchProp(el2, "value", oldProps.value, newProps.value, namespace);
        }
      }
    };
    const processFragment = (n1, n22, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
      const fragmentStartAnchor = n22.el = n1 ? n1.el : hostCreateText("");
      const fragmentEndAnchor = n22.anchor = n1 ? n1.anchor : hostCreateText("");
      let { patchFlag, dynamicChildren, slotScopeIds: fragmentSlotScopeIds } = n22;
      if (
        // #5523 dev root fragment may inherit directives
        isHmrUpdating || patchFlag & 2048
      ) {
        patchFlag = 0;
        optimized = false;
        dynamicChildren = null;
      }
      if (fragmentSlotScopeIds) {
        slotScopeIds = slotScopeIds ? slotScopeIds.concat(fragmentSlotScopeIds) : fragmentSlotScopeIds;
      }
      if (n1 == null) {
        hostInsert(fragmentStartAnchor, container, anchor);
        hostInsert(fragmentEndAnchor, container, anchor);
        mountChildren(
          // #10007
          // such fragment like `<></>` will be compiled into
          // a fragment which doesn't have a children.
          // In this case fallback to an empty array
          n22.children || [],
          container,
          fragmentEndAnchor,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          optimized
        );
      } else {
        if (patchFlag > 0 && patchFlag & 64 && dynamicChildren && // #2715 the previous fragment could've been a BAILed one as a result
        // of renderSlot() with no valid children
        n1.dynamicChildren && n1.dynamicChildren.length === dynamicChildren.length) {
          patchBlockChildren(
            n1.dynamicChildren,
            dynamicChildren,
            container,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds
          );
          if (true) {
            traverseStaticChildren(n1, n22);
          } else if (
            // #2080 if the stable fragment has a key, it's a <template v-for> that may
            //  get moved around. Make sure all root level vnodes inherit el.
            // #2134 or if it's a component root, it may also get moved around
            // as the component is being moved.
            n22.key != null || parentComponent && n22 === parentComponent.subTree
          ) {
            traverseStaticChildren(
              n1,
              n22,
              true
              /* shallow */
            );
          }
        } else {
          patchChildren(
            n1,
            n22,
            container,
            fragmentEndAnchor,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized
          );
        }
      }
    };
    const processComponent = (n1, n22, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
      n22.slotScopeIds = slotScopeIds;
      if (n1 == null) {
        if (n22.shapeFlag & 512) {
          parentComponent.ctx.activate(
            n22,
            container,
            anchor,
            namespace,
            optimized
          );
        } else {
          mountComponent(
            n22,
            container,
            anchor,
            parentComponent,
            parentSuspense,
            namespace,
            optimized
          );
        }
      } else {
        updateComponent(n1, n22, optimized);
      }
    };
    const mountComponent = (initialVNode, container, anchor, parentComponent, parentSuspense, namespace, optimized) => {
      const instance = initialVNode.component = createComponentInstance(
        initialVNode,
        parentComponent,
        parentSuspense
      );
      if (instance.type.__hmrId) {
        registerHMR(instance);
      }
      if (true) {
        pushWarningContext(initialVNode);
        startMeasure(instance, `mount`);
      }
      if (isKeepAlive(initialVNode)) {
        instance.ctx.renderer = internals;
      }
      {
        if (true) {
          startMeasure(instance, `init`);
        }
        setupComponent(instance, false, optimized);
        if (true) {
          endMeasure(instance, `init`);
        }
      }
      if (isHmrUpdating) initialVNode.el = null;
      if (instance.asyncDep) {
        parentSuspense && parentSuspense.registerDep(
          instance,
          setupRenderEffect,
          optimized,
          namespace
        );
        if (!initialVNode.el) {
          const placeholder = instance.subTree = createVNode(Comment);
          processCommentNode(null, placeholder, container, anchor);
          initialVNode.placeholder = placeholder.el;
        }
      } else {
        setupRenderEffect(
          instance,
          initialVNode,
          container,
          anchor,
          parentSuspense,
          namespace,
          optimized
        );
      }
      if (true) {
        popWarningContext();
        endMeasure(instance, `mount`);
      }
    };
    const updateComponent = (n1, n22, optimized) => {
      const instance = n22.component = n1.component;
      if (shouldUpdateComponent(n1, n22, optimized)) {
        if (instance.asyncDep && !instance.asyncResolved) {
          if (true) {
            pushWarningContext(n22);
          }
          n22.el = n1.el;
          n22.placeholder = n1.placeholder;
          updateComponentPreRender(instance, n22, optimized);
          if (true) {
            popWarningContext();
          }
          return;
        } else {
          instance.next = n22;
          instance.update();
        }
      } else {
        n22.el = n1.el;
        n22.placeholder = n1.placeholder;
        instance.vnode = n22;
      }
    };
    const setupRenderEffect = (instance, initialVNode, container, anchor, parentSuspense, namespace, optimized) => {
      const componentUpdateFn = () => {
        if (!instance.isMounted) {
          let vnodeHook;
          const { el: el2, props } = initialVNode;
          const { bm, m: m3, parent, root, type } = instance;
          const isAsyncWrapperVNode = isAsyncWrapper(initialVNode);
          toggleRecurse(instance, false);
          if (bm) {
            invokeArrayFns(bm);
          }
          if (!isAsyncWrapperVNode && (vnodeHook = props && props.onVnodeBeforeMount)) {
            invokeVNodeHook(vnodeHook, parent, initialVNode);
          }
          toggleRecurse(instance, true);
          if (el2 && hydrateNode) {
            const hydrateSubTree = () => {
              if (true) {
                startMeasure(instance, `render`);
              }
              instance.subTree = renderComponentRoot(instance);
              if (true) {
                endMeasure(instance, `render`);
              }
              if (true) {
                startMeasure(instance, `hydrate`);
              }
              hydrateNode(
                el2,
                instance.subTree,
                instance,
                parentSuspense,
                null
              );
              if (true) {
                endMeasure(instance, `hydrate`);
              }
            };
            if (isAsyncWrapperVNode && type.__asyncHydrate) {
              type.__asyncHydrate(
                el2,
                instance,
                hydrateSubTree
              );
            } else {
              hydrateSubTree();
            }
          } else {
            if (root.ce && root.ce._hasShadowRoot()) {
              root.ce._injectChildStyle(
                type,
                instance.parent ? instance.parent.type : void 0
              );
            }
            if (true) {
              startMeasure(instance, `render`);
            }
            const subTree = instance.subTree = renderComponentRoot(instance);
            if (true) {
              endMeasure(instance, `render`);
            }
            if (true) {
              startMeasure(instance, `patch`);
            }
            patch(
              null,
              subTree,
              container,
              anchor,
              instance,
              parentSuspense,
              namespace
            );
            if (true) {
              endMeasure(instance, `patch`);
            }
            initialVNode.el = subTree.el;
          }
          if (m3) {
            queuePostRenderEffect(m3, parentSuspense);
          }
          if (!isAsyncWrapperVNode && (vnodeHook = props && props.onVnodeMounted)) {
            const scopedInitialVNode = initialVNode;
            queuePostRenderEffect(
              () => invokeVNodeHook(vnodeHook, parent, scopedInitialVNode),
              parentSuspense
            );
          }
          if (initialVNode.shapeFlag & 256 || parent && isAsyncWrapper(parent.vnode) && parent.vnode.shapeFlag & 256) {
            instance.a && queuePostRenderEffect(instance.a, parentSuspense);
          }
          instance.isMounted = true;
          if (true) {
            devtoolsComponentAdded(instance);
          }
          initialVNode = container = anchor = null;
        } else {
          let { next, bu, u: u3, parent, vnode } = instance;
          {
            const unresolvedAsyncRoot = locateUnresolvedAsyncRoot(instance);
            if (unresolvedAsyncRoot) {
              if (next) {
                next.el = vnode.el;
                updateComponentPreRender(instance, next, optimized);
              }
              unresolvedAsyncRoot.asyncDep.then(() => {
                const retry = () => {
                  if (instance.job.flags & 8) return;
                  if (parentSuspense && parentSuspense.pendingBranch) {
                    queuePostRenderEffect(retry, parentSuspense);
                  } else {
                    update();
                  }
                };
                retry.flags = 16 | 32;
                queuePostRenderEffect(retry, parentSuspense);
              });
              return;
            }
          }
          let originNext = next;
          let vnodeHook;
          if (true) {
            pushWarningContext(next || instance.vnode);
          }
          toggleRecurse(instance, false);
          if (next) {
            next.el = vnode.el;
            updateComponentPreRender(instance, next, optimized);
          } else {
            next = vnode;
          }
          if (bu) {
            invokeArrayFns(bu);
          }
          if (vnodeHook = next.props && next.props.onVnodeBeforeUpdate) {
            invokeVNodeHook(vnodeHook, parent, next, vnode);
          }
          toggleRecurse(instance, true);
          if (true) {
            startMeasure(instance, `render`);
          }
          const nextTree = renderComponentRoot(instance);
          if (true) {
            endMeasure(instance, `render`);
          }
          const prevTree = instance.subTree;
          instance.subTree = nextTree;
          if (true) {
            startMeasure(instance, `patch`);
          }
          patch(
            prevTree,
            nextTree,
            // parent may have changed if it's in a teleport. a root that is a
            // pending async component only has its placeholder comment
            hostParentNode(
              prevTree.el || resolveAsyncComponentPlaceholder(prevTree)
            ),
            // anchor may have changed if it's in a fragment
            getNextHostNode(prevTree),
            instance,
            parentSuspense,
            namespace
          );
          if (true) {
            endMeasure(instance, `patch`);
          }
          next.el = nextTree.el;
          if (originNext === null) {
            updateHOCHostEl(instance, nextTree.el);
          }
          if (u3) {
            queuePostRenderEffect(u3, parentSuspense);
          }
          if (vnodeHook = next.props && next.props.onVnodeUpdated) {
            queuePostRenderEffect(
              () => invokeVNodeHook(vnodeHook, parent, next, vnode),
              parentSuspense
            );
          }
          if (true) {
            devtoolsComponentUpdated(instance);
          }
          if (true) {
            popWarningContext();
          }
        }
      };
      instance.scope.on();
      const effect2 = instance.effect = new ReactiveEffect(componentUpdateFn);
      instance.scope.off();
      const update = instance.update = effect2.run.bind(effect2);
      const job = instance.job = effect2.runIfDirty.bind(effect2);
      job.i = instance;
      job.id = instance.uid;
      effect2.scheduler = () => queueJob(job);
      toggleRecurse(instance, true);
      if (true) {
        effect2.onTrack = instance.rtc ? (e4) => invokeArrayFns(instance.rtc, e4) : void 0;
        effect2.onTrigger = instance.rtg ? (e4) => invokeArrayFns(instance.rtg, e4) : void 0;
      }
      update();
    };
    const updateComponentPreRender = (instance, nextVNode, optimized) => {
      nextVNode.component = instance;
      const prevProps = instance.vnode.props;
      instance.vnode = nextVNode;
      instance.next = null;
      updateProps(instance, nextVNode.props, prevProps, optimized);
      updateSlots(instance, nextVNode.children, optimized);
      pauseTracking();
      flushPreFlushCbs(instance);
      resetTracking();
    };
    const patchChildren = (n1, n22, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized = false) => {
      const c1 = n1 && n1.children;
      const prevShapeFlag = n1 ? n1.shapeFlag : 0;
      const c22 = n22.children;
      const { patchFlag, shapeFlag } = n22;
      if (patchFlag > 0) {
        if (patchFlag & 128) {
          patchKeyedChildren(
            c1,
            c22,
            container,
            anchor,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized
          );
          return;
        } else if (patchFlag & 256) {
          patchUnkeyedChildren(
            c1,
            c22,
            container,
            anchor,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized
          );
          return;
        }
      }
      if (shapeFlag & 8) {
        if (prevShapeFlag & 16) {
          unmountChildren(c1, parentComponent, parentSuspense);
        }
        if (c22 !== c1) {
          hostSetElementText(container, c22);
        }
      } else {
        if (prevShapeFlag & 16) {
          if (shapeFlag & 16) {
            patchKeyedChildren(
              c1,
              c22,
              container,
              anchor,
              parentComponent,
              parentSuspense,
              namespace,
              slotScopeIds,
              optimized
            );
          } else {
            unmountChildren(c1, parentComponent, parentSuspense, true);
          }
        } else {
          if (prevShapeFlag & 8) {
            hostSetElementText(container, "");
          }
          if (shapeFlag & 16) {
            mountChildren(
              c22,
              container,
              anchor,
              parentComponent,
              parentSuspense,
              namespace,
              slotScopeIds,
              optimized
            );
          }
        }
      }
    };
    const patchUnkeyedChildren = (c1, c22, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
      c1 = c1 || EMPTY_ARR;
      c22 = c22 || EMPTY_ARR;
      const oldLength = c1.length;
      const newLength = c22.length;
      const commonLength = Math.min(oldLength, newLength);
      let i3;
      for (i3 = 0; i3 < commonLength; i3++) {
        const nextChild = c22[i3] = optimized ? cloneIfMounted(c22[i3]) : normalizeVNode(c22[i3]);
        patch(
          c1[i3],
          nextChild,
          container,
          null,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          optimized
        );
      }
      if (oldLength > newLength) {
        unmountChildren(
          c1,
          parentComponent,
          parentSuspense,
          true,
          false,
          commonLength
        );
      } else {
        mountChildren(
          c22,
          container,
          anchor,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          optimized,
          commonLength
        );
      }
    };
    const patchKeyedChildren = (c1, c22, container, parentAnchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
      let i3 = 0;
      const l22 = c22.length;
      let e1 = c1.length - 1;
      let e22 = l22 - 1;
      while (i3 <= e1 && i3 <= e22) {
        const n1 = c1[i3];
        const n22 = c22[i3] = optimized ? cloneIfMounted(c22[i3]) : normalizeVNode(c22[i3]);
        if (isSameVNodeType(n1, n22)) {
          patch(
            n1,
            n22,
            container,
            null,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized
          );
        } else {
          break;
        }
        i3++;
      }
      while (i3 <= e1 && i3 <= e22) {
        const n1 = c1[e1];
        const n22 = c22[e22] = optimized ? cloneIfMounted(c22[e22]) : normalizeVNode(c22[e22]);
        if (isSameVNodeType(n1, n22)) {
          patch(
            n1,
            n22,
            container,
            null,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized
          );
        } else {
          break;
        }
        e1--;
        e22--;
      }
      if (i3 > e1) {
        if (i3 <= e22) {
          const nextPos = e22 + 1;
          const anchor = nextPos < l22 ? c22[nextPos].el : parentAnchor;
          while (i3 <= e22) {
            patch(
              null,
              c22[i3] = optimized ? cloneIfMounted(c22[i3]) : normalizeVNode(c22[i3]),
              container,
              anchor,
              parentComponent,
              parentSuspense,
              namespace,
              slotScopeIds,
              optimized
            );
            i3++;
          }
        }
      } else if (i3 > e22) {
        while (i3 <= e1) {
          unmount(c1[i3], parentComponent, parentSuspense, true);
          i3++;
        }
      } else {
        const s1 = i3;
        const s22 = i3;
        const keyToNewIndexMap = /* @__PURE__ */ new Map();
        for (i3 = s22; i3 <= e22; i3++) {
          const nextChild = c22[i3] = optimized ? cloneIfMounted(c22[i3]) : normalizeVNode(c22[i3]);
          if (nextChild.key != null) {
            if (keyToNewIndexMap.has(nextChild.key)) {
              warn$1(
                `Duplicate keys found during update:`,
                JSON.stringify(nextChild.key),
                `Make sure keys are unique.`
              );
            }
            keyToNewIndexMap.set(nextChild.key, i3);
          }
        }
        let j3;
        let patched = 0;
        const toBePatched = e22 - s22 + 1;
        let moved = false;
        let maxNewIndexSoFar = 0;
        const newIndexToOldIndexMap = new Array(toBePatched);
        for (i3 = 0; i3 < toBePatched; i3++) newIndexToOldIndexMap[i3] = 0;
        for (i3 = s1; i3 <= e1; i3++) {
          const prevChild = c1[i3];
          if (patched >= toBePatched) {
            unmount(prevChild, parentComponent, parentSuspense, true);
            continue;
          }
          let newIndex;
          if (prevChild.key != null) {
            newIndex = keyToNewIndexMap.get(prevChild.key);
          } else {
            for (j3 = s22; j3 <= e22; j3++) {
              if (newIndexToOldIndexMap[j3 - s22] === 0 && isSameVNodeType(prevChild, c22[j3])) {
                newIndex = j3;
                break;
              }
            }
          }
          if (newIndex === void 0) {
            unmount(prevChild, parentComponent, parentSuspense, true);
          } else {
            newIndexToOldIndexMap[newIndex - s22] = i3 + 1;
            if (newIndex >= maxNewIndexSoFar) {
              maxNewIndexSoFar = newIndex;
            } else {
              moved = true;
            }
            patch(
              prevChild,
              c22[newIndex],
              container,
              null,
              parentComponent,
              parentSuspense,
              namespace,
              slotScopeIds,
              optimized
            );
            patched++;
          }
        }
        const increasingNewIndexSequence = moved ? getSequence(newIndexToOldIndexMap) : EMPTY_ARR;
        j3 = increasingNewIndexSequence.length - 1;
        for (i3 = toBePatched - 1; i3 >= 0; i3--) {
          const nextIndex = s22 + i3;
          const nextChild = c22[nextIndex];
          const anchorVNode = c22[nextIndex + 1];
          const anchor = nextIndex + 1 < l22 ? (
            // #13559, #14173 fallback to el placeholder for unresolved async component
            anchorVNode.el || resolveAsyncComponentPlaceholder(anchorVNode)
          ) : parentAnchor;
          if (newIndexToOldIndexMap[i3] === 0) {
            patch(
              null,
              nextChild,
              container,
              anchor,
              parentComponent,
              parentSuspense,
              namespace,
              slotScopeIds,
              optimized
            );
          } else if (moved) {
            if (j3 < 0 || i3 !== increasingNewIndexSequence[j3]) {
              move(nextChild, container, anchor, 2);
            } else {
              j3--;
            }
          }
        }
      }
    };
    const move = (vnode, container, anchor, moveType, parentSuspense = null) => {
      const { el: el2, type, transition, children, shapeFlag } = vnode;
      if (shapeFlag & 6) {
        move(vnode.component.subTree, container, anchor, moveType);
        return;
      }
      if (shapeFlag & 128) {
        vnode.suspense.move(container, anchor, moveType);
        return;
      }
      if (shapeFlag & 64) {
        type.move(vnode, container, anchor, internals);
        return;
      }
      if (type === Fragment) {
        hostInsert(el2, container, anchor);
        for (let i3 = 0; i3 < children.length; i3++) {
          move(children[i3], container, anchor, moveType);
        }
        hostInsert(vnode.anchor, container, anchor);
        return;
      }
      if (type === Static) {
        moveStaticNode(vnode, container, anchor);
        return;
      }
      const needTransition2 = moveType !== 2 && shapeFlag & 1 && transition;
      if (needTransition2) {
        if (moveType === 0) {
          if (transition.persisted && !el2[leaveCbKey]) {
            hostInsert(el2, container, anchor);
          } else {
            transition.beforeEnter(el2);
            hostInsert(el2, container, anchor);
            queuePostRenderEffect(() => transition.enter(el2), parentSuspense);
          }
        } else {
          const { leave, delayLeave, afterLeave } = transition;
          const remove22 = () => {
            if (vnode.ctx.isUnmounted) {
              hostRemove(el2);
            } else {
              hostInsert(el2, container, anchor);
            }
          };
          const performLeave = () => {
            const wasLeaving = el2._isLeaving || !!el2[leaveCbKey];
            if (el2._isLeaving) {
              el2[leaveCbKey](
                true
                /* cancelled */
              );
            }
            if (transition.persisted && !wasLeaving) {
              remove22();
            } else {
              leave(el2, () => {
                remove22();
                afterLeave && afterLeave();
              });
            }
          };
          if (delayLeave) {
            delayLeave(el2, remove22, performLeave);
          } else {
            performLeave();
          }
        }
      } else {
        hostInsert(el2, container, anchor);
      }
    };
    const unmount = (vnode, parentComponent, parentSuspense, doRemove = false, optimized = false) => {
      const {
        type,
        props,
        ref: ref2,
        children,
        dynamicChildren,
        shapeFlag,
        patchFlag,
        dirs,
        cacheIndex,
        memo
      } = vnode;
      if (patchFlag === -2 || dynamicChildren && dynamicChildren.hasOnce) {
        optimized = false;
      }
      if (ref2 != null) {
        pauseTracking();
        setRef(ref2, null, parentSuspense, vnode, true);
        resetTracking();
      }
      if (cacheIndex != null && (!vnode.ctx || vnode.ctx === parentComponent)) {
        parentComponent.renderCache[cacheIndex] = void 0;
      }
      if (shapeFlag & 256 && parentComponent.ctx.deactivate(vnode)) {
        return;
      }
      const shouldInvokeDirs = shapeFlag & 1 && dirs;
      const shouldInvokeVnodeHook = !isAsyncWrapper(vnode);
      let vnodeHook;
      if (shouldInvokeVnodeHook && (vnodeHook = props && props.onVnodeBeforeUnmount)) {
        invokeVNodeHook(vnodeHook, parentComponent, vnode);
      }
      if (shapeFlag & 6) {
        unmountComponent(vnode.component, parentSuspense, doRemove);
      } else {
        if (shapeFlag & 128) {
          vnode.suspense.unmount(parentSuspense, doRemove);
          return;
        }
        if (shouldInvokeDirs) {
          invokeDirectiveHook(vnode, null, parentComponent, "beforeUnmount");
        }
        if (shapeFlag & 64) {
          vnode.type.remove(
            vnode,
            parentComponent,
            parentSuspense,
            internals,
            doRemove
          );
        } else if (dynamicChildren && // #5154
        // when v-once is used inside a block, setBlockTracking(-1) marks the
        // parent block with hasOnce: true
        // so that it doesn't take the fast path during unmount - otherwise
        // components nested in v-once are never unmounted.
        !dynamicChildren.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
        (type !== Fragment || patchFlag > 0 && patchFlag & 64)) {
          unmountChildren(
            dynamicChildren,
            parentComponent,
            parentSuspense,
            false,
            true
          );
        } else if (type === Fragment && patchFlag & (128 | 256) || !optimized && shapeFlag & 16) {
          unmountChildren(children, parentComponent, parentSuspense);
        }
        if (doRemove) {
          remove2(vnode);
        }
      }
      const shouldInvalidateMemo = memo != null && cacheIndex == null;
      if (shouldInvokeVnodeHook && (vnodeHook = props && props.onVnodeUnmounted) || shouldInvokeDirs || shouldInvalidateMemo) {
        queuePostRenderEffect(() => {
          vnodeHook && invokeVNodeHook(vnodeHook, parentComponent, vnode);
          shouldInvokeDirs && invokeDirectiveHook(vnode, null, parentComponent, "unmounted");
          if (shouldInvalidateMemo) {
            vnode.el = null;
          }
        }, parentSuspense);
      }
    };
    const remove2 = (vnode) => {
      const { type, el: el2, anchor, transition } = vnode;
      const isFragment = type === Fragment;
      if (isFragment && !transition) {
        removeFragment(el2, anchor);
        return;
      }
      if (type === Static) {
        removeStaticNode(vnode);
        if (transition && !transition.persisted && transition.afterLeave) {
          transition.afterLeave();
        }
        return;
      }
      const leavingNode = isFragment ? getTransitionRoot(vnode) : vnode;
      const performRemove = () => {
        if (isFragment) {
          if (hostParentNode(el2)) {
            removeFragment(el2, anchor);
          }
        } else {
          hostRemove(el2);
        }
        if (transition && !transition.persisted && transition.afterLeave) {
          transition.afterLeave();
        }
      };
      if (leavingNode && leavingNode.shapeFlag & 1 && transition && !transition.persisted) {
        const { leave, delayLeave } = transition;
        const leavingEl = leavingNode.el;
        const performLeave = () => leave(leavingEl, performRemove);
        if (delayLeave) {
          delayLeave(leavingEl, performRemove, performLeave);
        } else {
          performLeave();
        }
      } else {
        performRemove();
      }
    };
    const removeFragment = (cur, end) => {
      let next;
      while (cur !== end) {
        next = hostNextSibling(cur);
        hostRemove(cur);
        cur = next;
      }
      hostRemove(end);
    };
    const unmountComponent = (instance, parentSuspense, doRemove) => {
      if (instance.type.__hmrId) {
        unregisterHMR(instance);
      }
      const { bum, scope, job, subTree, um, m: m3, a: a5 } = instance;
      invalidateMount(m3);
      invalidateMount(a5);
      if (bum) {
        invokeArrayFns(bum);
      }
      scope.stop();
      if (job) {
        job.flags |= 8;
        unmount(subTree, instance, parentSuspense, doRemove);
      } else if (subTree) {
        subTree.transition = instance.vnode.transition;
        unmount(subTree, instance, parentSuspense, doRemove);
      }
      if (um) {
        queuePostRenderEffect(um, parentSuspense);
      }
      const markUnmounted = () => {
        instance.isUnmounted = true;
      };
      markUnmounted.flags = 16;
      queuePostRenderEffect(markUnmounted, parentSuspense);
      if (true) {
        devtoolsComponentRemoved(instance);
      }
    };
    const unmountChildren = (children, parentComponent, parentSuspense, doRemove = false, optimized = false, start = 0) => {
      for (let i3 = start; i3 < children.length; i3++) {
        unmount(children[i3], parentComponent, parentSuspense, doRemove, optimized);
      }
    };
    const getNextHostNode = (vnode) => {
      if (vnode.shapeFlag & 6) {
        return getNextHostNode(vnode.component.subTree);
      }
      if (vnode.shapeFlag & 128) {
        return vnode.suspense.next();
      }
      const el2 = hostNextSibling(vnode.anchor || vnode.el);
      const teleportEnd = el2 && el2[TeleportEndKey];
      return teleportEnd ? hostNextSibling(teleportEnd) : el2;
    };
    const render = (vnode, container, namespace) => {
      const minUid = vnode && container._vnode ? void 0 : vnode && vnode.component ? vnode.component.uid : getNextUid();
      flushOnAppMount(() => {
        if (vnode == null) {
          if (container._vnode) {
            unmount(container._vnode, null, null, true);
          }
        } else {
          patch(
            container._vnode || null,
            vnode,
            container,
            null,
            null,
            null,
            namespace
          );
        }
        container._vnode = vnode;
      }, minUid);
    };
    const internals = {
      p: patch,
      um: unmount,
      m: move,
      r: remove2,
      mt: mountComponent,
      mc: mountChildren,
      pc: patchChildren,
      pbc: patchBlockChildren,
      n: getNextHostNode,
      o: options
    };
    let hydrate;
    let hydrateNode;
    if (createHydrationFns) {
      [hydrate, hydrateNode] = createHydrationFns(
        internals
      );
    }
    return {
      render,
      hydrate,
      createApp: createAppAPI(render, hydrate)
    };
  }
  function resolveChildrenNamespace({ type, props }, currentNamespace) {
    return currentNamespace === "svg" && type === "foreignObject" || currentNamespace === "mathml" && type === "annotation-xml" && props && props.encoding && props.encoding.includes("html") ? void 0 : currentNamespace;
  }
  function toggleRecurse({ effect: effect2, job }, allowed) {
    if (allowed) {
      effect2.flags |= 32;
      job.flags |= 4;
    } else {
      effect2.flags &= -33;
      job.flags &= -5;
    }
  }
  function needTransition(parentSuspense, transition) {
    return (!parentSuspense || parentSuspense && !parentSuspense.pendingBranch) && transition && !transition.persisted;
  }
  function traverseStaticChildren(n1, n22, shallow = false) {
    const ch1 = n1.children;
    const ch2 = n22.children;
    if (isArray(ch1) && isArray(ch2)) {
      for (let i3 = 0; i3 < ch1.length; i3++) {
        const c1 = ch1[i3];
        let c22 = ch2[i3];
        if (c22.shapeFlag & 1 && !c22.dynamicChildren) {
          if (c22.patchFlag <= 0 || c22.patchFlag === 32) {
            c22 = ch2[i3] = cloneIfMounted(ch2[i3]);
            c22.el = c1.el;
          }
          if (!shallow && c22.patchFlag !== -2)
            traverseStaticChildren(c1, c22);
        }
        if (c22.type === Text) {
          if (c22.patchFlag === -1) {
            c22 = ch2[i3] = cloneIfMounted(c22);
          }
          c22.el = c1.el;
        }
        if (c22.type === Comment && !c22.el) {
          c22.el = c1.el;
        }
        if (true) {
          c22.el && (c22.el.__vnode = c22);
        }
      }
    }
  }
  function getSequence(arr) {
    const p4 = arr.slice();
    const result = [0];
    let i3, j3, u3, v2, c3;
    const len = arr.length;
    for (i3 = 0; i3 < len; i3++) {
      const arrI = arr[i3];
      if (arrI !== 0) {
        j3 = result[result.length - 1];
        if (arr[j3] < arrI) {
          p4[i3] = j3;
          result.push(i3);
          continue;
        }
        u3 = 0;
        v2 = result.length - 1;
        while (u3 < v2) {
          c3 = u3 + v2 >> 1;
          if (arr[result[c3]] < arrI) {
            u3 = c3 + 1;
          } else {
            v2 = c3;
          }
        }
        if (arrI < arr[result[u3]]) {
          if (u3 > 0) {
            p4[i3] = result[u3 - 1];
          }
          result[u3] = i3;
        }
      }
    }
    u3 = result.length;
    v2 = result[u3 - 1];
    while (u3-- > 0) {
      result[u3] = v2;
      v2 = p4[v2];
    }
    return result;
  }
  function locateUnresolvedAsyncRoot(instance) {
    const subComponent = instance.subTree.component;
    if (subComponent) {
      if (subComponent.asyncDep && !subComponent.asyncResolved) {
        return subComponent;
      } else {
        return locateUnresolvedAsyncRoot(subComponent);
      }
    }
  }
  function invalidateMount(hooks) {
    if (hooks) {
      for (let i3 = 0; i3 < hooks.length; i3++)
        hooks[i3].flags |= 8;
    }
  }
  function resolveAsyncComponentPlaceholder(anchorVnode) {
    if (anchorVnode.placeholder) {
      return anchorVnode.placeholder;
    }
    const instance = anchorVnode.component;
    if (instance) {
      return resolveAsyncComponentPlaceholder(instance.subTree);
    }
    const suspense = anchorVnode.suspense;
    if (suspense && suspense.activeBranch) {
      return resolveAsyncComponentPlaceholder(suspense.activeBranch);
    }
    return null;
  }
  var isSuspense = (type) => type.__isSuspense;
  var deferredEnterKey = /* @__PURE__ */ Symbol("_deferredEnter");
  function queueEffectWithSuspense(fn3, suspense) {
    if (suspense && suspense.pendingBranch) {
      if (isArray(fn3)) {
        suspense.effects.push(...fn3);
      } else {
        suspense.effects.push(fn3);
      }
    } else {
      queuePostFlushCb(fn3);
    }
  }
  var Fragment = /* @__PURE__ */ Symbol.for("v-fgt");
  var Text = /* @__PURE__ */ Symbol.for("v-txt");
  var Comment = /* @__PURE__ */ Symbol.for("v-cmt");
  var Static = /* @__PURE__ */ Symbol.for("v-stc");
  var blockStack = [];
  var currentBlock = null;
  function openBlock(disableTracking = false) {
    blockStack.push(currentBlock = disableTracking ? null : []);
  }
  function closeBlock() {
    blockStack.pop();
    currentBlock = blockStack[blockStack.length - 1] || null;
  }
  var isBlockTreeEnabled = 1;
  function setBlockTracking(value, inVOnce = false) {
    isBlockTreeEnabled += value;
    if (value < 0 && currentBlock && inVOnce) {
      currentBlock.hasOnce = true;
    }
  }
  function setupBlock(vnode) {
    vnode.dynamicChildren = isBlockTreeEnabled > 0 ? currentBlock || EMPTY_ARR : null;
    closeBlock();
    if (isBlockTreeEnabled > 0 && currentBlock) {
      currentBlock.push(vnode);
    }
    return vnode;
  }
  function createElementBlock(type, props, children, patchFlag, dynamicProps, shapeFlag) {
    return setupBlock(
      createBaseVNode(
        type,
        props,
        children,
        patchFlag,
        dynamicProps,
        shapeFlag,
        true
      )
    );
  }
  function createBlock(type, props, children, patchFlag, dynamicProps) {
    return setupBlock(
      createVNode(
        type,
        props,
        children,
        patchFlag,
        dynamicProps,
        true
      )
    );
  }
  function isVNode(value) {
    return value ? value.__v_isVNode === true : false;
  }
  function isSameVNodeType(n1, n22) {
    if (n22.shapeFlag & 6 && n1.component) {
      const dirtyInstances = hmrDirtyComponents.get(n22.type);
      if (dirtyInstances && dirtyInstances.has(n1.component)) {
        n1.shapeFlag &= -257;
        n22.shapeFlag &= -513;
        return false;
      }
    }
    return n1.type === n22.type && n1.key === n22.key;
  }
  var vnodeArgsTransformer;
  var createVNodeWithArgsTransform = (...args) => {
    return _createVNode(
      ...vnodeArgsTransformer ? vnodeArgsTransformer(args, currentRenderingInstance) : args
    );
  };
  var normalizeKey = ({ key }) => key != null ? key : null;
  var normalizeRef = ({
    ref: ref2,
    ref_key,
    ref_for
  }) => {
    if (typeof ref2 === "number") {
      ref2 = "" + ref2;
    }
    return ref2 != null ? isString(ref2) || isRef2(ref2) || isFunction(ref2) ? { i: currentRenderingInstance, r: ref2, k: ref_key, f: !!ref_for } : ref2 : null;
  };
  function createBaseVNode(type, props = null, children = null, patchFlag = 0, dynamicProps = null, shapeFlag = type === Fragment ? 0 : 1, isBlockNode = false, needFullChildrenNormalization = false) {
    const vnode = {
      __v_isVNode: true,
      __v_skip: true,
      type,
      props,
      key: props && normalizeKey(props),
      ref: props && normalizeRef(props),
      scopeId: currentScopeId,
      slotScopeIds: null,
      children,
      component: null,
      suspense: null,
      ssContent: null,
      ssFallback: null,
      dirs: null,
      transition: null,
      el: null,
      anchor: null,
      target: null,
      targetStart: null,
      targetAnchor: null,
      staticCount: 0,
      shapeFlag,
      patchFlag,
      dynamicProps,
      dynamicChildren: null,
      appContext: null,
      ctx: currentRenderingInstance
    };
    if (needFullChildrenNormalization) {
      normalizeChildren(vnode, children);
      if (shapeFlag & 128) {
        type.normalize(vnode);
      }
    } else if (children) {
      vnode.shapeFlag |= isString(children) ? 8 : 16;
    }
    if (vnode.key !== vnode.key) {
      warn$1(`VNode created with invalid key (NaN). VNode type:`, vnode.type);
    }
    if (props && vnode.shapeFlag & 1) {
      const overwritingProp = props.innerHTML != null ? "innerHTML" : props.textContent != null ? "textContent" : null;
      if (overwritingProp && hasContentChildren(vnode.children)) {
        warn$1(
          `The \`${overwritingProp}\` prop on <${vnode.type}> will override its children. Remove either the \`${overwritingProp}\` prop or the children.`
        );
      }
    }
    if (isBlockTreeEnabled > 0 && // avoid a block node from tracking itself
    !isBlockNode && // has current parent block
    currentBlock && // presence of a patch flag indicates this node needs patching on updates.
    // component nodes also should always be patched, because even if the
    // component doesn't need to update, it needs to persist the instance on to
    // the next vnode so that it can be properly unmounted later.
    (vnode.patchFlag > 0 || shapeFlag & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
    // vnode should not be considered dynamic due to handler caching.
    vnode.patchFlag !== 32) {
      currentBlock.push(vnode);
    }
    return vnode;
  }
  function hasContentChildren(children) {
    if (isString(children)) return children !== "";
    if (isArray(children)) return children.length > 0;
    return false;
  }
  var createVNode = true ? createVNodeWithArgsTransform : _createVNode;
  function _createVNode(type, props = null, children = null, patchFlag = 0, dynamicProps = null, isBlockNode = false) {
    if (!type || type === NULL_DYNAMIC_COMPONENT) {
      if (!type) {
        warn$1(`Invalid vnode type when creating vnode: ${type}.`);
      }
      type = Comment;
    }
    if (isVNode(type)) {
      const cloned = cloneVNode(
        type,
        props,
        true
        /* mergeRef: true */
      );
      if (children) {
        normalizeChildren(cloned, children);
      }
      if (isBlockTreeEnabled > 0 && !isBlockNode && currentBlock) {
        if (cloned.shapeFlag & 6) {
          currentBlock[currentBlock.indexOf(type)] = cloned;
        } else {
          currentBlock.push(cloned);
        }
      }
      cloned.patchFlag = -2;
      return cloned;
    }
    if (isClassComponent(type)) {
      type = type.__vccOpts;
    }
    if (props) {
      props = guardReactiveProps(props);
      let { class: klass, style } = props;
      if (klass && !isString(klass)) {
        props.class = normalizeClass(klass);
      }
      if (isObject(style)) {
        if (isProxy(style) && !isArray(style)) {
          style = extend({}, style);
        }
        props.style = normalizeStyle(style);
      }
    }
    const shapeFlag = isString(type) ? 1 : isSuspense(type) ? 128 : isTeleport(type) ? 64 : isObject(type) ? 4 : isFunction(type) ? 2 : 0;
    if (shapeFlag & 4 && isProxy(type)) {
      type = toRaw(type);
      warn$1(
        `Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with \`markRaw\` or using \`shallowRef\` instead of \`ref\`.`,
        `
Component that was made reactive: `,
        type
      );
    }
    return createBaseVNode(
      type,
      props,
      children,
      patchFlag,
      dynamicProps,
      shapeFlag,
      isBlockNode,
      true
    );
  }
  function guardReactiveProps(props) {
    if (!props) return null;
    if (isProxy(props)) return extend({}, props);
    return isInternalObject(props) ? extend({}, props[rawAttrsKey] || props) : props;
  }
  function cloneVNode(vnode, extraProps, mergeRef = false, cloneTransition = false) {
    const { props, ref: ref2, patchFlag, children, transition } = vnode;
    const mergedProps = extraProps ? mergeProps(props || {}, extraProps) : props;
    const cloned = {
      __v_isVNode: true,
      __v_skip: true,
      type: vnode.type,
      props: mergedProps,
      key: mergedProps && normalizeKey(mergedProps),
      ref: extraProps && extraProps.ref ? (
        // #2078 in the case of <component :is="vnode" ref="extra"/>
        // if the vnode itself already has a ref, cloneVNode will need to merge
        // the refs so the single vnode can be set on multiple refs
        mergeRef && ref2 ? isArray(ref2) ? ref2.concat(normalizeRef(extraProps)) : [ref2, normalizeRef(extraProps)] : normalizeRef(extraProps)
      ) : ref2,
      scopeId: vnode.scopeId,
      slotScopeIds: vnode.slotScopeIds,
      children: patchFlag === -1 && isArray(children) ? children.map(deepCloneVNode) : children,
      target: vnode.target,
      targetStart: vnode.targetStart,
      targetAnchor: vnode.targetAnchor,
      staticCount: vnode.staticCount,
      shapeFlag: vnode.shapeFlag,
      // if the vnode is cloned with extra props, we can no longer assume its
      // existing patch flag to be reliable and need to add the FULL_PROPS flag.
      // note: preserve flag for fragments since they use the flag for children
      // fast paths only.
      patchFlag: extraProps && vnode.type !== Fragment ? patchFlag === -1 ? 16 : patchFlag | 16 : patchFlag,
      dynamicProps: vnode.dynamicProps,
      dynamicChildren: vnode.dynamicChildren,
      appContext: vnode.appContext,
      dirs: vnode.dirs,
      transition,
      // These should technically only be non-null on mounted VNodes. However,
      // they *should* be copied for kept-alive vnodes. So we just always copy
      // them since them being non-null during a mount doesn't affect the logic as
      // they will simply be overwritten.
      component: vnode.component,
      suspense: vnode.suspense,
      ssContent: vnode.ssContent && cloneVNode(vnode.ssContent),
      ssFallback: vnode.ssFallback && cloneVNode(vnode.ssFallback),
      placeholder: vnode.placeholder,
      el: vnode.el,
      anchor: vnode.anchor,
      ctx: vnode.ctx,
      ce: vnode.ce,
      cacheIndex: vnode.cacheIndex
    };
    if (transition && cloneTransition) {
      setTransitionHooks(
        cloned,
        transition.clone(cloned)
      );
    }
    return cloned;
  }
  function deepCloneVNode(vnode) {
    const cloned = cloneVNode(vnode);
    if (isArray(vnode.children)) {
      cloned.children = vnode.children.map(deepCloneVNode);
    }
    return cloned;
  }
  function createTextVNode(text = " ", flag = 0) {
    return createVNode(Text, null, text, flag);
  }
  function createCommentVNode(text = "", asBlock = false) {
    return asBlock ? (openBlock(), createBlock(Comment, null, text)) : createVNode(Comment, null, text);
  }
  function normalizeVNode(child) {
    if (child == null || typeof child === "boolean") {
      return createVNode(Comment);
    } else if (isArray(child)) {
      return createVNode(
        Fragment,
        null,
        // #3666, avoid reference pollution when reusing vnode
        child.slice()
      );
    } else if (isVNode(child)) {
      return cloneIfMounted(child);
    } else {
      return createVNode(Text, null, String(child));
    }
  }
  function cloneIfMounted(child) {
    return child.el === null && child.patchFlag !== -1 || child.memo ? child : cloneVNode(child);
  }
  function normalizeChildren(vnode, children) {
    let type = 0;
    const { shapeFlag } = vnode;
    if (children == null) {
      children = null;
    } else if (isArray(children)) {
      type = 16;
    } else if (typeof children === "object") {
      if (shapeFlag & (1 | 64)) {
        const slot = children.default;
        if (slot) {
          slot._c && (slot._d = false);
          normalizeChildren(vnode, slot());
          slot._c && (slot._d = true);
        }
        return;
      } else {
        type = 32;
        const slotFlag = children._;
        if (!slotFlag && !isInternalObject(children)) {
          children._ctx = currentRenderingInstance;
        } else if (slotFlag === 3 && currentRenderingInstance) {
          if (currentRenderingInstance.slots._ === 1) {
            children._ = 1;
          } else {
            children._ = 2;
            vnode.patchFlag |= 1024;
          }
        }
      }
    } else if (isFunction(children)) {
      if (shapeFlag & (1 | 64)) {
        normalizeChildren(vnode, { default: children });
        return;
      }
      children = { default: children, _ctx: currentRenderingInstance };
      type = 32;
    } else {
      children = String(children);
      if (shapeFlag & 64) {
        type = 16;
        children = [createTextVNode(children)];
      } else {
        type = 8;
      }
    }
    vnode.children = children;
    vnode.shapeFlag |= type;
  }
  function mergeProps(...args) {
    const ret = {};
    for (let i3 = 0; i3 < args.length; i3++) {
      const toMerge = args[i3];
      for (const key in toMerge) {
        if (key === "class") {
          if (ret.class !== toMerge.class) {
            ret.class = normalizeClass([ret.class, toMerge.class]);
          }
        } else if (key === "style") {
          ret.style = normalizeStyle([ret.style, toMerge.style]);
        } else if (isOn(key)) {
          const existing = ret[key];
          const incoming = toMerge[key];
          if (incoming && existing !== incoming && !(isArray(existing) && existing.includes(incoming))) {
            ret[key] = existing ? [].concat(existing, incoming) : incoming;
          } else if (incoming == null && existing == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
          // the model listener.
          !isModelListener(key)) {
            ret[key] = incoming;
          }
        } else if (key !== "") {
          ret[key] = toMerge[key];
        }
      }
    }
    return ret;
  }
  function invokeVNodeHook(hook, instance, vnode, prevVNode = null) {
    callWithAsyncErrorHandling(hook, instance, 7, [
      vnode,
      prevVNode
    ]);
  }
  var emptyAppContext = /* @__PURE__ */ createAppContext();
  var uid = 0;
  function getNextUid() {
    return uid;
  }
  function createComponentInstance(vnode, parent, suspense) {
    const type = vnode.type;
    const appContext = (parent ? parent.appContext : vnode.appContext) || emptyAppContext;
    const instance = {
      uid: uid++,
      vnode,
      type,
      parent,
      appContext,
      root: null,
      // to be immediately set
      next: null,
      subTree: null,
      // will be set synchronously right after creation
      effect: null,
      update: null,
      // will be set synchronously right after creation
      job: null,
      scope: new EffectScope(
        true
        /* detached */
      ),
      render: null,
      proxy: null,
      exposed: null,
      exposeProxy: null,
      withProxy: null,
      provides: parent ? parent.provides : Object.create(appContext.provides),
      ids: parent ? parent.ids : ["", 0, 0],
      accessCache: null,
      renderCache: [],
      // local resolved assets
      components: null,
      directives: null,
      // resolved props and emits options
      propsOptions: normalizePropsOptions(type, appContext),
      emitsOptions: normalizeEmitsOptions(type, appContext),
      // emit
      emit: null,
      // to be set immediately
      emitted: null,
      // props default value
      propsDefaults: EMPTY_OBJ,
      // inheritAttrs
      inheritAttrs: type.inheritAttrs,
      // state
      ctx: EMPTY_OBJ,
      data: EMPTY_OBJ,
      props: EMPTY_OBJ,
      attrs: EMPTY_OBJ,
      slots: EMPTY_OBJ,
      refs: EMPTY_OBJ,
      setupState: EMPTY_OBJ,
      setupContext: null,
      // suspense related
      suspense,
      suspenseId: suspense ? suspense.pendingId : 0,
      asyncDep: null,
      asyncResolved: false,
      // lifecycle hooks
      // not using enums here because it results in computed properties
      isMounted: false,
      isUnmounted: false,
      isDeactivated: false,
      bc: null,
      c: null,
      bm: null,
      m: null,
      bu: null,
      u: null,
      um: null,
      bum: null,
      da: null,
      a: null,
      rtg: null,
      rtc: null,
      ec: null,
      sp: null
    };
    if (true) {
      instance.ctx = createDevRenderContext(instance);
    } else {
      instance.ctx = { _: instance };
    }
    instance.root = parent ? parent.root : instance;
    instance.emit = emit.bind(null, instance);
    if (vnode.ce) {
      vnode.ce(instance);
    }
    return instance;
  }
  var currentInstance = null;
  var getCurrentInstance = () => currentInstance || currentRenderingInstance;
  var internalSetCurrentInstance;
  var setInSSRSetupState;
  {
    const g4 = getGlobalThis();
    const registerGlobalSetter = (key, setter) => {
      let setters;
      if (!(setters = g4[key])) setters = g4[key] = [];
      setters.push(setter);
      return (v2) => {
        if (setters.length > 1) setters.forEach((set) => set(v2));
        else setters[0](v2);
      };
    };
    internalSetCurrentInstance = registerGlobalSetter(
      `__VUE_INSTANCE_SETTERS__`,
      (v2) => currentInstance = v2
    );
    setInSSRSetupState = registerGlobalSetter(
      `__VUE_SSR_SETTERS__`,
      (v2) => isInSSRComponentSetup = v2
    );
  }
  var setCurrentInstance = (instance) => {
    const prev = currentInstance;
    internalSetCurrentInstance(instance);
    instance.scope.on();
    return () => {
      instance.scope.off();
      internalSetCurrentInstance(prev);
    };
  };
  var unsetCurrentInstance = () => {
    currentInstance && currentInstance.scope.off();
    internalSetCurrentInstance(null);
  };
  var isBuiltInTag = /* @__PURE__ */ makeMap("slot,component");
  function validateComponentName(name, { isNativeTag }) {
    if (isBuiltInTag(name) || isNativeTag(name)) {
      warn$1(
        "Do not use built-in or reserved HTML elements as component id: " + name
      );
    }
  }
  function isStatefulComponent(instance) {
    return instance.vnode.shapeFlag & 4;
  }
  var isInSSRComponentSetup = false;
  function setupComponent(instance, isSSR = false, optimized = false) {
    isSSR && setInSSRSetupState(isSSR);
    const { props, children } = instance.vnode;
    const isStateful = isStatefulComponent(instance);
    initProps(instance, props, isStateful, isSSR);
    initSlots(instance, children, optimized || isSSR);
    const setupResult = isStateful ? setupStatefulComponent(instance, isSSR) : void 0;
    isSSR && setInSSRSetupState(false);
    return setupResult;
  }
  function setupStatefulComponent(instance, isSSR) {
    const Component = instance.type;
    if (true) {
      if (Component.name) {
        validateComponentName(Component.name, instance.appContext.config);
      }
      if (Component.components) {
        const names = Object.keys(Component.components);
        for (let i3 = 0; i3 < names.length; i3++) {
          validateComponentName(names[i3], instance.appContext.config);
        }
      }
      if (Component.directives) {
        const names = Object.keys(Component.directives);
        for (let i3 = 0; i3 < names.length; i3++) {
          validateDirectiveName(names[i3]);
        }
      }
      if (Component.compilerOptions && isRuntimeOnly()) {
        warn$1(
          `"compilerOptions" is only supported when using a build of Vue that includes the runtime compiler. Since you are using a runtime-only build, the options should be passed via your build tool config instead.`
        );
      }
    }
    instance.accessCache = /* @__PURE__ */ Object.create(null);
    instance.proxy = new Proxy(instance.ctx, PublicInstanceProxyHandlers);
    if (true) {
      exposePropsOnRenderContext(instance);
    }
    const { setup } = Component;
    if (setup) {
      pauseTracking();
      const setupContext = instance.setupContext = setup.length > 1 ? createSetupContext(instance) : null;
      const reset = setCurrentInstance(instance);
      const setupResult = callWithErrorHandling(
        setup,
        instance,
        0,
        [
          true ? shallowReadonly(instance.props) : instance.props,
          setupContext
        ]
      );
      const isAsyncSetup = isPromise(setupResult);
      resetTracking();
      reset();
      if ((isAsyncSetup || instance.sp) && !isAsyncWrapper(instance)) {
        markAsyncBoundary(instance);
      }
      if (isAsyncSetup) {
        setupResult.then(unsetCurrentInstance, unsetCurrentInstance);
        if (isSSR) {
          return setupResult.then((resolvedResult) => {
            setInSSRSetupState(true);
            try {
              handleSetupResult(instance, resolvedResult, isSSR);
            } finally {
              setInSSRSetupState(false);
            }
          }).catch((e4) => {
            handleError(e4, instance, 0, void 0, true);
            instance.ssrRender = (_3, push) => push("<!---->");
          });
        } else {
          instance.asyncDep = setupResult;
          if (!instance.suspense) {
            const name = formatComponentName(instance, Component);
            warn$1(
              `Component <${name}>: setup function returned a promise, but no <Suspense> boundary was found in the parent component tree. A component with async setup() must be nested in a <Suspense> in order to be rendered.`
            );
          }
        }
      } else {
        handleSetupResult(instance, setupResult, isSSR);
      }
    } else {
      finishComponentSetup(instance, isSSR);
    }
  }
  function handleSetupResult(instance, setupResult, isSSR) {
    if (isFunction(setupResult)) {
      if (instance.type.__ssrInlineRender) {
        instance.ssrRender = setupResult;
      } else {
        instance.render = setupResult;
      }
    } else if (isObject(setupResult)) {
      if (isVNode(setupResult)) {
        warn$1(
          `setup() should not return VNodes directly - return a render function instead.`
        );
      }
      if (true) {
        instance.devtoolsRawSetupState = setupResult;
      }
      instance.setupState = proxyRefs(setupResult);
      if (true) {
        exposeSetupStateOnRenderContext(instance);
      }
    } else if (setupResult !== void 0) {
      warn$1(
        `setup() should return an object. Received: ${setupResult === null ? "null" : typeof setupResult}`
      );
    }
    finishComponentSetup(instance, isSSR);
  }
  var compile;
  var installWithProxy;
  var isRuntimeOnly = () => !compile;
  function finishComponentSetup(instance, isSSR, skipOptions) {
    const Component = instance.type;
    if (!instance.render) {
      if (!isSSR && compile && !Component.render) {
        const template = Component.template || __VUE_OPTIONS_API__ && resolveMergedOptions(instance).template;
        if (template) {
          if (true) {
            startMeasure(instance, `compile`);
          }
          const { isCustomElement, compilerOptions } = instance.appContext.config;
          const { delimiters, compilerOptions: componentCompilerOptions } = Component;
          const finalCompilerOptions = extend(
            extend(
              {
                isCustomElement,
                delimiters
              },
              compilerOptions
            ),
            componentCompilerOptions
          );
          Component.render = compile(template, finalCompilerOptions);
          if (true) {
            endMeasure(instance, `compile`);
          }
        }
      }
      instance.render = Component.render || NOOP;
      if (installWithProxy) {
        installWithProxy(instance);
      }
    }
    if (__VUE_OPTIONS_API__ && true) {
      const reset = setCurrentInstance(instance);
      pauseTracking();
      try {
        applyOptions(instance);
      } finally {
        resetTracking();
        reset();
      }
    }
    if (!Component.render && instance.render === NOOP && !isSSR) {
      if (!compile && Component.template) {
        warn$1(
          `Component provided template option but runtime compilation is not supported in this build of Vue. Configure your bundler to alias "vue" to "vue/dist/vue.esm-bundler.js".`
        );
      } else {
        warn$1(`Component is missing template or render function: `, Component);
      }
    }
  }
  var rawAttrsKey = /* @__PURE__ */ Symbol();
  var attrsProxyHandlers = true ? {
    get(target, key) {
      markAttrsAccessed();
      track(target, "get", "");
      return key === rawAttrsKey ? target : target[key];
    },
    set() {
      warn$1(`setupContext.attrs is readonly.`);
      return false;
    },
    deleteProperty() {
      warn$1(`setupContext.attrs is readonly.`);
      return false;
    }
  } : {
    get(target, key) {
      track(target, "get", "");
      return key === rawAttrsKey ? target : target[key];
    }
  };
  function getSlotsProxy(instance) {
    return new Proxy(instance.slots, {
      get(target, key) {
        track(instance, "get", "$slots");
        return target[key];
      }
    });
  }
  function createSetupContext(instance) {
    const expose = (exposed) => {
      if (true) {
        if (instance.exposed) {
          warn$1(`expose() should be called only once per setup().`);
        }
        if (exposed != null) {
          let exposedType = typeof exposed;
          if (exposedType === "object") {
            if (isArray(exposed)) {
              exposedType = "array";
            } else if (isRef2(exposed)) {
              exposedType = "ref";
            }
          }
          if (exposedType !== "object") {
            warn$1(
              `expose() should be passed a plain object, received ${exposedType}.`
            );
          }
        }
      }
      instance.exposed = exposed || {};
    };
    if (true) {
      let attrsProxy;
      let slotsProxy;
      return Object.freeze({
        get attrs() {
          return attrsProxy || (attrsProxy = new Proxy(instance.attrs, attrsProxyHandlers));
        },
        get slots() {
          return slotsProxy || (slotsProxy = getSlotsProxy(instance));
        },
        get emit() {
          return (event, ...args) => instance.emit(event, ...args);
        },
        expose
      });
    } else {
      return {
        attrs: new Proxy(instance.attrs, attrsProxyHandlers),
        slots: instance.slots,
        emit: instance.emit,
        expose
      };
    }
  }
  function getComponentPublicInstance(instance) {
    if (instance.exposed) {
      return instance.exposeProxy || (instance.exposeProxy = new Proxy(proxyRefs(markRaw(instance.exposed)), {
        get(target, key) {
          if (key in target) {
            return target[key];
          } else if (key in publicPropertiesMap) {
            return publicPropertiesMap[key](instance);
          }
        },
        has(target, key) {
          return key in target || key in publicPropertiesMap;
        }
      }));
    } else {
      return instance.proxy;
    }
  }
  var classifyRE = /(?:^|[-_])\w/g;
  var classify = (str) => str.replace(classifyRE, (c3) => c3.toUpperCase()).replace(/[-_]/g, "");
  function getComponentName(Component, includeInferred = true) {
    return isFunction(Component) ? Component.displayName || Component.name : Component.name || includeInferred && Component.__name;
  }
  function formatComponentName(instance, Component, isRoot = false) {
    let name = getComponentName(Component);
    if (!name && Component.__file) {
      const match = Component.__file.match(/([^/\\]+)\.\w+$/);
      if (match) {
        name = match[1];
      }
    }
    if (!name && instance) {
      const inferFromRegistry = (registry) => {
        for (const key in registry) {
          if (registry[key] === Component) {
            return key;
          }
        }
      };
      name = inferFromRegistry(instance.components) || instance.parent && inferFromRegistry(
        instance.parent.type.components
      ) || inferFromRegistry(instance.appContext.components);
    }
    return name ? classify(name) : isRoot ? `App` : `Anonymous`;
  }
  function isClassComponent(value) {
    return isFunction(value) && "__vccOpts" in value;
  }
  var computed2 = (getterOrOptions, debugOptions) => {
    const c3 = computed(getterOrOptions, debugOptions, isInSSRComponentSetup);
    if (true) {
      const i3 = getCurrentInstance();
      if (i3 && i3.appContext.config.warnRecursiveComputed) {
        c3._warnRecursive = true;
      }
    }
    return c3;
  };
  function h2(type, propsOrChildren, children) {
    try {
      setBlockTracking(-1);
      const l3 = arguments.length;
      if (l3 === 2) {
        if (isObject(propsOrChildren) && !isArray(propsOrChildren)) {
          if (isVNode(propsOrChildren)) {
            return createVNode(type, null, [propsOrChildren]);
          }
          return createVNode(type, propsOrChildren);
        } else {
          return createVNode(type, null, propsOrChildren);
        }
      } else {
        if (l3 > 3) {
          children = Array.prototype.slice.call(arguments, 2);
        } else if (l3 === 3 && isVNode(children)) {
          children = [children];
        }
        return createVNode(type, propsOrChildren, children);
      }
    } finally {
      setBlockTracking(1);
    }
  }
  function initCustomFormatter() {
    if (typeof window === "undefined") {
      return;
    }
    const vueStyle = { style: "color:#3ba776" };
    const numberStyle = { style: "color:#1677ff" };
    const stringStyle = { style: "color:#f5222d" };
    const keywordStyle = { style: "color:#eb2f96" };
    const formatter = {
      __vue_custom_formatter: true,
      header(obj) {
        if (!isObject(obj)) {
          return null;
        }
        if (obj.__isVue) {
          return ["div", vueStyle, `VueInstance`];
        } else if (isRef2(obj)) {
          pauseTracking();
          const value = obj.value;
          resetTracking();
          return [
            "div",
            {},
            ["span", vueStyle, genRefFlag(obj)],
            "<",
            formatValue(value),
            `>`
          ];
        } else if (isReactive(obj)) {
          return [
            "div",
            {},
            ["span", vueStyle, isShallow(obj) ? "ShallowReactive" : "Reactive"],
            "<",
            formatValue(obj),
            `>${isReadonly(obj) ? ` (readonly)` : ``}`
          ];
        } else if (isReadonly(obj)) {
          return [
            "div",
            {},
            ["span", vueStyle, isShallow(obj) ? "ShallowReadonly" : "Readonly"],
            "<",
            formatValue(obj),
            ">"
          ];
        }
        return null;
      },
      hasBody(obj) {
        return obj && obj.__isVue;
      },
      body(obj) {
        if (obj && obj.__isVue) {
          return [
            "div",
            {},
            ...formatInstance(obj.$)
          ];
        }
      }
    };
    function formatInstance(instance) {
      const blocks = [];
      if (instance.type.props && instance.props) {
        blocks.push(createInstanceBlock("props", toRaw(instance.props)));
      }
      if (instance.setupState !== EMPTY_OBJ) {
        blocks.push(createInstanceBlock("setup", instance.setupState));
      }
      if (instance.data !== EMPTY_OBJ) {
        blocks.push(createInstanceBlock("data", toRaw(instance.data)));
      }
      const computed3 = extractKeys(instance, "computed");
      if (computed3) {
        blocks.push(createInstanceBlock("computed", computed3));
      }
      const injected = extractKeys(instance, "inject");
      if (injected) {
        blocks.push(createInstanceBlock("injected", injected));
      }
      blocks.push([
        "div",
        {},
        [
          "span",
          {
            style: keywordStyle.style + ";opacity:0.66"
          },
          "$ (internal): "
        ],
        ["object", { object: instance }]
      ]);
      return blocks;
    }
    function createInstanceBlock(type, target) {
      target = extend({}, target);
      if (!Object.keys(target).length) {
        return ["span", {}];
      }
      return [
        "div",
        { style: "line-height:1.25em;margin-bottom:0.6em" },
        [
          "div",
          {
            style: "color:#476582"
          },
          type
        ],
        [
          "div",
          {
            style: "padding-left:1.25em"
          },
          ...Object.keys(target).map((key) => {
            return [
              "div",
              {},
              ["span", keywordStyle, key + ": "],
              formatValue(target[key], false)
            ];
          })
        ]
      ];
    }
    function formatValue(v2, asRaw = true) {
      if (typeof v2 === "number") {
        return ["span", numberStyle, v2];
      } else if (typeof v2 === "string") {
        return ["span", stringStyle, JSON.stringify(v2)];
      } else if (typeof v2 === "boolean") {
        return ["span", keywordStyle, v2];
      } else if (isObject(v2)) {
        return ["object", { object: asRaw ? toRaw(v2) : v2 }];
      } else {
        return ["span", stringStyle, String(v2)];
      }
    }
    function extractKeys(instance, type) {
      const Comp = instance.type;
      if (isFunction(Comp)) {
        return;
      }
      const extracted = {};
      for (const key in instance.ctx) {
        if (isKeyOfType(Comp, key, type)) {
          extracted[key] = instance.ctx[key];
        }
      }
      return extracted;
    }
    function isKeyOfType(Comp, key, type) {
      const opts = Comp[type];
      if (isArray(opts) && opts.includes(key) || isObject(opts) && key in opts) {
        return true;
      }
      if (Comp.extends && isKeyOfType(Comp.extends, key, type)) {
        return true;
      }
      if (Comp.mixins && Comp.mixins.some((m3) => isKeyOfType(m3, key, type))) {
        return true;
      }
    }
    function genRefFlag(v2) {
      if (isShallow(v2)) {
        return `ShallowRef`;
      }
      if (v2.effect) {
        return `ComputedRef`;
      }
      return `Ref`;
    }
    if (window.devtoolsFormatters) {
      window.devtoolsFormatters.push(formatter);
    } else {
      window.devtoolsFormatters = [formatter];
    }
  }
  var version = "3.5.47";
  var warn2 = true ? warn$1 : NOOP;

  // node_modules/.pnpm/@vue+runtime-dom@3.5.47/node_modules/@vue/runtime-dom/dist/runtime-dom.esm-bundler.js
  var policy = void 0;
  var tt = typeof window !== "undefined" && window.trustedTypes;
  if (tt) {
    try {
      policy = /* @__PURE__ */ tt.createPolicy("vue", {
        createHTML: (val) => val
      });
    } catch (e4) {
      warn2(`Error creating trusted types policy: ${e4}`);
    }
  }
  var unsafeToTrustedHTML = policy ? (val) => policy.createHTML(val) : (val) => val;
  var svgNS = "http://www.w3.org/2000/svg";
  var mathmlNS = "http://www.w3.org/1998/Math/MathML";
  var doc = typeof document !== "undefined" ? document : null;
  var templateContainer = doc && /* @__PURE__ */ doc.createElement("template");
  var nodeOps = {
    insert: (child, parent, anchor) => {
      parent.insertBefore(child, anchor || null);
    },
    remove: (child) => {
      const parent = child.parentNode;
      if (parent) {
        parent.removeChild(child);
      }
    },
    createElement: (tag, namespace, is, props) => {
      const el2 = namespace === "svg" ? doc.createElementNS(svgNS, tag) : namespace === "mathml" ? doc.createElementNS(mathmlNS, tag) : is ? doc.createElement(tag, { is }) : doc.createElement(tag);
      if (tag === "select" && props && props.multiple != null) {
        el2.setAttribute("multiple", props.multiple);
      }
      return el2;
    },
    createText: (text) => doc.createTextNode(text),
    createComment: (text) => doc.createComment(text),
    setText: (node, text) => {
      node.nodeValue = text;
    },
    setElementText: (el2, text) => {
      el2.textContent = text;
    },
    parentNode: (node) => node.parentNode,
    nextSibling: (node) => node.nextSibling,
    querySelector: (selector) => doc.querySelector(selector),
    setScopeId(el2, id) {
      el2.setAttribute(id, "");
    },
    // __UNSAFE__
    // Reason: innerHTML.
    // Static content here can only come from compiled templates.
    // As long as the user only uses trusted templates, this is safe.
    insertStaticContent(content, parent, anchor, namespace, start, end) {
      const before = anchor ? anchor.previousSibling : parent.lastChild;
      if (start && (start === end || start.nextSibling)) {
        while (true) {
          parent.insertBefore(start.cloneNode(true), anchor);
          if (start === end || !(start = start.nextSibling)) break;
        }
      } else {
        templateContainer.innerHTML = unsafeToTrustedHTML(
          namespace === "svg" ? `<svg>${content}</svg>` : namespace === "mathml" ? `<math>${content}</math>` : content
        );
        const template = templateContainer.content;
        if (namespace === "svg" || namespace === "mathml") {
          const wrapper = template.firstChild;
          while (wrapper.firstChild) {
            template.appendChild(wrapper.firstChild);
          }
          template.removeChild(wrapper);
        }
        parent.insertBefore(template, anchor);
      }
      return [
        // first
        before ? before.nextSibling : parent.firstChild,
        // last
        anchor ? anchor.previousSibling : parent.lastChild
      ];
    }
  };
  var vtcKey = /* @__PURE__ */ Symbol("_vtc");
  function patchClass(el2, value, isSVG) {
    const transitionClasses = el2[vtcKey];
    if (transitionClasses) {
      value = (value ? [value, ...transitionClasses] : [...transitionClasses]).join(" ");
    }
    if (value == null) {
      el2.removeAttribute("class");
    } else if (isSVG) {
      el2.setAttribute("class", value);
    } else {
      el2.className = value;
    }
  }
  var vShowOriginalDisplay = /* @__PURE__ */ Symbol("_vod");
  var vShowHidden = /* @__PURE__ */ Symbol("_vsh");
  var vShow = {
    // used for prop mismatch check during hydration
    name: "show",
    beforeMount(el2, { value }, { transition }) {
      el2[vShowOriginalDisplay] = el2.style.display === "none" ? "" : el2.style.display;
      if (transition && value) {
        transition.beforeEnter(el2);
      } else {
        setDisplay(el2, value);
      }
    },
    mounted(el2, { value }, { transition }) {
      if (transition && value) {
        transition.enter(el2);
      }
    },
    updated(el2, { value, oldValue }, { transition }) {
      if (!value === !oldValue) return;
      if (transition) {
        if (value) {
          transition.beforeEnter(el2);
          setDisplay(el2, true);
          transition.enter(el2);
        } else {
          transition.leave(el2, () => {
            setDisplay(el2, false);
          });
        }
      } else {
        setDisplay(el2, value);
      }
    },
    beforeUnmount(el2, { value }) {
      setDisplay(el2, value);
    }
  };
  function setDisplay(el2, value) {
    el2.style.display = value ? el2[vShowOriginalDisplay] : "none";
    el2[vShowHidden] = !value;
  }
  var CSS_VAR_TEXT = /* @__PURE__ */ Symbol(true ? "CSS_VAR_TEXT" : "");
  var displayRE = /(?:^|;)\s*display\s*:/;
  function patchStyle(el2, prev, next) {
    const style = el2.style;
    const isCssString = isString(next);
    let hasControlledDisplay = false;
    if (next && !isCssString) {
      if (prev) {
        if (!isString(prev)) {
          for (const key in prev) {
            if (next[key] == null) {
              setStyle(style, key, "");
            }
          }
        } else {
          for (const prevStyle of prev.split(";")) {
            const key = prevStyle.slice(0, prevStyle.indexOf(":")).trim();
            if (next[key] == null) {
              setStyle(style, key, "");
            }
          }
        }
      }
      for (const key in next) {
        if (key === "display") {
          hasControlledDisplay = true;
        }
        const value = next[key];
        if (value != null) {
          if (!shouldPreserveTextareaResizeStyle(
            el2,
            key,
            !isString(prev) && prev ? prev[key] : void 0,
            value
          )) {
            setStyle(style, key, value);
          }
        } else {
          setStyle(style, key, "");
        }
      }
    } else {
      if (isCssString) {
        if (prev !== next) {
          const cssVarText = style[CSS_VAR_TEXT];
          if (cssVarText) {
            next += ";" + cssVarText;
          }
          style.cssText = next;
          hasControlledDisplay = displayRE.test(next);
        }
      } else if (prev) {
        el2.removeAttribute("style");
      }
    }
    if (vShowOriginalDisplay in el2) {
      if (!isCssString || prev !== next) {
        el2[vShowOriginalDisplay] = hasControlledDisplay ? style.display : "";
      }
      if (el2[vShowHidden]) {
        style.display = "none";
      }
    }
  }
  var semicolonRE = /[^\\];\s*$/;
  var importantRE = /\s*!important$/;
  function setStyle(style, name, val) {
    if (isArray(val)) {
      val.forEach((v2) => setStyle(style, name, v2));
    } else {
      if (val == null) val = "";
      if (true) {
        if (semicolonRE.test(val)) {
          warn2(
            `Unexpected semicolon at the end of '${name}' style value: '${val}'`
          );
        }
      }
      if (name.startsWith("--")) {
        if (importantRE.test(val)) {
          style.setProperty(name, val.replace(importantRE, ""), "important");
        } else {
          style.setProperty(name, val);
        }
      } else {
        const prefixed = autoPrefix(style, name);
        if (importantRE.test(val)) {
          style.setProperty(
            hyphenate(prefixed),
            val.replace(importantRE, ""),
            "important"
          );
        } else {
          style[prefixed] = val;
        }
      }
    }
  }
  var prefixes = ["Webkit", "Moz", "ms"];
  var prefixCache = {};
  function autoPrefix(style, rawName) {
    const cached = prefixCache[rawName];
    if (cached) {
      return cached;
    }
    let name = camelize(rawName);
    if (name !== "filter" && name in style) {
      return prefixCache[rawName] = name;
    }
    name = capitalize(name);
    for (let i3 = 0; i3 < prefixes.length; i3++) {
      const prefixed = prefixes[i3] + name;
      if (prefixed in style) {
        return prefixCache[rawName] = prefixed;
      }
    }
    return rawName;
  }
  function shouldPreserveTextareaResizeStyle(el2, key, prev, next) {
    return el2.tagName === "TEXTAREA" && (key === "width" || key === "height") && isString(next) && prev === next;
  }
  var xlinkNS = "http://www.w3.org/1999/xlink";
  function patchAttr(el2, key, value, isSVG, instance, isBoolean = isSpecialBooleanAttr(key)) {
    if (isSVG && key.startsWith("xlink:")) {
      if (value == null) {
        el2.removeAttributeNS(xlinkNS, key.slice(6, key.length));
      } else {
        el2.setAttributeNS(xlinkNS, key, value);
      }
    } else {
      if (value == null || isBoolean && !includeBooleanAttr(value)) {
        el2.removeAttribute(key);
      } else {
        el2.setAttribute(
          key,
          isBoolean ? "" : isSymbol(value) ? String(value) : value
        );
      }
    }
  }
  function patchDOMProp(el2, key, value, parentComponent, attrName) {
    if (key === "innerHTML" || key === "textContent") {
      if (value != null) {
        el2[key] = key === "innerHTML" ? unsafeToTrustedHTML(value) : value;
      }
      return;
    }
    const tag = el2.tagName;
    if (key === "value" && tag !== "PROGRESS" && // custom elements may use _value internally
    !tag.includes("-")) {
      const oldValue = tag === "OPTION" ? el2.getAttribute("value") || "" : el2.value;
      const newValue = value == null ? (
        // #11647: value should be set as empty string for null and undefined,
        // but <input type="checkbox"> should be set as 'on'.
        el2.type === "checkbox" ? "on" : ""
      ) : String(value);
      if (oldValue !== newValue || !("_value" in el2)) {
        el2.value = newValue;
      }
      if (value == null) {
        el2.removeAttribute(key);
      }
      el2._value = value;
      return;
    }
    let needRemove = false;
    if (value === "" || value == null) {
      const type = typeof el2[key];
      if (type === "boolean") {
        value = includeBooleanAttr(value);
      } else if (value == null && type === "string") {
        value = "";
        needRemove = true;
      } else if (type === "number") {
        value = 0;
        needRemove = true;
      }
    }
    try {
      el2[key] = value;
    } catch (e4) {
      if (!needRemove) {
        warn2(
          `Failed setting prop "${key}" on <${tag.toLowerCase()}>: value ${value} is invalid.`,
          e4
        );
      }
    }
    needRemove && el2.removeAttribute(attrName || key);
  }
  function addEventListener(el2, event, handler, options) {
    el2.addEventListener(event, handler, options);
  }
  function removeEventListener(el2, event, handler, options) {
    el2.removeEventListener(event, handler, options);
  }
  var veiKey = /* @__PURE__ */ Symbol("_vei");
  function patchEvent(el2, rawName, prevValue, nextValue, instance = null) {
    const invokers = el2[veiKey] || (el2[veiKey] = {});
    const existingInvoker = invokers[rawName];
    if (nextValue && existingInvoker) {
      existingInvoker.value = true ? sanitizeEventValue(nextValue, rawName) : nextValue;
    } else {
      const [name, options] = parseName(rawName);
      if (nextValue) {
        const invoker = invokers[rawName] = createInvoker(
          true ? sanitizeEventValue(nextValue, rawName) : nextValue,
          instance
        );
        addEventListener(el2, name, invoker, options);
      } else if (existingInvoker) {
        removeEventListener(el2, name, existingInvoker, options);
        invokers[rawName] = void 0;
      }
    }
  }
  var optionsModifierRE = /(Once|Passive|Capture)$/;
  var optionsModifierEventRE = /^on:?(?:Once|Passive|Capture)$/;
  function parseName(name) {
    let options;
    let m3;
    while ((m3 = name.match(optionsModifierRE)) && !optionsModifierEventRE.test(name)) {
      if (!options) options = {};
      name = name.slice(0, name.length - m3[1].length);
      options[m3[1].toLowerCase()] = true;
    }
    const event = name[2] === ":" ? name.slice(3) : hyphenate(name.slice(2));
    return [event, options];
  }
  var cachedNow = 0;
  var p3 = /* @__PURE__ */ Promise.resolve();
  var getNow = () => cachedNow || (p3.then(() => cachedNow = 0), cachedNow = Date.now());
  function createInvoker(initialValue, instance) {
    const invoker = (e4) => {
      if (!e4._vts) {
        e4._vts = Date.now();
      } else if (e4._vts <= invoker.attached) {
        return;
      }
      const value = invoker.value;
      if (isArray(value)) {
        const originalStop = e4.stopImmediatePropagation;
        e4.stopImmediatePropagation = () => {
          originalStop.call(e4);
          e4._stopped = true;
        };
        const handlers2 = value.slice();
        const args = [e4];
        for (let i3 = 0; i3 < handlers2.length; i3++) {
          if (e4._stopped) {
            break;
          }
          const handler = handlers2[i3];
          if (handler) {
            callWithAsyncErrorHandling(
              handler,
              instance,
              5,
              args
            );
          }
        }
      } else {
        callWithAsyncErrorHandling(
          value,
          instance,
          5,
          [e4]
        );
      }
    };
    invoker.value = initialValue;
    invoker.attached = getNow();
    return invoker;
  }
  function sanitizeEventValue(value, propName) {
    if (isFunction(value) || isArray(value)) {
      return value;
    }
    warn2(
      `Wrong type passed as event handler to ${propName} - did you forget @ or : in front of your prop?
Expected function or array of functions, received type ${typeof value}.`
    );
    return NOOP;
  }
  var isNativeOn = (key) => key.charCodeAt(0) === 111 && key.charCodeAt(1) === 110 && // lowercase letter
  key.charCodeAt(2) > 96 && key.charCodeAt(2) < 123;
  var patchProp = (el2, key, prevValue, nextValue, namespace, parentComponent) => {
    const isSVG = namespace === "svg";
    if (key === "class") {
      patchClass(el2, nextValue, isSVG);
    } else if (key === "style") {
      patchStyle(el2, prevValue, nextValue);
    } else if (isOn(key)) {
      if (!isModelListener(key)) {
        patchEvent(el2, key, prevValue, nextValue, parentComponent);
      }
    } else if (key[0] === "." ? (key = key.slice(1), true) : key[0] === "^" ? (key = key.slice(1), false) : shouldSetAsProp(el2, key, nextValue, isSVG)) {
      patchDOMProp(el2, key, nextValue);
      if (!el2.tagName.includes("-") && (key === "value" || key === "checked" || key === "selected")) {
        patchAttr(el2, key, nextValue, isSVG, parentComponent, key !== "value");
      }
    } else if (
      // #11081 force set props for possible async custom element
      el2._isVueCE && // #12408 check if it's declared prop or it's async custom element
      (shouldSetAsPropForVueCE(el2, key) || // @ts-expect-error _def is private
      el2._def.__asyncLoader && (/[A-Z]/.test(key) || !isString(nextValue)))
    ) {
      patchDOMProp(el2, camelize(key), nextValue, parentComponent, key);
    } else {
      if (key === "true-value") {
        el2._trueValue = nextValue;
      } else if (key === "false-value") {
        el2._falseValue = nextValue;
      }
      patchAttr(el2, key, nextValue, isSVG);
    }
  };
  function shouldSetAsProp(el2, key, value, isSVG) {
    if (isSVG) {
      if (key === "innerHTML" || key === "textContent") {
        return true;
      }
      if (key in el2 && isNativeOn(key) && isFunction(value)) {
        return true;
      }
      return false;
    }
    if (key === "spellcheck" || key === "draggable" || key === "translate" || key === "autocorrect") {
      return false;
    }
    if (key === "sandbox" && el2.tagName === "IFRAME") {
      return false;
    }
    if (key === "form") {
      return false;
    }
    if (key === "list" && el2.tagName === "INPUT") {
      return false;
    }
    if (key === "type" && el2.tagName === "TEXTAREA") {
      return false;
    }
    if (key === "width" || key === "height") {
      const tag = el2.tagName;
      if (tag === "IMG" || tag === "VIDEO" || tag === "CANVAS" || tag === "SOURCE") {
        return false;
      }
    }
    if (isNativeOn(key) && isString(value)) {
      return false;
    }
    return key in el2;
  }
  function shouldSetAsPropForVueCE(el2, key) {
    const props = (
      // @ts-expect-error _def is private
      el2._def.props
    );
    if (!props) {
      return false;
    }
    const camelKey = camelize(key);
    return Array.isArray(props) ? props.some((prop) => camelize(prop) === camelKey) : Object.keys(props).some((prop) => camelize(prop) === camelKey);
  }
  var getModelAssigner = (vnode) => {
    const fn3 = vnode.props["onUpdate:modelValue"] || false;
    return isArray(fn3) ? (value) => invokeArrayFns(fn3, value) : fn3;
  };
  function onCompositionStart(e4) {
    e4.target.composing = true;
  }
  function onCompositionEnd(e4) {
    const target = e4.target;
    if (target.composing) {
      target.composing = false;
      target.dispatchEvent(new Event("input"));
    }
  }
  var assignKey = /* @__PURE__ */ Symbol("_assign");
  var initialValueKey = /* @__PURE__ */ Symbol("_initialValue");
  function castValue(value, trim, number) {
    if (trim) value = value.trim();
    if (number) value = looseToNumber(value);
    return value;
  }
  var vModelText = {
    created(el2, { modifiers: { lazy, trim, number } }, vnode) {
      if (el2.parentNode) {
        if (el2.type === "text") {
          el2[initialValueKey] = el2.defaultValue.replace(/[\r\n]/g, "");
        } else if (el2.type === "textarea") {
          el2[initialValueKey] = el2.defaultValue.replace(/\r\n?/g, "\n");
        }
      }
      el2[assignKey] = getModelAssigner(vnode);
      const castToNumber = number || vnode.props && vnode.props.type === "number";
      addEventListener(el2, lazy ? "change" : "input", (e4) => {
        if (e4.target.composing) return;
        el2[assignKey](castValue(el2.value, trim, castToNumber));
      });
      if (trim || castToNumber) {
        addEventListener(el2, "change", () => {
          el2.value = castValue(el2.value, trim, castToNumber);
        });
      }
      if (!lazy) {
        addEventListener(el2, "compositionstart", onCompositionStart);
        addEventListener(el2, "compositionend", onCompositionEnd);
        addEventListener(el2, "change", onCompositionEnd);
      }
    },
    // set value on mounted so it's after min/max for type="range"
    mounted(el2, { value, modifiers: { trim, number } }) {
      const newValue = value == null ? "" : value;
      const initialValue = el2[initialValueKey];
      delete el2[initialValueKey];
      if (initialValue !== void 0 && (el2.type === "text" || el2.type === "textarea") && el2.value !== initialValue) {
        el2[assignKey](castValue(el2.value, trim, number));
      } else {
        el2.value = newValue;
      }
    },
    beforeUpdate(el2, { value, oldValue, modifiers: { lazy, trim, number } }, vnode) {
      el2[assignKey] = getModelAssigner(vnode);
      if (el2.composing) return;
      const elValue = (number || el2.type === "number") && !/^0\d/.test(el2.value) ? looseToNumber(el2.value) : el2.value;
      const newValue = value == null ? "" : value;
      if (elValue === newValue) {
        return;
      }
      const rootNode = el2.getRootNode();
      if ((rootNode instanceof Document || rootNode instanceof ShadowRoot) && rootNode.activeElement === el2 && el2.type !== "range") {
        if (lazy && value === oldValue) {
          return;
        }
        if (trim && el2.value.trim() === newValue) {
          return;
        }
      }
      el2.value = newValue;
    }
  };
  var vModelCheckbox = {
    // #4096 array checkboxes need to be deep traversed
    deep: true,
    created(el2, _3, vnode) {
      el2[assignKey] = getModelAssigner(vnode);
      addEventListener(el2, "change", () => {
        const modelValue = el2._modelValue;
        const elementValue = getValue(el2);
        const checked = el2.checked;
        const assign = el2[assignKey];
        if (isArray(modelValue)) {
          const index = looseIndexOf(modelValue, elementValue);
          const found = index !== -1;
          if (checked && !found) {
            assign(modelValue.concat(elementValue));
          } else if (!checked && found) {
            const filtered = [...modelValue];
            filtered.splice(index, 1);
            assign(filtered);
          }
        } else if (isSet(modelValue)) {
          const cloned = new Set(modelValue);
          if (checked) {
            cloned.add(elementValue);
          } else {
            cloned.delete(elementValue);
          }
          assign(cloned);
        } else {
          assign(getCheckboxValue(el2, checked));
        }
      });
    },
    // set initial checked on mount to wait for true-value/false-value
    mounted: setChecked,
    beforeUpdate(el2, binding, vnode) {
      el2[assignKey] = getModelAssigner(vnode);
      setChecked(el2, binding, vnode);
    }
  };
  function setChecked(el2, { value, oldValue }, vnode) {
    el2._modelValue = value;
    let checked;
    if (isArray(value)) {
      checked = looseIndexOf(value, vnode.props.value) > -1;
    } else if (isSet(value)) {
      checked = value.has(vnode.props.value);
    } else {
      if (value === oldValue) return;
      checked = looseEqual(value, getCheckboxValue(el2, true));
    }
    if (el2.checked !== checked) {
      el2.checked = checked;
    }
  }
  var vModelRadio = {
    created(el2, { value }, vnode) {
      el2.checked = looseEqual(value, vnode.props.value);
      el2[assignKey] = getModelAssigner(vnode);
      addEventListener(el2, "change", () => {
        el2[assignKey](getValue(el2));
      });
    },
    beforeUpdate(el2, { value, oldValue }, vnode) {
      el2[assignKey] = getModelAssigner(vnode);
      if (value !== oldValue) {
        el2.checked = looseEqual(value, vnode.props.value);
      }
    }
  };
  var vModelSelect = {
    // <select multiple> value need to be deep traversed
    deep: true,
    created(el2, { value, modifiers: { number } }, vnode) {
      el2._modelValue = value;
      addEventListener(el2, "change", () => {
        const selectedVal = Array.prototype.filter.call(el2.options, (o4) => o4.selected).map(
          (o4) => number ? looseToNumber(getValue(o4)) : getValue(o4)
        );
        const multiple = el2.multiple;
        const assignedValue = multiple ? isSet(el2._modelValue) ? new Set(selectedVal) : selectedVal : selectedVal[0];
        const pending = el2._pendingValue = [
          multiple,
          multiple ? isArray(assignedValue) ? selectedVal.slice() : selectedVal : assignedValue
        ];
        try {
          el2[assignKey](assignedValue);
        } finally {
          nextTick(() => {
            if (el2._pendingValue === pending) {
              el2._pendingValue = void 0;
            }
          });
        }
      });
      el2[assignKey] = getModelAssigner(vnode);
    },
    // set value in mounted & updated because <select> relies on its children
    // <option>s.
    mounted(el2, { value, modifiers: { number } }) {
      setSelected(el2, value, number);
    },
    beforeUpdate(el2, { value }, vnode) {
      el2._modelValue = value;
      el2[assignKey] = getModelAssigner(vnode);
    },
    updated(el2, { value, modifiers: { number } }) {
      const pending = el2._pendingValue;
      el2._pendingValue = void 0;
      if (!pending || pending[0] !== el2.multiple || !isSameSelectValue(value, pending[1], pending[0])) {
        setSelected(el2, value, number);
      }
    }
  };
  function isSameSelectValue(value, assignedValue, multiple) {
    if (!multiple) return looseEqual(value, assignedValue);
    if (isArray(value)) return looseEqual(value, assignedValue);
    if (isSet(value)) {
      if (value.size !== assignedValue.length) return false;
      for (const item of assignedValue) {
        if (!value.has(item)) return false;
      }
      return true;
    }
    return false;
  }
  function setSelected(el2, value, number = false) {
    const isMultiple = el2.multiple;
    const isArrayValue = isArray(value);
    if (isMultiple && !isArrayValue && !isSet(value)) {
      warn2(
        `<select multiple v-model> expects an Array or Set value for its binding, but got ${Object.prototype.toString.call(value).slice(8, -1)}.`
      );
      return;
    }
    for (let i3 = 0, l3 = el2.options.length; i3 < l3; i3++) {
      const option = el2.options[i3];
      const optionValue = getValue(option);
      if (isMultiple) {
        if (isArrayValue) {
          const optionType = typeof optionValue;
          if (optionType === "string" || optionType === "number") {
            option.selected = value.some((v2) => String(v2) === String(optionValue));
          } else {
            option.selected = looseIndexOf(value, optionValue) > -1;
          }
        } else {
          option.selected = value.has(optionValue) || number && typeof optionValue === "string" && value.has(looseToNumber(optionValue));
        }
      } else if (looseEqual(getValue(option), value)) {
        if (el2.selectedIndex !== i3) el2.selectedIndex = i3;
        return;
      }
    }
    if (!isMultiple && el2.selectedIndex !== -1) {
      el2.selectedIndex = -1;
    }
  }
  function getValue(el2) {
    return "_value" in el2 ? el2._value : el2.value;
  }
  function getCheckboxValue(el2, checked) {
    const key = checked ? "_trueValue" : "_falseValue";
    return key in el2 ? el2[key] : checked;
  }
  var vModelDynamic = {
    created(el2, binding, vnode) {
      callModelHook(el2, binding, vnode, null, "created");
    },
    mounted(el2, binding, vnode) {
      callModelHook(el2, binding, vnode, null, "mounted");
    },
    beforeUpdate(el2, binding, vnode, prevVNode) {
      callModelHook(el2, binding, vnode, prevVNode, "beforeUpdate");
    },
    updated(el2, binding, vnode, prevVNode) {
      callModelHook(el2, binding, vnode, prevVNode, "updated");
    }
  };
  function resolveDynamicModel(tagName, type) {
    switch (tagName) {
      case "SELECT":
        return vModelSelect;
      case "TEXTAREA":
        return vModelText;
      default:
        switch (type) {
          case "checkbox":
            return vModelCheckbox;
          case "radio":
            return vModelRadio;
          default:
            return vModelText;
        }
    }
  }
  function callModelHook(el2, binding, vnode, prevVNode, hook) {
    const modelToUse = resolveDynamicModel(
      el2.tagName,
      vnode.props && vnode.props.type
    );
    const fn3 = modelToUse[hook];
    fn3 && fn3(el2, binding, vnode, prevVNode);
  }
  var systemModifiers = ["ctrl", "shift", "alt", "meta"];
  var modifierGuards = {
    stop: (e4) => e4.stopPropagation(),
    prevent: (e4) => e4.preventDefault(),
    self: (e4) => e4.target !== e4.currentTarget,
    ctrl: (e4) => !e4.ctrlKey,
    shift: (e4) => !e4.shiftKey,
    alt: (e4) => !e4.altKey,
    meta: (e4) => !e4.metaKey,
    left: (e4) => "button" in e4 && e4.button !== 0,
    middle: (e4) => "button" in e4 && e4.button !== 1,
    right: (e4) => "button" in e4 && e4.button !== 2,
    exact: (e4, modifiers) => systemModifiers.some((m3) => e4[`${m3}Key`] && !modifiers.includes(m3))
  };
  var withModifiers = (fn3, modifiers) => {
    if (!fn3) return fn3;
    const cache = fn3._withMods || (fn3._withMods = {});
    const cacheKey = modifiers.join(".");
    return cache[cacheKey] || (cache[cacheKey] = ((event, ...args) => {
      for (let i3 = 0; i3 < modifiers.length; i3++) {
        const guard = modifierGuards[modifiers[i3]];
        if (guard && guard(event, modifiers)) return;
      }
      return fn3(event, ...args);
    }));
  };
  var keyNames = {
    esc: "escape",
    space: " ",
    up: "arrow-up",
    left: "arrow-left",
    right: "arrow-right",
    down: "arrow-down",
    delete: "backspace"
  };
  var withKeys = (fn3, modifiers) => {
    const cache = fn3._withKeys || (fn3._withKeys = {});
    const cacheKey = modifiers.join(".");
    const cached = cache[cacheKey];
    if (cached) return cached;
    const hasButtonModifier = modifiers.some((m3) => m3 === "left" || m3 === "right");
    return cache[cacheKey] = ((event) => {
      if (!("key" in event)) {
        if (hasButtonModifier) {
          return fn3(event);
        }
        return;
      }
      const eventKey = hyphenate(event.key);
      if (modifiers.some(
        (k2) => k2 === eventKey || keyNames[k2] === eventKey
      )) {
        return fn3(event);
      }
    });
  };
  var rendererOptions = /* @__PURE__ */ extend({ patchProp }, nodeOps);
  var renderer;
  function ensureRenderer() {
    return renderer || (renderer = createRenderer(rendererOptions));
  }
  var createApp = ((...args) => {
    const app = ensureRenderer().createApp(...args);
    if (true) {
      injectNativeTagCheck(app);
      injectCompilerOptionsCheck(app);
    }
    const { mount } = app;
    app.mount = (containerOrSelector) => {
      const container = normalizeContainer(containerOrSelector);
      if (!container) return;
      const component = app._component;
      if (!isFunction(component) && !component.render && !component.template) {
        component.template = container.innerHTML;
      }
      if (container.nodeType === 1) {
        container.textContent = "";
      }
      const proxy = mount(container, false, resolveRootNamespace(container));
      if (container instanceof Element) {
        container.removeAttribute("v-cloak");
        container.setAttribute("data-v-app", "");
      }
      return proxy;
    };
    return app;
  });
  function resolveRootNamespace(container) {
    if (container instanceof SVGElement) {
      return "svg";
    }
    if (typeof MathMLElement === "function" && container instanceof MathMLElement) {
      return "mathml";
    }
  }
  function injectNativeTagCheck(app) {
    Object.defineProperty(app.config, "isNativeTag", {
      value: (tag) => isHTMLTag(tag) || isSVGTag(tag) || isMathMLTag(tag),
      writable: false
    });
  }
  function injectCompilerOptionsCheck(app) {
    if (isRuntimeOnly()) {
      const isCustomElement = app.config.isCustomElement;
      Object.defineProperty(app.config, "isCustomElement", {
        get() {
          return isCustomElement;
        },
        set() {
          warn2(
            `The \`isCustomElement\` config option is deprecated. Use \`compilerOptions.isCustomElement\` instead.`
          );
        }
      });
      const compilerOptions = app.config.compilerOptions;
      const msg = `The \`compilerOptions\` config option is only respected when using a build of Vue.js that includes the runtime compiler (aka "full build"). Since you are using the runtime-only build, \`compilerOptions\` must be passed to \`@vue/compiler-dom\` in the build setup instead.
- For vue-loader: pass it via vue-loader's \`compilerOptions\` loader option.
- For vue-cli: see https://cli.vuejs.org/guide/webpack.html#modifying-options-of-a-loader
- For vite: pass it via @vitejs/plugin-vue options. See https://github.com/vitejs/vite-plugin-vue/tree/main/packages/plugin-vue#example-for-passing-options-to-vuecompiler-sfc`;
      Object.defineProperty(app.config, "compilerOptions", {
        get() {
          warn2(msg);
          return compilerOptions;
        },
        set() {
          warn2(msg);
        }
      });
    }
  }
  function normalizeContainer(container) {
    if (isString(container)) {
      const res = document.querySelector(container);
      if (!res) {
        warn2(
          `Failed to mount app: mount target selector "${container}" returned null.`
        );
      }
      return res;
    }
    if (window.ShadowRoot && container instanceof window.ShadowRoot && container.mode === "closed") {
      warn2(
        `mounting on a ShadowRoot with \`{mode: "closed"}\` may lead to unpredictable bugs`
      );
    }
    return container;
  }

  // node_modules/.pnpm/vue@3.5.47/node_modules/vue/dist/vue.runtime.esm-bundler.js
  function initDev() {
    {
      initCustomFormatter();
    }
  }
  if (true) {
    initDev();
  }

  // node_modules/.pnpm/@vueuse+shared@15.1.0_vue@3.5.47/node_modules/@vueuse/shared/dist/index.js
  function tryOnScopeDispose(fn3, failSilently) {
    if (getCurrentScope()) {
      onScopeDispose(fn3, failSilently);
      return true;
    }
    return false;
  }
  var isClient = typeof window !== "undefined" && typeof document !== "undefined";
  var isWorker = typeof WorkerGlobalScope !== "undefined" && globalThis instanceof WorkerGlobalScope;
  var toString = Object.prototype.toString;
  var isObject2 = (val) => toString.call(val) === "[object Object]";
  var noop = () => {
  };
  function toRef2(...args) {
    if (args.length !== 1) return toRef(...args);
    const r4 = args[0];
    return typeof r4 === "function" ? readonly(customRef(() => ({
      get: r4,
      set: noop
    }))) : ref(r4);
  }
  function createFilterWrapper(filter, fn3) {
    function wrapper(...args) {
      return new Promise((resolve2, reject) => {
        Promise.resolve(filter(() => fn3.apply(this, args), {
          fn: fn3,
          thisArg: this,
          args
        })).then(resolve2).catch(reject);
      });
    }
    if ("cancel" in filter) Object.assign(wrapper, {
      cancel: filter.cancel,
      flush: filter.flush,
      isPending: filter.isPending
    });
    return wrapper;
  }
  var bypassFilter = (invoke) => {
    return invoke();
  };
  function debounceFilter(ms, options = {}) {
    let timer;
    let maxTimer;
    let lastRejector = noop;
    let lastResolve = noop;
    const _pending = shallowRef(false);
    const _clearTimeout = (timer2) => {
      clearTimeout(timer2);
      lastRejector();
      lastRejector = noop;
    };
    let lastInvoker;
    const handler = (invoke) => {
      const duration = toValue(ms);
      const maxDuration = toValue(options.maxWait);
      if (timer) _clearTimeout(timer);
      if (duration <= 0 || maxDuration !== void 0 && maxDuration <= 0) {
        if (maxTimer) {
          _clearTimeout(maxTimer);
          maxTimer = void 0;
        }
        _pending.value = false;
        return Promise.resolve(invoke());
      }
      _pending.value = true;
      return new Promise((resolve2, reject) => {
        lastRejector = options.rejectOnCancel ? reject : resolve2;
        lastResolve = resolve2;
        lastInvoker = invoke;
        if (maxDuration && !maxTimer) maxTimer = setTimeout(() => {
          if (timer) _clearTimeout(timer);
          maxTimer = void 0;
          _pending.value = false;
          resolve2(lastInvoker());
        }, maxDuration);
        timer = setTimeout(() => {
          if (maxTimer) _clearTimeout(maxTimer);
          maxTimer = void 0;
          _pending.value = false;
          resolve2(invoke());
        }, duration);
      });
    };
    return Object.assign(handler, {
      cancel: () => {
        if (timer) {
          _clearTimeout(timer);
          timer = void 0;
        }
        if (maxTimer) {
          _clearTimeout(maxTimer);
          maxTimer = void 0;
        }
        _pending.value = false;
        lastResolve = noop;
      },
      flush: () => {
        if (_pending.value) {
          if (timer) {
            clearTimeout(timer);
            timer = void 0;
          }
          if (maxTimer) {
            clearTimeout(maxTimer);
            maxTimer = void 0;
          }
          _pending.value = false;
          const resolve2 = lastResolve;
          lastRejector = noop;
          lastResolve = noop;
          resolve2(lastInvoker());
        }
      },
      isPending: shallowReadonly(_pending)
    });
  }
  function pausableFilter(extendFilter = bypassFilter, options = {}) {
    const { initialState = "active" } = options;
    const isActive = toRef2(initialState === "active");
    function pause() {
      isActive.value = false;
    }
    function resume() {
      isActive.value = true;
    }
    const eventFilter = (...args) => {
      if (isActive.value) extendFilter(...args);
    };
    return {
      isActive: shallowReadonly(isActive),
      pause,
      resume,
      eventFilter
    };
  }
  function toArray(value) {
    return Array.isArray(value) ? value : [value];
  }
  function getLifeCycleTarget(target) {
    return target || getCurrentInstance();
  }
  function useDebounceFn(fn3, ms = 200, options = {}) {
    return createFilterWrapper(debounceFilter(ms, options), fn3);
  }
  function watchWithFilter(source, cb, options = {}) {
    const { eventFilter = bypassFilter, ...watchOptions } = options;
    return watch2(source, createFilterWrapper(eventFilter, cb), watchOptions);
  }
  function watchPausable(source, cb, options = {}) {
    const { eventFilter: filter, initialState = "active", ...watchOptions } = options;
    const { eventFilter, pause, resume, isActive } = pausableFilter(filter, { initialState });
    return {
      stop: watchWithFilter(source, cb, {
        ...watchOptions,
        eventFilter
      }),
      pause,
      resume,
      isActive
    };
  }
  function tryOnMounted(fn3, sync = true, target) {
    if (getLifeCycleTarget(target)) onMounted(fn3, target);
    else if (sync) fn3();
    else nextTick(fn3);
  }
  function tryOnUnmounted(fn3, target) {
    if (getLifeCycleTarget(target)) onUnmounted(fn3, target);
  }
  function watchImmediate(source, cb, options) {
    return watch2(source, cb, {
      ...options,
      immediate: true
    });
  }

  // node_modules/.pnpm/@vueuse+core@15.1.0_vue@3.5.47/node_modules/@vueuse/core/dist/index.js
  var defaultWindow = isClient ? window : void 0;
  var defaultDocument = isClient ? window.document : void 0;
  var defaultNavigator = isClient ? window.navigator : void 0;
  var defaultLocation = isClient ? window.location : void 0;
  function unrefElement(elRef) {
    var _$el;
    const plain = toValue(elRef);
    return (_$el = plain === null || plain === void 0 ? void 0 : plain.$el) !== null && _$el !== void 0 ? _$el : plain;
  }
  function useEventListener(...args) {
    const register = (el2, event, listener, options) => {
      el2.addEventListener(event, listener, options);
      return () => el2.removeEventListener(event, listener, options);
    };
    const firstParamTargets = computed2(() => {
      const test = toArray(toValue(args[0])).filter((e4) => e4 != null);
      return test.every((e4) => typeof e4 !== "string") ? test : void 0;
    });
    return watchImmediate(() => {
      var _firstParamTargets$va, _firstParamTargets$va2;
      return [
        (_firstParamTargets$va = (_firstParamTargets$va2 = firstParamTargets.value) === null || _firstParamTargets$va2 === void 0 ? void 0 : _firstParamTargets$va2.map((e4) => unrefElement(e4))) !== null && _firstParamTargets$va !== void 0 ? _firstParamTargets$va : [defaultWindow].filter((e4) => e4 != null),
        toArray(toValue(firstParamTargets.value ? args[1] : args[0])),
        toArray(unref(firstParamTargets.value ? args[2] : args[1])),
        toValue(firstParamTargets.value ? args[3] : args[2])
      ];
    }, ([raw_targets, raw_events, raw_listeners, raw_options], _3, onCleanup) => {
      if (!(raw_targets === null || raw_targets === void 0 ? void 0 : raw_targets.length) || !(raw_events === null || raw_events === void 0 ? void 0 : raw_events.length) || !(raw_listeners === null || raw_listeners === void 0 ? void 0 : raw_listeners.length)) return;
      const optionsClone = isObject2(raw_options) ? { ...raw_options } : raw_options;
      const cleanups = raw_targets.flatMap((el2) => raw_events.flatMap((event) => raw_listeners.map((listener) => register(el2, event, listener, optionsClone))));
      onCleanup(() => {
        cleanups.forEach((fn3) => fn3());
      });
    }, { flush: "post" });
  }
  function useRafFn(fn3, options = {}) {
    const { immediate = true, fpsLimit = null, window: window2 = defaultWindow, once = false } = options;
    const isActive = shallowRef(false);
    const intervalLimit = computed2(() => {
      const limit = toValue(fpsLimit);
      return limit ? 1e3 / limit : null;
    });
    let previousFrameTimestamp = 0;
    let rafId = null;
    function loop(timestamp2) {
      if (!isActive.value || !window2) return;
      if (!previousFrameTimestamp) previousFrameTimestamp = timestamp2;
      const delta = timestamp2 - previousFrameTimestamp;
      if (intervalLimit.value && delta < intervalLimit.value) {
        rafId = window2.requestAnimationFrame(loop);
        return;
      }
      previousFrameTimestamp = timestamp2;
      fn3({
        delta,
        timestamp: timestamp2
      });
      if (once) {
        isActive.value = false;
        rafId = null;
        return;
      }
      rafId = window2.requestAnimationFrame(loop);
    }
    function resume() {
      if (!isActive.value && window2) {
        isActive.value = true;
        previousFrameTimestamp = 0;
        rafId = window2.requestAnimationFrame(loop);
      }
    }
    function pause() {
      isActive.value = false;
      if (rafId != null && window2) {
        window2.cancelAnimationFrame(rafId);
        rafId = null;
      }
    }
    if (immediate) resume();
    tryOnScopeDispose(pause);
    return {
      isActive: shallowReadonly(isActive),
      pause,
      resume
    };
  }
  var _global = typeof globalThis !== "undefined" ? globalThis : typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : typeof self !== "undefined" ? self : {};
  var globalKey = "__vueuse_ssr_handlers__";
  var handlers = /* @__PURE__ */ getHandlers();
  function getHandlers() {
    if (!(globalKey in _global)) _global[globalKey] = _global[globalKey] || {};
    return _global[globalKey];
  }
  function getSSRHandler(key, fallback) {
    return handlers[key] || fallback;
  }
  function guessSerializerType(rawInit) {
    return rawInit == null ? "any" : rawInit instanceof Set ? "set" : rawInit instanceof Map ? "map" : rawInit instanceof Date ? "date" : typeof rawInit === "boolean" ? "boolean" : typeof rawInit === "string" ? "string" : typeof rawInit === "object" ? "object" : !Number.isNaN(rawInit) ? "number" : "any";
  }
  var StorageSerializers = {
    boolean: {
      read: (v2) => v2 === "true",
      write: (v2) => String(v2)
    },
    object: {
      read: (v2) => JSON.parse(v2),
      write: (v2) => JSON.stringify(v2)
    },
    number: {
      read: (v2) => Number.parseFloat(v2),
      write: (v2) => String(v2)
    },
    any: {
      read: (v2) => v2,
      write: (v2) => String(v2)
    },
    string: {
      read: (v2) => v2,
      write: (v2) => String(v2)
    },
    map: {
      read: (v2) => new Map(JSON.parse(v2)),
      write: (v2) => JSON.stringify(Array.from(v2.entries()))
    },
    set: {
      read: (v2) => new Set(JSON.parse(v2)),
      write: (v2) => JSON.stringify(Array.from(v2))
    },
    date: {
      read: (v2) => new Date(v2),
      write: (v2) => v2.toISOString()
    }
  };
  var customStorageEventName = "vueuse-storage";
  function useStorage(key, defaults, storage, options = {}) {
    var _options$serializer;
    const { flush = "pre", deep = true, listenToStorageChanges = true, writeDefaults = true, mergeDefaults = false, shallow, window: window2 = defaultWindow, eventFilter, onError = (e4) => {
      console.error(e4);
    }, initOnMounted } = options;
    const data = (shallow ? shallowRef : ref)(typeof defaults === "function" ? defaults() : defaults);
    const keyComputed = computed2(() => toValue(key));
    if (!storage) try {
      storage = getSSRHandler("getDefaultStorage", () => defaultWindow === null || defaultWindow === void 0 ? void 0 : defaultWindow.localStorage)();
    } catch (e4) {
      onError(e4);
    }
    if (!storage) return data;
    const rawInit = toValue(defaults);
    const type = guessSerializerType(rawInit);
    const serializer = (_options$serializer = options.serializer) !== null && _options$serializer !== void 0 ? _options$serializer : StorageSerializers[type];
    const { pause: pauseWatch, resume: resumeWatch } = watchPausable(data, (newValue) => write(newValue), {
      flush,
      deep,
      eventFilter
    });
    watch2(keyComputed, () => update(), { flush });
    let firstMounted = false;
    const onStorageEvent = (ev) => {
      if (initOnMounted && !firstMounted) return;
      update(ev);
    };
    const onStorageCustomEvent = (ev) => {
      if (initOnMounted && !firstMounted) return;
      updateFromCustomEvent(ev);
    };
    if (window2 && listenToStorageChanges) {
      if (storage instanceof Storage) useEventListener(window2, "storage", onStorageEvent, { passive: true });
      else useEventListener(window2, customStorageEventName, onStorageCustomEvent);
    }
    if (initOnMounted) tryOnMounted(() => {
      firstMounted = true;
      update();
    });
    else update();
    function dispatchWriteEvent(oldValue, newValue) {
      if (window2) {
        const payload = {
          key: keyComputed.value,
          oldValue,
          newValue,
          storageArea: storage
        };
        window2.dispatchEvent(storage instanceof Storage ? new StorageEvent("storage", payload) : new CustomEvent(customStorageEventName, { detail: payload }));
      }
    }
    function write(v2) {
      try {
        const oldValue = storage.getItem(keyComputed.value);
        if (v2 == null) {
          dispatchWriteEvent(oldValue, null);
          storage.removeItem(keyComputed.value);
        } else {
          const serialized = serializer.write(v2);
          if (oldValue !== serialized) {
            storage.setItem(keyComputed.value, serialized);
            dispatchWriteEvent(oldValue, serialized);
          }
        }
      } catch (e4) {
        onError(e4);
      }
    }
    function read(event) {
      const rawValue = event ? event.newValue : storage.getItem(keyComputed.value);
      if (rawValue == null) {
        if (writeDefaults && rawInit != null) storage.setItem(keyComputed.value, serializer.write(rawInit));
        return rawInit;
      } else if (!event && mergeDefaults) {
        const value = serializer.read(rawValue);
        if (typeof mergeDefaults === "function") return mergeDefaults(value, rawInit);
        else if (type === "object" && !Array.isArray(value)) return {
          ...rawInit,
          ...value
        };
        return value;
      } else if (typeof rawValue !== "string") return rawValue;
      else return serializer.read(rawValue);
    }
    function update(event) {
      if (event && event.storageArea !== storage) return;
      if (event && event.key == null) {
        data.value = rawInit;
        return;
      }
      if (event && event.key !== keyComputed.value) return;
      pauseWatch();
      try {
        const serializedData = serializer.write(data.value);
        if (event === void 0 || (event === null || event === void 0 ? void 0 : event.newValue) !== serializedData) data.value = read(event);
      } catch (e4) {
        onError(e4);
      } finally {
        if (event) nextTick(resumeWatch);
        else resumeWatch();
      }
    }
    function updateFromCustomEvent(event) {
      update(event.detail);
    }
    return data;
  }
  // @__NO_SIDE_EFFECTS__
  function useNow(options = {}) {
    const { controls: exposeControls = false, scheduler = useRafFn } = options;
    const now = shallowRef(/* @__PURE__ */ new Date());
    const update = () => now.value = /* @__PURE__ */ new Date();
    const controls = scheduler(update);
    if (exposeControls) return {
      now,
      ...controls
    };
    else return now;
  }
  function useScriptTag(src, onLoaded = noop, options = {}) {
    const { immediate = true, manual = false, type = "text/javascript", async = true, crossOrigin, referrerPolicy, noModule, defer, document: document2 = defaultDocument, attrs = {}, nonce = void 0 } = options;
    const scriptTag = shallowRef(null);
    let _promise = null;
    const loadScript = (waitForScriptLoad) => new Promise((resolve2, reject) => {
      const resolveWithElement = (el3) => {
        scriptTag.value = el3;
        resolve2(el3);
        return el3;
      };
      if (!document2) {
        resolve2(false);
        return;
      }
      let shouldAppend = false;
      let el2 = document2.querySelector(`script[src="${toValue(src)}"]`);
      if (!el2) {
        el2 = document2.createElement("script");
        el2.type = type;
        el2.async = async;
        el2.src = toValue(src);
        if (defer) el2.defer = defer;
        if (crossOrigin) el2.crossOrigin = crossOrigin;
        if (noModule) el2.noModule = noModule;
        if (referrerPolicy) el2.referrerPolicy = referrerPolicy;
        if (nonce) el2.nonce = nonce;
        Object.entries(attrs).forEach(([name, value]) => el2 === null || el2 === void 0 ? void 0 : el2.setAttribute(name, value));
        shouldAppend = true;
      } else if (el2.hasAttribute("data-loaded")) resolveWithElement(el2);
      const listenerOptions = { passive: true };
      useEventListener(el2, "error", (event) => reject(event), listenerOptions);
      useEventListener(el2, "abort", (event) => reject(event), listenerOptions);
      useEventListener(el2, "load", () => {
        el2.setAttribute("data-loaded", "true");
        onLoaded(el2);
        resolveWithElement(el2);
      }, listenerOptions);
      if (shouldAppend) el2 = document2.head.appendChild(el2);
      if (!waitForScriptLoad) resolveWithElement(el2);
    });
    const load = (waitForScriptLoad = true) => {
      if (!_promise) _promise = loadScript(waitForScriptLoad);
      return _promise;
    };
    const unload = () => {
      if (!document2) return;
      _promise = null;
      if (scriptTag.value) scriptTag.value = null;
      const el2 = document2.querySelector(`script[src="${toValue(src)}"]`);
      if (el2) document2.head.removeChild(el2);
    };
    if (immediate && !manual) tryOnMounted(load);
    if (!manual) tryOnUnmounted(unload);
    return {
      scriptTag,
      load,
      unload
    };
  }
  var _id = 0;
  var _refCount = /* @__PURE__ */ new WeakMap();
  function useStyleTag(css, options = {}) {
    const isLoaded = shallowRef(false);
    const { document: document2 = defaultDocument, immediate = true, manual = false, id = `vueuse_styletag_${++_id}` } = options;
    const cssRef = shallowRef(css);
    let stop2 = () => {
    };
    const load = () => {
      var _refCount$get;
      if (!document2) return;
      const el2 = document2.getElementById(id) || document2.createElement("style");
      if (!el2.isConnected) {
        el2.id = id;
        if (options.nonce) el2.nonce = options.nonce;
        if (options.media) el2.media = options.media;
        document2.head.appendChild(el2);
      }
      if (isLoaded.value) return;
      _refCount.set(el2, ((_refCount$get = _refCount.get(el2)) !== null && _refCount$get !== void 0 ? _refCount$get : 0) + 1);
      stop2 = watch2(cssRef, (value) => {
        el2.textContent = value;
      }, { immediate: true });
      isLoaded.value = true;
    };
    const unload = () => {
      if (!document2 || !isLoaded.value) return;
      stop2();
      const el2 = document2.getElementById(id);
      if (el2) {
        var _refCount$get2;
        const count = ((_refCount$get2 = _refCount.get(el2)) !== null && _refCount$get2 !== void 0 ? _refCount$get2 : 1) - 1;
        if (count <= 0) {
          _refCount.delete(el2);
          document2.head.removeChild(el2);
        } else _refCount.set(el2, count);
      }
      isLoaded.value = false;
    };
    if (immediate && !manual) tryOnMounted(load);
    if (!manual) tryOnScopeDispose(unload);
    return {
      id,
      css: cssRef,
      unload,
      load,
      isLoaded: shallowReadonly(isLoaded)
    };
  }
  var DEFAULT_UNITS = [
    {
      max: 6e4,
      value: 1e3,
      name: "second"
    },
    {
      max: 276e4,
      value: 6e4,
      name: "minute"
    },
    {
      max: 72e6,
      value: 36e5,
      name: "hour"
    },
    {
      max: 5184e5,
      value: 864e5,
      name: "day"
    },
    {
      max: 24192e5,
      value: 6048e5,
      name: "week"
    },
    {
      max: 28512e6,
      value: 2592e6,
      name: "month"
    },
    {
      max: Number.POSITIVE_INFINITY,
      value: 31536e6,
      name: "year"
    }
  ];

  // node_modules/.pnpm/autosize@6.0.1/node_modules/autosize/dist/autosize.esm.js
  var e3 = /* @__PURE__ */ new Map();
  function t3(t4) {
    var o4 = e3.get(t4);
    o4 && o4.destroy();
  }
  function o3(t4) {
    var o4 = e3.get(t4);
    o4 && o4.update();
  }
  var r3 = null;
  "undefined" == typeof window ? ((r3 = function(e4) {
    return e4;
  }).destroy = function(e4) {
    return e4;
  }, r3.update = function(e4) {
    return e4;
  }) : ((r3 = function(t4, o4) {
    return t4 && Array.prototype.forEach.call(t4.length ? t4 : [t4], function(t5) {
      return (function(t6) {
        if (t6 && t6.nodeName && "TEXTAREA" === t6.nodeName && !e3.has(t6)) {
          var o5, r4 = null, n4 = window.getComputedStyle(t6), i3 = (o5 = t6.value, function() {
            a5({ testForHeightReduction: "" === o5 || !t6.value.startsWith(o5), restoreTextAlign: null }), o5 = t6.value;
          }), l3 = function(o6) {
            t6.removeEventListener("autosize:destroy", l3), t6.removeEventListener("autosize:update", s3), t6.removeEventListener("input", i3), window.removeEventListener("resize", s3), Object.keys(o6).forEach(function(e4) {
              return t6.style[e4] = o6[e4];
            }), e3.delete(t6);
          }.bind(t6, { height: t6.style.height, resize: t6.style.resize, textAlign: t6.style.textAlign, overflowY: t6.style.overflowY, overflowX: t6.style.overflowX, wordWrap: t6.style.wordWrap });
          t6.addEventListener("autosize:destroy", l3), t6.addEventListener("autosize:update", s3), t6.addEventListener("input", i3), window.addEventListener("resize", s3), t6.style.overflowX = "hidden", t6.style.wordWrap = "break-word", e3.set(t6, { destroy: l3, update: s3 }), s3();
        }
        function a5(e4) {
          var o6, i4, l4 = e4.restoreTextAlign, s4 = void 0 === l4 ? null : l4, d3 = e4.testForHeightReduction, u3 = void 0 === d3 || d3, c3 = n4.overflowY;
          if (0 !== t6.scrollHeight && ("vertical" === n4.resize ? t6.style.resize = "none" : "both" === n4.resize && (t6.style.resize = "horizontal"), u3 && (o6 = (function(e5) {
            for (var t7 = []; e5 && e5.parentNode && e5.parentNode instanceof Element; ) e5.parentNode.scrollTop && t7.push([e5.parentNode, e5.parentNode.scrollTop]), e5 = e5.parentNode;
            return function() {
              return t7.forEach(function(e6) {
                var t8 = e6[0], o7 = e6[1];
                t8.style.scrollBehavior = "auto", t8.scrollTop = o7, t8.style.scrollBehavior = null;
              });
            };
          })(t6), t6.style.height = ""), i4 = "content-box" === n4.boxSizing ? t6.scrollHeight - (parseFloat(n4.paddingTop) + parseFloat(n4.paddingBottom)) : t6.scrollHeight + parseFloat(n4.borderTopWidth) + parseFloat(n4.borderBottomWidth), "none" !== n4.maxHeight && i4 > parseFloat(n4.maxHeight) ? ("hidden" === n4.overflowY && (t6.style.overflow = "scroll"), i4 = parseFloat(n4.maxHeight)) : "hidden" !== n4.overflowY && (t6.style.overflow = "hidden"), t6.style.height = i4 + "px", s4 && (t6.style.textAlign = s4), o6 && o6(), r4 !== i4 && (t6.dispatchEvent(new Event("autosize:resized", { bubbles: true })), r4 = i4), c3 !== n4.overflow && !s4)) {
            var v2 = n4.textAlign;
            "hidden" === n4.overflow && (t6.style.textAlign = "start" === v2 ? "end" : "start"), a5({ restoreTextAlign: v2, testForHeightReduction: true });
          }
        }
        function s3() {
          a5({ testForHeightReduction: true, restoreTextAlign: null });
        }
      })(t5);
    }), t4;
  }).destroy = function(e4) {
    return e4 && Array.prototype.forEach.call(e4.length ? e4 : [e4], t3), e4;
  }, r3.update = function(e4) {
    return e4 && Array.prototype.forEach.call(e4.length ? e4 : [e4], o3), e4;
  });
  var n3 = r3;
  var autosize_esm_default = n3;

  // node_modules/.pnpm/@waline+client@3.17.0/node_modules/@waline/client/dist/slim.js
  var import_recaptcha_v3 = __toESM(require_ReCaptcha(), 1);

  // node_modules/.pnpm/marked@18.4.2/node_modules/marked/lib/marked.esm.js
  function ne2() {
    return { async: false, breaks: false, extensions: null, gfm: true, hooks: null, pedantic: false, renderer: null, silent: false, tokenizer: null, walkTokens: null };
  }
  var E2 = ne2();
  function Se(a5) {
    E2 = a5;
  }
  var J2 = { exec: () => null };
  function V2(a5) {
    let e4 = [];
    return (t4) => {
      let n4 = Math.max(0, Math.min(3, t4 - 1)), r4 = e4[n4];
      return r4 || (r4 = a5(n4), e4[n4] = r4), r4;
    };
  }
  function g2(a5, e4 = "") {
    let t4 = typeof a5 == "string" ? a5 : a5.source, n4 = { replace: (r4, s3) => {
      let i3 = typeof s3 == "string" ? s3 : s3.source;
      return i3 = i3.replace(O2.caret, "$1"), t4 = t4.replace(r4, i3), n4;
    }, getRegex: () => new RegExp(t4, e4) };
    return n4;
  }
  var _e = ((a5 = "") => {
    try {
      return !!new RegExp("(?<=1)(?<!1)" + a5);
    } catch {
      return false;
    }
  })();
  var Ve = "^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)";
  var O2 = { codeRemoveIndent: /^(?: {0,3}\t| {1,4})/gm, listInterruptsParagraph: /^ {0,3}(?:[*+-]|0{0,8}1[.)])[ \t]+[^ \t\n]/, indentCodeCompensation: /^( {1,3})(?:`{3}|~{3})/, beginningSpace: /^[ \t]{1,3}/, endingHash: /#$/, startingSpaceChar: /^ /, endingSpaceChar: / $/, endingSpaceTabChar: /[ \t]$/, nonSpaceChar: /[^ ]/, newLineCharGlobal: /\n/g, tabCharGlobal: /\t/g, leadingSpaceTab: /^[ \t]+/, leadingSpaceTabGlobal: /^[ \t]+/gm, multipleSpaceGlobal: /\s+/g, multipleSpaceTabGlobal: /[ \t\r\n]+/g, blankLine: /^[ \t]*$/, doubleBlankLine: /\n[ \t]*\n[ \t]*$/, textIndentedContinuation: /^(?:\n(?: {4}| {0,3}\t)[ \t]*[^ \t\n][^\n]*)+/, blockquoteStart: /^ {0,3}>/, blockquoteSetextReplace: /\n {0,3}((?:=+|-+)[ \t]*)(?=\n|$)/g, blockquoteSetextReplace2: /^ {0,3}>[ \t]?/gm, blockquoteMarkerWhitespace: /^( {0,3}>)(\t[ \t]*)/gm, blockquoteFenceOpen: /^ {0,3}(`{3,}(?=[^`]*$)|~{3,})/, blockquoteFenceClose: /^ {0,3}(`{3,}|~{3,})[ \t]*$/, blockquoteListItemStart: /^ {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|$)/, nestedBlockMarker: /^ {0,3}(?:(?:[*+-]|\d{1,9}[.)])(?: |$)|> ?)/, listSetextUnderline: /^ {0,3}(?:=+|-+)[ \t]*$/, setextContinuationIndent: /\n[ \t]+/g, listReplaceNesting: /^ {1,4}(?=( {4})*[^ ])/g, listIsTask: /^\[[ xX]\][ \t]+\S/, listReplaceTask: /^\[[ xX]\][ \t]+/, listTaskCheckbox: /\[[ xX]\]/, anyLine: /\n.*\n/, hrefBrackets: /^<(.*)>$/, tableHeader: new RegExp(Ve + "(?:\\n|$)"), tableDelimiter: /[:|]/, tableContent: /[^ \t\r\n]/, tableAlignChars: /^\||\| *$/g, tableRowBlankLine: /\n[ \t]*$/, tableAlignRight: /^ *-+: *$/, tableAlignCenter: /^ *:-+: *$/, tableAlignLeft: /^ *:-+ *$/, startATag: /^<a /i, endATag: /^<\/a>/i, startPreScriptTag: /^<(pre|code|kbd|script)(\s|>)/i, endPreScriptTag: /^<\/(pre|code|kbd|script)(\s|>)/i, startAngleBracket: /^</, endAngleBracket: />$/, pedanticHrefTitle: /^([^'"]*[^\s])\s+(['"])(.*)\2/, unicodeAlphaNumeric: /[\p{L}\p{N}]/u, numericCharacterReference: /&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));/, numericCharacterReferenceOrAmpersand: /&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g, escapeTest: /[&<>"']/, escapeReplace: /[&<>"']/g, escapeTestNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/, escapeReplaceNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g, caret: /(^|[^\[])\^/g, percentDecode: /%25/g, findPipe: /\|/g, splitPipe: / \|/, slashPipe: /\\\|/g, carriageReturn: /\r\n|\r/g, spaceLine: /^ +$/gm, notSpaceStart: /^\S*/, endingNewline: /\n$/, listItemRegex: (a5) => new RegExp(`^( {0,3}${a5})((?:[	 ][^\\n]*)?(?:\\n|$))`), nextBulletRegex: V2((a5) => new RegExp(`^ {0,${a5}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`)), hrRegex: V2((a5) => new RegExp(`^ {0,${a5}}((?:-[ 	]*){3,}|(?:_[ 	]*){3,}|(?:\\*[ 	]*){3,})(?:\\n+|$)`)), fencesBeginRegex: V2((a5) => new RegExp(`^ {0,${a5}}(?:\`{3,}(?=[^\`\\n]*(?:\\n|$))|~~~)`)), headingBeginRegex: V2((a5) => new RegExp(`^ {0,${a5}}#{1,6}(?:[ \\t\\n]|$)`)), pedanticHeadingBeginRegex: V2((a5) => new RegExp(`^ {0,${a5}}#`)), htmlBeginRegex: V2((a5) => new RegExp(`^ {0,${a5}}(?:</?(?:${$e})(?:[ \\t]+|\\n|$|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)`, "i")), blockquoteBeginRegex: V2((a5) => new RegExp(`^ {0,${a5}}>`)), nestedContainerMarkers: /^(?: {0,3}(?:(?:[*+-]|\d{1,9}[.)])[ \t]+|>[ \t]?))+/, listTextInterrupt: /^(?:[><]|#{1,6}(?:[ \t]|$)|```|~~~|(?:[*+-]|\d{1,9}[.)])(?:[ \t]|$)|(?:=+|-+)[ \t]*$|(?:[-*_][ \t]*){3,}$)|\|/ };
  var Tt = /^(?:[ \t]*(?:\n|$))+/;
  var wt = /^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/;
  var Pt = /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}(?:(?=`)\1`*|(?=~)\1~*)[ \t]*(?=\n|$)|$)/;
  var ce2 = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/;
  var yt = /^ {0,3}(#{1,6})(?=[ \t\n]|$)(.*)(?:\n+|$)/;
  var he2 = / {0,3}#{1,6}(?:[ \t\n]|$)/;
  var Ce = / {0,3}(?:[*+-]|\d{1,9}[.)])/;
  var $e = "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul";
  var de2 = g2(" {0,3}(?:</?(?:tag)(?:[ \\t]+|\\n|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)").replace("tag", $e).getRegex();
  var Je = /^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?![ \t]*\n|listInterrupt|fences|blockquote|heading|hr|html|table))+?)\n {0,3}(=+|-+)[ \t]*(?:\n+|$)/;
  var Ye = (a5, e4 = O2.listInterruptsParagraph) => g2(Je).replace("listInterrupt", e4).replace(/bull/g, Ce).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}(?=[^`\n]*(?:\n|$))|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, a5).replace(/hr/g, / {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/\|table/g, "").replace(/html/g, de2).getRegex();
  var Qe = Ye(he2);
  var Ue = g2(Je).replace("listInterrupt", O2.listInterruptsParagraph).replace(/bull/g, Ce).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}(?=[^`\n]*(?:\n|$))|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, he2).replace(/hr/g, / {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/table/g, / {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).replace(/html/g, de2).getRegex();
  var Le = /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table|[ \t]+\n)[^\n]+)*)/;
  var St = /^[^\n]+/;
  var Ae = /(?!\s*\])(?:\\[\s\S]|[^\[\]\\\n]|\n(?![ \t]*\n))+/;
  var _t = g2(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<(?:\\.|[^\n<>\\])*>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label", Ae).replace("title", /(?:"(?:\\[^\n]|\\(?=\n)|[^"\\\n]|\n(?![ \t]*\n))*"|'(?:\\[^\n]|\\(?=\n)|[^'\\\n]|\n(?![ \t]*\n))*'|\((?:\\[^\n]|\\(?=\n)|[^()\\\n]|\n(?![ \t]*\n))*\))/).getRegex();
  var It = g2(/^(bull)([ \t][^\n]*?)?(?:\n|$)/).replace(/bull/g, Ce).getRegex();
  var Ee = /<!--(?:-?>|[\s\S]*?(?:-->|$))/;
  var Ct = g2("^ {0,3}(?:<(script|pre|style|textarea)(?:[\\s>]|$)[\\s\\S]*?(?:</(?:script|pre|style|textarea)>[^\\n]*\\n*|$)|comment[^\\n]*(\\n+|$)|<(?=\\?)[\\s\\S]*?(?:\\?>[^\\n]*\\n*|$)|<![A-Z][\\s\\S]*?(?:>[^\\n]*\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>[^\\n]*\\n*|$)|</?(tag)(?:[ \\t]+|\\n|/?>|$)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!(?:script|pre|style|textarea)(?![a-z0-9-]))([a-z][a-z0-9-]*)(?:attribute)*?[ \\t]*/?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</[a-z][a-z0-9-]*[ \\t]*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))", "i").replace("comment", Ee).replace("tag", $e).replace("attribute", /[ \t]+[a-zA-Z:_][\w.:-]*(?:[ \t]*=[ \t]*"[^"\n]*"|[ \t]*=[ \t]*'[^'\n]*'|[ \t]*=[ \t]*[^\s"'=<>`]+)?/).getRegex();
  var ze = (a5, e4 = he2) => g2(Le).replace("hr", ce2).replace("heading", e4).replace("|lheading", "").replace("|table", "").replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list", a5).replace("html", de2).getRegex();
  var $t = ze(O2.listInterruptsParagraph);
  var Me = / {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|\n|$)/;
  var Lt = ze(Me);
  var Ke = / {0,3}> ?(?:(?!blank)(paragraph)|[^\n]*)(?:\n|$)/;
  var et = (a5) => g2(/^(first)(?:next)*/).replace("first", g2(Ke).replace("blank", /[ \t]*(?:\n|$)| {4}/).getRegex()).replace("next", g2(Ke).replace("blank", /[ \t]*(?:\n|$)/).getRegex()).replace(/paragraph/g, a5).getRegex();
  var At = et(Lt);
  var Be = { blockquote: At, code: wt, def: _t, fences: Pt, heading: yt, hr: ce2, html: Ct, lheading: Qe, lheadingAfterDef: g2(Qe).replace("(?: {4}| {0,3}\\t)|", "").getRegex(), list: It, newline: Tt, paragraph: $t, table: J2, text: St };
  var Et = g2(Ve + "(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr", ce2).replace("heading", he2).replace("blockquote", " {0,3}>").replace("code", "(?: {4}| {0,3}	)[^\\n]").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list", Me).replace("html", de2).getRegex();
  var zt = { ...Be, lheading: Ue, lheadingAfterDef: g2(Ue).replace("(?: {4}| {0,3}\\t)|", "").getRegex(), table: Et, paragraph: g2(Le).replace("hr", ce2).replace("heading", he2).replace("|lheading", "").replace("table", O2.tableHeader).replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list", O2.listInterruptsParagraph).replace("html", de2).getRegex() };
  var tt2 = / {0,3}#{1,6}(?:\s|$)/;
  var Mt = Ye(tt2, /bull /);
  var Bt = { ...Be, blockquote: et(ze(Me, tt2)), html: g2(`^ *(?:comment(?: *\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1>(?: *\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?>(?: *\\n{2,}|\\s*$))`).replace("comment", Ee).replace(/tag/g, "(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(), def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/, heading: /^(#{1,6})(.*)(?:\n+|$)/, fences: J2, lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/, paragraph: g2(Le).replace("hr", ce2).replace("heading", ` *#{1,6} *[^
]`).replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("lheading", Mt).getRegex() };
  var Dt = /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/;
  var qt = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/;
  var nt = /^( {2,}|\\)\n(?!\s*$)[ \t]*/;
  var Ht = /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/;
  var W2 = /[\p{P}\p{S}]/u;
  var re2 = /[\s\p{P}\p{S}]/u;
  var se2 = /[^\s\p{P}\p{S}]/u;
  var jt = g2(/^((?![*_])punctSpace)/, "u").replace(/punctSpace/g, re2).getRegex();
  var Nt = /[\p{Pi}\p{Ps}"']/u;
  var rt = /(?!~)[\p{P}\p{S}]/u;
  var Zt = /(?!~)[\s\p{P}\p{S}]/u;
  var vt = /(?:[^\s\p{P}\p{S}]|~)/u;
  var Wt = g2(/link|precode-code|html/, "g").replace("link", /\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace("precode-", _e ? "(?<!`)()" : "(^^|[^`])").replace("code", /(?<b>`+)[^`]+\k<b>(?!`)/).replace("html", /<(?! )(?:[^<>]*?>|(?=[^<>]*<))/).getRegex();
  var st = /^(?:\*+(?:((?!\*)punct)|([^\s*]))?)|^_+(?:((?!_)punct)|([^\s_]))?/;
  var Ft = g2(st, "u").replace(/punct/g, W2).getRegex();
  var Gt = g2(st, "u").replace(/punct/g, rt).getRegex();
  var Qt = /^(?:\*+(?:((?!\*)(?!openQuote)punct)|([^\s*]))?)|^_+(?:((?!_)(?!openQuote)punct)|([^\s_]))?/;
  var Ut = g2(Qt, "u").replace(/openQuote/g, Nt).replace(/punct/g, W2).getRegex();
  var it = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)";
  var Kt = g2(it, "gu").replace(/notPunctSpace/g, se2).replace(/punctSpace/g, re2).replace(/punct/g, W2).getRegex();
  var Xt = g2(it, "gu").replace(/\(\?=\[\\s\]\|\$\)/g, "(?=~*(?:[\\s]|$))").replace(/\(\?=punctSpace\|\$\)/g, "(?=~*(?:punctSpace|$))").replace(/\(\?=notPunctSpace\)/g, `(?=~*${se2.source})`).replace(/\(\?=punct\)/g, "(?=~*punct)").replace(/notPunctSpace/g, vt).replace(/punctSpace/g, Zt).replace(/punct/g, rt).getRegex();
  var Vt = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)[\\s](\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|(?:(?!\\*)punct|notPunctSpace)(\\*+)(?!\\*)(?=notPunctSpace)";
  var Jt = g2(Vt, "gu").replace(/notPunctSpace/g, se2).replace(/punctSpace/g, re2).replace(/punct/g, W2).getRegex();
  var Yt = g2("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)", "gu").replace(/notPunctSpace/g, se2).replace(/punctSpace/g, re2).replace(/punct/g, W2).getRegex();
  var en = "^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)[\\s](_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)|(?:(?!_)punct|notPunctSpace)(_+)(?!_)(?=notPunctSpace)";
  var tn = g2(en, "gu").replace(/notPunctSpace/g, se2).replace(/punctSpace/g, re2).replace(/punct/g, W2).getRegex();
  var nn = g2(/^~~?(?:((?!~)punct)|[^\s~])/, "u").replace(/punct/g, W2).getRegex();
  var rn = "^[^~]+(?=[^~])|(?!~)punct(~~?)(?=[\\s]|$)|notPunctSpace(~~?)(?!~)(?=punctSpace|$)|(?!~)punctSpace(~~?)(?=notPunctSpace)|[\\s](~~?)(?!~)(?=punct)|(?!~)punct(~~?)(?!~)(?=punct)|notPunctSpace(~~?)(?=notPunctSpace)";
  var sn = g2(rn, "gu").replace(/notPunctSpace/g, se2).replace(/punctSpace/g, re2).replace(/punct/g, W2).getRegex();
  var on = /\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/g;
  var an = g2(/(`+)(?:[^`]|[^`][\s\S]*?[^`])\1(?!`)|`+|\\(punct)/, "gu").replace(/punct/g, W2).getRegex();
  var ln = g2(/^<(scheme:[^ \x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex();
  var un = g2(Ee).replace("(?:-->|$)", "-->").getRegex();
  var pn = g2("^comment|^</[a-zA-Z][a-zA-Z0-9-]*\\s*>|^<[a-zA-Z][a-zA-Z0-9-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment", un).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex();
  var ot = /\[(?:\\[\s\S]|[^\[\]\\])*\]/;
  var ke = g2(/(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\])|[^\[\]\\`])*?/).replace("brackets", ot).getRegex();
  var xe = /\\[^ \t\n\x00-\x1f]|\\(?=[ \t\n])|[^ \t\n\x00-\x1f\\()]/;
  var cn = g2(/\((?:char)*\)/).replace("char", xe).getRegex();
  var hn = g2(/\((?:char|p1)*\)/).replace("char", xe).replace("p1", cn).getRegex();
  var dn = g2(/\((?:char|p2)*\)/).replace("char", xe).replace("p2", hn).getRegex();
  var gn = g2(/(?!<)(?:char|p3)+/).replace("char", xe).replace("p3", dn).getRegex();
  var fn = g2(/^!?\[(label)\]\([ \t\n]*(href)(?:(?:[ \t]+(?:\n[ \t]*)?|\n[ \t]*)(title))?[ \t\n]*\)/).replace("label", ke).replace("href", g2(/<(?:\\.|[^\n<>\\])*>|bareHref|(?=\))/).replace("bareHref", gn).getRegex()).replace("title", /"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|\((?:\\[\s\S]|[^()\\])*\)/).getRegex();
  var kn = g2(/^!?\[(label)\]\[(ref)\]/).replace("label", ke).replace("ref", Ae).getRegex();
  var xn = g2(/^!?\[(ref)\](?:\[\])?/).replace("ref", Ae).getRegex();
  var Xe = /(?!\s*\])(?:\\[\s\S]|[^\[\]\\]){1,999}/;
  var mn = g2(/(?:[^\[\]\\`]*(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\]))){0,999}?[^\[\]\\`]*?/).replace("brackets", ot).getRegex();
  var bn = g2("reflink|nolink(?!\\()", "g").replace("reflink", g2(/^!?\[(label)\]\[(ref)\]/).replace("label", mn).replace("ref", Xe).getRegex()).replace("nolink", g2(/^!?\[(ref)\](?:\[\])?/).replace("ref", Xe).getRegex()).getRegex();
  var De = /[hH][tT][tT][pP][sS]?|[fF][tT][pP]/;
  var at = /[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/;
  var lt = g2(/[A-Za-z0-9._+-]+@domain/).replace("domain", at).getRegex();
  var Rn = g2(/(?:mailto:email|xmpp:email(?:\/[A-Za-z0-9@.]+)?)/).replace(/email/g, lt).getRegex();
  var qe = { _backpedal: J2, anyPunctuation: on, anyPunctuationOutsideCode: an, autolink: ln, blockSkip: Wt, br: nt, code: qt, del: J2, delLDelim: J2, delRDelim: J2, emStrongLDelim: Ft, emStrongRDelimAst: Kt, emStrongRDelimUnd: Yt, escape: Dt, link: fn, nolink: xn, punctuation: jt, reflink: kn, reflinkSearch: bn, tag: pn, text: Ht, url: J2 };
  var On = { ...qe, emStrongLDelim: Ut, emStrongRDelimAst: Jt, emStrongRDelimUnd: tn, link: g2(/^!?\[(label)\]\((.*?)\)/).replace("label", ke).getRegex(), reflink: g2(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", ke).getRegex() };
  function ut(a5) {
    return g2(/^(?:emailHead[^a-zA-Z0-9](?=emailProtocol)|(`+|~+|[^`~])(?:(?=[`~])|(?= {2,}\n)|emailAhead[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocolStart(?:protocol):\/\/|wwwStart|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9](?=emailProtocol)emailTail)))/).replace("emailHead", a5 ? /[A-Za-z0-9.+-]+(?=@)|/ : "").replace("emailAhead", a5 ? /(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|/ : "").replace("emailTail", a5 ? /|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)/ : "").replace("protocolStart", _e ? "(?<![a-zA-Z])" : "").replace("protocol", De).replace(/emailProtocol/g, /(?:mailto|xmpp):/).replace("wwwStart", _e ? "(?<![^\\s*_~(])www\\." : "www\\.").getRegex();
  }
  function pt(a5) {
    return g2(a5).replace("\\b_", "\\b_| {2,}\\n").replace(/\{2,\}/g, "*").getRegex();
  }
  var pe2 = { ...qe, emStrongRDelimAst: Xt, emStrongLDelim: Gt, delLDelim: nn, delRDelim: sn, url: g2(/^emailProtocol|^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace("emailProtocol", Rn).replace("protocol", De).replace("email", g2(lt).replace("@", "(@)").getRegex()).getRegex(), _backpedal: /(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/, del: /^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/, text: ut(true) };
  var ct = { ...pe2, br: g2(nt).replace("{2,}", "*").getRegex(), text: pt(pe2.text) };
  var Ie = { bare: g2(/(^|[^A-Za-z0-9._+-])[A-Za-z0-9._+-]+(?=@domain)/, "g").replace("domain", at).getRegex(), urlStart: g2(/^(?:(?:protocol):\/\/|www\.[a-zA-Z0-9-]|(?:mailto|xmpp):)/).replace("protocol", De).getRegex(), text: ut(false) };
  var Tn = { ...Ie, text: pt(Ie.text) };
  function ht(a5) {
    if (a5.url === pe2.url) {
      if (a5.text === pe2.text) return Ie;
      if (a5.text === ct.text) return Tn;
    }
  }
  var ge2 = { normal: Be, gfm: zt, pedantic: Bt };
  var ie2 = { normal: qe, gfm: pe2, breaks: ct, pedantic: On };
  var wn = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  var dt = (a5) => wn[a5];
  function S2(a5, e4) {
    if (e4) {
      if (O2.escapeTest.test(a5)) return a5.replace(O2.escapeReplace, dt);
    } else if (O2.escapeTestNoEncode.test(a5)) return a5.replace(O2.escapeReplaceNoEncode, dt);
    return a5;
  }
  function ft(a5) {
    return O2.numericCharacterReference.test(a5) ? a5.replace(O2.numericCharacterReferenceOrAmpersand, (e4, t4, n4) => {
      if (t4 === void 0 && n4 === void 0) return "&amp;";
      let r4 = t4 === void 0 ? Number.parseInt(n4, 16) : Number.parseInt(t4, 10);
      return r4 === 0 || r4 > 1114111 || r4 >= 55296 && r4 <= 57343 ? "\uFFFD" : r4 === 38 ? "&amp;" : String.fromCodePoint(r4);
    }) : a5;
  }
  function He(a5) {
    try {
      a5 = encodeURI(a5).replace(O2.percentDecode, "%");
    } catch {
      return null;
    }
    return a5;
  }
  function me2(a5, e4) {
    let n4 = a5.replace(O2.findPipe, (r4, s3, i3) => {
      let o4 = false, l3 = s3;
      for (; --l3 >= 0 && i3[l3] === "\\"; ) o4 = !o4;
      return o4 ? "|" : " |";
    }).split(O2.splitPipe);
    if (O2.tableContent.test(n4[0]) || n4.shift(), n4.length > 0 && !O2.tableContent.test(n4[n4.length - 1]) && n4.pop(), e4) if (n4.length > e4) n4.splice(e4);
    else for (; n4.length < e4; ) n4.push("");
    for (let r4 = 0; r4 < n4.length; r4++) {
      let s3 = n4[r4], i3 = s3.search(O2.tableContent);
      if (i3 === -1) {
        n4[r4] = "";
        continue;
      }
      let o4 = s3.length;
      for (; !O2.tableContent.test(s3[o4 - 1]); ) o4--;
      n4[r4] = s3.slice(i3, o4).replace(O2.slashPipe, "|");
    }
    return n4;
  }
  function H2(a5, e4, t4) {
    let n4 = a5.length;
    if (n4 === 0) return "";
    let r4 = 0;
    for (; r4 < n4; ) {
      let s3 = a5.charAt(n4 - r4 - 1);
      if (s3 === e4 && !t4) r4++;
      else if (s3 !== e4 && t4) r4++;
      else break;
    }
    return a5.slice(0, n4 - r4);
  }
  function be(a5) {
    let e4 = a5.length;
    for (; e4 > 0; ) {
      let t4 = a5.charCodeAt(e4 - 1);
      if (t4 !== 32 && t4 !== 9 && t4 !== 10) break;
      e4--;
    }
    return a5.slice(0, e4);
  }
  function je(a5) {
    let e4 = a5.split(`
`), t4 = e4.length - 1;
    for (; t4 >= 0 && O2.blankLine.test(e4[t4]); ) t4--;
    return e4.length - t4 <= 2 ? a5 : e4.slice(0, t4 + 1).join(`
`);
  }
  function ae2(a5, e4 = false) {
    let t4 = e4 ? O2.multipleSpaceGlobal : O2.multipleSpaceTabGlobal;
    return a5.trim().replace(t4, " ").toLowerCase().toUpperCase().toLowerCase();
  }
  function Ne(a5, e4) {
    if (a5.indexOf(e4[0]) === -1 && a5.indexOf(e4[1]) === -1) return -1;
    let t4 = 0;
    for (let n4 = 0; n4 < a5.length; n4++) if (a5[n4] === "\\") n4++;
    else if (a5[n4] === e4[0]) t4++;
    else if (a5[n4] === e4[1] && (t4--, t4 < 0)) return n4;
    return t4 > 0 ? -2 : -1;
  }
  var oe2 = /* @__PURE__ */ new WeakMap();
  function Ze(a5) {
    let e4 = { "*": -1, _: -1 }, t4 = -1, n4 = a5.length;
    for (let r4 = 0; r4 < n4; r4++) {
      let s3 = a5[r4];
      if (s3 !== "*" && s3 !== "_" && s3 !== "~") continue;
      let i3 = r4 === 0 ? `
` : a5[r4 - 1], o4 = r4 + 1;
      for (; o4 < n4 && a5[o4] === s3; ) o4++;
      i3 !== " " && i3 !== "	" && i3 !== `
` && i3 !== "\r" && i3 !== "\f" && (s3 === "~" ? t4 = r4 : e4[s3] = r4), r4 = o4 - 1;
    }
    return { maskedSrc: a5, lastPossibleEmStrongCloserIndex: e4, lastPossibleDelCloserIndex: t4 };
  }
  function kt(a5, e4) {
    let t4 = Ze(e4), n4 = oe2.get(a5);
    n4 ? n4.push(t4) : oe2.set(a5, [t4]);
  }
  function xt(a5) {
    let e4 = oe2.get(a5);
    e4 && (e4.pop(), e4.length === 0 && oe2.delete(a5));
  }
  function Re(a5, e4, t4) {
    let n4 = oe2.get(a5)?.at(-1);
    return n4 && n4.maskedSrc === e4 ? n4.lastPossibleEmStrongCloserIndex[t4] : Ze(e4).lastPossibleEmStrongCloserIndex[t4];
  }
  function Oe(a5, e4) {
    let t4 = oe2.get(a5)?.at(-1);
    return t4 && t4.maskedSrc === e4 ? t4.lastPossibleDelCloserIndex : Ze(e4).lastPossibleDelCloserIndex;
  }
  function Y2(a5, e4 = 0) {
    let t4 = e4, n4 = "";
    for (let r4 of a5) if (r4 === "	") {
      let s3 = 4 - t4 % 4;
      n4 += " ".repeat(s3), t4 += s3;
    } else n4 += r4, t4++;
    return n4;
  }
  function mt(a5) {
    let e4, t4 = false;
    return a5.map((n4) => {
      if (t4) return n4;
      let { depth: r4, expanded: s3, keptIndent: i3, content: o4 } = Pn(n4, e4?.depth ?? 1 / 0);
      if (e4?.depth !== r4 && (e4 = void 0), e4) {
        let c3 = O2.blockquoteFenceClose.exec(o4)?.[1];
        return !c3 || c3[0] !== e4.marker[0] || c3.length < e4.marker.length ? i3 : (e4 = void 0, s3);
      }
      if (t4 = O2.blockquoteListItemStart.test(o4), t4) return n4;
      let l3 = O2.blockquoteFenceOpen.exec(o4)?.[1];
      return l3 && (e4 = { marker: l3, depth: r4 }), s3;
    }).join(`
`);
  }
  function Pn(a5, e4) {
    let t4 = 0, n4 = 0, r4 = 0, s3 = 0, i3 = "";
    for (; r4 < e4; ) {
      let p4 = t4, u3 = n4;
      for (; a5[p4] === " " || a5[p4] === "	"; ) u3 += gt(a5[p4], u3), p4++;
      if (a5[p4] !== ">" || u3 - s3 > 3) break;
      i3 += " ".repeat(u3 - n4) + ">", r4++, t4 = p4 + 1, n4 = u3 + 1, s3 = a5[t4] === " " || a5[t4] === "	" ? n4 + 1 : n4;
    }
    if (r4 === 0) return { depth: r4, expanded: a5, keptIndent: a5, content: a5 };
    let o4 = "", l3 = "";
    for (; (a5[t4] === " " || a5[t4] === "	") && n4 < s3 + 4; ) {
      let p4 = gt(a5[t4], n4);
      o4 += " ".repeat(p4), l3 += n4 < s3 && p4 > 1 ? " ".repeat(p4) : a5[t4], n4 += p4, t4++;
    }
    let c3 = a5.slice(t4);
    return { depth: r4, expanded: i3 + o4 + c3, keptIndent: i3 + l3 + c3, content: " ".repeat(Math.max(0, n4 - s3)) + c3 };
  }
  function gt(a5, e4) {
    return a5 === "	" ? 4 - e4 % 4 : 1;
  }
  function yn(a5, e4) {
    let t4 = "";
    for (let n4 = 0; n4 < a5.length; n4++) {
      if (a5[n4] === "`") {
        let r4 = e4.inline.code.exec(a5.slice(n4));
        if (r4) {
          t4 += r4[0], n4 += r4[0].length - 1;
          continue;
        }
      }
      if (a5[n4] === "\\" && (a5[n4 + 1] === "[" || a5[n4 + 1] === "]")) {
        t4 += a5[n4 + 1], n4++;
        continue;
      }
      t4 += a5[n4];
    }
    return t4;
  }
  function bt(a5, e4, t4, n4, r4) {
    let s3 = e4.href, i3 = e4.title || null, o4 = yn(a5[1], r4), l3 = a5[0].charAt(0) === "!", c3 = n4.state.inLink, p4 = n4.state.linkEmitted, u3 = n4.state.inRawBlock;
    n4.state.inLink = true, n4.state.linkEmitted = false;
    let x2 = n4.inlineTokens(a5[1]), b2 = n4.state.linkEmitted;
    if (n4.state.linkEmitted = p4, n4.state.inLink = c3, !l3) {
      if (b2) {
        n4.state.inRawBlock = u3;
        return;
      }
      n4.state.linkEmitted = true;
    }
    return { type: l3 ? "image" : "link", raw: t4, href: s3, title: i3, text: o4, tokens: x2 };
  }
  function Sn(a5, e4, t4, n4) {
    let r4 = t4.other.indentCodeCompensation.exec(a5);
    if (r4 === null) return e4;
    let s3 = r4[1].length;
    return e4.split(`
`).map((i3) => {
      let o4 = t4.other.beginningSpace.exec(i3);
      if (o4 === null) return i3;
      let [l3] = o4, c3 = l3.indexOf("	");
      if (c3 !== -1 && c3 < s3) {
        if (n4) return " ".repeat(4 - s3) + i3.slice(c3 + 1);
        if (a5[s3] === "~") return i3;
      }
      return i3.slice(Math.min(l3.length, s3));
    }).join(`
`);
  }
  function _n(a5, e4, t4) {
    if (a5 === "?") return a5;
    if (a5) {
      let r4 = t4.other.blockquoteFenceClose.exec(e4);
      return r4 && r4[1][0] === a5[0] && r4[1].length >= a5.length ? "" : a5;
    }
    let n4 = 0;
    for (; n4 < 3 && e4[n4] === " "; ) n4++;
    return e4[n4] === "<" || t4.other.blockquoteStart.test(e4) || t4.other.blockquoteListItemStart.test(e4) ? "?" : e4[n4] !== "`" && e4[n4] !== "~" ? "" : t4.other.blockquoteFenceOpen.exec(e4)?.[1] ?? "";
  }
  function Rt(a5, e4, t4) {
    let n4 = a5, r4;
    for (; !e4.test(n4) && (r4 = t4.other.nestedBlockMarker.exec(n4)); ) n4 = n4.slice(r4[0].length);
    return n4;
  }
  function Ot(a5, e4, t4, n4) {
    if (!e4.includes("<")) return false;
    for (let r4 = 0; r4 < e4.length; r4++) {
      if (e4[r4] === "\\") {
        r4++;
        continue;
      }
      if (e4[r4] === "`") {
        let o4 = n4.inline.code.exec(e4.slice(r4));
        if (o4) {
          r4 += o4[0].length - 1;
          continue;
        }
      }
      if (e4[r4] !== "<") continue;
      let s3 = a5.slice(t4 + r4), i3 = n4.inline.tag.exec(s3) || n4.inline.autolink.exec(s3);
      if (i3) {
        if (i3[0].length > e4.length - r4) return true;
        r4 += i3[0].length - 1;
      }
    }
    return false;
  }
  var L2 = class {
    options;
    rules;
    lexer;
    constructor(e4) {
      this.options = e4 || E2;
    }
    space(e4) {
      let t4 = this.rules.block.newline.exec(e4);
      if (t4 && t4[0].length > 0) return { type: "space", raw: t4[0] };
    }
    code(e4) {
      if (!this.options.pedantic && this.lexer?.state.lastToken?.type === "def") return;
      let t4 = this.rules.block.code.exec(e4);
      if (t4) {
        let n4 = this.options.pedantic ? t4[0] : je(t4[0]), r4 = n4.replace(this.rules.other.codeRemoveIndent, "");
        return { type: "code", raw: n4, codeBlockStyle: "indented", text: r4 };
      }
    }
    fences(e4) {
      let t4 = this.rules.block.fences.exec(e4);
      if (t4) {
        let n4 = t4[0], r4 = Sn(n4, t4[3] || "", this.rules, this.lexer.state.top && !this.lexer.state.inBlockquote);
        t4[3] !== void 0 && (r4 === "" || r4.endsWith(`
`)) && (r4 += `
`);
        let s3 = t4[2];
        if (s3) {
          let i3 = 0, o4 = s3.length;
          for (; i3 < o4 && (s3[i3] === " " || s3[i3] === "	"); ) i3++;
          for (; o4 > i3 && (s3[o4 - 1] === " " || s3[o4 - 1] === "	"); ) o4--;
          s3 = s3.slice(i3, o4).replace(this.rules.inline.anyPunctuation, "$1");
        }
        return { type: "code", raw: n4, lang: s3, text: r4 };
      }
    }
    heading(e4) {
      let t4 = this.rules.block.heading.exec(e4);
      if (t4) {
        let n4 = t4[2].trim();
        if (this.rules.other.endingHash.test(n4)) {
          let r4 = H2(n4, "#");
          (this.options.pedantic || !r4 || this.rules.other.endingSpaceTabChar.test(r4)) && (n4 = r4.trim());
        }
        return { type: "heading", raw: H2(t4[0], `
`), depth: t4[1].length, text: n4, tokens: this.lexer.inline(n4) };
      }
    }
    hr(e4) {
      let t4 = this.rules.block.hr.exec(e4);
      if (t4) return { type: "hr", raw: H2(t4[0], `
`) };
    }
    blockquote(e4) {
      let t4 = this.rules.block.blockquote.exec(e4);
      if (t4) {
        let n4 = H2(t4[0], `
`).split(`
`), r4 = "", s3 = "", i3 = [];
        for (; n4.length > 0; ) {
          let o4 = false, l3 = [], c3;
          for (c3 = 0; c3 < n4.length; c3++) if (this.rules.other.blockquoteStart.test(n4[c3])) l3.push(n4[c3]), o4 = true;
          else if (!o4) l3.push(n4[c3]);
          else break;
          n4 = n4.slice(c3);
          let p4 = l3.join(`
`), x2 = (this.lexer.state.top && !this.lexer.state.inBlockquote && p4.includes("	") ? mt(l3) : p4).replace(this.rules.other.blockquoteMarkerWhitespace, (m3, w2, T2) => T2.startsWith(" ") ? w2 + " " + T2.slice(1) : w2 + Y2(T2, w2.length)).replace(this.rules.other.blockquoteSetextReplace, `
    $1`).replace(this.rules.other.blockquoteSetextReplace2, "");
          r4 = r4 ? `${r4}
${p4}` : p4, s3 = s3 ? `${s3}
${x2}` : x2;
          let b2 = this.lexer.state.top, f3 = this.lexer.state.inBlockquote, k2 = this.lexer.state.lastToken;
          if (this.lexer.state.top = true, this.lexer.state.inBlockquote = true, this.lexer.blockTokens(x2, i3, true), this.lexer.state.top = b2, this.lexer.state.inBlockquote = f3, n4.length === 0) break;
          let h4 = i3.length - 1;
          for (; !this.options.pedantic && h4 >= 0 && i3[h4].type === "space"; ) h4--;
          let R2 = i3[h4], d3 = i3.slice(h4 + 1).map((m3) => m3.raw).join("");
          if (R2?.type === "code" || R2?.type === "heading" || R2?.type === "hr" || R2?.type === "html" || R2?.type === "table") break;
          if (R2?.type === "blockquote") {
            let m3 = R2, w2 = n4.join(`
`), T2 = m3.raw + d3 + `
` + w2.replace(this.rules.other.blockquoteSetextReplace2, "");
            this.lexer.state.inBlockquote = true, this.lexer.state.lastToken = i3[h4 - 1];
            let z2 = this.blockquote(T2);
            this.lexer.state.inBlockquote = f3, this.lexer.state.lastToken = k2, i3.splice(h4, i3.length - h4, z2);
            let M2 = T2.slice(z2.raw.length), A2 = M2.startsWith(`
`) ? M2.slice(1) : M2, $3 = A2 ? A2.split(`
`).length : 0, q3 = $3 ? n4.slice(0, -$3) : n4;
            if (q3.length > 0 && (r4 = `${r4}
${q3.join(`
`)}`), s3 = s3.substring(0, s3.length - d3.length - m3.text.length) + z2.text, n4 = n4.slice(q3.length), n4.length > 0 && this.rules.other.blockquoteStart.test(n4[0])) continue;
            break;
          } else if (R2?.type === "list") {
            let m3 = R2, w2 = ($3) => ($3.includes("	") ? $3.replace(this.rules.other.blockquoteMarkerWhitespace, (le2, G3, C2) => C2.startsWith(" ") ? G3 + " " + C2.slice(1) : G3 + Y2(C2, G3.length)) : $3).replace(this.rules.other.blockquoteSetextReplace2, ""), T2 = m3.raw + d3 + `
` + w2(n4.join(`
`));
            this.lexer.state.inBlockquote = true, this.lexer.state.lastToken = i3[h4 - 1];
            let z2 = this.list(T2);
            this.lexer.state.top = b2, this.lexer.state.inBlockquote = f3, this.lexer.state.lastToken = k2, i3.splice(h4, i3.length - h4, z2);
            let M2 = m3.raw.length + d3.length, A2 = z2.raw.length > M2 ? T2.slice(M2 + 1, z2.raw.length).split(`
`).length : 0;
            if (A2 > 0) {
              let $3 = n4.slice(0, A2).join(`
`);
              r4 = `${r4}
${$3}`, s3 = `${s3}
${w2($3)}`;
            }
            if (n4 = n4.slice(A2), n4.length > 0 && !this.rules.other.blockquoteStart.test(n4[0])) break;
            continue;
          }
        }
        return { type: "blockquote", raw: r4, tokens: i3, text: s3 };
      }
    }
    list(e4) {
      let t4 = this.rules.block.list.exec(e4);
      if (t4) {
        if (!this.options.pedantic && this.lexer.state.lastToken?.type === "text" && !this.rules.other.listInterruptsParagraph.test(e4)) return;
        let n4 = e4, r4 = () => n4.length - e4.length, s3 = t4[1].trim(), i3 = s3.length > 1, o4 = { type: "list", raw: "", ordered: i3, start: i3 ? +s3.slice(0, -1) : "", loose: false, items: [] };
        s3 = i3 ? `\\d{1,9}\\${s3.slice(-1)}` : `\\${s3}`, this.options.pedantic && (s3 = i3 ? s3 : "[*+-]");
        let l3 = this.rules.other.listItemRegex(s3), c3 = false;
        for (; e4; ) {
          let b2 = false, f3 = "";
          if (!(t4 = l3.exec(e4)) || this.rules.block.hr.test(e4)) break;
          let k2 = r4();
          e4 = e4.substring(t4[0].length);
          let h4 = t4[2].split(`
`, 1)[0], R2 = t4[1].length, d3 = this.options.pedantic ? Y2(h4, R2) : h4.replace(this.rules.other.leadingSpaceTab, (M2) => Y2(M2, R2)), m3 = e4.split(`
`, 1)[0], w2 = this.rules.other.blankLine.test(d3), T2 = 0;
          if (this.options.pedantic ? (T2 = 2, f3 = d3.replace(this.rules.other.leadingSpaceTab, "")) : w2 ? T2 = R2 + 1 : (T2 = d3.search(this.rules.other.nonSpaceChar), T2 = T2 > 4 ? 1 : T2, f3 = d3.slice(T2), d3 = f3, T2 += R2), w2 && this.rules.other.blankLine.test(m3)) {
            do
              e4 = e4.substring(m3.length + 1), m3 = e4.split(`
`, 1)[0];
            while (e4 && this.rules.other.blankLine.test(m3));
            b2 = true;
          }
          if (!b2) {
            let M2 = this.rules.other.nextBulletRegex(T2), A2 = this.rules.other.hrRegex(T2), $3 = this.rules.other.fencesBeginRegex(T2), q3 = this.options.pedantic ? this.rules.other.pedanticHeadingBeginRegex(T2) : this.rules.other.headingBeginRegex(T2), le2 = this.rules.other.htmlBeginRegex(T2), G3 = this.rules.other.blockquoteBeginRegex(T2), C2 = false, D2 = this.options.pedantic ? -2 : -1, Q3 = 0, U3 = 0, K3 = "", Te2 = 0;
            for (; e4; ) {
              let Fe2 = e4.split(`
`, 1)[0], N2;
              if (m3 = Fe2, this.options.pedantic ? (m3 = m3.replace(this.rules.other.listReplaceNesting, "  "), N2 = m3) : N2 = m3.replace(this.rules.other.leadingSpaceTab, (Z3) => Y2(Z3)), $3.test(m3) || q3.test(m3) || le2.test(m3) || G3.test(m3) || M2.test(m3) || A2.test(m3)) break;
              if (N2.search(this.rules.other.nonSpaceChar) >= T2 || this.rules.other.blankLine.test(m3)) f3 += `
` + N2.slice(T2), C2 = false;
              else {
                if (w2) break;
                if (!this.options.pedantic && !C2 && K3 !== "?") {
                  for (let y2 of f3.slice(Te2).split(`
`)) K3 = _n(K3, y2, this.rules);
                  if (Te2 = f3.length + 1, K3 && K3 !== "?") break;
                }
                if (D2 > -2 && U3 <= f3.length) {
                  for (let y2 of f3.slice(U3).split(`
`)) {
                    let te2 = y2.search(this.rules.other.nonSpaceChar);
                    if (D2 >= 0 && te2 >= 0 && (te2 >= D2 + 4 || !this.rules.other.listTextInterrupt.test(y2.slice(te2)))) continue;
                    D2 = -1;
                    let v2 = y2.includes("	") ? y2 : Rt(y2, A2, this.rules), ue2 = v2.search(this.rules.other.nonSpaceChar);
                    if (ue2 < 0 || ue2 > 3) continue;
                    let ye2 = v2.slice(ue2);
                    if (!this.rules.other.listTextInterrupt.test(ye2)) D2 = y2.length - ye2.length, Q3 = v2 === y2 ? D2 + 4 : 0;
                    else if ("`~<".includes(ye2[0])) {
                      D2 = -2;
                      break;
                    }
                  }
                  U3 = f3.length + 1;
                }
                let Z3 = d3;
                if (!this.options.pedantic && !f3.includes(`
`) && !d3.includes("	") && (Z3 = Rt(d3, A2, this.rules), this.rules.other.blankLine.test(Z3))) break;
                let we2 = !C2 && Z3.replace(this.rules.other.tabCharGlobal, "    ").search(this.rules.other.nonSpaceChar) >= 4;
                if (!C2) {
                  if (we2 && D2 < 0 || $3.test(Z3) || q3.test(Z3) || le2.test(Z3) || A2.test(Z3)) break;
                  if (!this.options.pedantic) {
                    let y2 = d3.replace(this.rules.other.nestedContainerMarkers, "");
                    if (this.rules.block.fences.test(y2) || this.rules.block.heading.test(y2) || this.rules.block.hr.test(y2)) break;
                  }
                }
                let Ge2 = !this.options.pedantic && this.rules.other.listSetextUnderline.test(m3) && (we2 || C2 || !m3.includes("	") && this.rules.block.lheading.test(`${d3}
${m3}`)) ? " ".repeat(we2 ? Q3 : D2 >= 0 && !Q3 ? 0 : 4) + m3.trimStart() : m3, Pe2 = !this.options.pedantic && !C2 && N2.startsWith("    ") ? this.rules.block.list.exec(d3) : null;
                if (Pe2?.[2]) {
                  let y2 = Pe2[1].length, te2 = Pe2[2].replace(this.rules.other.leadingSpaceTab, (ue2) => Y2(ue2, y2)), v2 = te2.search(this.rules.other.nonSpaceChar);
                  v2 > 0 && v2 <= 4 && !this.rules.other.nestedBlockMarker.test(te2.slice(v2)) && N2.search(this.rules.other.nonSpaceChar) >= y2 + v2 && this.rules.other.listInterruptsParagraph.test(N2.slice(y2 + v2)) && (Ge2 = `    ${N2}`);
                }
                f3 += `
` + Ge2, U3 = f3.length + 1, Te2 = U3, C2 = true;
              }
              w2 = this.rules.other.blankLine.test(m3), e4 = e4.substring(Fe2.length + 1), d3 = N2.slice(T2);
            }
          }
          let z2 = n4.slice(k2, r4());
          o4.loose || (c3 ? o4.loose = true : this.rules.other.doubleBlankLine.test(z2) && (c3 = true)), o4.items.push({ type: "list_item", raw: z2, task: !!this.options.gfm && this.rules.other.listIsTask.test(f3), loose: false, text: f3, tokens: [] });
        }
        let p4 = o4.items.at(-1);
        if (p4) p4.raw = be(p4.raw), p4.text = be(p4.text);
        else return;
        o4.raw = be(n4.slice(0, r4()));
        let u3 = [], x2 = this.lexer.state.top;
        for (let b2 of o4.items) if (this.lexer.state.top = false, u3.push(this.lexer.inlineQueue.length), b2.tokens = this.lexer.blockTokens(b2.text, []), !o4.loose) {
          let f3 = b2.tokens.filter((h4) => h4.type === "space"), k2 = f3.length > 0 && f3.some((h4) => this.rules.other.anyLine.test(h4.raw));
          o4.loose = k2;
        }
        this.lexer.state.top = x2;
        for (let b2 = 0; b2 < o4.items.length; b2++) {
          let f3 = o4.items[b2], k2 = f3.tokens[0];
          if (f3.task && (k2?.type === "text" || k2?.type === "paragraph")) {
            f3.text = f3.text.replace(this.rules.other.listReplaceTask, ""), k2.raw = k2.raw.replace(this.rules.other.listReplaceTask, ""), k2.text = k2.text.replace(this.rules.other.listReplaceTask, "");
            let h4 = this.lexer.inlineQueue;
            for (let d3 = u3[b2]; d3 < h4.length; d3++) if (h4[d3].tokens === k2.tokens) {
              h4[d3].src = h4[d3].src.replace(this.rules.other.listReplaceTask, "");
              break;
            }
            let R2 = this.rules.other.listTaskCheckbox.exec(f3.raw);
            if (R2) {
              let d3 = { type: "checkbox", raw: R2[0] + " ", checked: R2[0] !== "[ ]" };
              f3.checked = d3.checked, o4.loose ? k2.tokens ? (k2.raw = d3.raw + k2.raw, k2.text = d3.raw + k2.text, k2.tokens.unshift(d3)) : f3.tokens.unshift({ type: "paragraph", raw: d3.raw, text: d3.raw, tokens: [d3] }) : f3.tokens.unshift(d3);
            }
          } else f3.task && (f3.task = false);
        }
        if (o4.loose) for (let b2 of o4.items) {
          b2.loose = true;
          for (let f3 of b2.tokens) f3.type === "text" && (f3.type = "paragraph");
        }
        return o4;
      }
    }
    html(e4) {
      let t4 = this.rules.block.html.exec(e4);
      if (t4) {
        let n4 = this.lexer.state.lastToken?.type;
        if (!this.options.pedantic && (n4 === "paragraph" || n4 === "text") && !this.rules.other.htmlBeginRegex(4).test(e4)) return;
        let r4 = je(t4[0]);
        return { type: "html", block: true, raw: r4, pre: t4[1] === "pre" || t4[1] === "script" || t4[1] === "style", text: r4 };
      }
    }
    def(e4) {
      let t4 = this.rules.block.def.exec(e4);
      if (t4) {
        if (!this.rules.other.startAngleBracket.test(t4[2]) && Ne(t4[2], "()") !== -1) return;
        let n4 = ae2(t4[1], this.options.pedantic), r4 = t4[2] ? t4[2].replace(this.rules.other.hrefBrackets, "$1").replace(this.rules.inline.anyPunctuation, "$1") : "", s3 = t4[3] ? t4[3].substring(1, t4[3].length - 1).replace(this.rules.inline.anyPunctuation, "$1") : t4[3];
        return { type: "def", tag: n4, raw: H2(t4[0], `
`), href: r4, title: s3 };
      }
    }
    table(e4) {
      let t4, n4;
      if (this.options.gfm && !this.options.pedantic) {
        let o4 = this.rules.other.tableHeader.exec(e4);
        if (!o4 || !this.rules.other.tableDelimiter.test(o4[2]) || (t4 = me2(o4[1]), n4 = o4[2].replace(this.rules.other.tableAlignChars, "").split("|"), t4.length !== n4.length)) return;
      }
      let r4 = this.rules.block.table.exec(e4);
      if (!r4 || !this.rules.other.tableDelimiter.test(r4[2])) return;
      t4 ??= me2(r4[1]), n4 ??= r4[2].replace(this.rules.other.tableAlignChars, "").split("|");
      let s3 = this.rules.other.tableContent.test(r4[3] ?? "") ? r4[3].replace(this.rules.other.tableRowBlankLine, "").split(`
`) : [], i3 = { type: "table", raw: H2(r4[0], `
`), header: [], align: [], rows: [] };
      if (t4.length === n4.length) {
        for (let o4 of n4) this.rules.other.tableAlignRight.test(o4) ? i3.align.push("right") : this.rules.other.tableAlignCenter.test(o4) ? i3.align.push("center") : this.rules.other.tableAlignLeft.test(o4) ? i3.align.push("left") : i3.align.push(null);
        for (let o4 = 0; o4 < t4.length; o4++) i3.header.push({ text: t4[o4], tokens: this.lexer.inline(t4[o4]), header: true, align: i3.align[o4] });
        for (let o4 of s3) i3.rows.push(me2(o4, i3.header.length).map((l3, c3) => ({ text: l3, tokens: this.lexer.inline(l3), header: false, align: i3.align[c3] })));
        return i3;
      }
    }
    lheading(e4) {
      let n4 = (!this.options.pedantic && this.lexer?.state.lastToken?.type === "def" ? this.rules.block.lheadingAfterDef : this.rules.block.lheading).exec(e4);
      if (n4) {
        let r4 = n4[1].trim();
        return !this.options.pedantic && r4.includes(`
`) && (r4 = r4.replace(this.rules.other.setextContinuationIndent, `
`)), { type: "heading", raw: H2(n4[0], `
`), depth: n4[2].charAt(0) === "=" ? 1 : 2, text: r4, tokens: this.lexer.inline(r4) };
      }
    }
    paragraph(e4) {
      let t4 = this.rules.block.paragraph.exec(e4);
      if (t4) {
        let n4 = t4[1].charAt(t4[1].length - 1) === `
` ? t4[1].slice(0, -1) : t4[1], r4 = n4.indexOf(`
`) === -1 && n4.charCodeAt(0) > 32 ? n4 : n4.replace(this.rules.other.leadingSpaceTabGlobal, "");
        return { type: "paragraph", raw: t4[0], text: r4, tokens: this.lexer.inline(r4) };
      }
    }
    text(e4) {
      let t4 = this.rules.block.text.exec(e4);
      if (t4) {
        let n4 = t4[0], r4 = t4[0], s3 = this.rules.other.textIndentedContinuation.exec(e4.slice(n4.length));
        return s3 && (n4 += s3[0], r4 += s3[0].replace(this.rules.other.codeRemoveIndent, "")), { type: "text", raw: n4, text: r4, tokens: this.lexer.inline(r4) };
      }
    }
    escape(e4) {
      if (e4.charCodeAt(0) !== 92) return;
      let t4 = this.rules.inline.escape.exec(e4);
      if (t4) return { type: "escape", raw: t4[0], text: t4[1] };
    }
    tag(e4) {
      if (e4.charCodeAt(0) !== 60) return;
      let t4 = this.rules.inline.tag.exec(e4);
      if (t4) return !this.lexer.state.inLink && this.rules.other.startATag.test(t4[0]) ? this.lexer.state.inLink = true : this.lexer.state.inLink && this.rules.other.endATag.test(t4[0]) && (this.lexer.state.inLink = false), !this.lexer.state.inRawBlock && this.rules.other.startPreScriptTag.test(t4[0]) ? this.lexer.state.inRawBlock = true : this.lexer.state.inRawBlock && this.rules.other.endPreScriptTag.test(t4[0]) && (this.lexer.state.inRawBlock = false), { type: "html", raw: t4[0], inLink: this.lexer.state.inLink, inRawBlock: this.lexer.state.inRawBlock, block: false, text: t4[0] };
    }
    link(e4) {
      if (this.lexer.state.linkParenPossible === false) return;
      let t4 = e4.charCodeAt(0);
      if (t4 !== 91 && t4 !== 33) return;
      let n4 = this.rules.inline.link.exec(e4);
      if (n4) {
        let r4 = n4[0].charAt(0) === "!" ? 2 : 1;
        if (!this.options.pedantic && Ot(e4, n4[1], r4, this.rules)) return;
        let s3 = n4[2].trim();
        if (!this.options.pedantic && this.rules.other.startAngleBracket.test(s3)) {
          if (!this.rules.other.endAngleBracket.test(s3)) return;
          let c3 = H2(s3.slice(0, -1), "\\");
          if ((s3.length - c3.length) % 2 === 0) return;
        } else {
          let c3 = Ne(n4[2], "()");
          if (c3 === -2) return;
          if (c3 > -1) {
            let u3 = (n4[0].charAt(0) === "!" ? 5 : 4) + n4[1].length + c3;
            n4[2] = n4[2].substring(0, c3), n4[0] = n4[0].substring(0, u3).trim(), n4[3] = "";
          }
        }
        let i3 = H2(n4[0].slice(0, -1), "\\");
        if ((n4[0].length - i3.length) % 2 === 0) return;
        let o4 = n4[2], l3 = "";
        if (this.options.pedantic) {
          let c3 = this.rules.other.pedanticHrefTitle.exec(o4);
          c3 && (o4 = c3[1], l3 = c3[3]);
        } else l3 = n4[3] ? n4[3].slice(1, -1) : "";
        return this.options.pedantic && (o4 = o4.trim()), this.rules.other.startAngleBracket.test(o4) && (this.options.pedantic && !this.rules.other.endAngleBracket.test(s3) ? o4 = o4.slice(1) : o4 = o4.slice(1, -1)), bt(n4, { href: o4 && o4.replace(this.rules.inline.anyPunctuation, "$1"), title: l3 && l3.replace(this.rules.inline.anyPunctuation, "$1") }, n4[0], this.lexer, this.rules);
      }
    }
    reflink(e4, t4) {
      let n4 = e4.charCodeAt(0);
      if (n4 !== 91 && n4 !== 33) return;
      let r4;
      if ((r4 = this.rules.inline.reflink.exec(e4)) || (r4 = this.rules.inline.nolink.exec(e4))) {
        let s3 = r4[0].charAt(0) === "!" ? 2 : 1;
        if (!this.options.pedantic && Ot(e4, r4[1], s3, this.rules)) return;
        let i3 = t4[ae2(r4[2] || r4[1], this.options.pedantic)];
        if (!i3) {
          let o4 = r4[0].charAt(0);
          return { type: "text", raw: o4, text: o4 };
        }
        return bt(r4, i3, r4[0], this.lexer, this.rules);
      }
    }
    emStrong(e4, t4, n4 = "") {
      let r4 = this.rules.inline.emStrongLDelim.exec(e4);
      if (!r4 || !r4[1] && !r4[2] && !r4[3] && !r4[4]) return;
      let s3 = r4[0][0], i3 = n4 === s3, o4 = t4.length - e4.length, l3 = o4;
      for (; !this.options.pedantic && l3 > 0 && t4[l3 - 1] === s3; ) l3--;
      let c3 = [...t4.slice(Math.max(0, l3 - 2), l3)].at(-1) ?? "", p4 = c3 === "*" || c3 === "_" || this.rules.inline.punctuation.test(c3);
      l3 < o4 && (n4 = c3);
      let u3 = l3 < o4 ? p4 : n4 === "*" || n4 === "_" || this.rules.inline.punctuation.test(n4);
      if (r4[4] && this.rules.other.unicodeAlphaNumeric.test(n4)) return;
      let x2 = r4[1] || r4[3] || "";
      if (!x2 || !n4 || u3) {
        let b2 = [...r4[0]].length - 1, f3, k2, h4 = b2, R2 = 0, d3 = 0, m3 = 0, w2 = 0, T2 = s3 === "*" ? "_" : "*", z2 = o4 - l3 + b2, M2 = !this.options.pedantic && !!c3.trim() && (!!x2 || s3 === "*" && !p4);
        if (s3 !== "*" && s3 !== "_") return;
        let A2 = s3 === "*" ? this.rules.inline.emStrongRDelimAst : this.rules.inline.emStrongRDelimUnd, $3 = Re(this, t4, s3), q3 = t4.length - e4.length + b2;
        if ($3 < q3) return;
        t4 = t4.slice(-1 * e4.length + b2);
        let le2 = $3 - q3;
        for (A2.lastIndex = 0; (r4 = A2.exec(t4)) !== null && !(r4.index > le2); ) {
          if (f3 = r4[1] || r4[2] || r4[3] || r4[4] || r4[5] || r4[6], !f3) continue;
          k2 = [...f3].length;
          let G3 = k2 > h4 - b2, C2 = k2 <= d3 && !!((m3 + k2) % 3 || !(m3 % 3 || k2 % 3));
          if (C2) {
            for (; w2 < r4.index && t4[w2] !== T2; ) w2++;
            C2 = w2 >= r4.index;
          }
          if (r4[3] || r4[4]) {
            h4 += k2;
            continue;
          } else if ((r4[5] || r4[6] || M2 && G3) && z2 % 3 && !((z2 + k2) % 3)) {
            if (i3 && (r4[5] || r4[6])) break;
            C2 ? (R2 -= k2, d3 -= k2) : (R2 += k2, !this.options.pedantic && (r4[5] || r4[6]) && (d3 += k2, m3 = k2));
            continue;
          }
          if (C2 && h4 <= k2) break;
          if (h4 -= k2, G3 && (d3 = 0), h4 > 0) continue;
          k2 = Math.min(k2, k2 + h4 + R2);
          let D2 = [...r4[0]][0].length, Q3 = e4.slice(0, b2 + r4.index + D2 + k2);
          if (Math.min(b2, k2) % 2) {
            let K3 = Q3.slice(1, -1);
            return { type: "em", raw: Q3, text: K3, tokens: this.lexer.inlineTokens(K3) };
          }
          let U3 = Q3.slice(2, -2);
          return { type: "strong", raw: Q3, text: U3, tokens: this.lexer.inlineTokens(U3) };
        }
      }
    }
    codespan(e4) {
      if (e4.charCodeAt(0) !== 96) return;
      let t4 = this.rules.inline.code.exec(e4);
      if (t4) {
        let n4 = t4[2].replace(this.rules.other.newLineCharGlobal, " "), r4 = this.rules.other.nonSpaceChar.test(n4), s3 = this.rules.other.startingSpaceChar.test(n4) && this.rules.other.endingSpaceChar.test(n4);
        return r4 && s3 && (n4 = n4.substring(1, n4.length - 1)), { type: "codespan", raw: t4[0], text: n4 };
      }
    }
    br(e4) {
      let t4 = e4.charCodeAt(0);
      if (t4 !== 32 && t4 !== 92 && t4 !== 10) return;
      let n4 = this.rules.inline.br.exec(e4);
      if (n4) return { type: "br", raw: n4[0] };
    }
    del(e4, t4, n4 = "") {
      if (e4.charCodeAt(0) !== 126) return;
      let r4 = this.rules.inline.delLDelim.exec(e4);
      if (!r4) return;
      if (!(r4[1] || "") || !n4 || this.rules.inline.punctuation.test(n4)) {
        let i3 = [...r4[0]].length - 1, o4, l3, c3 = i3, p4 = this.rules.inline.delRDelim, u3 = Oe(this, t4), x2 = t4.length - e4.length + i3;
        if (u3 < x2) return;
        t4 = t4.slice(-1 * e4.length + i3);
        let b2 = u3 - x2;
        for (p4.lastIndex = 0; (r4 = p4.exec(t4)) !== null && !(r4.index > b2); ) {
          if (o4 = r4[1] || r4[2] || r4[3] || r4[4] || r4[5] || r4[6], !o4 || (l3 = [...o4].length, l3 !== i3)) continue;
          if (r4[3] || r4[4]) {
            c3 += l3;
            continue;
          }
          if (c3 -= l3, c3 > 0) continue;
          l3 = Math.min(l3, l3 + c3);
          let f3 = [...r4[0]][0].length, k2 = e4.slice(0, i3 + r4.index + f3 + l3), h4 = k2.slice(i3, -i3);
          return { type: "del", raw: k2, text: h4, tokens: this.lexer.inlineTokens(h4) };
        }
      }
    }
    autolink(e4) {
      if (e4.charCodeAt(0) !== 60) return;
      let t4 = this.rules.inline.autolink.exec(e4);
      if (t4) {
        let n4, r4;
        return t4[2] === "@" ? (n4 = t4[1], r4 = "mailto:" + n4) : (n4 = t4[1], r4 = n4), { type: "link", raw: t4[0], text: n4, href: r4, autolink: true, tokens: [{ type: "text", raw: n4, text: n4 }] };
      }
    }
    url(e4) {
      let t4;
      if (t4 = this.rules.inline.url.exec(e4)) {
        let n4, r4;
        if (t4[2] === "@") n4 = t4[0], r4 = "mailto:" + n4;
        else {
          let s3;
          do
            s3 = t4[0], t4[0] = this.rules.inline._backpedal.exec(t4[0])?.[0] ?? "";
          while (s3 !== t4[0]);
          n4 = t4[0], t4[1] === "www." ? r4 = "http://" + t4[0] : r4 = t4[0];
        }
        return { type: "link", raw: t4[0], text: n4, href: r4, autolink: true, tokens: [{ type: "text", raw: n4, text: n4 }] };
      }
    }
    inlineText(e4) {
      return ve(e4, this.rules.inline.text, this.lexer.state.inRawBlock);
    }
  };
  function ve(a5, e4, t4) {
    let n4 = e4.exec(a5);
    if (n4) return { type: "text", raw: n4[0], text: t4 ? n4[0] : ft(n4[0]), escaped: t4 };
  }
  var _2 = class a3 {
    tokens;
    options;
    state;
    inlineQueue;
    tokenizer;
    constructor(e4) {
      this.tokens = [], this.tokens.links = /* @__PURE__ */ Object.create(null), this.options = e4 || E2, this.options.tokenizer = this.options.tokenizer || new L2(), this.tokenizer = this.options.tokenizer, this.tokenizer.options = this.options, this.tokenizer.lexer = this, this.inlineQueue = [], this.state = { inLink: false, inRawBlock: false, linkEmitted: false, linkParenPossible: true, top: true, inBlockquote: false };
      let t4 = { other: O2, block: ge2.normal, inline: ie2.normal };
      this.options.pedantic ? (t4.block = ge2.pedantic, t4.inline = ie2.pedantic) : this.options.gfm && (t4.block = ge2.gfm, this.options.breaks ? t4.inline = ie2.breaks : t4.inline = ie2.gfm), this.tokenizer.rules = t4;
    }
    static get rules() {
      return { block: ge2, inline: ie2 };
    }
    static lex(e4, t4) {
      return new a3(t4).lex(e4);
    }
    static lexInline(e4, t4) {
      let n4 = new a3(t4);
      return e4.includes("\r") && (e4 = e4.replace(O2.carriageReturn, `
`)), n4.inlineTokens(e4);
    }
    lex(e4) {
      e4 = e4.replace(O2.carriageReturn, `
`), this.blockTokens(e4, this.tokens);
      for (let t4 = 0; t4 < this.inlineQueue.length; t4++) {
        let n4 = this.inlineQueue[t4];
        this.state.inRawBlock = false, this.inlineTokens(n4.src, n4.tokens);
      }
      return this.inlineQueue = [], this.tokens;
    }
    blockTokens(e4, t4 = [], n4 = false) {
      this.tokenizer.lexer = this;
      let r4 = this.state.lastToken;
      this.options.pedantic && (e4 = e4.replace(O2.tabCharGlobal, "    ").replace(O2.spaceLine, ""));
      let s3 = 1 / 0, i3, o4 = this.options.gfm && !this.options.pedantic && this.tokenizer.paragraph === L2.prototype.paragraph;
      for (; e4; ) {
        if (e4.length < s3) s3 = e4.length;
        else {
          this.#r(e4.charCodeAt(0));
          break;
        }
        this.state.lastToken = t4.at(-1);
        let l3;
        if (this.options.extensions?.block?.some((p4) => (l3 = p4.call({ lexer: this }, e4, t4)) ? (e4 = e4.substring(l3.raw.length), t4.push(l3), true) : false)) continue;
        if (l3 = this.tokenizer.space(e4)) {
          e4 = e4.substring(l3.raw.length);
          let p4 = t4.at(-1);
          l3.raw.length === 1 && p4 !== void 0 ? p4.raw += `
` : t4.push(l3);
          continue;
        }
        if (l3 = this.tokenizer.code(e4)) {
          e4 = e4.substring(l3.raw.length);
          let p4 = t4.at(-1);
          p4?.type === "paragraph" || p4?.type === "text" ? (p4.raw += (p4.raw.endsWith(`
`) ? "" : `
`) + l3.raw, p4.text += `
` + l3.text, this.inlineQueue.at(-1).src = p4.text) : t4.push(l3);
          continue;
        }
        if (l3 = this.tokenizer.fences(e4)) {
          e4 = e4.substring(l3.raw.length), t4.push(l3);
          continue;
        }
        if (l3 = this.tokenizer.heading(e4)) {
          e4 = e4.substring(l3.raw.length), t4.push(l3);
          continue;
        }
        if (l3 = this.tokenizer.hr(e4)) {
          e4 = e4.substring(l3.raw.length), t4.push(l3);
          continue;
        }
        if (l3 = this.tokenizer.blockquote(e4)) {
          e4 = e4.substring(l3.raw.length), t4.push(l3);
          continue;
        }
        if (l3 = this.tokenizer.list(e4)) {
          e4 = e4.substring(l3.raw.length), t4.push(l3);
          continue;
        }
        if (l3 = this.tokenizer.html(e4)) {
          e4 = e4.substring(l3.raw.length), t4.push(l3);
          continue;
        }
        if (l3 = this.tokenizer.def(e4)) {
          e4 = e4.substring(l3.raw.length);
          let p4 = t4.at(-1);
          p4?.type === "paragraph" || p4?.type === "text" ? (p4.raw += (p4.raw.endsWith(`
`) ? "" : `
`) + l3.raw, p4.text += `
` + l3.raw, this.inlineQueue.at(-1).src = p4.text) : (this.tokens.links[l3.tag] || (this.tokens.links[l3.tag] = { href: l3.href, title: l3.title }), t4.push(l3));
          continue;
        }
        if (l3 = this.tokenizer.table(e4)) {
          e4 = e4.substring(l3.raw.length), t4.push(l3);
          continue;
        }
        if (l3 = this.tokenizer.lheading(e4)) {
          e4 = e4.substring(l3.raw.length), t4.push(l3);
          continue;
        }
        let c3 = e4;
        if (this.options.extensions?.startBlock) {
          let p4 = 1 / 0, u3 = e4.slice(1), x2;
          this.options.extensions.startBlock.forEach((b2) => {
            x2 = b2.call({ lexer: this }, u3), typeof x2 == "number" && x2 >= 0 && (p4 = Math.min(p4, x2));
          }), p4 < 1 / 0 && p4 >= 0 && (c3 = e4.substring(0, p4 + 1));
        }
        if (this.state.top && (l3 = this.tokenizer.paragraph(c3))) {
          let p4 = t4.at(-1);
          (n4 || p4 === i3 && o4) && p4?.type === "paragraph" ? (p4.raw += (p4.raw.endsWith(`
`) ? "" : `
`) + l3.raw, p4.text += `
` + l3.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = p4.text, i3 = p4) : (t4.push(l3), i3 = l3), n4 = c3.length !== e4.length, e4 = e4.substring(l3.raw.length);
          continue;
        }
        if (l3 = this.tokenizer.text(e4)) {
          e4 = e4.substring(l3.raw.length);
          let p4 = t4.at(-1);
          p4?.type === "text" ? (p4.raw += (p4.raw.endsWith(`
`) ? "" : `
`) + l3.raw, p4.text += `
` + l3.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = p4.text) : t4.push(l3);
          continue;
        }
        if (e4) {
          this.#r(e4.charCodeAt(0));
          break;
        }
      }
      return this.state.top = true, this.state.lastToken = r4, t4;
    }
    inline(e4, t4 = []) {
      return this.inlineQueue.push({ src: e4, tokens: t4 }), t4;
    }
    #e(e4) {
      if (!e4.includes("[")) return false;
      let t4 = this.tokenizer.rules.inline.link;
      for (let n4 of e4.matchAll(this.tokenizer.rules.inline.blockSkip)) if (t4.test(n4[0]) && e4.charAt(n4.index - 1) !== "!") return true;
      for (let n4 of e4.matchAll(this.tokenizer.rules.inline.reflinkSearch)) {
        let r4 = n4[0], s3 = r4.lastIndexOf("[");
        if (!(r4.charAt(0) === "!" || !Object.hasOwn(this.tokens.links, ae2(r4.slice(s3 + 1, -1), this.options.pedantic))) && !(s3 > 1 && this.#e(r4.slice(1, s3 - 1)))) return true;
      }
      return false;
    }
    inlineTokens(e4, t4 = []) {
      this.tokenizer.lexer = this;
      let n4 = this.state.linkParenPossible;
      this.state.linkParenPossible = e4.includes(")");
      try {
        return this.#t(e4, t4);
      } finally {
        this.state.linkParenPossible = n4;
      }
    }
    #t(e4, t4) {
      let n4 = e4.includes("*") || e4.includes("_") || e4.includes("~"), r4 = n4 || this.options.hooks?.emStrongMask || this.tokenizer.emStrong !== L2.prototype.emStrong || this.tokenizer.del !== L2.prototype.del ? this.#i(e4) : e4;
      if (!n4) return this.#n(e4, r4, t4);
      kt(this.tokenizer, r4);
      try {
        return this.#n(e4, r4, t4);
      } finally {
        xt(this.tokenizer);
      }
    }
    #n(e4, t4, n4) {
      let r4 = this.tokenizer.url === L2.prototype.url && this.tokenizer.inlineText === L2.prototype.inlineText && ht(this.tokenizer.rules.inline), s3 = e4.length, i3 = r4 && e4.includes("@") ? e4.matchAll(r4.bare) : void 0, o4 = i3?.next().value, l3 = false, c3 = "", p4 = 1 / 0;
      for (; e4; ) {
        if (e4.length < p4) p4 = e4.length;
        else {
          this.#r(e4.charCodeAt(0));
          break;
        }
        l3 || (c3 = ""), l3 = false;
        let u3;
        if (this.options.extensions?.inline?.some((h4) => (u3 = h4.call({ lexer: this }, e4, n4)) ? (e4 = e4.substring(u3.raw.length), n4.push(u3), true) : false)) continue;
        if (u3 = this.tokenizer.escape(e4)) {
          e4 = e4.substring(u3.raw.length), n4.push(u3);
          continue;
        }
        if (u3 = this.tokenizer.tag(e4)) {
          e4 = e4.substring(u3.raw.length), n4.push(u3);
          continue;
        }
        if (u3 = this.tokenizer.link(e4)) {
          e4 = e4.substring(u3.raw.length), n4.push(u3);
          continue;
        }
        if (u3 = this.tokenizer.reflink(e4, this.tokens.links)) {
          e4 = e4.substring(u3.raw.length);
          let h4 = n4.at(-1);
          u3.type === "text" && h4?.type === "text" ? (h4.raw += u3.raw, h4.text += u3.text) : n4.push(u3);
          continue;
        }
        let x2 = e4[0];
        if (x2 === "*" || x2 === "_") {
          let h4 = t4.length - e4.length;
          if (Re(this.tokenizer, t4, x2) <= h4) {
            let d3 = 1;
            for (; d3 < e4.length && e4.charCodeAt(d3) === x2.charCodeAt(0); ) d3++;
            let m3 = e4.substring(0, d3), w2 = n4.at(-1);
            w2?.type === "text" && !!w2.escaped === this.state.inRawBlock ? (w2.raw += m3, w2.text += m3) : n4.push({ type: "text", raw: m3, text: m3, escaped: this.state.inRawBlock }), e4 = e4.substring(d3), c3 = x2, l3 = true;
            continue;
          }
        } else if (x2 === "~") {
          let h4 = t4.length - e4.length;
          if (Oe(this.tokenizer, t4) <= h4) {
            let d3 = 1;
            for (; d3 < e4.length && e4.charCodeAt(d3) === 126; ) d3++;
            let m3 = e4.substring(0, d3), w2 = n4.at(-1);
            w2?.type === "text" && !!w2.escaped === this.state.inRawBlock ? (w2.raw += m3, w2.text += m3) : n4.push({ type: "text", raw: m3, text: m3, escaped: this.state.inRawBlock }), e4 = e4.substring(d3), c3 = x2, l3 = true;
            continue;
          }
        }
        if (u3 = this.tokenizer.emStrong(e4, t4, c3)) {
          e4 = e4.substring(u3.raw.length), n4.push(u3);
          continue;
        }
        if (u3 = this.tokenizer.codespan(e4)) {
          e4 = e4.substring(u3.raw.length), n4.push(u3);
          continue;
        }
        if (u3 = this.tokenizer.br(e4)) {
          e4 = e4.substring(u3.raw.length), n4.push(u3);
          continue;
        }
        if (u3 = this.tokenizer.del(e4, t4, c3)) {
          e4 = e4.substring(u3.raw.length), n4.push(u3);
          continue;
        }
        if (u3 = this.tokenizer.autolink(e4)) {
          e4 = e4.substring(u3.raw.length), n4.push(u3);
          continue;
        }
        let b2 = 1 / 0, f3 = 1 / 0;
        if (i3 && !this.state.inLink) {
          let h4 = s3 - e4.length;
          for (; o4 && o4.index + o4[0].length <= h4; ) o4 = i3.next().value;
          o4 && (b2 = o4.index + o4[1].length - h4, f3 = o4.index + o4[0].length - h4);
        }
        if (!this.state.inLink && (!r4 || b2 <= 0 || r4.urlStart.test(e4)) && (u3 = this.tokenizer.url(e4))) {
          e4 = e4.substring(u3.raw.length), n4.push(u3);
          continue;
        }
        let k2 = e4;
        if (this.options.extensions?.startInline) {
          let h4 = 1 / 0, R2 = e4.slice(1), d3;
          this.options.extensions.startInline.forEach((m3) => {
            d3 = m3.call({ lexer: this }, R2), typeof d3 == "number" && d3 >= 0 && (h4 = Math.min(h4, d3));
          }), h4 < 1 / 0 && h4 >= 0 && (k2 = e4.substring(0, h4 + 1));
        }
        if (b2 > 0 && f3 < k2.length && (k2 = k2.slice(0, b2)), u3 = r4 ? ve(k2, r4.text, this.state.inRawBlock) : this.tokenizer.inlineText(k2), u3) {
          if (e4 = e4.substring(u3.raw.length), u3.raw.slice(-1) !== "_") {
            let R2 = u3.raw, d3 = R2.charCodeAt(R2.length - 1);
            c3 = d3 >= 56320 && d3 <= 57343 && R2.length >= 2 && R2.charCodeAt(R2.length - 2) >= 55296 && R2.charCodeAt(R2.length - 2) <= 56319 ? R2.slice(-2) : R2.slice(-1);
          }
          l3 = true;
          let h4 = n4.at(-1);
          h4?.type === "text" ? (h4.raw += u3.raw, h4.text += u3.text) : n4.push(u3);
          continue;
        }
        if (e4) {
          this.#r(e4.charCodeAt(0));
          break;
        }
      }
      return n4;
    }
    #s(e4, t4) {
      let { blockSkip: n4, tag: r4, autolink: s3 } = this.tokenizer.rules.inline, i3 = "", o4 = 0, l3, c3 = t4.lastIndexOf(">"), p4;
      for (n4.lastIndex = 0; l3 = n4.exec(e4); ) {
        let u3 = l3.index + (l3[2] ? l3[2].length : 0), x2 = l3.index + l3[0].length;
        if (e4.charAt(u3) === "<") {
          if (l3[0] === "<" && (p4 ??= [t4.lastIndexOf("-->"), t4.lastIndexOf("?>"), t4.lastIndexOf("]]>")]), u3 > c3 || p4 && l3[0] === "<" && (t4.startsWith("<!--", u3) && p4[0] < u3 || t4.startsWith("<?", u3) && p4[1] < u3 || t4.startsWith("<![CDATA[", u3) && p4[2] < u3)) {
            n4.lastIndex = u3 + 1;
            continue;
          }
          let b2 = t4.slice(u3), f3 = r4.exec(b2) || s3.exec(b2);
          if (!f3) {
            n4.lastIndex = u3 + 1;
            continue;
          }
          x2 = u3 + f3[0].length, n4.lastIndex = x2;
        }
        i3 += e4.slice(o4, u3) + "[" + "a".repeat(x2 - u3 - 2) + "]", o4 = x2;
      }
      return i3 + e4.slice(o4);
    }
    #i(e4) {
      let t4 = e4;
      if (this.tokens.links && e4.includes("[")) {
        let n4 = this.tokenizer.rules.inline.reflinkSearch, r4 = (s3) => {
          let i3 = s3.lastIndexOf("[");
          if (!Object.hasOwn(this.tokens.links, ae2(s3.slice(i3 + 1, -1), this.options.pedantic))) return s3;
          if (i3 > 1 && s3.charAt(0) !== "!") {
            let o4 = s3.slice(1, i3 - 1);
            if (this.#e(o4)) return "[" + o4.replace(n4, r4) + "][" + "a".repeat(s3.length - i3 - 2) + "]";
          }
          return "[" + "a".repeat(s3.length - 2) + "]";
        };
        t4 = t4.replace(n4, r4);
      }
      return t4 = t4.replace(this.tokenizer.rules.inline.anyPunctuationOutsideCode, (n4, r4, s3) => s3 ? "+".repeat(n4.length) : r4 ? r4 + n4.slice(r4.length, -r4.length).replaceAll("`", "+") + r4 : n4), t4 = this.#s(t4, e4), t4 = this.options.hooks?.emStrongMask?.call({ lexer: this }, t4) ?? t4, t4;
    }
    #r(e4) {
      let t4 = "Infinite loop on byte: " + e4;
      if (this.options.silent) console.error(t4);
      else throw new Error(t4);
    }
  };
  function We(a5, e4 = false) {
    let t4;
    for (let n4 = 0; n4 < a5.length; n4++) {
      let r4 = a5[n4], s3 = r4;
      if (r4.type === "codespan" || r4.type === "escape" || e4 && r4.type === "text") {
        let i3 = S2(r4.text, true);
        i3 !== r4.text && (s3 = { ...r4, text: i3 });
      } else if (r4.type === "link" && r4.autolink) {
        let i3 = S2(r4.text, true), o4 = r4.tokens, l3 = o4 && (o4.length === 1 && o4[0].type === "text" && o4[0].text === r4.text ? i3 !== r4.text ? [{ ...o4[0], text: i3 }] : o4 : We(o4, true));
        (i3 !== r4.text || l3 !== o4) && (s3 = l3 !== o4 ? { ...r4, text: i3, tokens: l3 } : { ...r4, text: i3 });
      } else if ("tokens" in r4 && r4.tokens) {
        let i3 = We(r4.tokens, e4);
        i3 !== r4.tokens && (s3 = { ...r4, tokens: i3 });
      }
      s3 !== r4 ? (t4 || (t4 = a5.slice(0, n4)), t4.push(s3)) : t4 && t4.push(r4);
    }
    return t4 || a5;
  }
  var j2 = class {
    options;
    parser;
    constructor(e4) {
      this.options = e4 || E2;
    }
    space(e4) {
      return "";
    }
    code({ text: e4, lang: t4, escaped: n4 }) {
      let r4 = (t4 || "").trim().match(O2.notSpaceStart)?.[0], s3 = e4 ? e4.replace(O2.endingNewline, "") + `
` : "";
      return r4 ? '<pre><code class="language-' + S2(r4) + '">' + (n4 ? s3 : S2(s3, true)) + `</code></pre>
` : "<pre><code>" + (n4 ? s3 : S2(s3, true)) + `</code></pre>
`;
    }
    blockquote({ tokens: e4 }) {
      return `<blockquote>
${this.parser.parse(e4)}</blockquote>
`;
    }
    html({ text: e4 }) {
      return e4;
    }
    def(e4) {
      return "";
    }
    heading({ tokens: e4, depth: t4 }) {
      return `<h${t4}>${this.parser.parseInline(e4)}</h${t4}>
`;
    }
    hr(e4) {
      return `<hr>
`;
    }
    list(e4) {
      let t4 = e4.ordered, n4 = e4.start, r4 = "";
      for (let o4 = 0; o4 < e4.items.length; o4++) {
        let l3 = e4.items[o4];
        r4 += this.listitem(l3);
      }
      let s3 = t4 ? "ol" : "ul", i3 = t4 && n4 !== 1 ? ' start="' + n4 + '"' : "";
      return "<" + s3 + i3 + `>
` + r4 + "</" + s3 + `>
`;
    }
    listitem(e4) {
      return `<li>${this.parser.parse(e4.tokens)}</li>
`;
    }
    checkbox({ checked: e4 }) {
      return "<input " + (e4 ? 'checked="" ' : "") + 'disabled="" type="checkbox"> ';
    }
    paragraph({ tokens: e4 }) {
      return `<p>${this.parser.parseInline(e4)}</p>
`;
    }
    table(e4) {
      let t4 = "", n4 = "";
      for (let s3 = 0; s3 < e4.header.length; s3++) n4 += this.tablecell(e4.header[s3]);
      t4 += this.tablerow({ text: n4 });
      let r4 = "";
      for (let s3 = 0; s3 < e4.rows.length; s3++) {
        let i3 = e4.rows[s3];
        n4 = "";
        for (let o4 = 0; o4 < i3.length; o4++) n4 += this.tablecell(i3[o4]);
        r4 += this.tablerow({ text: n4 });
      }
      return r4 && (r4 = `<tbody>${r4}</tbody>`), `<table>
<thead>
` + t4 + `</thead>
` + r4 + `</table>
`;
    }
    tablerow({ text: e4 }) {
      return `<tr>
${e4}</tr>
`;
    }
    tablecell(e4) {
      let t4 = this.parser.parseInline(e4.tokens), n4 = e4.header ? "th" : "td";
      return (e4.align ? `<${n4} align="${e4.align}">` : `<${n4}>`) + t4 + `</${n4}>
`;
    }
    strong({ tokens: e4 }) {
      return `<strong>${this.parser.parseInline(e4)}</strong>`;
    }
    em({ tokens: e4 }) {
      return `<em>${this.parser.parseInline(e4)}</em>`;
    }
    codespan({ text: e4 }) {
      return `<code>${S2(e4, true)}</code>`;
    }
    br(e4) {
      return "<br>";
    }
    del({ tokens: e4 }) {
      return `<del>${this.parser.parseInline(e4)}</del>`;
    }
    link({ href: e4, title: t4, text: n4, tokens: r4, autolink: s3 }) {
      let i3 = s3 ? S2(n4, true) : this.parser.parseInline(r4), o4 = He(e4);
      if (o4 === null) return i3;
      e4 = S2(o4, s3);
      let l3 = '<a href="' + e4 + '"';
      return t4 && (l3 += ' title="' + S2(t4) + '"'), l3 += ">" + i3 + "</a>", l3;
    }
    image({ href: e4, title: t4, text: n4, tokens: r4 }) {
      r4 && (n4 = this.parser.parseInline(We(r4), this.parser.textRenderer));
      let s3 = He(e4);
      if (s3 === null) return S2(n4);
      e4 = s3;
      let i3 = `<img src="${S2(e4)}" alt="${S2(n4)}"`;
      return t4 && (i3 += ` title="${S2(t4)}"`), i3 += ">", i3;
    }
    text(e4) {
      return "tokens" in e4 && e4.tokens ? this.parser.parseInline(e4.tokens) : "escaped" in e4 && e4.escaped ? e4.text : S2(e4.text);
    }
  };
  var F2 = class {
    parser;
    strong({ text: e4, tokens: t4 }) {
      return t4 ? this.parser.parseInline(t4, this) : e4;
    }
    em({ text: e4, tokens: t4 }) {
      return t4 ? this.parser.parseInline(t4, this) : e4;
    }
    codespan({ text: e4 }) {
      return e4;
    }
    del({ text: e4, tokens: t4 }) {
      return t4 ? this.parser.parseInline(t4, this) : e4;
    }
    html({ text: e4 }) {
      return e4;
    }
    text({ text: e4 }) {
      return e4;
    }
    link({ text: e4, tokens: t4 }) {
      return t4 ? this.parser.parseInline(t4, this) : e4;
    }
    image({ text: e4, tokens: t4 }) {
      return t4 ? this.parser.parseInline(t4, this) : e4;
    }
    br() {
      return `
`;
    }
    checkbox({ raw: e4 }) {
      return e4;
    }
  };
  var I2 = class a4 {
    options;
    renderer;
    textRenderer;
    constructor(e4) {
      this.options = e4 || E2, this.options.renderer = this.options.renderer || new j2(), this.renderer = this.options.renderer, this.renderer.options = this.options, this.renderer.parser = this, this.textRenderer = new F2(), this.textRenderer.parser = this;
    }
    static parse(e4, t4) {
      return new a4(t4).parse(e4);
    }
    static parseInline(e4, t4) {
      return new a4(t4).parseInline(e4);
    }
    parse(e4) {
      this.renderer.parser = this;
      let t4 = "";
      for (let n4 = 0; n4 < e4.length; n4++) {
        let r4 = e4[n4], s3 = this.options.extensions?.renderers;
        if (s3 && Object.hasOwn(s3, r4.type) && s3[r4.type]) {
          let o4 = r4, l3 = s3[o4.type].call({ parser: this }, o4);
          if (l3 !== false || !["space", "hr", "heading", "code", "table", "blockquote", "list", "checkbox", "html", "def", "paragraph", "text"].includes(o4.type)) {
            t4 += l3 === false ? "" : l3 ?? "";
            continue;
          }
        }
        let i3 = r4;
        switch (i3.type) {
          case "space": {
            t4 += this.renderer.space(i3);
            break;
          }
          case "hr": {
            t4 += this.renderer.hr(i3);
            break;
          }
          case "heading": {
            t4 += this.renderer.heading(i3);
            break;
          }
          case "code": {
            t4 += this.renderer.code(i3);
            break;
          }
          case "table": {
            t4 += this.renderer.table(i3);
            break;
          }
          case "blockquote": {
            t4 += this.renderer.blockquote(i3);
            break;
          }
          case "list": {
            t4 += this.renderer.list(i3);
            break;
          }
          case "checkbox": {
            t4 += this.renderer.checkbox(i3);
            break;
          }
          case "html": {
            t4 += this.renderer.html(i3);
            break;
          }
          case "def": {
            t4 += this.renderer.def(i3);
            break;
          }
          case "paragraph": {
            t4 += this.renderer.paragraph(i3);
            break;
          }
          case "text": {
            t4 += this.renderer.text(i3);
            break;
          }
          default: {
            let o4 = 'Token with "' + i3.type + '" type was not found.';
            if (this.options.silent) return console.error(o4), "";
            throw new Error(o4);
          }
        }
      }
      return t4;
    }
    parseInline(e4, t4 = this.renderer) {
      t4.parser = this;
      let n4 = "";
      for (let r4 = 0; r4 < e4.length; r4++) {
        let s3 = e4[r4], i3 = this.options.extensions?.renderers;
        if (i3 && Object.hasOwn(i3, s3.type) && i3[s3.type]) {
          let l3 = i3[s3.type].call({ parser: this }, s3);
          if (l3 !== false || !["escape", "html", "link", "image", "checkbox", "strong", "em", "codespan", "br", "del", "text"].includes(s3.type)) {
            n4 += l3 === false ? "" : l3 ?? "";
            continue;
          }
        }
        let o4 = s3;
        switch (o4.type) {
          case "escape": {
            n4 += t4.text(o4);
            break;
          }
          case "html": {
            n4 += t4.html(o4);
            break;
          }
          case "link": {
            n4 += t4.link(o4);
            break;
          }
          case "image": {
            n4 += t4.image(o4);
            break;
          }
          case "checkbox": {
            n4 += t4.checkbox(o4);
            break;
          }
          case "strong": {
            n4 += t4.strong(o4);
            break;
          }
          case "em": {
            n4 += t4.em(o4);
            break;
          }
          case "codespan": {
            n4 += t4.codespan(o4);
            break;
          }
          case "br": {
            n4 += t4.br(o4);
            break;
          }
          case "del": {
            n4 += t4.del(o4);
            break;
          }
          case "text": {
            n4 += t4.text(o4);
            break;
          }
          default: {
            let l3 = 'Token with "' + o4.type + '" type was not found.';
            if (this.options.silent) return console.error(l3), "";
            throw new Error(l3);
          }
        }
      }
      return n4;
    }
  };
  var B2 = class {
    options;
    block;
    constructor(e4) {
      this.options = e4 || E2;
    }
    static passThroughHooks = /* @__PURE__ */ new Set(["preprocess", "postprocess", "processAllTokens", "emStrongMask"]);
    static passThroughHooksRespectAsync = /* @__PURE__ */ new Set(["preprocess", "postprocess", "processAllTokens"]);
    preprocess(e4) {
      return e4;
    }
    postprocess(e4) {
      return e4;
    }
    processAllTokens(e4) {
      return e4;
    }
    emStrongMask(e4) {
      return e4;
    }
    provideLexer(e4 = this.block) {
      return e4 ? _2.lex : _2.lexInline;
    }
    provideParser(e4 = this.block) {
      return e4 ? I2.parse : I2.parseInline;
    }
  };
  var In = /* @__PURE__ */ new Set(["options", "parser"]);
  var Cn = /* @__PURE__ */ new Set(["options", "rules", "lexer"]);
  var $n = /* @__PURE__ */ new Set(["options", "block"]);
  function X2(a5, e4) {
    if (Array.isArray(e4)) for (let t4 = 0; t4 < e4.length; t4++) a5.push(e4[t4]);
    else a5.push(e4);
  }
  var fe2 = class {
    #e = 0;
    defaults = ne2();
    options = this.setOptions;
    parse = this.#t(true);
    parseInline = this.#t(false);
    Parser = I2;
    Renderer = j2;
    TextRenderer = F2;
    Lexer = _2;
    Tokenizer = L2;
    Hooks = B2;
    constructor(...e4) {
      this.use(...e4);
    }
    walkTokens(e4, t4) {
      return this.walkTokensWithExtensions(e4, t4, this.defaults.extensions);
    }
    walkTokensWithExtensions(e4, t4, n4) {
      let r4 = [];
      for (let s3 of e4) switch (X2(r4, t4.call(this, s3)), s3.type) {
        case "table": {
          let i3 = s3;
          for (let o4 of i3.header) X2(r4, this.walkTokensWithExtensions(o4.tokens, t4, n4));
          for (let o4 of i3.rows) for (let l3 of o4) X2(r4, this.walkTokensWithExtensions(l3.tokens, t4, n4));
          break;
        }
        case "list": {
          let i3 = s3;
          X2(r4, this.walkTokensWithExtensions(i3.items, t4, n4));
          break;
        }
        default: {
          let i3 = s3, o4 = n4?.childTokens && Object.hasOwn(n4.childTokens, i3.type) ? n4.childTokens[i3.type] : void 0;
          o4 ? o4.forEach((l3) => {
            if (i3[l3]) {
              let c3 = i3[l3].flat(1 / 0);
              X2(r4, this.walkTokensWithExtensions(c3, t4, n4));
            }
          }) : i3.tokens && X2(r4, this.walkTokensWithExtensions(i3.tokens, t4, n4));
        }
      }
      return r4;
    }
    use(...e4) {
      let t4 = this.defaults.extensions || { renderers: /* @__PURE__ */ Object.create(null), childTokens: /* @__PURE__ */ Object.create(null) };
      return e4.forEach((n4) => {
        let r4 = { ...n4 };
        if (r4.async = this.defaults.async || r4.async || false, n4.extensions && (n4.extensions.forEach((s3) => {
          if (!s3.name) throw new Error("extension name required");
          if ("renderer" in s3 && s3.renderer) {
            let i3 = s3.renderer, o4 = t4.renderers[s3.name];
            o4 ? t4.renderers[s3.name] = function(...l3) {
              let c3 = i3.apply(this, l3);
              return c3 === false && (c3 = o4.apply(this, l3)), c3;
            } : t4.renderers[s3.name] = i3;
          }
          if ("tokenizer" in s3 && s3.tokenizer) {
            if (!s3.level || s3.level !== "block" && s3.level !== "inline") throw new Error("extension level must be 'block' or 'inline'");
            let i3 = t4[s3.level];
            i3 ? i3.unshift(s3.tokenizer) : t4[s3.level] = [s3.tokenizer], s3.start && (s3.level === "block" ? t4.startBlock ? t4.startBlock.push(s3.start) : t4.startBlock = [s3.start] : s3.level === "inline" && (t4.startInline ? t4.startInline.push(s3.start) : t4.startInline = [s3.start]));
          }
          "childTokens" in s3 && s3.childTokens && (t4.childTokens[s3.name] = s3.childTokens);
        }), r4.extensions = t4), n4.renderer) {
          let s3 = this.defaults.renderer || new j2(this.defaults);
          for (let i3 in n4.renderer) {
            if (!(i3 in s3) || i3 in Object.prototype) throw new Error(`renderer '${i3}' does not exist`);
            if (In.has(i3)) continue;
            let o4 = i3, l3 = n4.renderer[o4];
            if (l3 === void 0) continue;
            let c3 = s3[o4];
            s3[o4] = (...p4) => {
              let u3 = l3.apply(s3, p4);
              return u3 === false && (u3 = c3.apply(s3, p4)), u3 === false ? "" : u3 ?? "";
            };
          }
          r4.renderer = s3;
        }
        if (n4.tokenizer) {
          let s3 = this.defaults.tokenizer || new L2(this.defaults);
          for (let i3 in n4.tokenizer) {
            if (!(i3 in s3) || i3 in Object.prototype) throw new Error(`tokenizer '${i3}' does not exist`);
            if (Cn.has(i3)) continue;
            let o4 = i3, l3 = n4.tokenizer[o4];
            if (l3 === void 0) continue;
            let c3 = s3[o4];
            s3[o4] = (...p4) => {
              let u3 = l3.apply(s3, p4);
              return u3 === false && (u3 = c3.apply(s3, p4)), u3;
            };
          }
          r4.tokenizer = s3;
        }
        if (n4.hooks) {
          let s3 = this.defaults.hooks || new B2();
          for (let i3 in n4.hooks) {
            if (!(i3 in s3) || i3 in Object.prototype) throw new Error(`hook '${i3}' does not exist`);
            if ($n.has(i3)) continue;
            let o4 = i3, l3 = n4.hooks[o4];
            if (l3 === void 0) continue;
            let c3 = s3[o4];
            if (B2.passThroughHooks.has(i3)) {
              let p4 = B2.passThroughHooksRespectAsync.has(i3);
              s3[o4] = function(u3) {
                let x2 = (this && typeof this == "object" ? "options" in this && this.options ? this : "lexer" in this ? this.lexer?.options?.hooks : void 0 : void 0) ?? s3;
                if (p4 && x2.options.async) return (async () => {
                  let f3 = await l3.call(x2, u3);
                  return c3.call(x2, f3);
                })();
                let b2 = l3.call(x2, u3);
                return c3.call(x2, b2);
              };
            } else s3[o4] = function(...p4) {
              let u3 = this && typeof this == "object" && this.options ? this : s3;
              if (u3.options.async) return (async () => {
                let b2 = await l3.apply(u3, p4);
                return b2 === false && (b2 = await c3.apply(u3, p4)), b2;
              })();
              let x2 = l3.apply(u3, p4);
              return x2 === false && (x2 = c3.apply(u3, p4)), x2;
            };
          }
          r4.hooks = s3;
        }
        if (n4.walkTokens) {
          let s3 = this.defaults.walkTokens, i3 = n4.walkTokens;
          r4.walkTokens = function(o4) {
            let l3 = [];
            return X2(l3, i3.call(this, o4)), s3 && X2(l3, s3.call(this, o4)), l3;
          };
        }
        this.defaults = { ...this.defaults, ...r4 };
      }), this;
    }
    setOptions(e4) {
      return this.defaults = { ...this.defaults, ...e4 }, this;
    }
    lexer(e4, t4) {
      return _2.lex(e4, t4 ?? this.defaults);
    }
    parser(e4, t4) {
      return I2.parse(e4, t4 ?? this.defaults);
    }
    #t(e4) {
      return (n4, r4) => {
        let s3 = { ...r4 }, i3 = { ...this.defaults, ...s3 }, o4 = this.#n(!!i3.silent, !!i3.async);
        if (this.defaults.async === true && s3.async === false) return o4(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));
        if (typeof n4 > "u" || n4 === null) return o4(new Error("marked(): input parameter is undefined or null"));
        if (typeof n4 != "string") return o4(new Error("marked(): input parameter is of type " + Object.prototype.toString.call(n4) + ", string expected"));
        if (i3.hooks && ((i3.async || this.#e || i3.hooks !== this.defaults.hooks) && Object.getPrototypeOf(i3.hooks) === B2.prototype && (i3.hooks = Object.assign(Object.create(B2.prototype), i3.hooks)), i3.hooks.options = i3, i3.hooks.block = e4), i3.async) return (async () => {
          let c3 = i3.hooks ? await i3.hooks.preprocess(n4) : n4, u3 = await (i3.hooks ? await i3.hooks.provideLexer(e4) : e4 ? _2.lex : _2.lexInline)(c3, i3), x2 = i3.hooks ? await i3.hooks.processAllTokens(u3) : u3;
          i3.walkTokens && await Promise.all(this.walkTokensWithExtensions(x2, i3.walkTokens, i3.extensions));
          let f3 = await (i3.hooks ? await i3.hooks.provideParser(e4) : e4 ? I2.parse : I2.parseInline)(x2, i3);
          return i3.hooks ? await i3.hooks.postprocess(f3) : f3;
        })().catch(o4);
        let l3 = i3.hooks;
        try {
          l3 && (this.#e++, n4 = l3.preprocess(n4));
          let p4 = (i3.hooks ? i3.hooks.provideLexer(e4) : e4 ? _2.lex : _2.lexInline)(n4, i3);
          i3.hooks && (p4 = i3.hooks.processAllTokens(p4)), i3.walkTokens && this.walkTokensWithExtensions(p4, i3.walkTokens, i3.extensions);
          let x2 = (i3.hooks ? i3.hooks.provideParser(e4) : e4 ? I2.parse : I2.parseInline)(p4, i3);
          return i3.hooks && (x2 = i3.hooks.postprocess(x2)), x2;
        } catch (c3) {
          return o4(c3);
        } finally {
          l3 && this.#e--;
        }
      };
    }
    #n(e4, t4) {
      return (n4) => {
        let r4 = n4 instanceof Error ? n4 : new Error(String(n4)), s3 = r4.message + `
Please report this to https://github.com/markedjs/marked.`;
        if (e4) {
          let i3 = "<p>An error occurred:</p><pre>" + S2(s3, true) + "</pre>";
          return t4 ? Promise.resolve(i3) : i3;
        }
        try {
          r4.message = s3;
        } catch {
        }
        if (t4) return Promise.reject(r4);
        throw r4;
      };
    }
  };
  var ee2 = new fe2();
  function P2(a5, e4) {
    return ee2.parse(a5, e4);
  }
  function Ln(a5, e4) {
    return ee2.parseInline(a5, e4);
  }
  P2.options = P2.setOptions = function(a5) {
    return ee2.setOptions(a5), P2.defaults = ee2.defaults, Se(P2.defaults), P2;
  };
  P2.getDefaults = ne2;
  P2.defaults = E2;
  function An(...a5) {
    return ee2.use(...a5), P2.defaults = ee2.defaults, Se(P2.defaults), P2;
  }
  P2.use = An;
  P2.walkTokens = function(a5, e4) {
    return ee2.walkTokens(a5, e4);
  };
  P2.parseInline = Ln;
  P2.Parser = I2;
  P2.parser = I2.parse;
  P2.Renderer = j2;
  P2.TextRenderer = F2;
  P2.Lexer = _2;
  P2.lexer = _2.lex;
  P2.Tokenizer = L2;
  P2.Hooks = B2;
  P2.parse = P2;
  var Tr = P2.options;
  var wr = P2.setOptions;
  var Pr = P2.walkTokens;
  var yr = P2.parseInline;
  var _r = I2.parse;
  var Ir = _2.lex;

  // node_modules/.pnpm/marked-highlight@2.2.4_marked@18.4.2/node_modules/marked-highlight/src/index.js
  function markedHighlight(options) {
    if (typeof options === "function") {
      options = {
        highlight: options
      };
    }
    if (!options || typeof options.highlight !== "function") {
      throw new Error("Must provide highlight function");
    }
    if (typeof options.langPrefix !== "string") {
      options.langPrefix = "language-";
    }
    if (typeof options.emptyLangClass !== "string") {
      options.emptyLangClass = "";
    }
    return {
      async: !!options.async,
      walkTokens(token) {
        if (token.type !== "code") {
          return;
        }
        const lang = getLang(token.lang);
        if (options.async) {
          return Promise.resolve(options.highlight(token.text, lang, token.lang || "")).then(updateToken(token));
        }
        const code = options.highlight(token.text, lang, token.lang || "");
        if (code instanceof Promise) {
          throw new Error("markedHighlight is not set to async but the highlight function is async. Set the async option to true on markedHighlight to await the async highlight function.");
        }
        updateToken(token)(code);
      },
      useNewRenderer: true,
      renderer: {
        code(code, infoString, escaped) {
          if (typeof code === "object") {
            escaped = code.escaped;
            infoString = code.lang;
            code = code.text;
          }
          const lang = getLang(infoString);
          const classValue = lang ? options.langPrefix + escape(lang) : options.emptyLangClass;
          const classAttr = classValue ? ` class="${classValue}"` : "";
          code = code.replace(/\n$/, "");
          return `<pre><code${classAttr}>${escaped ? code : escape(code, true)}
</code></pre>`;
        }
      }
    };
  }
  function getLang(lang) {
    return (lang || "").match(/\S*/)[0];
  }
  function updateToken(token) {
    return (code) => {
      if (typeof code === "string" && code !== token.text) {
        token.escaped = true;
        token.text = code;
      }
    };
  }
  var escapeTest = /[&<>"']/;
  var escapeReplace = new RegExp(escapeTest.source, "g");
  var escapeTestNoEncode = /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/;
  var escapeReplaceNoEncode = new RegExp(escapeTestNoEncode.source, "g");
  var escapeReplacements = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  };
  var getEscapeReplacement = (ch) => escapeReplacements[ch];
  function escape(html, encode) {
    if (encode) {
      if (escapeTest.test(html)) {
        return html.replace(escapeReplace, getEscapeReplacement);
      }
    } else {
      if (escapeTestNoEncode.test(html)) {
        return html.replace(escapeReplaceNoEncode, getEscapeReplacement);
      }
    }
    return html;
  }

  // node_modules/.pnpm/@waline+client@3.17.0/node_modules/@waline/client/dist/slim.js
  var U2 = /* @__PURE__ */ new Set([`nick`, `mail`, `link`]);
  var W3 = (e4) => e4.filter((e5) => U2.has(e5));
  var G2 = [`//unpkg.com/@waline/emojis@1/weibo`];
  var ve2 = [`//unpkg.com/@waline/emojis@1/tieba/tieba_agree.png`, `//unpkg.com/@waline/emojis@1/tieba/tieba_look_down.png`, `//unpkg.com/@waline/emojis@1/tieba/tieba_sunglasses.png`, `//unpkg.com/@waline/emojis@1/tieba/tieba_pick_nose.png`, `//unpkg.com/@waline/emojis@1/tieba/tieba_awkward.png`, `//unpkg.com/@waline/emojis@1/tieba/tieba_sleep.png`];
  var K2 = (e4) => new Promise((t4, n4) => {
    if (e4.size > 128e3) {
      n4(/* @__PURE__ */ Error(`File too large! File size limit 128KB`));
      return;
    }
    let r4 = new FileReader();
    r4.readAsDataURL(e4), r4.addEventListener(`load`, () => {
      t4(r4.result);
    }), r4.addEventListener(`error`, n4);
  });
  var ye = (e4, t4) => ge(t4, e4);
  var q2 = (e4) => {
    let t4 = (t5, n4 = {}) => fetch(`https://api.giphy.com/v1/gifs/${t5}?${new URLSearchParams({ lang: e4, limit: `20`, rating: `g`, api_key: `6CIMLkNMMOhRcXPoMCPkFy4Ybk2XUiMp`, ...n4 }).toString()}`).then((e5) => e5.json()).then(({ data: e5 }) => e5.map((e6) => ({ title: e6.title, src: e6.images.downsized_medium.url })));
    return { search: (e5) => t4(`search`, { q: e5, offset: `0` }), default: () => t4(`trending`, {}), more: (e5, n4 = 0) => t4(`search`, { q: e5, offset: n4.toString() }) };
  };
  var be2 = /* @__PURE__ */ RegExp(`([\\u4E00-\\u9FFF\\u3400-\\u4DBF\\uF900-\\uFAFF\\u3040-\\u309F\\uAC00-\\uD7AF\\u0400-\\u04FF]+|\\w+|<)|((?:(?:^|\\s)\\/\\/(.+?)$)|(?:\\/\\*([\\S\\s]*?)\\*\\/))`, `gmiu`);
  var J3 = [`23AC69`, `91C132`, `F19726`, `E8552D`, `1AAB8E`, `E1147F`, `2980C1`, `1BA1E6`, `9FA0A0`, `F19726`, `E30B20`, `E30B20`, `A3338B`];
  var Y3 = {};
  var X3 = (e4) => {
    let t4 = 0;
    return e4.replaceAll(be2, (e5, n4, r4) => {
      if (r4) return `<span style="color: slategray">${r4}</span>`;
      if (n4 === `<`) return `&lt;`;
      let i3;
      Y3[n4] ? i3 = Y3[n4] : (i3 = J3[t4], Y3[n4] = i3);
      let a5 = `<span style="color: #${i3}">${n4}</span>`;
      return t4 = ++t4 % J3.length, a5;
    });
  };
  var xe2 = /* @__PURE__ */ `nick.nickError.mail.mailError.link.optional.placeholder.sofa.submit.like.cancelLike.reply.cancelReply.comment.refresh.more.preview.emoji.uploadImage.seconds.minutes.hours.days.now.uploading.login.logout.admin.sticky.word.wordHint.anonymous.level0.level1.level2.level3.level4.level5.gif.gifSearchPlaceholder.profile.approved.waiting.spam.unsticky.oldest.latest.hottest.reactionTitle.commentUnderReview.subPostComment.subSiteComment.subscribeToReplies.deleteConfirm.sessionExpired`.split(`.`);
  var Z2 = (e4) => Object.fromEntries(e4.map((e5, t4) => [xe2[t4], e5]));
  var Se2 = Z2(/* @__PURE__ */ `\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0645\u0633\u062A\u0639\u0627\u0631,\u064A\u062C\u0628 \u0623\u0644\u0627 \u064A\u0642\u0644 \u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0645\u0633\u062A\u0639\u0627\u0631 \u0639\u0646 3 \u0628\u0627\u064A\u062A.,\u0627\u0644\u0628\u0631\u064A\u062F \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A,\u064A\u064F\u0631\u062C\u0649 \u0627\u0644\u062A\u0623\u0643\u062F \u0645\u0646 \u0639\u0646\u0648\u0627\u0646 \u0628\u0631\u064A\u062F\u0643 \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A.,\u0627\u0644\u0645\u0648\u0642\u0639 \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A,\u0627\u062E\u062A\u064A\u0627\u0631\u064A,\u0627\u0643\u062A\u0628 \u062A\u0639\u0644\u064A\u0642\u0643 \u0647\u0646\u0627...,\u0644\u0627 \u062A\u0648\u062C\u062F \u062A\u0639\u0644\u064A\u0642\u0627\u062A \u0628\u0639\u062F.,\u0625\u0631\u0633\u0627\u0644,\u0625\u0639\u062C\u0627\u0628,\u0625\u0644\u063A\u0627\u0621 \u0627\u0644\u0625\u0639\u062C\u0627\u0628,\u0631\u062F,\u0625\u0644\u063A\u0627\u0621 \u0627\u0644\u0631\u062F,\u0627\u0644\u062A\u0639\u0644\u064A\u0642\u0627\u062A,\u062A\u062D\u062F\u064A\u062B,\u0639\u0631\u0636 \u0627\u0644\u0645\u0632\u064A\u062F...,\u0645\u0639\u0627\u064A\u0646\u0629,\u0627\u0644\u0631\u0645\u0648\u0632 \u0627\u0644\u062A\u0639\u0628\u064A\u0631\u064A\u0629,\u0631\u0641\u0639 \u0635\u0648\u0631\u0629,\u062B,\u062F,\u0633,\u064A,\u0627\u0644\u0622\u0646,\u062C\u0627\u0631\u064D \u0627\u0644\u0631\u0641\u0639,\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644,\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062E\u0631\u0648\u062C,\u0627\u0644\u0645\u0633\u0624\u0648\u0644,\u0645\u062B\u0628\u0651\u062A,\u0643\u0644\u0645\u0629,\u064A\u064F\u0631\u062C\u0649 \u0643\u062A\u0627\u0628\u0629 \u062A\u0639\u0644\u064A\u0642 \u064A\u062A\u0631\u0627\u0648\u062D \u0637\u0648\u0644\u0647 \u0628\u064A\u0646 $0 \u0648 $1 \u0643\u0644\u0645\u0629!
 \u0639\u062F\u062F \u0627\u0644\u0643\u0644\u0645\u0627\u062A \u0627\u0644\u062D\u0627\u0644\u064A: $2,\u0645\u062C\u0647\u0648\u0644,\u0627\u0644\u0623\u0642\u0632\u0627\u0645,\u0627\u0644\u0647\u0648\u0628\u064A\u062A,\u0627\u0644\u0625\u0646\u062A\u0633,\u0627\u0644\u0633\u062D\u0631\u0629,\u0627\u0644\u0625\u0644\u0641,\u0627\u0644\u0645\u0627\u064A\u0627\u0631,GIF,\u0628\u062D\u062B \u0639\u0646 GIF,\u0627\u0644\u0645\u0644\u0641 \u0627\u0644\u0634\u062E\u0635\u064A,\u0645\u0642\u0628\u0648\u0644,\u0642\u064A\u062F \u0627\u0644\u0627\u0646\u062A\u0638\u0627\u0631,\u0645\u0632\u0639\u062C,\u0625\u0644\u063A\u0627\u0621 \u0627\u0644\u062A\u062B\u0628\u064A\u062A,\u0627\u0644\u0623\u0642\u062F\u0645,\u0627\u0644\u0623\u062D\u062F\u062B,\u0627\u0644\u0623\u0643\u062B\u0631 \u062A\u0641\u0627\u0639\u0644\u064B\u0627,\u0645\u0627 \u0631\u0623\u064A\u0643\u061F,\u062A\u0639\u0644\u064A\u0642\u0643 \u0642\u064A\u062F \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629 \u0648\u064A\u0638\u0647\u0631 \u0644\u0643 \u0648\u062D\u062F\u0643 \u062D\u0627\u0644\u064A\u064B\u0627. \u0633\u064A\u0638\u0647\u0631 \u0644\u0644\u062C\u0645\u064A\u0639 \u0628\u0639\u062F \u0627\u0644\u0645\u0648\u0627\u0641\u0642\u0629 \u0639\u0644\u064A\u0647.,\u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643 \u0641\u064A \u062A\u0639\u0644\u064A\u0642\u0627\u062A \u0647\u0630\u0647 \u0627\u0644\u062A\u062F\u0648\u064A\u0646\u0629,\u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643 \u0641\u064A \u062A\u0639\u0644\u064A\u0642\u0627\u062A \u0647\u0630\u0627 \u0627\u0644\u0645\u0648\u0642\u0639,\u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643 \u0641\u064A \u0627\u0644\u0631\u062F\u0648\u062F \u0639\u0644\u0649 \u062A\u0639\u0644\u064A\u0642\u0627\u062A\u0643,\u0647\u0644 \u062A\u0631\u064A\u062F \u0628\u0627\u0644\u062A\u0623\u0643\u064A\u062F \u062D\u0630\u0641 \u0647\u0630\u0627 \u0627\u0644\u062A\u0639\u0644\u064A\u0642\u061F,\u0627\u0646\u062A\u0647\u062A \u0635\u0644\u0627\u062D\u064A\u0629 \u062C\u0644\u0633\u062A\u0643. \u064A\u064F\u0631\u062C\u0649 \u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u0645\u062C\u062F\u062F\u064B\u0627 \u0642\u0628\u0644 \u0627\u0644\u0625\u0631\u0633\u0627\u0644.`.split(`,`));
  var Ce2 = Z2(/* @__PURE__ */ `Benutzername,Der Benutzername darf nicht weniger als 3 Bytes umfassen.,E-Mail,Bitte best\xE4tigen Sie Ihre E-Mail-Adresse.,Webseite,Optional,Kommentieren Sie hier...,Noch keine Kommentare.,Senden,Gef\xE4llt mir,Gef\xE4llt mir nicht mehr,Antworten,Antwort abbrechen,Kommentare,Aktualisieren,Mehr laden...,Vorschau,Emoji,Ein Bild hochladen,Vor einigen Sekunden,Vor einigen Minuten,Vor einigen Stunden,Vor einigen Tagen,Gerade eben,Hochladen l\xE4uft,Anmelden,Abmelden,Admin,Angeheftet,W\xF6rter,Bitte geben Sie Kommentare zwischen $0 und $1 W\xF6rtern ein! Aktuelle Anzahl der W\xF6rter: $2,Anonym,Zwerge,Hobbits,Ents,Magier,Elfen,Ma\xEFar,GIF,Nach einem GIF suchen,Profil,Genehmigt,Ausstehend,Spam,L\xF6sen,\xC4lteste,Neueste,Am beliebtesten,Was denken Sie?,Ihr Kommentar wird \xFCberpr\xFCft und ist derzeit nur f\xFCr Sie sichtbar. Nach der Genehmigung wird er \xF6ffentlich angezeigt.,Abonnieren Sie die Kommentare zu diesem Beitrag,Abonnieren Sie die Kommentare auf dieser Seite,Abonnieren Sie die Antworten auf Ihre Kommentare,M\xF6chten Sie diesen Kommentar wirklich l\xF6schen?,Ihre Sitzung ist abgelaufen. Bitte melden Sie sich vor dem Absenden erneut an.`.split(`,`));
  var we = Z2(/* @__PURE__ */ `NickName,NickName cannot be less than 3 bytes.,E-Mail,Please confirm your email address.,Website,Optional,Comment here...,No comment yet.,Submit,Like,Cancel like,Reply,Cancel reply,Comments,Refresh,Load More...,Preview,Emoji,Upload Image,seconds ago,minutes ago,hours ago,days ago,just now,Uploading,Login,logout,Admin,Sticky,Words,Please input comments between $0 and $1 words!
 Current word number: $2,Anonymous,Dwarves,Hobbits,Ents,Wizards,Elves,Maiar,GIF,Search GIF,Profile,Approved,Waiting,Spam,Unsticky,Oldest,Latest,Hottest,What do you think?,Your comment is under review and is currently only visible to you. It will be publicly visible after approval.,Subscribe to comments of this post,Subscribe to comments of this site,Subscribe to replies of your comments,Are you sure you want to delete this comment?,Your session has expired. Please sign in again before submitting.`.split(`,`));
  var Te = Z2(/* @__PURE__ */ `Nombre de usuario,El nombre de usuario no puede tener menos de 3 bytes.,Correo electr\xF3nico,Por favor confirma tu direcci\xF3n de correo electr\xF3nico.,Sitio web,Opcional,Comenta aqu\xED...,Sin comentarios todav\xEDa.,Enviar,Like,Anular like,Responder,Anular respuesta,Comentarios,Recargar,Cargar M\xE1s...,Previsualizar,Emoji,Subir Imagen,segundos atr\xE1s,minutos atr\xE1s,horas atr\xE1s,d\xEDas atr\xE1s,justo ahora,Subiendo,Iniciar sesi\xF3n,cerrar sesi\xF3n,Admin,Fijado,Palabras,Por favor escriba entre $0 y $1 palabras!
 El n\xFAmero actual de palabras: $2,An\xF3nimo,Enanos,Hobbits,Ents,Magos,Elfos,Maiar,GIF,Buscar GIF,Perfil,Aprobado,Esperando,Spam,Desfijar,M\xE1s antiguos,M\xE1s recientes,M\xE1s vistos,\xBFQu\xE9 piensas?,Tu comentario est\xE1 en revisi\xF3n y actualmente solo es visible para ti. Ser\xE1 visible p\xFAblicamente despu\xE9s de la aprobaci\xF3n.,Suscribirse a los comentarios de esta publicaci\xF3n,Suscribirse a los comentarios de este sitio,Suscribirse a las respuestas de tus comentarios,\xBFEst\xE1s seguro de que quieres eliminar este comentario?,Tu sesi\xF3n ha caducado. Vuelve a iniciar sesi\xF3n antes de enviar el comentario.`.split(`,`));
  var Ee2 = Z2(/* @__PURE__ */ `Pseudo,Le pseudo ne peut pas faire moins de 3 octets.,E-mail,Veuillez confirmer votre adresse e-mail.,Site Web,Optionnel,Commentez ici...,Aucun commentaire pour l'instant.,Envoyer,J'aime,Annuler le j'aime,R\xE9pondre,Annuler la r\xE9ponse,Commentaires,Actualiser,Charger plus...,Aper\xE7u,Emoji,T\xE9l\xE9charger une image,Il y a quelques secondes,Il y a quelques minutes,Il y a quelques heures,Il y a quelques jours,\xC0 l'instant,T\xE9l\xE9chargement en cours,Connexion,D\xE9connexion,Admin,\xC9pingl\xE9,Mots,Veuillez saisir des commentaires entre $0 et $1 mots !
 Nombre actuel de mots : $2,Anonyme,Nains,Hobbits,Ents,Mages,Elfes,Ma\xEFar,GIF,Rechercher un GIF,Profil,Approuv\xE9,En attente,Ind\xE9sirable,D\xE9tacher,Le plus ancien,Dernier,Le plus populaire,Qu'en pensez-vous ?,Votre commentaire est en cours de r\xE9vision et n'est actuellement visible que par vous. Il sera visible publiquement apr\xE8s approbation.,S\u2019abonner aux commentaires de ce post,S\u2019abonner aux commentaires de ce site,S\u2019abonner aux r\xE9ponses de vos commentaires,Voulez-vous vraiment supprimer ce commentaire ?,Votre session a expir\xE9. Veuillez vous reconnecter avant d\u2019envoyer votre commentaire.`.split(`,`));
  var De2 = Z2(/* @__PURE__ */ `Nama Panggilan,Nama Panggilan tidak boleh kurang dari 3 bita.,E-Mail,Silakan konfirmasi alamat email Anda.,Situs Web,Opsional,Tulis komentar di sini...,Belum ada komentar.,Kirim,Suka,Batal suka,Balas,Batal balas,Komentar,Segarkan,Muat Lebih Banyak...,Pratinjau,Emoji,Unggah Gambar,detik yang lalu,menit yang lalu,jam yang lalu,hari yang lalu,baru saja,Mengunggah,Masuk,Keluar,Admin,Sematkan,Kata,Silakan masukkan komentar antara $0 dan $1 kata!
 Jumlah kata saat ini: $2,Anonim,Kurcaci,Hobbit,Ent,Penyihir,Peri,Maiar,GIF,Cari GIF,Profil,Disetujui,Menunggu,Spam,Lepas Sematan,Terlama,Terbaru,Terpopuler,Apa yang Anda pikirkan?,Komentar Anda sedang ditinjau dan saat ini hanya terlihat oleh Anda. Komentar akan terlihat secara publik setelah disetujui.,Berlangganan komentar di postingan ini,Berlangganan komentar di situs ini,Berlangganan balasan komentar Anda,Apakah Anda yakin ingin menghapus komentar ini?,Sesi Anda telah berakhir. Silakan masuk kembali sebelum mengirim komentar.`.split(`,`));
  var Oe2 = Z2(/* @__PURE__ */ `Nickname,Il nickname non pu\xF2 avere meno di 3 caratteri.,E-mail,Per favore conferma il tuo indirizzo e-mail.,Sito web,Facoltativo,Scrivi un commento...,Ancora nessun commento.,Invia,Mi piace,Annulla mi piace,Rispondi,Annulla risposta,Commenti,Aggiorna,Carica altri...,Anteprima,Emoji,Carica immagine,secondi fa,minuti fa,ore fa,giorni fa,adesso,Caricamento in corso...,Accedi,Esci,Admin,In evidenza,Parole,Inserisci un commento tra $0 e $1 parole!
 Numero attuale di parole: $2,Anonimo,Nano,Hobbit,Ent,Mago,Elfo,Maiar,GIF,Cerca GIF,Profilo,Approvato,In attesa,Spam,Rimuovi evidenza,Pi\xF9 vecchi,Pi\xF9 recenti,Pi\xF9 popolari,Cosa ne pensi?,Il tuo commento \xE8 in fase di revisione ed \xE8 attualmente visibile solo a te. Sar\xE0 visibile pubblicamente dopo l'approvazione.,Iscriviti ai commenti di questo post,Iscriviti ai commenti di questo sito,Iscriviti alle risposte dei tuoi commenti,Sei sicuro di voler eliminare questo commento?,La sessione \xE8 scaduta. Accedi di nuovo prima di inviare il commento.`.split(`,`));
  var ke2 = Z2(/* @__PURE__ */ `\u30CB\u30C3\u30AF\u30CD\u30FC\u30E0,3\u30D0\u30A4\u30C8\u4EE5\u4E0A\u306E\u30CB\u30C3\u30AF\u30CD\u30FC\u30E0\u3092\u3054\u5165\u529B\u304F\u3060\u3055\u3044.,\u30E1\u30FC\u30EB\u30A2\u30C9\u30EC\u30B9,\u30E1\u30FC\u30EB\u30A2\u30C9\u30EC\u30B9\u3092\u3054\u78BA\u8A8D\u304F\u3060\u3055\u3044.,\u30B5\u30A4\u30C8,\u30AA\u30D7\u30B7\u30E7\u30F3,\u3053\u3053\u306B\u30B3\u30E1\u30F3\u30C8,\u30B3\u30E1\u30F3\u30C8\u3057\u307E\u3057\u3087\u3046~,\u63D0\u51FA\u3059\u308B,Like,Cancel like,\u8FD4\u4FE1\u3059\u308B,\u30AD\u30E3\u30F3\u30BB\u30EB,\u30B3\u30E1\u30F3\u30C8,\u66F4\u65B0,\u3055\u3089\u306B\u8AAD\u307F\u8FBC\u3080,\u30D7\u30EC\u30D3\u30E5\u30FC,\u7D75\u6587\u5B57,\u753B\u50CF\u3092\u30A2\u30C3\u30D7\u30ED\u30FC\u30C9,\u79D2\u524D,\u5206\u524D,\u6642\u9593\u524D,\u65E5\u524D,\u305F\u3063\u3060\u4ECA,\u30A2\u30C3\u30D7\u30ED\u30FC\u30C9,\u30ED\u30B0\u30A4\u30F3\u3059\u308B,\u30ED\u30B0\u30A2\u30A6\u30C8,\u7BA1\u7406\u8005,\u30C8\u30C3\u30D7\u306B\u7F6E\u304F,\u30EF\u30FC\u30C9,\u30B3\u30E1\u30F3\u30C8\u306F $0 \u304B\u3089 $1 \u30EF\u30FC\u30C9\u306E\u9593\u3067\u306A\u3051\u308C\u3070\u306A\u308A\u307E\u305B\u3093!
 \u73FE\u5728\u306E\u5358\u8A9E\u756A\u53F7: $2,\u533F\u540D,\u3046\u3048\u306B\u3093,\u306A\u304B\u306B\u3093,\u3057\u3082\u304A\u3057,\u7279\u306B\u3057\u3082\u304A\u3057,\u304B\u3052,\u306A\u306C\u3057,GIF,\u63A2\u3059 GIF,\u500B\u4EBA\u60C5\u5831,\u627F\u8A8D\u6E08\u307F,\u5F85\u3063\u3066\u3044\u308B,\u30B9\u30D1\u30E0,\u3079\u305F\u3064\u304B\u306A\u3044,\u9006\u9806,\u6B63\u9806,\u4EBA\u6C17\u9806,\u3069\u3046\u601D\u3044\u307E\u3059\u304B\uFF1F,\u3042\u306A\u305F\u306E\u30B3\u30E1\u30F3\u30C8\u306F\u5BE9\u67FB\u4E2D\u3067\u3001\u73FE\u5728\u306F\u3042\u306A\u305F\u3060\u3051\u306B\u8868\u793A\u3055\u308C\u3066\u3044\u307E\u3059\u3002\u627F\u8A8D\u5F8C\u306B\u516C\u958B\u3055\u308C\u307E\u3059\u3002,\u3053\u306E\u6295\u7A3F\u306E\u30B3\u30E1\u30F3\u30C8\u3092\u8CFC\u8AAD\u3059\u308B,\u3053\u306E\u30B5\u30A4\u30C8\u306E\u30B3\u30E1\u30F3\u30C8\u3092\u8CFC\u8AAD\u3059\u308B,\u3042\u306A\u305F\u306E\u30B3\u30E1\u30F3\u30C8\u306E\u8FD4\u4FE1\u3092\u8CFC\u8AAD\u3059\u308B,\u3053\u306E\u30B3\u30E1\u30F3\u30C8\u3092\u524A\u9664\u3057\u3066\u3082\u3088\u308D\u3057\u3044\u3067\u3059\u304B\uFF1F,\u30ED\u30B0\u30A4\u30F3\u306E\u6709\u52B9\u671F\u9650\u304C\u5207\u308C\u307E\u3057\u305F\u3002\u518D\u5EA6\u30ED\u30B0\u30A4\u30F3\u3057\u3066\u304B\u3089\u6295\u7A3F\u3057\u3066\u304F\u3060\u3055\u3044\u3002`.split(`,`));
  var Ae2 = Z2(/* @__PURE__ */ `\uB2C9\uB124\uC784,\uB2C9\uB124\uC784\uC740 3\uBC14\uC774\uD2B8 \uC774\uC0C1\uC774\uC5B4\uC57C \uD569\uB2C8\uB2E4.,\uC774\uBA54\uC77C,\uC774\uBA54\uC77C \uC8FC\uC18C\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694.,\uC6F9\uC0AC\uC774\uD2B8,\uC120\uD0DD\uC0AC\uD56D,\uC5EC\uAE30\uC5D0 \uB313\uAE00\uC744 \uC785\uB825\uD558\uC138\uC694...,\uC544\uC9C1 \uB313\uAE00\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.,\uC81C\uCD9C,\uC88B\uC544\uC694,\uC88B\uC544\uC694 \uCDE8\uC18C,\uB2F5\uAE00,\uB2F5\uAE00 \uCDE8\uC18C,\uB313\uAE00,\uC0C8\uB85C\uACE0\uCE68,\uB354 \uBCF4\uAE30...,\uBBF8\uB9AC\uBCF4\uAE30,\uC774\uBAA8\uC9C0,\uC774\uBBF8\uC9C0 \uC5C5\uB85C\uB4DC,\uCD08 \uC804,\uBD84 \uC804,\uC2DC\uAC04 \uC804,\uC77C \uC804,\uBC29\uAE08 \uC804,\uC5C5\uB85C\uB4DC \uC911,\uB85C\uADF8\uC778,\uB85C\uADF8\uC544\uC6C3,\uAD00\uB9AC\uC790,\uACE0\uC815,\uAE00\uC790 \uC218,\uB313\uAE00\uC740 $0\uC790\uC5D0\uC11C $1\uC790 \uC0AC\uC774\uC5EC\uC57C \uD569\uB2C8\uB2E4!
\uD604\uC7AC \uAE00\uC790 \uC218: $2,\uC775\uBA85,\uB09C\uC7C1\uC774,\uD638\uBE57,\uC5D4\uD2B8,\uB9C8\uBC95\uC0AC,\uC5D8\uD504,\uB9C8\uC774\uC544,GIF,GIF \uAC80\uC0C9,\uD504\uB85C\uD544,\uC2B9\uC778\uB428,\uB300\uAE30 \uC911,\uC2A4\uD338,\uACE0\uC815 \uD574\uC81C,\uC624\uB798\uB41C \uC21C,\uCD5C\uC2E0 \uC21C,\uC778\uAE30\uC21C,\uC5B4\uB5BB\uAC8C \uC0DD\uAC01\uD558\uC2DC\uB098\uC694?,\uB313\uAE00\uC774 \uAC80\uD1A0 \uC911\uC774\uBA70 \uD604\uC7AC \uBCF8\uC778\uB9CC \uBCFC \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uC2B9\uC778 \uD6C4 \uACF5\uAC1C\uB429\uB2C8\uB2E4.,\uC774 \uAC8C\uC2DC\uBB3C\uC758 \uB313\uAE00 \uAD6C\uB3C5,\uC774 \uC0AC\uC774\uD2B8\uC758 \uB313\uAE00 \uAD6C\uB3C5,\uB313\uAE00\uC5D0 \uB300\uD55C \uB2F5\uAE00 \uAD6C\uB3C5,\uC774 \uB313\uAE00\uC744 \uC0AD\uC81C\uD558\uC2DC\uACA0\uC2B5\uB2C8\uAE4C?,\uB85C\uADF8\uC778 \uC138\uC158\uC774 \uB9CC\uB8CC\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uB85C\uADF8\uC778\uD55C \uD6C4 \uB313\uAE00\uC744 \uB4F1\uB85D\uD574 \uC8FC\uC138\uC694.`.split(`,`));
  var je2 = Z2(/* @__PURE__ */ `Apelido(Apelido n\xE3o pode ser menor que 3 bytes.(E-Mail(Por favor, confirme seu endere\xE7o de e-mail.(Website(Opcional(Comente aqui...(Nenhum coment\xE1rio, ainda.(Enviar(Like(Cancel like(Responder(Cancelar resposta(Coment\xE1rios(Refrescar(Carregar Mais...(Visualizar(Emoji(Enviar Imagem(segundos atr\xE1s(minutos atr\xE1s(horas atr\xE1s(dias atr\xE1s(agora mesmo(Enviando(Entrar(Sair(Admin(Sticky(Palavras(Favor enviar coment\xE1rio com $0 a $1 palavras!
 N\xFAmero de palavras atuais: $2(An\xF4nimo(Dwarves(Hobbits(Ents(Wizards(Elves(Maiar(GIF(Pesquisar GIF(informa\xE7\xE3o pessoal(Aprovado(Espera(Spam(Unsticky(Mais velho(Mais recentes(Mais quente(O que voc\xEA acha?(Seu coment\xE1rio est\xE1 em revis\xE3o e atualmente est\xE1 vis\xEDvel apenas para voc\xEA. Ele ser\xE1 vis\xEDvel publicamente ap\xF3s a aprova\xE7\xE3o.(Assinar os coment\xE1rios deste post(Assinar os coment\xE1rios deste site(Assinar as respostas dos seus coment\xE1rios(Tem certeza de que deseja excluir este coment\xE1rio?(Sua sess\xE3o expirou. Entre novamente antes de enviar o coment\xE1rio.`.split(`(`));
  var Me2 = Z2(/* @__PURE__ */ `\u041F\u0441\u0435\u0432\u0434\u043E\u043D\u0438\u043C(\u041D\u0438\u043A\u043D\u0435\u0439\u043C \u043D\u0435 \u043C\u043E\u0436\u0435\u0442 \u0431\u044B\u0442\u044C \u043C\u0435\u043D\u044C\u0448\u0435 3 \u0431\u0430\u0439\u0442.(\u042D\u043B. \u0430\u0434\u0440\u0435\u0441(\u041F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430, \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u0435 \u0430\u0434\u0440\u0435\u0441 \u0432\u0430\u0448\u0435\u0439 \u044D\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u043D\u043E\u0439 \u043F\u043E\u0447\u0442\u044B.(\u0412\u0435\u0431-\u0441\u0430\u0439\u0442(\u041D\u0435\u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0439(\u041A\u043E\u043C\u043C\u0435\u043D\u0442\u0430\u0440\u0438\u0439 \u0437\u0434\u0435\u0441\u044C...(\u041F\u043E\u043A\u0430 \u043D\u0435\u0442 \u043A\u043E\u043C\u043C\u0435\u043D\u0442\u0430\u0440\u0438\u0435\u0432.(\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C(Like(Cancel like(\u041E\u0442\u0432\u0435\u0447\u0430\u0442\u044C(\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C \u043E\u0442\u0432\u0435\u0442(\u041A\u043E\u043C\u043C\u0435\u043D\u0442\u0430\u0440\u0438\u0438(\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C(\u0417\u0430\u0433\u0440\u0443\u0437\u0438 \u0431\u043E\u043B\u044C\u0448\u0435...(\u041F\u0440\u0435\u0432\u044C\u044E(\u044D\u043C\u043E\u0434\u0437\u0438(\u0417\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0435(\u0441\u0435\u043A\u0443\u043D\u0434 \u043D\u0430\u0437\u0430\u0434(\u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E \u043C\u0438\u043D\u0443\u0442 \u043D\u0430\u0437\u0430\u0434(\u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0447\u0430\u0441\u043E\u0432 \u043D\u0430\u0437\u0430\u0434(\u0434\u043D\u0435\u0439 \u043D\u0430\u0437\u0430\u0434(\u043F\u0440\u044F\u043C\u043E \u0441\u0435\u0439\u0447\u0430\u0441(\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430(\u0410\u0432\u0442\u043E\u0440\u0438\u0437\u043E\u0432\u0430\u0442\u044C\u0441\u044F(\u0412\u044B\u0445\u043E\u0434 \u0438\u0437 \u0441\u0438\u0441\u0442\u0435\u043C\u044B(\u0410\u0434\u043C\u0438\u043D(\u041B\u0438\u043F\u043A\u0438\u0439(\u0421\u043B\u043E\u0432\u0430(\u041F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430, \u0432\u0432\u0435\u0434\u0438\u0442\u0435 \u043A\u043E\u043C\u043C\u0435\u043D\u0442\u0430\u0440\u0438\u0438 \u043E\u0442 $0 \u0434\u043E $1 \u0441\u043B\u043E\u0432!
\u041D\u043E\u043C\u0435\u0440 \u0442\u0435\u043A\u0443\u0449\u0435\u0433\u043E \u0441\u043B\u043E\u0432\u0430: $2(\u0410\u043D\u043E\u043D\u0438\u043C\u043D\u044B\u0439(Dwarves(Hobbits(Ents(Wizards(Elves(Maiar(GIF(\u041F\u043E\u0438\u0441\u043A GIF(\u041F\u0435\u0440\u0441\u043E\u043D\u0430\u043B\u044C\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435(\u041E\u0434\u043E\u0431\u0440\u0435\u043D\u043D\u044B\u0439(\u041E\u0436\u0438\u0434\u0430\u044E\u0449\u0438\u0439(\u0421\u043F\u0430\u043C(\u041D\u0435\u043B\u0438\u043F\u043A\u0438\u0439(\u0441\u0430\u043C\u044B\u0439 \u0441\u0442\u0430\u0440\u044B\u0439(\u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439(\u0441\u0430\u043C\u044B\u0439 \u0433\u043E\u0440\u044F\u0447\u0438\u0439(\u0427\u0442\u043E \u0432\u044B \u0434\u0443\u043C\u0430\u0435\u0442\u0435?(\u0412\u0430\u0448 \u043A\u043E\u043C\u043C\u0435\u043D\u0442\u0430\u0440\u0438\u0439 \u043D\u0430\u0445\u043E\u0434\u0438\u0442\u0441\u044F \u043D\u0430 \u0440\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u0438\u0438 \u0438 \u0432 \u043D\u0430\u0441\u0442\u043E\u044F\u0449\u0435\u0435 \u0432\u0440\u0435\u043C\u044F \u0432\u0438\u0434\u0435\u043D \u0442\u043E\u043B\u044C\u043A\u043E \u0432\u0430\u043C. \u041F\u043E\u0441\u043B\u0435 \u043E\u0434\u043E\u0431\u0440\u0435\u043D\u0438\u044F \u043E\u043D \u0441\u0442\u0430\u043D\u0435\u0442 \u043E\u0431\u0449\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B\u043C.(\u041F\u043E\u0434\u043F\u0438\u0441\u0430\u0442\u044C\u0441\u044F \u043D\u0430 \u043A\u043E\u043C\u043C\u0435\u043D\u0442\u0430\u0440\u0438\u0438 \u043A \u044D\u0442\u043E\u043C\u0443 \u043F\u043E\u0441\u0442\u0443(\u041F\u043E\u0434\u043F\u0438\u0441\u0430\u0442\u044C\u0441\u044F \u043D\u0430 \u043A\u043E\u043C\u043C\u0435\u043D\u0442\u0430\u0440\u0438\u0438 \u044D\u0442\u043E\u0433\u043E \u0441\u0430\u0439\u0442\u0430(\u041F\u043E\u0434\u043F\u0438\u0441\u0430\u0442\u044C\u0441\u044F \u043D\u0430 \u043E\u0442\u0432\u0435\u0442\u044B \u0432\u0430\u0448\u0438\u0445 \u043A\u043E\u043C\u043C\u0435\u043D\u0442\u0430\u0440\u0438\u0435\u0432(\u0412\u044B \u0443\u0432\u0435\u0440\u0435\u043D\u044B, \u0447\u0442\u043E \u0445\u043E\u0442\u0438\u0442\u0435 \u0443\u0434\u0430\u043B\u0438\u0442\u044C \u044D\u0442\u043E\u0442 \u043A\u043E\u043C\u043C\u0435\u043D\u0442\u0430\u0440\u0438\u0439?(\u0421\u0440\u043E\u043A \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u0441\u0435\u0430\u043D\u0441\u0430 \u0438\u0441\u0442\u0451\u043A. \u0412\u043E\u0439\u0434\u0438\u0442\u0435 \u0441\u043D\u043E\u0432\u0430, \u043F\u0440\u0435\u0436\u0434\u0435 \u0447\u0435\u043C \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u043A\u043E\u043C\u043C\u0435\u043D\u0442\u0430\u0440\u0438\u0439.`.split(`(`));
  var Ne2 = Z2(/* @__PURE__ */ `T\xEAn,T\xEAn kh\xF4ng \u0111\u01B0\u1EE3c nh\u1ECF h\u01A1n 3 k\xFD t\u1EF1.,E-Mail,Vui l\xF2ng x\xE1c nh\u1EADp \u0111\u1ECBa ch\u1EC9 email c\u1EE7a b\u1EA1n.,Website,T\xF9y ch\u1ECDn,H\xE3y b\xECnh lu\u1EADn c\xF3 v\u0103n ho\xE1!,Ch\u01B0a c\xF3 b\xECnh lu\u1EADn,G\u1EEDi,Th\xEDch,B\u1ECF th\xEDch,Tr\u1EA3 l\u1EDDi,H\u1EE7y b\u1ECF,b\xECnh lu\u1EADn,L\xE0m m\u1EDBi,T\u1EA3i th\xEAm...,Xem tr\u01B0\u1EDBc,Emoji,T\u1EA3i l\xEAn h\xECnh \u1EA3nh,gi\xE2y tr\u01B0\u1EDBc,ph\xFAt tr\u01B0\u1EDBc,gi\u1EDD tr\u01B0\u1EDBc,ng\xE0y tr\u01B0\u1EDBc,V\u1EEBa xong,\u0110ang t\u1EA3i l\xEAn,\u0110\u0103ng nh\u1EADp,\u0111\u0103ng xu\u1EA5t,Qu\u1EA3n tr\u1ECB vi\xEAn,D\xEDnh,t\u1EEB,B\xECnh lu\u1EADn ph\u1EA3i c\xF3 \u0111\u1ED9 d\xE0i gi\u1EEFa $0 v\xE0 $1 t\u1EEB!
 S\u1ED1 t\u1EEB hi\u1EC7n t\u1EA1i: $2,V\xF4 danh,Ng\u01B0\u1EDDi l\xF9n,Ng\u01B0\u1EDDi t\xED hon,Th\u1EA7n r\u1EEBng,Ph\xE1p s\u01B0,Ti\xEAn t\u1ED9c,Maiar,\u1EA2nh GIF,T\xECm ki\u1EBFm \u1EA3nh GIF,th\xF4ng tin c\xE1 nh\xE2n,\u0110\xE3 \u0111\u01B0\u1EE3c ph\xEA duy\u1EC7t,\u0110ang ch\u1EDD \u0111\u1EE3i,Th\u01B0 r\xE1c,Kh\xF4ng d\xEDnh,l\xE2u \u0111\u1EDDi nh\u1EA5t,mu\u1ED9n nh\u1EA5t,n\xF3ng nh\u1EA5t,What do you think?,B\xECnh lu\u1EADn c\u1EE7a b\u1EA1n \u0111ang \u0111\u01B0\u1EE3c xem x\xE9t v\xE0 hi\u1EC7n ch\u1EC9 hi\u1EC3n th\u1ECB v\u1EDBi b\u1EA1n. N\xF3 s\u1EBD \u0111\u01B0\u1EE3c c\xF4ng khai sau khi \u0111\u01B0\u1EE3c ph\xEA duy\u1EC7t.,\u0110\u0103ng k\xFD nh\u1EADn x\xE9t c\u1EE7a b\xE0i vi\u1EBFt n\xE0y,\u0110\u0103ng k\xFD nh\u1EADn x\xE9t c\u1EE7a trang web n\xE0y,\u0110\u0103ng k\xFD nh\u1EADn x\xE9t c\u1EE7a b\u1EA1n,B\u1EA1n c\xF3 ch\u1EAFc ch\u1EAFn mu\u1ED1n x\xF3a b\xECnh lu\u1EADn n\xE0y kh\xF4ng?,Phi\xEAn \u0111\u0103ng nh\u1EADp \u0111\xE3 h\u1EBFt h\u1EA1n. Vui l\xF2ng \u0111\u0103ng nh\u1EADp l\u1EA1i tr\u01B0\u1EDBc khi g\u1EEDi b\xECnh lu\u1EADn.`.split(`,`));
  var Pe = Z2(/* @__PURE__ */ `\u6635\u79F0,\u6635\u79F0\u4E0D\u80FD\u5C11\u4E8E3\u4E2A\u5B57\u7B26,\u90AE\u7BB1,\u8BF7\u586B\u5199\u6B63\u786E\u7684\u90AE\u4EF6\u5730\u5740,\u7F51\u5740,\u53EF\u9009,\u6B22\u8FCE\u8BC4\u8BBA,\u6765\u53D1\u8BC4\u8BBA\u5427~,\u63D0\u4EA4,\u559C\u6B22,\u53D6\u6D88\u559C\u6B22,\u56DE\u590D,\u53D6\u6D88\u56DE\u590D,\u8BC4\u8BBA,\u5237\u65B0,\u52A0\u8F7D\u66F4\u591A...,\u9884\u89C8,\u8868\u60C5,\u4E0A\u4F20\u56FE\u7247,\u79D2\u524D,\u5206\u949F\u524D,\u5C0F\u65F6\u524D,\u5929\u524D,\u521A\u521A,\u6B63\u5728\u4E0A\u4F20,\u767B\u5F55,\u9000\u51FA,\u535A\u4E3B,\u7F6E\u9876,\u5B57,\u8BC4\u8BBA\u5B57\u6570\u5E94\u5728 $0 \u5230 $1 \u5B57\u4E4B\u95F4\uFF01
\u5F53\u524D\u5B57\u6570\uFF1A$2,\u533F\u540D,\u6F5C\u6C34,\u5192\u6CE1,\u5410\u69FD,\u6D3B\u8DC3,\u8BDD\u75E8,\u4F20\u8BF4,\u8868\u60C5\u5305,\u641C\u7D22\u8868\u60C5\u5305,\u4E2A\u4EBA\u8D44\u6599,\u901A\u8FC7,\u5F85\u5BA1\u6838,\u5783\u573E,\u53D6\u6D88\u7F6E\u9876,\u6309\u5012\u5E8F,\u6309\u6B63\u5E8F,\u6309\u70ED\u5EA6,\u4F60\u8BA4\u4E3A\u8FD9\u7BC7\u6587\u7AE0\u600E\u4E48\u6837\uFF1F,\u8BC4\u8BBA\u6B63\u5728\u5BA1\u6838\u4E2D\uFF0C\u5F53\u524D\u4EC5\u81EA\u5DF1\u53EF\u89C1\uFF0C\u5BA1\u6838\u901A\u8FC7\u540E\u516C\u5F00\u53EF\u89C1\u3002,\u8BA2\u9605\u672C\u6587\u8BC4\u8BBA,\u8BA2\u9605\u672C\u7AD9\u8BC4\u8BBA,\u8BA2\u9605\u4F60\u7684\u8BC4\u8BBA\u56DE\u590D,\u786E\u5B9A\u8981\u5220\u9664\u8FD9\u6761\u8BC4\u8BBA\u5417\uFF1F,\u767B\u5F55\u5DF2\u5931\u6548\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55\u540E\u518D\u63D0\u4EA4\u3002`.split(`,`));
  var Q2 = { zh: Pe, "zh-cn": Pe, "zh-tw": Z2(/* @__PURE__ */ `\u66B1\u7A31,\u66B1\u7A31\u4E0D\u80FD\u5C11\u65BC3\u500B\u5B57\u5143,\u90F5\u7BB1,\u8ACB\u586B\u5BEB\u6B63\u78BA\u7684\u90F5\u4EF6\u5730\u5740,\u7DB2\u5740,\u53EF\u9078,\u6B61\u8FCE\u7559\u8A00,\u4F86\u767C\u7559\u8A00\u5427~,\u9001\u51FA,\u559C\u6B61,\u53D6\u6D88\u559C\u6B61,\u56DE\u8986,\u53D6\u6D88\u56DE\u8986,\u7559\u8A00,\u91CD\u6574,\u8F09\u5165\u66F4\u591A...,\u9810\u89BD,\u8868\u60C5,\u4E0A\u50B3\u5716\u7247,\u79D2\u524D,\u5206\u9418\u524D,\u5C0F\u6642\u524D,\u5929\u524D,\u525B\u525B,\u6B63\u5728\u4E0A\u50B3,\u767B\u5165,\u767B\u51FA,\u7BA1\u7406\u8005,\u7F6E\u9802,\u5B57,\u7559\u8A00\u5B57\u6578\u61C9\u5728 $0 \u5230 $1 \u5B57\u4E4B\u9593\uFF01
\u76EE\u524D\u5B57\u6578\uFF1A$2,\u533F\u540D,\u6F5B\u6C34,\u5192\u6CE1,\u5410\u69FD,\u6D3B\u8E8D,\u591A\u8A71,\u50B3\u8AAA,\u8868\u60C5\u5305,\u641C\u5C0B\u8868\u60C5\u5305,\u500B\u4EBA\u8CC7\u6599,\u901A\u904E,\u5F85\u5BE9\u6838,\u5783\u573E,\u53D6\u6D88\u7F6E\u9802,\u6700\u65E9,\u6700\u65B0,\u71B1\u9580,\u4F60\u8A8D\u70BA\u9019\u7BC7\u6587\u7AE0\u600E\u9EBC\u6A23\uFF1F,\u60A8\u7684\u8A55\u8AD6\u6B63\u5728\u5BE9\u6838\u4E2D\uFF0C\u76EE\u524D\u50C5\u60A8\u53EF\u898B\u3002\u5BE9\u6838\u901A\u904E\u5F8C\u5C07\u516C\u958B\u986F\u793A\u3002,\u8A02\u95B1\u6B64\u6587\u7AE0\u7684\u8A55\u8AD6,\u8A02\u95B1\u672C\u7AD9\u7684\u8A55\u8AD6,\u8A02\u95B1\u60A8\u7684\u8A55\u8AD6\u56DE\u8986,\u78BA\u5B9A\u8981\u522A\u9664\u9019\u5247\u7559\u8A00\u55CE\uFF1F,\u767B\u5165\u5DF2\u5931\u6548\uFF0C\u8ACB\u91CD\u65B0\u767B\u5165\u5F8C\u518D\u9001\u51FA\u3002`.split(`,`)), en: we, "en-us": we, ar: Se2, "ar-eg": Se2, fr: Ee2, "fr-fr": Ee2, id: De2, "id-id": De2, it: Oe2, "it-it": Oe2, jp: ke2, "jp-jp": ke2, ko: Ae2, "ko-kr": Ae2, "pt-br": je2, ru: Me2, "ru-ru": Me2, vi: Ne2, "vi-vn": Ne2, de: Ce2, es: Te, "es-mx": Te };
  var Fe = (e4) => e4.trim().toLowerCase().replaceAll(`_`, `-`);
  var Ie2 = { ja: `jp`, "ja-jp": `jp`, pt: `pt-br`, "pt-pt": `pt-br`, "zh-hans": `zh-cn`, "zh-hant": `zh-tw`, "zh-hk": `zh-tw` };
  var Le2 = (e4) => {
    let t4 = Fe(e4);
    if (t4 in Q2) return t4;
    let n4 = Ie2[t4];
    if (n4) return n4;
    let [r4] = t4.split(`-`);
    return r4 in Q2 ? r4 : Ie2[r4] ?? `en-us`;
  };
  var Re2 = (e4) => Q2[Le2(e4)] ?? Q2[`en-us`];
  var ze2 = (e4) => {
    let t4 = Fe(e4);
    if (t4 in Q2) return e4.trim();
    let n4 = Le2(t4);
    return n4 === `en-us` ? `en-US` : n4;
  };
  var Be2 = { latest: `insertedAt_desc`, oldest: `insertedAt_asc`, hottest: `like_desc` };
  var Ve2 = Object.keys(Be2);
  var He2 = /* @__PURE__ */ Symbol(`waline-config`);
  var Ue2 = (e4) => {
    try {
      return decodeURI(e4);
    } catch {
      return e4;
    }
  };
  var We2 = (e4 = ``) => e4.replace(/\/$/u, ``);
  var Ge = (e4) => /^(?:https?:)?\/\//u.test(e4);
  var Ke2 = (e4) => {
    let t4 = We2(e4);
    return Ge(t4) ? t4 : `https://${t4}`;
  };
  var qe2 = (e4) => Array.isArray(e4) ? e4 : typeof e4 == `number` && e4 > 0 && [0, e4];
  var Je2 = (e4, t4) => e4 == null || e4 === true ? t4 : e4 === false ? null : e4;
  var Ye2 = ({ serverURL: e4, path: t4 = location.pathname, lang: n4 = typeof navigator > `u` ? `en-US` : navigator.language, locale: r4, meta: i3 = [`nick`, `mail`, `link`], requiredMeta: a5 = [], dark: o4 = false, pageSize: s3 = 10, wordLimit: c3, noCopyright: l3 = false, noRss: u3 = false, login: d3 = `enable`, recaptchaV3Key: f3 = ``, turnstileKey: p4 = ``, pow: m3 = false, commentSorting: h4 = `latest`, emoji: g4 = G2, imageUploader: _3, highlighter: v2, texRenderer: y2, search: b2, reaction: x2, ...S3 }) => ({ serverURL: Ke2(e4), path: Ue2(t4), lang: ze2(n4), locale: { ...Re2(ze2(n4)), ...typeof r4 == `object` ? r4 : {} }, wordLimit: qe2(c3), meta: W3(i3), requiredMeta: W3(a5).filter((e5) => W3(i3).includes(e5)), dark: o4, pageSize: s3, commentSorting: h4, login: d3, noCopyright: l3, noRss: u3, recaptchaV3Key: f3, turnstileKey: p4, pow: m3, ...S3, reaction: x2 === true ? ve2 : x2 || null, imageUploader: Je2(_3, K2), highlighter: Je2(v2, X3), texRenderer: Je2(y2, ye), emoji: Je2(g4, G2), search: Je2(b2, q2(n4)) });
  var $2 = (e4) => typeof e4 == `string`;
  var Xe2 = `{--waline-white:#000;--waline-light-grey:#666;--waline-dark-grey:#999;--waline-color:#888;--waline-bg-color:#1e1e1e;--waline-bg-color-light:#272727;--waline-bg-color-hover: #444;--waline-border-color:#333;--waline-disable-bg-color:#444;--waline-disable-color:#272727;--waline-bq-color:#272727;--waline-info-bg-color:#272727;--waline-info-color:#666}`;
  var Ze2 = (e4) => $2(e4) ? e4 === `auto` ? `@media(prefers-color-scheme:dark){body${Xe2}}` : `${e4}${Xe2}` : e4 === true ? `:root${Xe2}` : ``;
  var Qe2 = (e4, t4) => {
    let n4 = e4.toString();
    for (; n4.length < t4; ) n4 = `0${n4}`;
    return n4;
  };
  var $e2 = (e4) => {
    let t4 = Qe2(e4.getDate(), 2), n4 = Qe2(e4.getMonth() + 1, 2);
    return `${Qe2(e4.getFullYear(), 2)}-${n4}-${t4}`;
  };
  var et2 = (e4, t4, n4) => {
    if (!e4) return ``;
    let r4 = $2(e4) ? new Date(e4.includes(` `) ? e4.replaceAll(`-`, `/`) : e4) : e4, i3 = t4.getTime() - r4.getTime(), a5 = Math.floor(i3 / 864e5);
    if (a5 === 0) {
      let e5 = i3 % 864e5, t5 = Math.floor(e5 / 36e5);
      if (t5 === 0) {
        let t6 = e5 % 36e5, r5 = Math.floor(t6 / 6e4);
        if (r5 === 0) {
          let e6 = t6 % 6e4;
          return `${Math.round(e6 / 1e3)} ${n4.seconds}`;
        }
        return `${r5} ${n4.minutes}`;
      }
      return `${t5} ${n4.hours}`;
    }
    return a5 < 0 ? n4.now : a5 < 8 ? `${a5} ${n4.days}` : $e2(r4);
  };
  var tt3 = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/u;
  var nt2 = (e4) => tt3.test(e4);
  var rt2 = useStorage(`WALINE_EMOJI`, {});
  var it2 = (e4) => /@[0-9]+\.[0-9]+\.[0-9]+/u.test(e4);
  var at2 = (e4) => {
    let t4 = it2(e4);
    if (t4) {
      let t5 = rt2.value[e4];
      if (t5) return Promise.resolve(t5);
    }
    return fetch(`${e4}/info.json`).then((e5) => e5.json()).then((n4) => {
      let r4 = { folder: e4, ...n4 };
      return t4 && (rt2.value[e4] = r4), r4;
    });
  };
  var ot2 = (e4, t4 = ``, n4 = ``, r4 = ``) => `${t4 ? `${t4}/` : ``}${n4}${e4}${r4 ? `.${r4}` : ``}`;
  var st2 = async (e4) => {
    let t4 = await Promise.all((e4 ?? []).map(async (e5) => {
      if (!$2(e5)) return e5;
      let t5 = We2(e5);
      try {
        return await at2(t5);
      } catch (e6) {
        return console.error(`[Waline] Failed to load emoji preset ${t5}`, e6), null;
      }
    })), n4 = { tabs: [], map: {} };
    return t4.forEach((e5) => {
      if (!e5) return;
      let { name: t5, folder: r4, icon: i3, prefix: a5 = ``, type: o4, items: s3 } = e5;
      n4.tabs.push({ name: t5, icon: ot2(i3, r4, a5, o4), items: s3.map((e6) => {
        let t6 = `${a5}${e6}`;
        return n4.map[t6] = ot2(e6, r4, a5, o4), t6;
      }) });
    }), n4;
  };
  var ct2 = (e4) => {
    e4.name !== `AbortError` && console.error(e4.message);
  };
  var lt2 = (e4) => e4 instanceof HTMLElement ? e4 : $2(e4) ? document.querySelector(e4) : null;
  var ut2 = (e4) => {
    let t4 = [...e4].find((e5) => e5.type.includes(`image`));
    return t4 ? t4.getAsFile() : null;
  };
  var dt2 = /\$.*?\$/u;
  var ft2 = /^\$(.*?)\$/u;
  var pt2 = /^(?:\s{0,3})\$\$((?:[^\n]|\n[^\n])+?)\n{0,1}\$\$/u;
  var mt2 = (e4) => [{ name: `blockMath`, level: `block`, tokenizer(t4) {
    let n4 = pt2.exec(t4);
    if (n4 != null) return { type: `html`, raw: n4[0], text: e4(true, n4[1]) };
  } }, { name: `inlineMath`, level: `inline`, start(e5) {
    let t4 = e5.search(dt2);
    return t4 === -1 ? e5.length : t4;
  }, tokenizer(t4) {
    let n4 = ft2.exec(t4);
    if (n4 != null) return { type: `html`, raw: n4[0], text: e4(false, n4[1]) };
  } }];
  var ht2 = (e4 = ``, t4 = {}) => e4.replaceAll(/:(.+?):/gu, (e5, n4) => t4[n4] ? `<img class="wl-emoji" src="${t4[n4]}" alt="${n4}">` : e5);
  var gt2;
  var _t2;
  var vt2;
  var yt2 = (e4, t4) => {
    if (_t2 && gt2 === e4 && vt2 === t4) return _t2;
    let n4 = new fe2();
    if (n4.setOptions({ breaks: true }), e4 && n4.use(markedHighlight({ highlight: e4 })), t4) {
      let e5 = mt2(t4);
      n4.use({ extensions: e5 });
    }
    return _t2 = n4, gt2 = e4, vt2 = t4, n4;
  };
  var bt2 = (e4, { emojiMap: t4, highlighter: n4, texRenderer: r4 }) => yt2(n4, r4).parse(ht2(e4, t4));
  var xt2 = (e4) => {
    let { path: t4 } = e4.dataset;
    return t4?.length ? t4 : null;
  };
  var St2 = (e4) => e4.match(/[\w\d\s,.\u00C0-\u024F\u0400-\u04FF]+/giu);
  var Ct2 = (e4) => e4.match(/[\u4E00-\u9FD5]/gu);
  var wt2 = (e4) => (St2(e4)?.reduce((e5, t4) => e5 + ([``, `,`, `.`].includes(t4.trim()) ? 0 : t4.trim().split(/\s+/u).length), 0) ?? 0) + (Ct2(e4)?.length ?? 0);
  var Tt2 = async () => {
    let { userAgentData: e4 } = navigator, t4 = navigator.userAgent;
    if (!e4) return t4;
    let n4;
    try {
      n4 = await e4.getHighEntropyValues([`platformVersion`]);
    } catch {
      return t4;
    }
    let { platformVersion: r4 } = n4;
    if (!r4) return t4;
    if (e4?.platform === `Windows` && Math.trunc(Number(r4.split(`.`)[0])) >= 13 && (t4 = t4.replace(`Windows NT 10.0`, `Windows NT 11.0`)), e4?.platform === `macOS`) {
      let e5 = r4.split(`.`), n5 = Math.trunc(Number(e5?.[0])), i3 = Math.trunc(Number(e5?.[1]));
      (n5 > 10 || n5 === 10 && i3 >= 15) && (t4 = t4.replace(`Mac OS X 10_15_7`, `Mac OS X ${r4.replaceAll(`.`, `_`)}`));
    }
    return t4;
  };
  var Et2 = ({ serverURL: e4, path: t4 = window.location.pathname, selector: r4 = `.waline-comment-count`, lang: i3 = navigator.language }) => {
    let a5 = new AbortController(), o4 = document.querySelectorAll(r4);
    return o4.length > 0 && l({ serverURL: Ke2(e4), paths: Array.from(o4, (e5) => Ue2(xt2(e5) ?? t4)), lang: i3, signal: a5.signal }).then((e5) => {
      o4.forEach((t5, n4) => {
        t5.textContent = e5[n4].toString();
      });
    }).catch(ct2), a5.abort.bind(a5);
  };
  var Dt2 = () => useStorage(`WALINE_USER_META`, { nick: ``, mail: ``, link: `` });
  var Ot2 = (e4) => e4 ? ref(e4.orig ?? ``) : useStorage(`WALINE_COMMENT_BOX_EDITOR`, ``);
  var kt2 = useStorage(`WALINE_LIKE`, []);
  var At2 = () => kt2;
  var jt2 = useStorage(`WALINE_REACTION`, {});
  var Mt2 = () => jt2;
  var Nt2 = {};
  var Pt2 = (e4) => {
    let t4 = Nt2[e4] ??= (0, import_recaptcha_v3.load)(e4, { useRecaptchaNet: true, autoHideBadge: true });
    return { execute: (e5) => t4.then((t5) => t5.execute(e5)) };
  };
  var Ft2 = useStorage(`WALINE_STAR`, {});
  var Lt2 = null;
  var Rt2 = async () => {
    if (typeof window > `u`) throw TypeError(`Turnstile requires a browser environment`);
    if (!window.turnstile) {
      if (!Lt2) {
        let { load: e4 } = useScriptTag(`https://challenges.cloudflare.com/turnstile/v0/api.js`, void 0, { async: false, immediate: false });
        Lt2 = (async () => {
          try {
            return await e4();
          } catch (e5) {
            throw Lt2 = null, e5;
          }
        })();
      }
      await Lt2;
    }
  };
  var zt2 = (e4) => ({ execute: async (t4) => {
    await Rt2();
    let { turnstile: n4 } = window;
    if (!n4) throw Error(`Turnstile failed to load`);
    let r4 = document.querySelector(`.wl-captcha-container`);
    if (!r4) throw Error(`Turnstile container not found`);
    return new Promise((i3, a5) => {
      let o4 = { settled: false }, s3 = (e5, t5) => {
        o4.settled || (o4.settled = true, o4.timer !== void 0 && clearTimeout(o4.timer), t5 ? a5(t5) : e5 != null && i3(e5));
      };
      o4.timer = setTimeout(() => {
        s3(void 0, /* @__PURE__ */ Error(`Turnstile render timed out`));
      }, 1e4);
      try {
        n4.ready(() => {
          if (!o4.settled) try {
            n4.render(r4, { sitekey: e4, action: t4, size: `compact`, callback: (e5) => {
              s3(e5);
            }, "error-callback": () => {
              s3(void 0, /* @__PURE__ */ Error(`Turnstile verification failed`));
            } });
          } catch (e5) {
            s3(void 0, e5 instanceof Error ? e5 : /* @__PURE__ */ Error(`Turnstile render failed`));
          }
        });
      } catch (e5) {
        s3(void 0, e5 instanceof Error ? e5 : /* @__PURE__ */ Error(`Turnstile render failed`));
      }
    });
  } });
  var Bt2 = useStorage(`WALINE_USER`, {});
  var Vt2 = () => Bt2;
  var Ht2 = (e4, t4, n4) => {
    if (t4.type === `edit`) for (let r4 of e4) {
      let e5 = r4.objectId === t4.objectId ? r4 : r4.children?.find(({ objectId: e6 }) => e6 === t4.objectId);
      if (e5) {
        e5.comment = n4.comment, e5.orig = n4.orig;
        break;
      }
    }
    else if (t4.type === `reply`) {
      if (!(`rid` in n4)) return 0;
      let t5 = e4.find(({ objectId: e5 }) => e5 === n4.rid);
      t5 && (Array.isArray(t5.children) || (t5.children = []), t5.children.push(n4));
    } else if (!(`rid` in n4)) return e4.unshift(n4), 1;
    return 0;
  };
  var Ut2 = `3.17.0`;
  var Wt2 = ({ size: e4 }) => h2(`svg`, { class: `wl-close-icon`, viewBox: `0 0 1024 1024`, width: e4, height: e4 }, [h2(`path`, { d: `M697.173 85.333h-369.92c-144.64 0-241.92 101.547-241.92 252.587v348.587c0 150.613 97.28 252.16 241.92 252.16h369.92c144.64 0 241.494-101.547 241.494-252.16V337.92c0-151.04-96.854-252.587-241.494-252.587z`, fill: `currentColor` }), h2(`path`, { d: `m640.683 587.52-75.947-75.861 75.904-75.862a37.29 37.29 0 0 0 0-52.778 37.205 37.205 0 0 0-52.779 0l-75.946 75.818-75.862-75.946a37.419 37.419 0 0 0-52.821 0 37.419 37.419 0 0 0 0 52.821l75.947 75.947-75.776 75.733a37.29 37.29 0 1 0 52.778 52.821l75.776-75.776 75.947 75.947a37.376 37.376 0 0 0 52.779-52.821z`, fill: `#888` })]);
  var Gt2 = () => h2(`svg`, { viewBox: `0 0 1024 1024`, width: `24`, height: `24` }, h2(`path`, { d: `m341.013 394.667 27.755 393.45h271.83l27.733-393.45h64.106l-28.01 397.952a64 64 0 0 1-63.83 59.498H368.768a64 64 0 0 1-63.83-59.52l-28.053-397.93h64.128zm139.307 19.818v298.667h-64V414.485h64zm117.013 0v298.667h-64V414.485h64zM181.333 288h640v64h-640v-64zm453.483-106.667v64h-256v-64h256z`, fill: `red` }));
  var Kt2 = () => h2(`svg`, { viewBox: `0 0 1024 1024`, width: `24`, height: `24` }, h2(`path`, { d: `M563.2 463.3 677 540c1.7 1.2 3.7 1.8 5.8 1.8.7 0 1.4-.1 2-.2 2.7-.5 5.1-2.1 6.6-4.4l25.3-37.8c1.5-2.3 2.1-5.1 1.6-7.8s-2.1-5.1-4.4-6.6l-73.6-49.1 73.6-49.1c2.3-1.5 3.9-3.9 4.4-6.6.5-2.7 0-5.5-1.6-7.8l-25.3-37.8a10.1 10.1 0 0 0-6.6-4.4c-.7-.1-1.3-.2-2-.2-2.1 0-4.1.6-5.8 1.8l-113.8 76.6c-9.2 6.2-14.7 16.4-14.7 27.5.1 11 5.5 21.3 14.7 27.4zM387 348.8h-45.5c-5.7 0-10.4 4.7-10.4 10.4v153.3c0 5.7 4.7 10.4 10.4 10.4H387c5.7 0 10.4-4.7 10.4-10.4V359.2c0-5.7-4.7-10.4-10.4-10.4zm333.8 241.3-41-20a10.3 10.3 0 0 0-8.1-.5c-2.6.9-4.8 2.9-5.9 5.4-30.1 64.9-93.1 109.1-164.4 115.2-5.7.5-9.9 5.5-9.5 11.2l3.9 45.5c.5 5.3 5 9.5 10.3 9.5h.9c94.8-8 178.5-66.5 218.6-152.7 2.4-5 .3-11.2-4.8-13.6zm186-186.1c-11.9-42-30.5-81.4-55.2-117.1-24.1-34.9-53.5-65.6-87.5-91.2-33.9-25.6-71.5-45.5-111.6-59.2-41.2-14-84.1-21.1-127.8-21.1h-1.2c-75.4 0-148.8 21.4-212.5 61.7-63.7 40.3-114.3 97.6-146.5 165.8-32.2 68.1-44.3 143.6-35.1 218.4 9.3 74.8 39.4 145 87.3 203.3.1.2.3.3.4.5l36.2 38.4c1.1 1.2 2.5 2.1 3.9 2.6 73.3 66.7 168.2 103.5 267.5 103.5 73.3 0 145.2-20.3 207.7-58.7 37.3-22.9 70.3-51.5 98.1-85 27.1-32.7 48.7-69.5 64.2-109.1 15.5-39.7 24.4-81.3 26.6-123.8 2.4-43.6-2.5-87-14.5-129zm-60.5 181.1c-8.3 37-22.8 72-43 104-19.7 31.1-44.3 58.6-73.1 81.7-28.8 23.1-61 41-95.7 53.4-35.6 12.7-72.9 19.1-110.9 19.1-82.6 0-161.7-30.6-222.8-86.2l-34.1-35.8c-23.9-29.3-42.4-62.2-55.1-97.7-12.4-34.7-18.8-71-19.2-107.9-.4-36.9 5.4-73.3 17.1-108.2 12-35.8 30-69.2 53.4-99.1 31.7-40.4 71.1-72 117.2-94.1 44.5-21.3 94-32.6 143.4-32.6 49.3 0 97 10.8 141.8 32 34.3 16.3 65.3 38.1 92 64.8 26.1 26 47.5 56 63.6 89.2 16.2 33.2 26.6 68.5 31 105.1 4.6 37.5 2.7 75.3-5.6 112.3z`, fill: `currentColor` }));
  var qt2 = () => h2(`svg`, { viewBox: `0 0 1024 1024`, width: `24`, height: `24` }, [h2(`path`, { d: `M784 112H240c-88 0-160 72-160 160v480c0 88 72 160 160 160h544c88 0 160-72 160-160V272c0-88-72-160-160-160zm96 640c0 52.8-43.2 96-96 96H240c-52.8 0-96-43.2-96-96V272c0-52.8 43.2-96 96-96h544c52.8 0 96 43.2 96 96v480z`, fill: `currentColor` }), h2(`path`, { d: `M352 480c52.8 0 96-43.2 96-96s-43.2-96-96-96-96 43.2-96 96 43.2 96 96 96zm0-128c17.6 0 32 14.4 32 32s-14.4 32-32 32-32-14.4-32-32 14.4-32 32-32zm462.4 379.2-3.2-3.2-177.6-177.6c-25.6-25.6-65.6-25.6-91.2 0l-80 80-36.8-36.8c-25.6-25.6-65.6-25.6-91.2 0L200 728c-4.8 6.4-8 14.4-8 24 0 17.6 14.4 32 32 32 9.6 0 16-3.2 22.4-9.6L380.8 640l134.4 134.4c6.4 6.4 14.4 9.6 24 9.6 17.6 0 32-14.4 32-32 0-9.6-4.8-17.6-9.6-24l-52.8-52.8 80-80L769.6 776c6.4 4.8 12.8 8 20.8 8 17.6 0 32-14.4 32-32 0-8-3.2-16-8-20.8z`, fill: `currentColor` })]);
  var Jt2 = ({ active: e4 = false }) => h2(`svg`, { viewBox: `0 0 1024 1024`, width: `24`, height: `24` }, [h2(`path`, { d: `M850.654 323.804c-11.042-25.625-26.862-48.532-46.885-68.225-20.022-19.61-43.258-34.936-69.213-45.73-26.78-11.124-55.124-16.727-84.375-16.727-40.622 0-80.256 11.123-114.698 32.135A214.79 214.79 0 0 0 512 241.819a214.79 214.79 0 0 0-23.483-16.562c-34.442-21.012-74.076-32.135-114.698-32.135-29.25 0-57.595 5.603-84.375 16.727-25.872 10.711-49.19 26.12-69.213 45.73-20.105 19.693-35.843 42.6-46.885 68.225-11.453 26.615-17.303 54.877-17.303 83.963 0 27.439 5.603 56.03 16.727 85.117 9.31 24.307 22.659 49.52 39.715 74.981 27.027 40.293 64.188 82.316 110.33 124.915 76.465 70.615 152.189 119.394 155.402 121.371l19.528 12.525c8.652 5.52 19.776 5.52 28.427 0l19.529-12.525c3.213-2.06 78.854-50.756 155.401-121.371 46.143-42.6 83.304-84.622 110.33-124.915 17.057-25.46 30.487-50.674 39.716-74.981 11.124-29.087 16.727-57.678 16.727-85.117.082-29.086-5.768-57.348-17.221-83.963z${e4 ? `` : `M512 761.5S218.665 573.55 218.665 407.767c0-83.963 69.461-152.023 155.154-152.023 60.233 0 112.473 33.618 138.181 82.727 25.708-49.109 77.948-82.727 138.18-82.727 85.694 0 155.155 68.06 155.155 152.023C805.335 573.551 512 761.5 512 761.5z`}`, fill: e4 ? `red` : `currentColor` })]);
  var Yt2 = () => h2(`svg`, { viewBox: `0 0 1024 1024`, width: `24`, height: `24` }, [h2(`path`, { d: `M710.816 654.301c70.323-96.639 61.084-230.578-23.705-314.843-46.098-46.098-107.183-71.109-172.28-71.109-65.008 0-126.092 25.444-172.28 71.109-45.227 46.098-70.756 107.183-70.756 172.106 0 64.923 25.444 126.007 71.194 172.106 46.099 46.098 107.184 71.109 172.28 71.109 51.414 0 100.648-16.212 142.824-47.404l126.53 126.006c7.058 7.06 16.297 10.979 26.406 10.979 10.105 0 19.343-3.919 26.402-10.979 14.467-14.467 14.467-38.172 0-52.723L710.816 654.301zm-315.107-23.265c-65.88-65.88-65.88-172.54 0-238.42 32.069-32.07 74.245-49.149 119.471-49.149 45.227 0 87.407 17.603 119.472 49.149 65.88 65.879 65.88 172.539 0 238.42-63.612 63.178-175.242 63.178-238.943 0zm0 0`, fill: `currentColor` }), h2(`path`, { d: `M703.319 121.603H321.03c-109.8 0-199.469 89.146-199.469 199.38v382.034c0 109.796 89.236 199.38 199.469 199.38h207.397c20.653 0 37.384-16.645 37.384-37.299 0-20.649-16.731-37.296-37.384-37.296H321.03c-68.582 0-124.352-55.77-124.352-124.267V321.421c0-68.496 55.77-124.267 124.352-124.267h382.289c68.582 0 124.352 55.771 124.352 124.267V524.72c0 20.654 16.736 37.299 37.385 37.299 20.654 0 37.384-16.645 37.384-37.299V320.549c-.085-109.8-89.321-198.946-199.121-198.946zm0 0`, fill: `currentColor` })]);
  var Xt2 = () => h2(`svg`, { width: `16`, height: `16`, ariaHidden: `true` }, h2(`path`, { d: `M14.85 3H1.15C.52 3 0 3.52 0 4.15v7.69C0 12.48.52 13 1.15 13h13.69c.64 0 1.15-.52 1.15-1.15v-7.7C16 3.52 15.48 3 14.85 3zM9 11H7V8L5.5 9.92 4 8v3H2V5h2l1.5 2L7 5h2v6zm2.99.5L9.5 8H11V5h2v3h1.5l-2.51 3.5z`, fill: `currentColor` }));
  var Zt2 = () => h2(`svg`, { viewBox: `0 0 1024 1024`, width: `24`, height: `24` }, h2(`path`, { d: `M810.667 213.333a64 64 0 0 1 64 64V704a64 64 0 0 1-64 64H478.336l-146.645 96.107a21.333 21.333 0 0 1-33.024-17.856V768h-85.334a64 64 0 0 1-64-64V277.333a64 64 0 0 1 64-64h597.334zm0 64H213.333V704h149.334v63.296L459.243 704h351.424V277.333zm-271.36 213.334v64h-176.64v-64h176.64zm122.026-128v64H362.667v-64h298.666z`, fill: `currentColor` }));
  var Qt2 = () => h2(`svg`, { viewBox: `0 0 1024 1024`, width: `24`, height: `24` }, h2(`path`, { d: `M813.039 318.772L480.53 651.278H360.718V531.463L693.227 198.961C697.904 194.284 704.027 192 710.157 192C716.302 192 722.436 194.284 727.114 198.961L813.039 284.88C817.72 289.561 820 295.684 820 301.825C820 307.95 817.72 314.093 813.039 318.772ZM710.172 261.888L420.624 551.431V591.376H460.561L750.109 301.825L710.172 261.888ZM490.517 291.845H240.906V771.09H720.156V521.479C720.156 504.947 733.559 491.529 750.109 491.529C766.653 491.529 780.063 504.947 780.063 521.479V791.059C780.063 813.118 762.18 831 740.125 831H220.937C198.882 831 181 813.118 181 791.059V271.872C181 249.817 198.882 231.935 220.937 231.935H490.517C507.06 231.935 520.47 245.352 520.47 261.888C520.47 278.424 507.06 291.845 490.517 291.845Z`, fill: `currentColor` }));
  var $t2 = () => h2(`svg`, { class: `verified-icon`, viewBox: `0 0 1024 1024`, width: `14`, height: `14` }, h2(`path`, { d: `m894.4 461.56-54.4-63.2c-10.4-12-18.8-34.4-18.8-50.4v-68c0-42.4-34.8-77.2-77.2-77.2h-68c-15.6 0-38.4-8.4-50.4-18.8l-63.2-54.4c-27.6-23.6-72.8-23.6-100.8 0l-62.8 54.8c-12 10-34.8 18.4-50.4 18.4h-69.2c-42.4 0-77.2 34.8-77.2 77.2v68.4c0 15.6-8.4 38-18.4 50l-54 63.6c-23.2 27.6-23.2 72.4 0 100l54 63.6c10 12 18.4 34.4 18.4 50v68.4c0 42.4 34.8 77.2 77.2 77.2h69.2c15.6 0 38.4 8.4 50.4 18.8l63.2 54.4c27.6 23.6 72.8 23.6 100.8 0l63.2-54.4c12-10.4 34.4-18.8 50.4-18.8h68c42.4 0 77.2-34.8 77.2-77.2v-68c0-15.6 8.4-38.4 18.8-50.4l54.4-63.2c23.2-27.6 23.2-73.2-.4-100.8zm-216-25.2-193.2 193.2a30 30 0 0 1-42.4 0l-96.8-96.8a30.16 30.16 0 0 1 0-42.4c11.6-11.6 30.8-11.6 42.4 0l75.6 75.6 172-172c11.6-11.6 30.8-11.6 42.4 0 11.6 11.6 11.6 30.8 0 42.4z`, fill: `#27ae60` }));
  var en2 = () => h2(`svg`, { class: `administrator-icon`, viewBox: `0 0 1024 1024`, width: `14`, height: `14` }, [h2(`path`, { d: `M461.6 129.56C489.6 105.96 534.8 105.96 562.4 129.56L625.6 183.96C637.6 194.36 660.4 202.76 676 202.76H744C786.4 202.76 821.2 237.56 821.2 279.96V347.96C821.2 363.96 829.6 386.36 840 398.36L894.4 461.56C918 489.16 918 534.76 894.8 562.36L840.4 625.56C830 637.56 821.6 660.36 821.6 675.96V743.96C821.6 786.36 786.8 821.16 744.4 821.16H676.4C660.4 821.16 638 829.56 626 839.96L562.8 894.36C534.8 917.96 489.6 917.96 462 894.36L398.8 839.96C386.8 829.56 364 821.16 348.4 821.16H279.2C236.8 821.16 202 786.36 202 743.96V675.56C201.999 659.96 193.6 637.56 183.6 625.56L129.6 561.96C106.4 534.36 106.4 489.56 129.6 461.96L183.6 398.36C193.6 386.359 202 363.959 202 348.36V279.96C202 237.56 236.8 202.76 279.2 202.76H348.4C364 202.76 386.8 194.36 398.8 184.36L461.6 129.56ZM549.567 331.896C530.047 303.082 486.645 306.12 471.433 337.412L442.175 396.526C435.587 409.848 422.856 419.097 408.146 421.226L342.706 430.726C340.776 431 338.884 431.397 336.993 431.946C303.482 441.361 292.756 483.493 317.671 507.812L364.975 553.96C375.623 564.321 380.507 579.299 377.991 593.954L366.917 659.102C366.595 661.03 366.355 662.967 366.279 664.923C364.906 699.688 401.683 722.937 432.514 706.738L491.05 675.966C504.217 669.068 519.954 669.069 533.121 675.966L591.675 706.738C593.406 707.645 595.174 708.432 597.028 709.104C629.666 721.205 663.139 693.382 657.273 659.102L646.069 593.954C643.42 579.176 648.24 564.083 659.001 553.6L706.315 507.461C707.687 506.118 708.994 504.66 710.215 503.127C731.779 475.809 715.737 435.41 681.281 430.365L615.839 420.874C601.13 418.745 588.4 409.486 581.821 396.174L552.562 337.052C551.644 335.284 550.674 333.551 549.567 331.896Z`, fill: `#f59831` })]);
  var tn2 = ({ size: e4 = 100 }) => h2(`svg`, { width: e4, height: e4, viewBox: `0 0 100 100`, preserveAspectRatio: `xMidYMid` }, h2(`circle`, { cx: 50, cy: 50, fill: `none`, stroke: `currentColor`, strokeWidth: `4`, r: `40`, "stroke-dasharray": `85 30` }, h2(`animateTransform`, { attributeName: `transform`, type: `rotate`, repeatCount: `indefinite`, dur: `1s`, values: `0 50 50;360 50 50`, keyTimes: `0;1` })));
  var nn2 = () => h2(`svg`, { width: 24, height: 24, fill: `currentcolor`, viewBox: `0 0 24 24` }, [h2(`path`, { style: `transform: translateY(0.5px)`, d: `M18.968 10.5H15.968V11.484H17.984V12.984H15.968V15H14.468V9H18.968V10.5V10.5ZM8.984 9C9.26533 9 9.49967 9.09367 9.687 9.281C9.87433 9.46833 9.968 9.70267 9.968 9.984V10.5H6.499V13.5H8.468V12H9.968V14.016C9.968 14.2973 9.87433 14.5317 9.687 14.719C9.49967 14.9063 9.26533 15 8.984 15H5.984C5.70267 15 5.46833 14.9063 5.281 14.719C5.09367 14.5317 5 14.2973 5 14.016V9.985C5 9.70367 5.09367 9.46933 5.281 9.282C5.46833 9.09467 5.70267 9.001 5.984 9.001H8.984V9ZM11.468 9H12.968V15H11.468V9V9Z` }), h2(`path`, { d: `M18.5 3H5.75C3.6875 3 2 4.6875 2 6.75V18C2 20.0625 3.6875 21.75 5.75 21.75H18.5C20.5625 21.75 22.25 20.0625 22.25 18V6.75C22.25 4.6875 20.5625 3 18.5 3ZM20.75 18C20.75 19.2375 19.7375 20.25 18.5 20.25H5.75C4.5125 20.25 3.5 19.2375 3.5 18V6.75C3.5 5.5125 4.5125 4.5 5.75 4.5H18.5C19.7375 4.5 20.75 5.5125 20.75 6.75V18Z` })]);
  var rn2 = () => h2(`svg`, { width: `16`, height: `16`, viewBox: `0 0 24 24` }, h2(`g`, { transform: `translate(0 -1028.4)` }, h2(`g`, {}, [h2(`path`, { d: `m4 1031.4c-1.1046 0-2 0.9-2 2v16c0 1.1 0.8954 2 2 2h16c1.105 0 2-0.9 2-2v-16c0-1.1-0.895-2-2-2h-16z`, fill: `#d35400` }), h2(`path`, { d: `m4 2c-1.1046 0-2 0.8954-2 2v16c0 1.105 0.8954 2 2 2h16c1.105 0 2-0.895 2-2v-16c0-1.1046-0.895-2-2-2h-16z`, transform: `translate(0 1028.4)`, fill: `#e67e22` }), h2(`path`, { d: `m5 1034.4v2.3c6.443 0 11.667 5.2 11.667 11.7h2.333c0-7.8-6.268-14-14-14zm0 4.6v2.4c3.866 0 7 3.1 7 7h2.333c0-5.2-4.178-9.4-9.333-9.4zm2.0417 5.3c-1.1276 0-2.0417 0.9-2.0417 2s0.9141 2.1 2.0417 2.1c1.1275 0 2.0416-1 2.0416-2.1s-0.9141-2-2.0416-2z`, fill: `#d35400` }), h2(`path`, { d: `m5 1033.4v2.3c6.443 0 11.667 5.2 11.667 11.7h2.333c0-7.8-6.268-14-14-14zm0 4.6v2.4c3.866 0 7 3.1 7 7h2.333c0-5.2-4.178-9.4-9.333-9.4zm2.0417 5.3c-1.1276 0-2.0417 0.9-2.0417 2s0.9141 2.1 2.0417 2.1c1.1275 0 2.0416-1 2.0416-2.1s-0.9141-2-2.0416-2z`, fill: `#ecf0f1` })])));
  var an2 = () => h2(`svg`, { fill: `currentColor`, width: `24`, height: `24`, viewBox: `-3 0 19 19`, class: `cf-icon-svg` }, h2(`path`, { d: `M.926 12.818a1.403 1.403 0 1 1 0 1.984 1.402 1.402 0 0 1 0-1.984zm10.531 2.357a1.03 1.03 0 0 1-1.029-1.03 8.775 8.775 0 0 0-.694-3.438A8.826 8.826 0 0 0 1.591 5.31a1.03 1.03 0 1 1 0-2.059 10.817 10.817 0 0 1 4.24.857 10.893 10.893 0 0 1 3.463 2.334 10.867 10.867 0 0 1 3.19 7.703 1.027 1.027 0 0 1-1.027 1.029zm-4.538 0a1.03 1.03 0 0 1-1.029-1.03 4.297 4.297 0 0 0-4.299-4.298 1.03 1.03 0 0 1 0-2.059 6.362 6.362 0 0 1 5.857 3.883 6.298 6.298 0 0 1 .5 2.475 1.03 1.03 0 0 1-1.029 1.029z` }));
  var on2 = { key: 0, class: `wl-reaction` };
  var sn2 = [`textContent`];
  var cn2 = { class: `wl-reaction-list` };
  var ln2 = [`aria-label`, `aria-pressed`, `onClick`, `onKeydown`];
  var un2 = { class: `wl-reaction-img` };
  var dn2 = [`src`, `alt`];
  var fn2 = [`textContent`];
  var pn2 = [`textContent`];
  var mn2 = /* @__PURE__ */ defineComponent({ __name: `ArticleReaction`, setup(e4) {
    let t4 = Mt2(), n4 = inject(He2), i3 = ref(-1), a5 = ref([]), o4 = computed2(() => n4.value.locale), s3 = computed2(() => {
      let { reaction: e5 } = n4.value;
      return e5?.length ? e5 : null;
    }), c3 = computed2(() => {
      let { path: e5 } = n4.value;
      return s3.value?.map((n5, r4) => ({ icon: n5, desc: o4.value[`reaction${r4}`], active: t4.value[e5] === r4 })) ?? null;
    }), l3, d3 = async () => {
      let { serverURL: e5, lang: t5, path: i4 } = n4.value;
      if (!s3.value) return;
      let o5 = new AbortController();
      l3 = o5.abort.bind(o5);
      try {
        let [n5] = await r({ serverURL: e5, lang: t5, paths: [i4], type: s3.value.map((e6, t6) => `reaction${t6}`), signal: o5.signal });
        a5.value = s3.value.map((e6, t6) => n5[`reaction${t6}`]);
      } catch (e6) {
        if (e6 instanceof Error && e6.name === `AbortError`) return;
        console.error(`[Waline] Failed to fetch reaction data`, e6);
      }
    }, f3 = async (e5) => {
      if (i3.value !== -1) return;
      let { serverURL: r4, lang: o5, path: s4 } = n4.value, c4 = t4.value[s4], l4 = [...a5.value];
      i3.value = e5;
      try {
        c4 != null && (await i({ serverURL: r4, lang: o5, path: s4, type: `reaction${c4}`, action: `desc` }), a5.value[c4] = Math.max((a5.value[c4] ?? 0) - 1, 0)), c4 !== e5 && (await i({ serverURL: r4, lang: o5, path: s4, type: `reaction${e5}` }), a5.value[e5] = (a5.value[e5] ?? 0) + 1), c4 === e5 ? delete t4.value[s4] : t4.value[s4] = e5;
      } catch (e6) {
        a5.value = l4, c4 == null ? delete t4.value[s4] : t4.value[s4] = c4, console.error(`[Waline] Failed to update reaction counter`, e6);
      } finally {
        i3.value = -1;
      }
    };
    return onMounted(() => {
      watchImmediate(() => [n4.value.serverURL, n4.value.path], () => d3());
    }), onUnmounted(() => {
      l3?.();
    }), (e5, t5) => c3.value ? (openBlock(), createElementBlock(`div`, on2, [createBaseVNode(`div`, { class: `wl-reaction-title`, textContent: toDisplayString(o4.value.reactionTitle) }, null, 8, sn2), createBaseVNode(`ul`, cn2, [(openBlock(true), createElementBlock(Fragment, null, renderList(c3.value, ({ active: e6, icon: t6, desc: n5 }, r4) => (openBlock(), createElementBlock(`li`, { key: r4, class: normalizeClass([`wl-reaction-item`, { active: e6 }]), role: `button`, tabindex: `0`, "aria-label": n5, "aria-pressed": e6, onClick: (e7) => f3(r4), onKeydown: [withKeys(withModifiers((e7) => f3(r4), [`prevent`]), [`enter`]), withKeys(withModifiers((e7) => f3(r4), [`prevent`]), [`space`])] }, [createBaseVNode(`div`, un2, [createBaseVNode(`img`, { src: t6, alt: n5 }, null, 8, dn2), i3.value === r4 ? (openBlock(), createBlock(unref(tn2), { key: 0, class: `wl-reaction-loading` })) : (openBlock(), createElementBlock(`div`, { key: 1, class: `wl-reaction-votes`, textContent: toDisplayString(a5.value[r4] || 0) }, null, 8, fn2))]), createBaseVNode(`div`, { class: `wl-reaction-text`, textContent: toDisplayString(n5) }, null, 8, pn2)], 42, ln2))), 128))])])) : createCommentVNode(`v-if`, true);
  } });
  var hn2 = [`data-index`];
  var gn2 = [`src`, `alt`, `title`, `onClick`];
  var _n2 = /* @__PURE__ */ defineComponent({ __name: `ImageWall`, props: { items: { default: () => [] }, columnWidth: { default: 300 }, gap: { default: 0 } }, emits: [`insert`], setup(e4) {
    let t4 = null, n4 = useTemplateRef(`wall`), r4 = ref({}), i3 = ref([]), a5 = () => {
      let t5 = Math.floor((n4.value.getBoundingClientRect().width + e4.gap) / (e4.columnWidth + e4.gap));
      return t5 > 0 ? t5 : 1;
    }, o4 = (e5) => Array.from({ length: e5 }, () => []), s3 = async (t5) => {
      if (t5 >= e4.items.length) return;
      await nextTick();
      let r5 = [...n4.value?.children ?? []].reduce((e5, t6) => t6.getBoundingClientRect().height < e5.getBoundingClientRect().height ? t6 : e5);
      i3.value[Number(r5.dataset.index)].push(t5), await s3(t5 + 1);
    }, c3 = async (e5 = false) => {
      if (i3.value.length === a5() && !e5) return;
      i3.value = o4(a5());
      let { scrollY: t5 } = window;
      await s3(0), window.scrollTo({ top: t5 });
    }, l3 = (e5) => {
      r4.value[e5.target.src] = true;
    };
    return onMounted(() => {
      c3(true), t4 = new ResizeObserver(() => {
        c3();
      }), t4.observe(n4.value), watch2(() => [e4.items], () => {
        r4.value = {}, c3(true);
      }), watch2(() => [e4.columnWidth, e4.gap], () => {
        c3();
      });
    }), onBeforeUnmount(() => {
      t4.unobserve(n4.value);
    }), (t5, a6) => (openBlock(), createElementBlock(`div`, { ref_key: `wall`, ref: n4, class: `wl-gallery`, style: normalizeStyle({ gap: `${e4.gap}px` }) }, [(openBlock(true), createElementBlock(Fragment, null, renderList(i3.value, (n5, i4) => (openBlock(), createElementBlock(`div`, { key: i4, class: `wl-gallery-column`, "data-index": i4, style: normalizeStyle({ gap: `${e4.gap}px` }) }, [(openBlock(true), createElementBlock(Fragment, null, renderList(n5, (n6) => (openBlock(), createElementBlock(Fragment, { key: n6 }, [r4.value[e4.items[n6].src] ? createCommentVNode(`v-if`, true) : (openBlock(), createBlock(unref(tn2), { key: 0, size: 36, style: { margin: `20px auto` } })), createBaseVNode(`img`, { class: `wl-gallery-item`, src: e4.items[n6].src, alt: e4.items[n6].title || ``, title: e4.items[n6].title, loading: `lazy`, onLoad: l3, onClick: (r5) => t5.$emit(`insert`, `![](${e4.items[n6].src})`) }, null, 40, gn2)], 64))), 128))], 12, hn2))), 128))], 4));
  } });
  var vn = { key: 0, class: `wl-login-info` };
  var yn2 = { class: `wl-avatar` };
  var bn2 = [`title`];
  var xn2 = [`title`];
  var Sn2 = [`src`];
  var Cn2 = [`title`, `textContent`];
  var wn2 = { class: `wl-panel` };
  var Tn2 = [`for`, `textContent`];
  var En = [`id`, `onUpdate:modelValue`, `name`, `type`];
  var Dn = [`aria-label`, `placeholder`];
  var On2 = { key: 1, class: `wl-preview` };
  var kn2 = [`innerHTML`];
  var An2 = { class: `wl-footer` };
  var jn = { class: `wl-actions` };
  var Mn = { href: `https://guides.github.com/features/mastering-markdown/`, title: `Markdown Guide`, "aria-label": `Markdown is supported`, class: `wl-action`, target: `_blank`, rel: `noopener noreferrer` };
  var Nn = [`title`];
  var Pn2 = [`title`];
  var Fn = [`title`, `aria-label`];
  var In2 = [`title`];
  var Ln2 = { class: `wl-info` };
  var Rn2 = { class: `wl-text-number` };
  var zn = { key: 0 };
  var Bn = [`textContent`];
  var Vn = [`textContent`];
  var Hn = [`disabled`];
  var Un = [`placeholder`];
  var Wn = { key: 1, class: `wl-loading` };
  var Gn = [`title`, `onClick`, `onMouseenter`];
  var Kn = [`src`, `alt`];
  var qn = [`src`];
  var Jn = { key: 0, class: `wl-tabs` };
  var Yn = [`onClick`];
  var Xn = [`src`, `alt`, `title`];
  var Zn = [`title`];
  var Qn = /* @__PURE__ */ defineComponent({ __name: `CommentBox`, props: { edit: {}, rootId: {}, replyId: {}, replyUser: {}, onSubmitResult: { type: Function } }, emits: [`log`, `cancelEdit`, `cancelReply`], setup(t4, { emit: n4 }) {
    let r4 = t4, i3 = n4, a5 = inject(He2), o4 = Ot2(r4.edit), s3 = false, u3;
    onUnmounted(() => {
      s3 = true, u3?.abort();
    });
    let f3 = Dt2(), p4 = Vt2(), g4 = ref({}), C2 = useTemplateRef(`textarea`), w2 = useTemplateRef(`image-uploader`), k2 = useTemplateRef(`emoji-button`), ne3 = useTemplateRef(`emoji-popup`), ie3 = useTemplateRef(`gif-button`), ce3 = useTemplateRef(`gif-popup`), R2 = useTemplateRef(`gif-search`), z2 = ref({ tabs: [], map: {} }), fe3 = ref(0), B3 = ref(false), V3 = ref(``), pe3 = ref({}), he4, ge3 = (e4, t5) => {
      clearTimeout(he4), V3.value = t5;
      let n5 = e4.currentTarget, r5 = ne3.value;
      if (n5 && r5) {
        let e5 = n5.getBoundingClientRect(), t6 = r5.getBoundingClientRect();
        pe3.value = { left: `${e5.left - t6.left + e5.width / 2}px`, top: `${e5.top - t6.top}px`, transform: `translate(-50%, -100%)` };
      }
    }, _e2 = () => {
      he4 = setTimeout(() => {
        V3.value = ``;
      }, 50);
    }, U3 = ref(false), W4 = ref(false), G3 = ref(``), ve3 = ref(0), K3 = reactive({ loading: true, list: [] }), ye2 = ref(0), q3 = ref(false), be3 = ref(``), J4 = ref(false), Y4 = ref(false), X4 = computed2(() => a5.value.locale), xe3 = computed2(() => !!p4.value.token), Z3 = computed2(() => a5.value.imageUploader != null), Se3 = (e4) => {
      let t5 = C2.value, n5 = t5.selectionStart, r5 = t5.selectionEnd || 0, { scrollTop: i4 } = t5;
      o4.value = t5.value.slice(0, n5) + e4 + t5.value.slice(r5), t5.focus(), t5.selectionStart = n5 + e4.length, t5.selectionEnd = n5 + e4.length, t5.scrollTop = i4;
    }, Ce3 = async (e4) => {
      let t5 = `![${a5.value.locale.uploading} ${e4.name}]()`;
      Se3(t5), J4.value = true;
      try {
        let n5 = await a5.value.imageUploader(e4);
        o4.value = o4.value.replace(t5, `\r
![${e4.name}](${n5})`);
      } catch (e5) {
        alert(e5.message), o4.value = o4.value.replace(t5, ``);
      } finally {
        J4.value = false;
      }
    }, we2 = (e4) => {
      if (e4.dataTransfer?.items) {
        let t5 = ut2(e4.dataTransfer.items);
        t5 && Z3.value && (Ce3(t5), e4.preventDefault());
      }
    }, Te2 = (e4) => {
      if (e4.clipboardData) {
        let t5 = ut2(e4.clipboardData.items);
        t5 && Z3.value && Ce3(t5);
      }
    }, Ee3 = () => {
      let e4 = w2.value;
      e4.files && Z3.value && Ce3(e4.files[0]).then(() => {
        e4.value = ``;
      });
    }, De3 = ({ link: e4, mail: t5, nick: n5 }) => {
      f3.value = { nick: n5 ?? ``, mail: t5 ?? ``, link: e4 ?? `` };
    }, Oe3 = () => {
      p4.value = {}, i3(`log`);
    }, ke3 = async () => {
      if (J4.value) return;
      let { edit: t5, replyId: n5, rootId: c3, replyUser: m3, onSubmitResult: h4 } = r4, _3 = t5 ? { type: `edit`, objectId: t5.objectId } : { type: n5 != null && c3 != null ? `reply` : `post` }, v2 = o4.value, { token: y2 } = p4.value, { serverURL: b2, lang: x2, login: S3, wordLimit: w3, requiredMeta: T2, recaptchaV3Key: ee3, turnstileKey: D2, pow: O3, path: k3 } = a5.value, A2 = { comment: be3.value, nick: f3.value.nick, mail: f3.value.mail, link: f3.value.link, url: k3, ua: `` };
      if (_3.type !== `edit`) {
        if (y2) A2.nick = p4.value.display_name, A2.mail = p4.value.email, A2.link = p4.value.url;
        else {
          if (S3 === `force`) return;
          if (T2.includes(`nick`) && !A2.nick) {
            g4.value.nick.focus(), alert(X4.value.nickError);
            return;
          }
          if (T2.includes(`mail`) && !A2.mail || A2.mail && !nt2(A2.mail)) {
            g4.value.mail.focus(), alert(X4.value.mailError);
            return;
          }
          A2.nick ||= X4.value.anonymous;
        }
        De3(A2);
      }
      if (!A2.comment) C2.value.focus();
      else if (!q3.value) alert(X4.value.wordHint.replace(`$0`, w3[0].toString()).replace(`$1`, w3[1].toString()).replace(`$2`, ve3.value.toString()));
      else {
        A2.comment = ht2(A2.comment, z2.value.map), _3.type === `reply` && (A2.pid = n5, A2.rid = c3, A2.at = m3), J4.value = true;
        try {
          if (A2.ua = await Tt2(), ee3 && (A2.recaptchaV3 = await Pt2(ee3).execute(`social`)), D2 && (A2.turnstile = await zt2(D2).execute(`social`)), O3 && _3.type !== `edit` && !y2 && (s3 || (u3 = new AbortController(), A2.pow = await m(b2, u3.signal), u3 = void 0, s3))) return;
          let t6 = { serverURL: b2, lang: x2, token: y2, comment: A2 }, n6 = await (_3.type === `edit` ? c({ objectId: _3.objectId, ...t6 }) : o(t6));
          if (J4.value = false, n6.errno === 401 && y2 && y2 === p4.value.token) {
            Oe3(), alert(X4.value.sessionExpired ?? X4.value.login);
            return;
          }
          if (n6.errmsg) {
            alert(n6.errmsg);
            return;
          }
          if (h4({ operation: _3, comment: n6.data, path: k3, serverURL: b2 }), s3 || o4.value !== v2 || (o4.value = ``, G3.value = ``, await nextTick(), s3)) return;
          _3.type === `reply` && i3(`cancelReply`), _3.type === `edit` && i3(`cancelEdit`);
        } catch (e4) {
          if (J4.value = false, u3?.signal.aborted && e4 instanceof Error && e4.name === `AbortError`) return;
          alert(e4 instanceof Error ? e4.message : String(e4));
        }
      }
    }, Ae3 = ({ key: e4, ctrlKey: t5, metaKey: n5 }) => {
      J4.value || (t5 || n5) && e4 === `Enter` && ke3();
    }, je3 = (e4) => {
      e4.preventDefault();
      let { lang: t5, serverURL: n5 } = a5.value;
      d({ serverURL: n5, lang: t5 }).then((e5) => {
        p4.value = e5, De3({ nick: e5.display_name, mail: e5.email, link: e5.url }), i3(`log`);
      });
    }, Me3 = (e4) => {
      e4.preventDefault();
      let { lang: t5, serverURL: n5 } = a5.value, r5 = 1200, i4 = (window.innerWidth - r5) / 2, o5 = (window.innerHeight - 720) / 2, s4 = new URLSearchParams({ lng: t5, token: p4.value.token });
      window.open(`${n5}/ui/profile?${s4.toString()}`, `_blank`, `width=${r5},height=720,left=${i4},top=${o5},scrollbars=no,resizable=no,status=no,location=no,toolbar=no,menubar=no`)?.postMessage({ type: `TOKEN`, data: p4.value.token }, `*`);
    }, Ne3 = (e4) => {
      !k2.value?.contains(e4.target) && !ne3.value?.contains(e4.target) && (B3.value = false), !ie3.value?.contains(e4.target) && !ce3.value?.contains(e4.target) && (U3.value = false);
    }, Pe2 = async (e4) => {
      let { scrollTop: t5, clientHeight: n5, scrollHeight: r5 } = e4.target, i4 = (n5 + t5) / r5, o5 = a5.value.search, s4 = R2.value?.value ?? ``;
      if (!(i4 < 0.9 || K3.loading || Y4.value)) {
        K3.loading = true;
        try {
          let e5 = o5.more && K3.list.length > 0 ? await o5.more(s4, K3.list.length) : await o5.search(s4);
          e5.length > 0 ? K3.list = [...K3.list, ...e5] : Y4.value = true;
        } catch {
        } finally {
          K3.loading = false;
        }
        setTimeout(() => {
          e4.target.scrollTop = t5;
        }, 50);
      }
    }, Q3 = useDebounceFn((e4) => {
      K3.list = [], Y4.value = false, Pe2(e4);
    }, 300);
    useEventListener(`click`, Ne3), useEventListener(`message`, ({ data: e4 }) => {
      e4?.type === `profile` && (p4.value = { ...p4.value, ...e4.data }, De3({ nick: p4.value.display_name, mail: p4.value.email, link: p4.value.url }));
    }), watchImmediate([a5, ve3], ([e4, t5]) => {
      let { wordLimit: n5 } = e4;
      if (n5) {
        if (t5 < n5[0] && n5[0] !== 0) {
          let [e5] = n5;
          ye2.value = e5, q3.value = false;
        } else {
          let [, e5] = n5;
          ye2.value = e5, q3.value = t5 <= n5[1];
        }
      } else ye2.value = 0, q3.value = true;
    }), watch2(U3, async (e4) => {
      if (!e4) return;
      let t5 = a5.value.search;
      R2.value && (R2.value.value = ``), K3.loading = true, K3.list = await (t5.default?.() ?? t5.search(``)), K3.loading = false;
    });
    let Fe2 = computed2(() => !r4.edit || !!(r4.edit.user_id && r4.edit.user_id === p4.value.objectId)), Ie3 = (e4) => {
      if (!Fe2.value) {
        G3.value = ``;
        return;
      }
      let { highlighter: t5, texRenderer: n5 } = a5.value;
      G3.value = bt2(e4, { emojiMap: z2.value.map, highlighter: t5, texRenderer: n5 });
    }, Le3 = useDebounceFn(() => Ie3(o4.value), 150);
    return onMounted(() => {
      watchImmediate(() => o4.value, (e4) => {
        be3.value = e4, ve3.value = wt2(e4), W4.value && Le3(), e4 ? autosize_esm_default(C2.value) : autosize_esm_default.destroy(C2.value);
      }), watch2(W4, (e4) => {
        e4 && Ie3(o4.value);
      }), watchImmediate(() => a5.value.emoji, async (e4) => {
        z2.value = await st2(e4);
      });
    }), (e4, n5) => (openBlock(), createElementBlock(`div`, { key: unref(p4).token, class: `wl-comment` }, [unref(a5).login !== `disable` && xe3.value && !t4.edit?.objectId ? (openBlock(), createElementBlock(`div`, vn, [createBaseVNode(`div`, yn2, [createBaseVNode(`button`, { type: `submit`, class: `wl-logout-btn`, title: X4.value.logout, onClick: Oe3 }, [createVNode(unref(Wt2), { size: 14 })], 8, bn2), createBaseVNode(`a`, { href: `#`, class: `wl-login-nick`, "aria-label": `Profile`, title: X4.value.profile, onClick: Me3 }, [createBaseVNode(`img`, { src: unref(p4).avatar, alt: `avatar` }, null, 8, Sn2)], 8, xn2)]), createBaseVNode(`a`, { href: `#`, class: `wl-login-nick`, "aria-label": `Profile`, title: X4.value.profile, onClick: Me3, textContent: toDisplayString(unref(p4).display_name) }, null, 8, Cn2)])) : createCommentVNode(`v-if`, true), createBaseVNode(`div`, wn2, [unref(a5).login !== `force` && unref(a5).meta.length && !xe3.value ? (openBlock(), createElementBlock(`div`, { key: 0, class: normalizeClass([`wl-header`, `item${unref(a5).meta.length}`]) }, [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(a5).meta, (e5) => (openBlock(), createElementBlock(`div`, { key: e5, class: `wl-header-item` }, [createBaseVNode(`label`, { for: `wl-${e5}`, textContent: toDisplayString(X4.value[e5] + (unref(a5).requiredMeta.includes(e5) || !unref(a5).requiredMeta.length ? `` : `(${X4.value.optional})`)) }, null, 8, Tn2), withDirectives(createBaseVNode(`input`, { id: `wl-${e5}`, ref_for: true, ref: (t5) => {
      t5 && (g4.value[e5] = t5);
    }, "onUpdate:modelValue": (t5) => unref(f3)[e5] = t5, class: normalizeClass([`wl-input`, `wl-${e5}`]), name: e5, type: e5 === `mail` ? `email` : `text` }, null, 10, En), [[vModelDynamic, unref(f3)[e5]]])]))), 128))], 2)) : createCommentVNode(`v-if`, true), withDirectives(createBaseVNode(`textarea`, { id: `wl-edit`, ref: `textarea`, "onUpdate:modelValue": n5[0] ||= (e5) => isRef2(o4) ? o4.value = e5 : null, class: `wl-editor`, "aria-label": X4.value.placeholder, placeholder: t4.replyUser ? `@${t4.replyUser}` : X4.value.placeholder, onKeydown: Ae3, onDrop: we2, onPaste: Te2 }, null, 40, Dn), [[vModelText, unref(o4)]]), Fe2.value ? withDirectives((openBlock(), createElementBlock(`div`, On2, [n5[7] ||= createBaseVNode(`hr`, null, null, -1), createBaseVNode(`h4`, null, toDisplayString(X4.value.preview) + `:`, 1), createBaseVNode(`div`, { class: `wl-content`, innerHTML: G3.value }, null, 8, kn2)], 512)), [[vShow, W4.value]]) : createCommentVNode(`v-if`, true), createBaseVNode(`div`, An2, [createBaseVNode(`div`, jn, [createBaseVNode(`a`, Mn, [createVNode(unref(Xt2))]), withDirectives(createBaseVNode(`button`, { ref: `emoji-button`, type: `button`, class: normalizeClass([`wl-action`, { active: B3.value }]), title: X4.value.emoji, onClick: n5[1] ||= (e5) => B3.value = !B3.value }, [createVNode(unref(Kt2))], 10, Nn), [[vShow, z2.value.tabs.length]]), unref(a5).search ? (openBlock(), createElementBlock(`button`, { key: 0, ref: `gif-button`, type: `button`, class: normalizeClass([`wl-action`, { active: U3.value }]), title: X4.value.gif, onClick: n5[2] ||= (e5) => U3.value = !U3.value }, [createVNode(unref(nn2))], 10, Pn2)) : createCommentVNode(`v-if`, true), createBaseVNode(`input`, { id: `wl-image-upload`, ref: `image-uploader`, class: `upload`, "aria-hidden": `true`, type: `file`, accept: `.png,.jpg,.jpeg,.webp,.bmp,.gif`, onChange: Ee3 }, null, 544), Z3.value ? (openBlock(), createElementBlock(`label`, { key: 1, for: `wl-image-upload`, class: `wl-action`, title: X4.value.uploadImage, "aria-label": X4.value.uploadImage }, [createVNode(unref(qt2))], 8, Fn)) : createCommentVNode(`v-if`, true), Fe2.value ? (openBlock(), createElementBlock(`button`, { key: 2, type: `button`, class: normalizeClass([`wl-action`, { active: W4.value }]), title: X4.value.preview, onClick: n5[3] ||= (e5) => W4.value = !W4.value }, [createVNode(unref(Yt2))], 10, In2)) : createCommentVNode(`v-if`, true)]), createBaseVNode(`div`, Ln2, [n5[9] ||= createBaseVNode(`div`, { class: `wl-captcha-container` }, null, -1), createBaseVNode(`div`, Rn2, [createTextVNode(toDisplayString(ve3.value) + ` `, 1), unref(a5).wordLimit ? (openBlock(), createElementBlock(`span`, zn, [n5[8] ||= createTextVNode(` \xA0/\xA0 `, -1), createBaseVNode(`span`, { class: normalizeClass({ illegal: !q3.value }), textContent: toDisplayString(ye2.value) }, null, 10, Bn)])) : createCommentVNode(`v-if`, true), createTextVNode(` \xA0` + toDisplayString(X4.value.word), 1)]), unref(a5).login !== `disable` && !xe3.value ? (openBlock(), createElementBlock(`button`, { key: 0, type: `button`, class: `wl-btn`, onClick: je3, textContent: toDisplayString(X4.value.login) }, null, 8, Vn)) : createCommentVNode(`v-if`, true), unref(a5).login !== `force` || xe3.value ? (openBlock(), createElementBlock(`button`, { key: 1, type: `submit`, class: `primary wl-btn`, title: `Cmd|Ctrl + Enter`, disabled: J4.value, onClick: ke3 }, [J4.value ? (openBlock(), createBlock(unref(tn2), { key: 0, size: 16 })) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [createTextVNode(toDisplayString(X4.value.submit), 1)], 64))], 8, Hn)) : createCommentVNode(`v-if`, true)]), createBaseVNode(`div`, { ref: `gif-popup`, class: normalizeClass([`wl-gif-popup`, { display: U3.value }]) }, [createBaseVNode(`input`, { ref: `gif-search`, type: `text`, placeholder: X4.value.gifSearchPlaceholder, onInput: n5[4] ||= (...e5) => unref(Q3) && unref(Q3)(...e5) }, null, 40, Un), K3.list.length ? (openBlock(), createBlock(_n2, { key: 0, items: K3.list, "column-width": 200, gap: 6, onInsert: n5[5] ||= (e5) => Se3(e5), onScroll: Pe2 }, null, 8, [`items`])) : createCommentVNode(`v-if`, true), K3.loading ? (openBlock(), createElementBlock(`div`, Wn, [createVNode(unref(tn2), { size: 30 })])) : createCommentVNode(`v-if`, true)], 2), createBaseVNode(`div`, { ref: `emoji-popup`, class: normalizeClass([`wl-emoji-popup`, { display: B3.value }]) }, [(openBlock(true), createElementBlock(Fragment, null, renderList(z2.value.tabs, (e5, t5) => (openBlock(), createElementBlock(Fragment, { key: e5.name }, [t5 === fe3.value ? (openBlock(), createElementBlock(`div`, { key: 0, class: `wl-tab-wrapper`, onScroll: _e2 }, [(openBlock(true), createElementBlock(Fragment, null, renderList(e5.items, (e6) => (openBlock(), createElementBlock(`button`, { key: e6, type: `button`, title: e6, onClick: (t6) => Se3(`:${e6}:`), onMouseenter: (t6) => ge3(t6, e6), onMouseleave: _e2 }, [B3.value ? (openBlock(), createElementBlock(`img`, { key: 0, class: `wl-emoji`, src: z2.value.map[e6], alt: e6, loading: `lazy`, referrerPolicy: `no-referrer` }, null, 8, Kn)) : createCommentVNode(`v-if`, true)], 40, Gn))), 128))], 32)) : createCommentVNode(`v-if`, true)], 64))), 128)), createBaseVNode(`div`, null, [V3.value ? (openBlock(), createElementBlock(`img`, { key: 0, class: `wl-emoji-preview`, src: z2.value.map[V3.value], alt: `preview`, loading: `lazy`, referrerPolicy: `no-referrer`, style: normalizeStyle(pe3.value) }, null, 12, qn)) : createCommentVNode(`v-if`, true)]), z2.value.tabs.length > 1 ? (openBlock(), createElementBlock(`div`, Jn, [(openBlock(true), createElementBlock(Fragment, null, renderList(z2.value.tabs, (e5, t5) => (openBlock(), createElementBlock(`button`, { key: e5.name, type: `button`, class: normalizeClass([`wl-tab`, { active: fe3.value === t5 }]), onClick: (e6) => fe3.value = t5 }, [createBaseVNode(`img`, { class: `wl-emoji`, src: e5.icon, alt: e5.name, title: e5.name, loading: `lazy`, referrerPolicy: `no-referrer` }, null, 8, Xn)], 10, Yn))), 128))])) : createCommentVNode(`v-if`, true)], 2)])]), t4.replyId || t4.edit?.objectId ? (openBlock(), createElementBlock(`button`, { key: 1, type: `button`, class: `wl-close`, title: X4.value.cancelReply, onClick: n5[6] ||= (e5) => t4.replyId ? i3(`cancelReply`) : i3(`cancelEdit`) }, [createVNode(unref(Wt2), { size: 24 })], 8, Zn)) : createCommentVNode(`v-if`, true)]));
  } });
  var $n2 = [`id`];
  var er = { class: `wl-user`, "aria-hidden": `true` };
  var tr = [`src`];
  var nr = { class: `wl-card` };
  var rr = { class: `wl-head` };
  var ir = [`href`];
  var ar = { key: 1, class: `wl-nick` };
  var or = [`textContent`];
  var sr = [`textContent`];
  var cr = [`textContent`];
  var lr = [`textContent`];
  var ur = { class: `wl-comment-actions` };
  var dr = [`title`, `aria-label`, `href`];
  var fr = [`title`, `aria-label`];
  var pr = [`title`, `aria-label`];
  var mr = { class: `wl-meta`, "aria-hidden": `true` };
  var hr = [`data-value`, `textContent`];
  var gr = { key: 0, class: `wl-warning`, "aria-hidden": `true` };
  var _r2 = { key: 1, class: `wl-content` };
  var vr = { key: 0, class: `wl-reply-to` };
  var yr2 = [`href`];
  var br = [`innerHTML`];
  var xr = { key: 2, class: `wl-admin-actions` };
  var Sr = { class: `wl-comment-status` };
  var Cr = [`disabled`, `onClick`, `textContent`];
  var wr2 = { key: 4, class: `wl-quote` };
  var Tr2 = /* @__PURE__ */ defineComponent({ __name: `CommentCard`, props: { comment: {}, edit: { default: null }, rootId: {}, reply: { default: null }, onSubmitResult: { type: Function } }, emits: [`log`, `delete`, `like`, `sticky`, `edit`, `reply`, `status`], setup(e4, { emit: t4 }) {
    let n4 = t4, r4 = [`approved`, `waiting`, `spam`], i3 = inject(He2), a5 = At2(), o4 = useNow(), s3 = Vt2(), c3 = computed2(() => i3.value.locale), l3 = computed2(() => {
      let { link: t5 } = e4.comment;
      return t5 ? Ge(t5) ? t5 : `https://${t5}` : ``;
    }), u3 = computed2(() => a5.value.includes(e4.comment.objectId)), d3 = computed2(() => et2(new Date(e4.comment.time), o4.value, c3.value)), f3 = computed2(() => s3.value.type === `administrator`), p4 = computed2(() => e4.comment.user_id && s3.value.objectId === e4.comment.user_id), g4 = computed2(() => e4.comment.objectId === e4.reply?.objectId), C2 = computed2(() => e4.comment.objectId === e4.edit?.objectId);
    return (t5, a6) => {
      let o5 = resolveComponent(`CommentCard`, true);
      return openBlock(), createElementBlock(`div`, { id: e4.comment.objectId.toString(), class: `wl-card-item` }, [createBaseVNode(`div`, er, [e4.comment.avatar ? (openBlock(), createElementBlock(`img`, { key: 0, class: `wl-user-avatar`, src: e4.comment.avatar, alt: `` }, null, 8, tr)) : createCommentVNode(`v-if`, true), e4.comment.type === `guest` ? (openBlock(), createBlock(unref($t2), { key: 1 })) : createCommentVNode(`v-if`, true), e4.comment.type === `administrator` ? (openBlock(), createBlock(unref(en2), { key: 2 })) : createCommentVNode(`v-if`, true)]), createBaseVNode(`div`, nr, [createBaseVNode(`div`, rr, [l3.value ? (openBlock(), createElementBlock(`a`, { key: 0, class: `wl-nick`, href: l3.value, target: `_blank`, rel: `ugc nofollow noreferrer noopener` }, toDisplayString(e4.comment.nick), 9, ir)) : (openBlock(), createElementBlock(`span`, ar, toDisplayString(e4.comment.nick), 1)), e4.comment.label ? (openBlock(), createElementBlock(`span`, { key: 2, class: `wl-badge`, textContent: toDisplayString(e4.comment.label) }, null, 8, or)) : createCommentVNode(`v-if`, true), e4.comment.sticky ? (openBlock(), createElementBlock(`span`, { key: 3, class: `wl-badge`, textContent: toDisplayString(c3.value.sticky) }, null, 8, sr)) : createCommentVNode(`v-if`, true), typeof e4.comment.level == `number` ? (openBlock(), createElementBlock(`span`, { key: 4, class: normalizeClass(`wl-badge level${e4.comment.level}`), textContent: toDisplayString(c3.value[`level${e4.comment.level}`] || `Level ${e4.comment.level}`) }, null, 10, cr)) : createCommentVNode(`v-if`, true), createBaseVNode(`span`, { class: `wl-time`, textContent: toDisplayString(d3.value) }, null, 8, lr), createBaseVNode(`div`, ur, [f3.value || p4.value ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createBaseVNode(`button`, { type: `button`, class: `wl-edit`, "aria-label": `Edit comment`, onClick: a6[0] ||= (t6) => n4(`edit`, e4.comment) }, [createVNode(unref(Qt2))]), createBaseVNode(`button`, { type: `button`, class: `wl-delete`, "aria-label": `Delete comment`, onClick: a6[1] ||= (t6) => n4(`delete`, e4.comment) }, [createVNode(unref(Gt2))])], 64)) : createCommentVNode(`v-if`, true), p4.value && !unref(i3).noRss ? (openBlock(), createElementBlock(`a`, { key: 1, role: `button`, class: `wl-rss`, title: c3.value.subscribeToReplies, "aria-label": c3.value.subscribeToReplies, href: `${unref(i3).serverURL}/api/comment/rss?user_id=${e4.comment.user_id}`, target: `_blank`, rel: `noopener noreferrer` }, [createVNode(unref(an2))], 8, dr)) : createCommentVNode(`v-if`, true), createBaseVNode(`button`, { type: `button`, class: `wl-like`, title: u3.value ? c3.value.cancelLike : c3.value.like, "aria-label": u3.value ? c3.value.cancelLike : c3.value.like, onClick: a6[2] ||= (t6) => n4(`like`, e4.comment) }, [createVNode(unref(Jt2), { active: u3.value }, null, 8, [`active`]), createTextVNode(` ` + toDisplayString(`like` in e4.comment ? e4.comment.like : ``), 1)], 8, fr), createBaseVNode(`button`, { type: `button`, class: normalizeClass([`wl-reply`, { active: g4.value }]), title: g4.value ? c3.value.cancelReply : c3.value.reply, "aria-label": g4.value ? c3.value.cancelReply : c3.value.reply, onClick: a6[3] ||= (t6) => n4(`reply`, g4.value ? null : e4.comment) }, [createVNode(unref(Zt2))], 10, pr)])]), createBaseVNode(`div`, mr, [(openBlock(), createElementBlock(Fragment, null, renderList([`addr`, `browser`, `os`], (t6) => (openBlock(), createElementBlock(Fragment, null, [e4.comment[t6] ? (openBlock(), createElementBlock(`span`, { key: t6, class: normalizeClass(`wl-${t6}`), "data-value": e4.comment[t6], textContent: toDisplayString(e4.comment[t6]) }, null, 10, hr)) : createCommentVNode(`v-if`, true)], 64))), 64))]), e4.comment.status === `waiting` && !f3.value ? (openBlock(), createElementBlock(`div`, gr, toDisplayString(c3.value.commentUnderReview), 1)) : createCommentVNode(`v-if`, true), C2.value ? createCommentVNode(`v-if`, true) : (openBlock(), createElementBlock(`div`, _r2, [`reply_user` in e4.comment && e4.comment.reply_user ? (openBlock(), createElementBlock(`p`, vr, [createBaseVNode(`a`, { href: `#` + e4.comment.pid }, `@` + toDisplayString(e4.comment.reply_user.nick), 9, yr2), a6[15] ||= createBaseVNode(`span`, null, `: `, -1)])) : createCommentVNode(`v-if`, true), createBaseVNode(`div`, { innerHTML: e4.comment.comment }, null, 8, br)])), f3.value && !C2.value ? (openBlock(), createElementBlock(`div`, xr, [createBaseVNode(`span`, Sr, [(openBlock(), createElementBlock(Fragment, null, renderList(r4, (t6) => createBaseVNode(`button`, { key: t6, type: `submit`, class: normalizeClass(`wl-btn wl-${t6}`), disabled: e4.comment.status === t6, onClick: (r5) => n4(`status`, { status: t6, comment: e4.comment }), textContent: toDisplayString(c3.value[t6]) }, null, 10, Cr)), 64))]), f3.value && !(`rid` in e4.comment) ? (openBlock(), createElementBlock(`button`, { key: 0, type: `submit`, class: `wl-btn wl-sticky`, onClick: a6[4] ||= (t6) => n4(`sticky`, e4.comment) }, toDisplayString(e4.comment.sticky ? c3.value.unsticky : c3.value.sticky), 1)) : createCommentVNode(`v-if`, true)])) : createCommentVNode(`v-if`, true), g4.value || C2.value ? (openBlock(), createElementBlock(`div`, { key: 3, class: normalizeClass({ "wl-reply-wrapper": g4.value, "wl-edit-wrapper": C2.value }) }, [(openBlock(), createBlock(Qn, { key: C2.value ? `edit` : `reply`, edit: C2.value ? e4.edit : null, "reply-id": C2.value ? void 0 : e4.reply?.objectId, "reply-user": e4.comment.nick, "root-id": e4.rootId, "on-submit-result": e4.onSubmitResult, onLog: a6[5] ||= (e5) => n4(`log`), onCancelReply: a6[6] ||= (e5) => n4(`reply`, null), onCancelEdit: a6[7] ||= (e5) => n4(`edit`, null) }, null, 8, [`edit`, `reply-id`, `reply-user`, `root-id`, `on-submit-result`]))], 2)) : createCommentVNode(`v-if`, true), `children` in e4.comment ? (openBlock(), createElementBlock(`div`, wr2, [(openBlock(true), createElementBlock(Fragment, null, renderList(e4.comment.children, (t6) => (openBlock(), createBlock(o5, { key: t6.objectId, comment: t6, reply: e4.reply, edit: e4.edit, "root-id": e4.rootId, "on-submit-result": e4.onSubmitResult, onLog: a6[8] ||= (e5) => n4(`log`), onDelete: a6[9] ||= (e5) => n4(`delete`, e5), onEdit: a6[10] ||= (e5) => n4(`edit`, e5), onLike: a6[11] ||= (e5) => n4(`like`, e5), onReply: a6[12] ||= (e5) => n4(`reply`, e5), onStatus: a6[13] ||= (e5) => n4(`status`, e5), onSticky: a6[14] ||= (e5) => n4(`sticky`, e5) }, null, 8, [`comment`, `reply`, `edit`, `root-id`, `on-submit-result`]))), 128))])) : createCommentVNode(`v-if`, true)])], 8, $n2);
    };
  } });
  var Er = [`dir`];
  var Dr = { key: 0, class: `wl-operation`, role: `alert` };
  var Or = [`textContent`];
  var kr = { class: `wl-meta-head` };
  var Ar = { class: `wl-count` };
  var jr = [`textContent`];
  var Mr = { class: `wl-sort` };
  var Nr = [`aria-pressed`, `onClick`, `onKeydown`];
  var Pr2 = { class: `wl-cards` };
  var Fr = { key: 2, class: `wl-operation` };
  var Ir2 = [`textContent`];
  var Lr = { key: 3, class: `wl-loading` };
  var Rr = [`textContent`];
  var zr = { key: 5, class: `wl-operation` };
  var Br = [`textContent`];
  var Vr = { key: 6, class: `wl-meta-foot` };
  var Hr = { key: 0, class: `wl-rss` };
  var Ur = [`href`, `aria-label`];
  var Wr = [`textContent`];
  var Gr = [`href`, `aria-label`];
  var Kr = [`textContent`];
  var qr = { key: 1, class: `wl-power` };
  var Jr = /* @__PURE__ */ defineComponent({ __name: `WalineComment`, props: { serverURL: {}, path: {}, meta: {}, requiredMeta: {}, wordLimit: {}, pageSize: {}, lang: {}, locale: {}, commentSorting: {}, dark: { type: [String, Boolean] }, login: {}, noCopyright: { type: Boolean }, noRss: { type: Boolean }, recaptchaV3Key: {}, turnstileKey: {}, pow: { type: Boolean }, reaction: { type: [Array, Boolean] }, emoji: {}, search: { type: [Object, Boolean] }, highlighter: { type: Function }, imageUploader: { type: Function }, texRenderer: { type: Function } }, setup(e4) {
    let n4 = e4, r4 = Vt2(), a5 = At2(), o4 = ref(`loading`), s3 = ref(0), c3 = ref(1), l3 = ref(0), u3 = computed2(() => Ye2(n4)), f3 = ref(u3.value.commentSorting), p4 = ref([]), g4 = ref(null), C2 = ref(null), w2 = computed2(() => Ze2(u3.value.dark)), T2 = computed2(() => u3.value.locale), ee3 = computed2(() => /^ar(?:-|$)/iu.test(u3.value.lang) ? `rtl` : void 0), E3 = ref(``), O3 = (e5) => {
      E3.value = e5 instanceof Error ? e5.message : String(e5), console.error(e5);
    };
    useStyleTag(w2, { id: `waline-darkmode` });
    let k2 = null, re3 = (e5) => {
      let { serverURL: t4, path: n5, pageSize: a6 } = u3.value, d3 = new AbortController();
      o4.value = `loading`, k2?.(), a({ serverURL: t4, lang: u3.value.lang, path: n5, pageSize: a6, sortBy: Be2[f3.value], page: e5, signal: d3.signal, token: r4.value.token }).then((t5) => {
        o4.value = `success`, s3.value = t5.count, p4.value.push(...t5.data), c3.value = e5, l3.value = t5.totalPages;
      }).catch((e6) => {
        e6.name !== `AbortError` && (console.error(e6.message), o4.value = `error`);
      }), k2 = d3.abort.bind(d3);
    }, ie3 = () => {
      re3(c3.value + 1);
    }, I3 = () => {
      s3.value = 0, p4.value = [], re3(1);
    }, ae3 = (e5) => {
      f3.value !== e5 && (f3.value = e5, I3());
    }, oe3 = (e5) => {
      g4.value = e5;
    }, se3 = (e5) => {
      C2.value = e5;
    }, L3 = ({ operation: e5, comment: t4, path: n5, serverURL: r5 }) => {
      n5 === u3.value.path && r5 === u3.value.serverURL && (s3.value += Ht2(p4.value, e5, t4));
    }, ce3 = async ({ comment: e5, status: t4 }) => {
      if (e5.status === t4) return;
      E3.value = ``;
      let { serverURL: n5, lang: i3 } = u3.value;
      try {
        await c({ serverURL: n5, lang: i3, token: r4.value.token, objectId: e5.objectId, comment: { status: t4 } }), e5.status = t4;
      } catch (e6) {
        O3(e6);
      }
    }, le2 = async (e5) => {
      if (`rid` in e5) return;
      E3.value = ``;
      let { serverURL: t4, lang: n5 } = u3.value;
      try {
        await c({ serverURL: t4, lang: n5, token: r4.value.token, objectId: e5.objectId, comment: { sticky: +!e5.sticky } }), e5.sticky = !e5.sticky;
      } catch (e6) {
        O3(e6);
      }
    }, ue2 = async (e5) => {
      let { objectId: n5 } = e5;
      if (!confirm(T2.value.deleteConfirm ?? `Are you sure you want to delete this comment?`)) return;
      E3.value = ``;
      let { serverURL: i3, lang: a6 } = u3.value;
      try {
        await s({ serverURL: i3, lang: a6, token: r4.value.token, objectId: n5 }), p4.value.some((e6, t4) => e6.objectId === n5 ? (p4.value = p4.value.filter((e7, n6) => n6 !== t4), true) : e6.children.some((r5, i4) => r5.objectId === n5 && (p4.value[t4].children = e6.children.filter((e7, t5) => t5 !== i4), true)));
        let o5 = `children` in e5 ? 1 + e5.children.length : 1 + p4.value.reduce((e6, t4) => e6 + t4.children.filter(({ pid: e7 }) => e7 === n5).length, 0);
        s3.value = Math.max(s3.value - o5, 0);
      } catch (e6) {
        O3(e6);
      }
    }, de3 = async (e5) => {
      E3.value = ``;
      let { serverURL: t4, lang: n5 } = u3.value, { objectId: i3 } = e5, o5 = a5.value.includes(i3);
      try {
        await c({ serverURL: t4, lang: n5, objectId: i3, token: r4.value.token, comment: { like: !o5 } }), o5 ? a5.value = a5.value.filter((e6) => e6 !== i3) : (a5.value = [...a5.value, i3], a5.value.length > 50 && (a5.value = a5.value.slice(-50))), e5.like = Math.max(0, (e5.like || 0) + (o5 ? -1 : 1));
      } catch (e6) {
        O3(e6);
      }
    };
    return provide(He2, u3), onMounted(async () => {
      watchImmediate(() => [n4.serverURL, n4.path], () => {
        I3();
      });
      let e5 = new URLSearchParams(location.search).get(`token`);
      if (!e5) return;
      let t4 = await fetch(`${u3?.value.serverURL}/token`, { headers: { Authorization: `Bearer ${e5}` } }).then((e6) => e6.json()).catch((e6) => (console.error(e6), {}));
      !t4.errno && t4?.data?.objectId && (r4.value = { ...t4.data, token: e5 });
      let i3 = new URL(window.location.href);
      i3.searchParams.delete(`token`), history.replaceState(null, ``, i3.pathname + (i3.searchParams.toString() ? `?${i3.searchParams.toString()}` : ``) + i3.hash);
    }), onUnmounted(() => {
      k2?.();
    }), (e5, t4) => (openBlock(), createElementBlock(`div`, { "data-waline": ``, dir: ee3.value }, [E3.value ? (openBlock(), createElementBlock(`div`, Dr, [createBaseVNode(`span`, { textContent: toDisplayString(E3.value) }, null, 8, Or)])) : createCommentVNode(`v-if`, true), createVNode(mn2), !g4.value && !C2.value ? (openBlock(), createBlock(Qn, { key: 1, "on-submit-result": L3, onLog: I3 })) : createCommentVNode(`v-if`, true), createBaseVNode(`div`, kr, [createBaseVNode(`div`, Ar, [s3.value ? (openBlock(), createElementBlock(`span`, { key: 0, class: `wl-num`, textContent: toDisplayString(s3.value) }, null, 8, jr)) : createCommentVNode(`v-if`, true), createTextVNode(` ` + toDisplayString(T2.value.comment), 1)]), createBaseVNode(`ul`, Mr, [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(Ve2), (e6) => (openBlock(), createElementBlock(`li`, { key: e6, class: normalizeClass([e6 === f3.value ? `active` : ``]), role: `button`, tabindex: `0`, "aria-pressed": e6 === f3.value, onClick: (t5) => ae3(e6), onKeydown: [withKeys(withModifiers((t5) => ae3(e6), [`prevent`]), [`enter`]), withKeys(withModifiers((t5) => ae3(e6), [`prevent`]), [`space`])] }, toDisplayString(T2.value[e6]), 43, Nr))), 128))])]), createBaseVNode(`div`, Pr2, [(openBlock(true), createElementBlock(Fragment, null, renderList(p4.value, (e6) => (openBlock(), createBlock(Tr2, { key: e6.objectId, "root-id": e6.objectId, comment: e6, reply: g4.value, edit: C2.value, "on-submit-result": L3, onLog: I3, onReply: oe3, onEdit: se3, onStatus: ce3, onDelete: ue2, onSticky: le2, onLike: de3 }, null, 8, [`root-id`, `comment`, `reply`, `edit`]))), 128))]), o4.value === `error` ? (openBlock(), createElementBlock(`div`, Fr, [createBaseVNode(`button`, { type: `button`, class: `wl-btn`, onClick: I3, textContent: toDisplayString(T2.value.refresh) }, null, 8, Ir2)])) : o4.value === `loading` ? (openBlock(), createElementBlock(`div`, Lr, [createVNode(unref(tn2), { size: 30 })])) : p4.value.length ? c3.value < l3.value ? (openBlock(), createElementBlock(`div`, zr, [createBaseVNode(`button`, { type: `button`, class: `wl-btn`, onClick: ie3, textContent: toDisplayString(T2.value.more) }, null, 8, Br)])) : createCommentVNode(`v-if`, true) : (openBlock(), createElementBlock(`div`, { key: 4, class: `wl-empty`, textContent: toDisplayString(T2.value.sofa) }, null, 8, Rr)), p4.value.length || o4.value !== `loading` ? (openBlock(), createElementBlock(`div`, Vr, [u3.value.noRss ? createCommentVNode(`v-if`, true) : (openBlock(), createElementBlock(`div`, Hr, [createBaseVNode(`a`, { href: `${u3.value.serverURL}/api/comment/rss?path=${encodeURIComponent(u3.value.path)}`, target: `_blank`, rel: `noopener noreferrer`, "aria-label": T2.value.subPostComment }, [createVNode(unref(rn2)), createBaseVNode(`span`, { textContent: toDisplayString(T2.value.subPostComment) }, null, 8, Wr)], 8, Ur), createBaseVNode(`a`, { href: `${u3.value.serverURL}/api/comment/rss`, target: `_blank`, rel: `noopener noreferrer`, "aria-label": T2.value.subSiteComment }, [createVNode(unref(rn2)), createBaseVNode(`span`, { textContent: toDisplayString(T2.value.subSiteComment) }, null, 8, Kr)], 8, Gr)])), u3.value.noCopyright ? createCommentVNode(`v-if`, true) : (openBlock(), createElementBlock(`div`, qr, [t4[0] ||= createTextVNode(` Powered by `, -1), t4[1] ||= createBaseVNode(`a`, { href: `https://github.com/walinejs/waline`, target: `_blank`, rel: `noopener noreferrer` }, ` Waline `, -1), createTextVNode(` v` + toDisplayString(unref(Ut2)), 1)]))])) : createCommentVNode(`v-if`, true)], 8, Er));
  } });
  var Yr = (e4, t4) => {
    t4.forEach((t5, n4) => {
      let r4 = e4[n4].time;
      typeof r4 == `number` && (t5.textContent = r4.toString());
    });
  };
  var Xr = ({ serverURL: e4, path: t4 = window.location.pathname, selector: n4 = `.waline-pageview-count`, update: r4 = true, lang: i3 = navigator.language }) => {
    let o4 = new AbortController(), s3 = [...document.querySelectorAll(n4)], c3 = (e5) => {
      let n5 = xt2(e5);
      return n5 != null && t4 !== n5;
    }, l3 = async (n5) => {
      try {
        let r5 = await f({ serverURL: Ke2(e4), paths: n5.map((e5) => xt2(e5) ?? t4), lang: i3, signal: o4.signal });
        Yr(r5, n5);
      } catch (e5) {
        ct2(e5);
      }
    };
    if (r4) {
      let n5 = s3.filter((e5) => !c3(e5)), r5 = s3.filter((e5) => c3(e5));
      p({ serverURL: Ke2(e4), path: t4, lang: i3 }).then((e5) => {
        Yr(e5, n5);
      }), r5.length > 0 && l3(r5);
    } else l3(s3);
    return o4.abort.bind(o4);
  };
  var Zr = ({ el: e4 = `#waline`, path: t4 = window.location.pathname, comment: n4 = false, pageview: r4 = false, ...i3 }) => {
    let a5 = e4 ? lt2(e4) : null;
    if (e4 && !a5) throw Error(`Option 'el' do not match any domElement!`);
    if (!i3.serverURL) throw Error(`Option 'serverURL' is missing!`);
    let o4 = reactive({ ...i3 }), s3 = reactive({ comment: n4, pageview: r4, path: t4 }), c3 = () => {
      s3.comment && Et2({ serverURL: o4.serverURL, path: s3.path, ...$2(s3.comment) ? { selector: s3.comment } : {} });
    }, l3 = () => {
      s3.pageview && Xr({ serverURL: o4.serverURL, path: s3.path, ...$2(s3.pageview) ? { selector: s3.pageview } : {} });
    }, u3 = null;
    a5 && (u3 = createApp(() => h2(Jr, { path: s3.path, ...o4 })), u3.mount(a5));
    let d3 = watchEffect(c3), f3 = watchEffect(l3);
    return { el: a5, update: ({ comment: e5, pageview: t5, path: n5 = window.location.pathname, ...r5 } = {}) => {
      Object.entries(r5).forEach(([e6, t6]) => {
        o4[e6] = t6;
      }), s3.path = n5, e5 != null && (s3.comment = e5), t5 != null && (s3.pageview = t5);
    }, destroy: () => {
      u3?.unmount(), d3(), f3();
    } };
  };

  // <stdin>
  var el = document.querySelector("#waline");
  if (el) {
    Zr({
      el,
      serverURL: el.dataset.serverUrl,
      path: el.dataset.path,
      lang: el.dataset.lang || "zh-CN",
      pageview: true
    });
  }
})();
/*! Bundled license information:

@vue/shared/dist/shared.esm-bundler.js:
  (**
  * @vue/shared v3.5.47
  * (c) 2018-present Yuxi (Evan) You and Vue contributors
  * @license MIT
  **)

@vue/reactivity/dist/reactivity.esm-bundler.js:
  (**
  * @vue/reactivity v3.5.47
  * (c) 2018-present Yuxi (Evan) You and Vue contributors
  * @license MIT
  **)

@vue/runtime-core/dist/runtime-core.esm-bundler.js:
  (**
  * @vue/runtime-core v3.5.47
  * (c) 2018-present Yuxi (Evan) You and Vue contributors
  * @license MIT
  **)

@vue/runtime-dom/dist/runtime-dom.esm-bundler.js:
  (**
  * @vue/runtime-dom v3.5.47
  * (c) 2018-present Yuxi (Evan) You and Vue contributors
  * @license MIT
  **)

vue/dist/vue.runtime.esm-bundler.js:
  (**
  * vue v3.5.47
  * (c) 2018-present Yuxi (Evan) You and Vue contributors
  * @license MIT
  **)
*/
