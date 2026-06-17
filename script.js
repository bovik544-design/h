function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == _typeof(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(_typeof(e) + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, "catch": function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
import React, { useState, useEffect } from 'react';
import { initializeApp } from "firebase/app";
import { getFirestore, doc, collection, setDoc, updateDoc, onSnapshot } from "firebase/firestore";

// 1. Firebase Initialization inside the same playground file
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
var firebaseConfig = {
  apiKey: "AIzaSyCWewRvhTke1hhtPAxc9e2MQMvhwLULiXY",
  authDomain: "badhobingo.firebaseapp.com",
  projectId: "badhobingo",
  storageBucket: "badhobingo.firebasestorage.app",
  messagingSenderId: "685784659062",
  appId: "1:685784659062:web:003f6c8ed5858ebe319b57",
  measurementId: "G-VDRTY08FJE"
};
var app = initializeApp(firebaseConfig);
var db = getFirestore(app);
var ADMIN_SECRET_PASSPHRASE = "BadhoSecret2026";
var LOTTERY_ID = "active_lottery";
export default function App() {
  // Navigation & Auth States
  var _useState = useState(false),
    _useState2 = _slicedToArray(_useState, 2),
    isAdminMode = _useState2[0],
    setIsAdminMode = _useState2[1];
  var _useState3 = useState(false),
    _useState4 = _slicedToArray(_useState3, 2),
    isAdminAuthenticated = _useState4[0],
    setIsAdminAuthenticated = _useState4[1];

  // Database States
  var _useState5 = useState({
      title: "Hanga ammaatti carraan hin banamne",
      description: "Ibsi carraa dhiyeenyatti ni argama.",
      status: "idle",
      videoUrl: "",
      winners: []
    }),
    _useState6 = _slicedToArray(_useState5, 2),
    lottery = _useState6[0],
    setLottery = _useState6[1];
  var _useState7 = useState([]),
    _useState8 = _slicedToArray(_useState7, 2),
    tickets = _useState8[0],
    setTickets = _useState8[1];
  var _useState9 = useState([]),
    _useState10 = _slicedToArray(_useState9, 2),
    pendingTickets = _useState10[0],
    setPendingTickets = _useState10[1];

  // Form Inputs
  var _useState11 = useState(""),
    _useState12 = _slicedToArray(_useState11, 2),
    formTitle = _useState12[0],
    setFormTitle = _useState12[1];
  var _useState13 = useState(""),
    _useState14 = _slicedToArray(_useState13, 2),
    formDesc = _useState14[0],
    setFormDesc = _useState14[1];
  var _useState15 = useState(""),
    _useState16 = _slicedToArray(_useState15, 2),
    formMaxNum = _useState16[0],
    setFormMaxNum = _useState16[1];
  var _useState17 = useState(""),
    _useState18 = _slicedToArray(_useState17, 2),
    videoInput = _useState18[0],
    setVideoInput = _useState18[1];
  var _useState19 = useState(""),
    _useState20 = _slicedToArray(_useState19, 2),
    winnerInput = _useState20[0],
    setWinnerInput = _useState20[1];
  var _useState21 = useState(""),
    _useState22 = _slicedToArray(_useState21, 2),
    txRefInput = _useState22[0],
    setTxRefInput = _useState22[1];

  // Modal State
  var _useState23 = useState(null),
    _useState24 = _slicedToArray(_useState23, 2),
    selectedTicketNum = _useState24[0],
    setSelectedTicketNum = _useState24[1];
  var _useState25 = useState(false),
    _useState26 = _slicedToArray(_useState25, 2),
    isModalOpen = _useState26[0],
    setIsModalOpen = _useState26[1];

  // Sync with Firestore in real-time
  useEffect(function () {
    var unsubLottery = onSnapshot(doc(db, "lotteries", LOTTERY_ID), function (docSnap) {
      if (docSnap.exists()) {
        setLottery(docSnap.data());
      }
    });
    var unsubTickets = onSnapshot(collection(db, "lotteries/".concat(LOTTERY_ID, "/tickets")), function (snapshot) {
      var ticketsList = [];
      var pendingList = [];
      snapshot.forEach(function (doc) {
        var data = doc.data();
        var ticketItem = _objectSpread({
          id: doc.id
        }, data);
        ticketsList.push(ticketItem);
        if (data.status === "Gaafachaa jira") {
          pendingList.push(ticketItem);
        }
      });
      ticketsList.sort(function (a, b) {
        return Number(a.id) - Number(b.id);
      });
      setTickets(ticketsList);
      setPendingTickets(pendingList);
      var total = ticketsList.length;
      var taken = ticketsList.filter(function (t) {
        return t.status === "Qabameera";
      }).length;
      if (total > 0 && taken === total && lottery.status === "active") {
        updateDoc(doc(db, "lotteries", LOTTERY_ID), {
          status: "completed"
        });
      }
    });
    return function () {
      unsubLottery();
      unsubTickets();
    };
  }, [lottery.status]);
  var handleViewSwitch = function handleViewSwitch(targetMode) {
    if (targetMode === 'admin' && !isAdminAuthenticated) {
      var passwordInput = prompt("Maaloo furee seensa Admin galchi (Please enter Admin Password):");
      if (passwordInput === ADMIN_SECRET_PASSPHRASE) {
        setIsAdminAuthenticated(true);
        setIsAdminMode(true);
      } else {
        alert("Fureen seensa sirrii miti! (Incorrect Password!)");
      }
    } else {
      setIsAdminMode(targetMode === 'admin');
    }
  };
  var handleCreateLottery = /*#__PURE__*/function () {
    var _ref = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee(e) {
      var maxNum, i;
      return _regeneratorRuntime().wrap(function _callee$(_context) {
        while (1) switch (_context.prev = _context.next) {
          case 0:
            e.preventDefault();
            maxNum = parseInt(formMaxNum);
            if (!(!formTitle || !formDesc || !maxNum)) {
              _context.next = 4;
              break;
            }
            return _context.abrupt("return");
          case 4:
            _context.prev = 4;
            _context.next = 7;
            return setDoc(doc(db, "lotteries", LOTTERY_ID), {
              title: formTitle,
              description: formDesc,
              totalNumbers: maxNum,
              status: "active",
              winners: [],
              videoUrl: ""
            });
          case 7:
            i = 1;
          case 8:
            if (!(i <= maxNum)) {
              _context.next = 14;
              break;
            }
            _context.next = 11;
            return setDoc(doc(db, "lotteries/".concat(LOTTERY_ID, "/tickets"), String(i)), {
              status: "Qabadhu",
              userId: null,
              txReference: ""
            });
          case 11:
            i++;
            _context.next = 8;
            break;
          case 14:
            alert("Carraan Haaraya Maxxanfameera!");
            setIsAdminMode(false);
            _context.next = 22;
            break;
          case 18:
            _context.prev = 18;
            _context.t0 = _context["catch"](4);
            console.error(_context.t0);
            alert("Error setting up backend structures.");
          case 22:
          case "end":
            return _context.stop();
        }
      }, _callee, null, [[4, 18]]);
    }));
    return function handleCreateLottery(_x) {
      return _ref.apply(this, arguments);
    };
  }();
  var handleOpenModal = function handleOpenModal(num) {
    setSelectedTicketNum(num);
    setIsModalOpen(true);
  };
  var handleSubmitPayment = /*#__PURE__*/function () {
    var _ref2 = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee2() {
      return _regeneratorRuntime().wrap(function _callee2$(_context2) {
        while (1) switch (_context2.prev = _context2.next) {
          case 0:
            if (txRefInput.trim()) {
              _context2.next = 3;
              break;
            }
            alert("Maaloo Lakk. Dabarsaa (Transaction Reference Number) galchi!");
            return _context2.abrupt("return");
          case 3:
            _context2.prev = 3;
            _context2.next = 6;
            return updateDoc(doc(db, "lotteries/".concat(LOTTERY_ID, "/tickets"), String(selectedTicketNum)), {
              status: "Gaafachaa jira",
              txReference: txRefInput.trim(),
              updatedAt: new Date()
            });
          case 6:
            alert("Kaffaltiin keessan dhiyaateera. Hanga admin mirkaneessutti eegaa!");
            setIsModalOpen(false);
            setTxRefInput("");
            _context2.next = 14;
            break;
          case 11:
            _context2.prev = 11;
            _context2.t0 = _context2["catch"](3);
            console.error(_context2.t0);
          case 14:
          case "end":
            return _context2.stop();
        }
      }, _callee2, null, [[3, 11]]);
    }));
    return function handleSubmitPayment() {
      return _ref2.apply(this, arguments);
    };
  }();
  var handleVerifyTicket = /*#__PURE__*/function () {
    var _ref3 = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee3(ticketId, isApproved) {
      var ticketRef;
      return _regeneratorRuntime().wrap(function _callee3$(_context3) {
        while (1) switch (_context3.prev = _context3.next) {
          case 0:
            ticketRef = doc(db, "lotteries/".concat(LOTTERY_ID, "/tickets"), String(ticketId));
            _context3.prev = 1;
            if (!isApproved) {
              _context3.next = 7;
              break;
            }
            _context3.next = 5;
            return updateDoc(ticketRef, {
              status: "Qabameera"
            });
          case 5:
            _context3.next = 9;
            break;
          case 7:
            _context3.next = 9;
            return updateDoc(ticketRef, {
              status: "Qabadhu",
              txReference: ""
            });
          case 9:
            _context3.next = 14;
            break;
          case 11:
            _context3.prev = 11;
            _context3.t0 = _context3["catch"](1);
            console.error(_context3.t0);
          case 14:
          case "end":
            return _context3.stop();
        }
      }, _callee3, null, [[1, 11]]);
    }));
    return function handleVerifyTicket(_x2, _x3) {
      return _ref3.apply(this, arguments);
    };
  }();
  var handleUpdateVideo = /*#__PURE__*/function () {
    var _ref4 = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee4() {
      return _regeneratorRuntime().wrap(function _callee4$(_context4) {
        while (1) switch (_context4.prev = _context4.next) {
          case 0:
            _context4.prev = 0;
            _context4.next = 3;
            return updateDoc(doc(db, "lotteries", LOTTERY_ID), {
              videoUrl: videoInput
            });
          case 3:
            alert("Viidiyoon Maxxanfameera!");
            setVideoInput("");
            _context4.next = 10;
            break;
          case 7:
            _context4.prev = 7;
            _context4.t0 = _context4["catch"](0);
            console.error(_context4.t0);
          case 10:
          case "end":
            return _context4.stop();
        }
      }, _callee4, null, [[0, 7]]);
    }));
    return function handleUpdateVideo() {
      return _ref4.apply(this, arguments);
    };
  }();
  var handleAddWinner = /*#__PURE__*/function () {
    var _ref5 = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee5() {
      var updatedWinners;
      return _regeneratorRuntime().wrap(function _callee5$(_context5) {
        while (1) switch (_context5.prev = _context5.next) {
          case 0:
            if (winnerInput.trim()) {
              _context5.next = 2;
              break;
            }
            return _context5.abrupt("return");
          case 2:
            _context5.prev = 2;
            updatedWinners = [].concat(_toConsumableArray(lottery.winners || []), [winnerInput]);
            _context5.next = 6;
            return updateDoc(doc(db, "lotteries", LOTTERY_ID), {
              winners: updatedWinners,
              status: "drawn"
            });
          case 6:
            winnerInput("");
            alert("Mo'ataa galmeeffameera!");
            _context5.next = 13;
            break;
          case 10:
            _context5.prev = 10;
            _context5.t0 = _context5["catch"](2);
            console.error(_context5.t0);
          case 13:
          case "end":
            return _context5.stop();
        }
      }, _callee5, null, [[2, 10]]);
    }));
    return function handleAddWinner() {
      return _ref5.apply(this, arguments);
    };
  }();
  return /*#__PURE__*/_jsxs("div", {
    style: {
      backgroundColor: '#0f172a',
      color: '#f8fafc',
      minHeight: '100vh',
      padding: '1.5rem',
      fontFamily: 'sans-serif'
    },
    children: [/*#__PURE__*/_jsxs("header", {
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: '1px solid #334155',
        paddingBottom: '1rem',
        marginBottom: '1.5rem'
      },
      children: [/*#__PURE__*/_jsxs("div", {
        children: [/*#__PURE__*/_jsx("h1", {
          style: {
            color: '#f59e0b',
            fontSize: '1.875rem',
            fontWeight: 'bold',
            margin: 0
          },
          children: "BADHO BINGO \uD83D\uDD25"
        }), /*#__PURE__*/_jsx("p", {
          style: {
            color: '#94a3b8',
            fontSize: '0.75rem',
            margin: '0.25rem 0 0 0'
          },
          children: "Milkaa'ina Keessan Carraan Mirkaneessa!"
        })]
      }), /*#__PURE__*/_jsx("div", {
        children: isAdminMode ? /*#__PURE__*/_jsx("button", {
          onClick: function onClick() {
            return handleViewSwitch('user');
          },
          style: {
            backgroundColor: '#d97706',
            color: '#fff',
            border: 'none',
            padding: '0.5rem 1rem',
            borderRadius: '0.25rem',
            fontWeight: 'bold',
            cursor: 'pointer'
          },
          children: "User View"
        }) : /*#__PURE__*/_jsx("button", {
          onClick: function onClick() {
            return handleViewSwitch('admin');
          },
          style: {
            backgroundColor: '#334155',
            color: '#fff',
            border: 'none',
            padding: '0.5rem 1rem',
            borderRadius: '0.25rem',
            fontWeight: 'bold',
            cursor: 'pointer'
          },
          children: "Admin Panel"
        })
      })]
    }), /*#__PURE__*/_jsxs("main", {
      children: [isAdminMode && /*#__PURE__*/_jsxs("div", {
        style: {
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem'
        },
        children: [/*#__PURE__*/_jsxs("div", {
          style: {
            backgroundColor: '#1e293b',
            padding: '1.5rem',
            borderRadius: '0.75rem',
            border: '1px solid #334155'
          },
          children: [/*#__PURE__*/_jsx("h2", {
            style: {
              fontSize: '1.25rem',
              color: '#e2e8f0',
              marginTop: 0,
              marginBottom: '1rem'
            },
            children: "Uummata Carraa Haaraya (Create New Lottery)"
          }), /*#__PURE__*/_jsxs("form", {
            onSubmit: handleCreateLottery,
            style: {
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem'
            },
            children: [/*#__PURE__*/_jsxs("div", {
              children: [/*#__PURE__*/_jsx("label", {
                style: {
                  display: 'block',
                  fontSize: '0.875rem',
                  color: '#94a3b8',
                  marginBottom: '0.25rem'
                },
                children: "Mata Duree (Title)"
              }), /*#__PURE__*/_jsx("input", {
                type: "text",
                value: formTitle,
                onChange: function onChange(e_2) {
                  return setFormTitle(e_2.target.value);
                },
                style: {
                  width: '100%',
                  backgroundColor: '#0f172a',
                  border: '1px solid #334155',
                  borderRadius: '0.25rem',
                  padding: '0.5rem',
                  color: '#fff',
                  boxSizing: 'border-box'
                },
                required: true
              })]
            }), /*#__PURE__*/_jsxs("div", {
              children: [/*#__PURE__*/_jsx("label", {
                style: {
                  display: 'block',
                  fontSize: '0.875rem',
                  color: '#94a3b8',
                  marginBottom: '0.25rem'
                },
                children: "Ibsa Carraa (Description)"
              }), /*#__PURE__*/_jsx("textarea", {
                rows: "3",
                value: formDesc,
                onChange: function onChange(e_3) {
                  return setFormDesc(e_3.target.value);
                },
                style: {
                  width: '100%',
                  backgroundColor: '#0f172a',
                  border: '1px solid #334155',
                  borderRadius: '0.25rem',
                  padding: '0.5rem',
                  color: '#fff',
                  boxSizing: 'border-box'
                },
                required: true
              })]
            }), /*#__PURE__*/_jsxs("div", {
              children: [/*#__PURE__*/_jsx("label", {
                style: {
                  display: 'block',
                  fontSize: '0.875rem',
                  color: '#94a3b8',
                  marginBottom: '0.25rem'
                },
                children: "Baay'ina Lakkoofsotaa (Total Numbers)"
              }), /*#__PURE__*/_jsx("input", {
                type: "number",
                min: "1",
                value: formMaxNum,
                onChange: function onChange(e_4) {
                  return setFormMaxNum(e_4.target.value);
                },
                style: {
                  width: '100%',
                  backgroundColor: '#0f172a',
                  border: '1px solid #334155',
                  borderRadius: '0.25rem',
                  padding: '0.5rem',
                  color: '#fff',
                  boxSizing: 'border-box'
                },
                required: true
              })]
            }), /*#__PURE__*/_jsx("button", {
              type: "submit",
              style: {
                backgroundColor: '#059669',
                color: '#fff',
                border: 'none',
                padding: '0.75rem',
                borderRadius: '0.25rem',
                fontWeight: 'bold',
                cursor: 'pointer'
              },
              children: "Maxxansi / Post Lottery"
            })]
          })]
        }), /*#__PURE__*/_jsxs("div", {
          style: {
            backgroundColor: '#1e293b',
            padding: '1.5rem',
            borderRadius: '0.75rem',
            border: '1px solid #334155'
          },
          children: [/*#__PURE__*/_jsx("h2", {
            style: {
              fontSize: '1.25rem',
              color: '#f59e0b',
              marginTop: 0,
              marginBottom: '1rem'
            },
            children: "Mirkaneessa Kaffaltii (Pending Approvals)"
          }), /*#__PURE__*/_jsx("div", {
            style: {
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem'
            },
            children: pendingTickets.length === 0 ? /*#__PURE__*/_jsx("p", {
              style: {
                color: '#94a3b8',
                fontSize: '0.875rem',
                margin: 0
              },
              children: "Kaffaltiin eegamaa jiru hin jiru..."
            }) : pendingTickets.map(function (ticket) {
              return /*#__PURE__*/_jsxs("div", {
                style: {
                  backgroundColor: '#0f172a',
                  padding: '1rem',
                  borderRadius: '0.25rem',
                  border: '1px solid rgba(245,158,11,0.3)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                },
                children: [/*#__PURE__*/_jsxs("div", {
                  children: [/*#__PURE__*/_jsxs("p", {
                    style: {
                      color: '#f59e0b',
                      fontWeight: 'bold',
                      margin: 0
                    },
                    children: ["Lakkoofsa Carraa: ", ticket.id]
                  }), /*#__PURE__*/_jsxs("p", {
                    style: {
                      fontSize: '0.875rem',
                      margin: '0.25rem 0 0 0'
                    },
                    children: ["Ref No: ", /*#__PURE__*/_jsx("span", {
                      style: {
                        fontFamily: 'monospace',
                        backgroundColor: '#1e293b',
                        padding: '0.125rem 0.25rem',
                        borderRadius: '0.25rem'
                      },
                      children: ticket.txReference
                    })]
                  })]
                }), /*#__PURE__*/_jsxs("div", {
                  style: {
                    display: 'flex',
                    gap: '0.5rem'
                  },
                  children: [/*#__PURE__*/_jsx("button", {
                    onClick: function onClick() {
                      return handleVerifyTicket(ticket.id, true);
                    },
                    style: {
                      backgroundColor: '#059669',
                      color: '#fff',
                      border: 'none',
                      padding: '0.375rem 0.75rem',
                      borderRadius: '0.25rem',
                      fontSize: '0.75rem',
                      fontWeight: 'bold',
                      cursor: 'pointer'
                    },
                    children: "Mirkaneessi"
                  }), /*#__PURE__*/_jsx("button", {
                    onClick: function onClick() {
                      return handleVerifyTicket(ticket.id, false);
                    },
                    style: {
                      backgroundColor: '#e11d48',
                      color: '#fff',
                      border: 'none',
                      padding: '0.375rem 0.75rem',
                      borderRadius: '0.25rem',
                      fontSize: '0.75rem',
                      fontWeight: 'bold',
                      cursor: 'pointer'
                    },
                    children: "Kansali"
                  })]
                })]
              }, ticket.id);
            })
          })]
        })]
      }), !isAdminMode && /*#__PURE__*/_jsxs("div", {
        style: {
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem'
        },
        children: [/*#__PURE__*/_jsxs("div", {
          style: {
            background: 'linear-gradient(to right, #1e293b, #0f172a)',
            padding: '1.5rem',
            borderRadius: '0.75rem',
            border: '1px solid rgba(245,158,11,0.3)'
          },
          children: [/*#__PURE__*/_jsx("h2", {
            style: {
              fontSize: '1.5rem',
              fontWeight: 'bold',
              margin: 0
            },
            children: lottery.title
          }), /*#__PURE__*/_jsx("p", {
            style: {
              color: '#94a3b8',
              fontSize: '0.875rem',
              margin: '0.5rem 0 0 0'
            },
            children: lottery.description
          })]
        }), /*#__PURE__*/_jsx("div", {
          style: {
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(60px, 1fr))',
            gap: '0.75rem'
          },
          children: tickets.map(function (ticket_0) {
            var bg = '#059669';
            var cursor = 'pointer';
            var action = function action() {
              return handleOpenModal(ticket_0.id);
            };
            if (ticket_0.status === "Gaafachaa jira") {
              bg = '#d97706';
              cursor = 'not-allowed';
              action = null;
            } else if (ticket_0.status === "Qabameera") {
              bg = '#e11d48';
              cursor = 'not-allowed';
              action = null;
            }
            return /*#__PURE__*/_jsx("button", {
              onClick: action,
              style: {
                backgroundColor: bg,
                color: '#fff',
                border: 'none',
                padding: '1rem 0.5rem',
                fontWeight: 'bold',
                textAlign: 'center',
                borderRadius: '0.5rem',
                cursor: cursor,
                transition: 'transform 0.1s'
              },
              children: ticket_0.id
            }, ticket_0.id);
          })
        })]
      })]
    }), isModalOpen && /*#__PURE__*/_jsx("div", {
      style: {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.8)',
        display: 'flex',
        alignItems: 'center',
        justifycenter: 'center',
        padding: '1rem',
        zIndex: 50
      },
      children: /*#__PURE__*/_jsxs("div", {
        style: {
          backgroundColor: '#0f172a',
          border: '1px solid #334155',
          borderRadius: '0.75rem',
          maxWidth: '400px',
          width: '100%',
          padding: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
          margin: 'auto'
        },
        children: [/*#__PURE__*/_jsxs("h3", {
          style: {
            color: '#f59e0b',
            margin: 0,
            fontSize: '1.125rem'
          },
          children: ["Mirkaneessa Kaffaltii \u2014 Lakkoofsa ", selectedTicketNum]
        }), /*#__PURE__*/_jsxs("div", {
          style: {
            backgroundColor: '#1e293b',
            padding: '1rem',
            borderRadius: '0.25rem',
            border: '1px solid #334155',
            fontSize: '0.875rem'
          },
          children: [/*#__PURE__*/_jsxs("p", {
            style: {
              margin: '0 0 0.5rem 0'
            },
            children: ["\uD83C\uDFE6 ", /*#__PURE__*/_jsx("strong", {
              children: "CBE:"
            }), " ", /*#__PURE__*/_jsx("span", {
              style: {
                color: '#f59e0b',
                fontFamily: 'monospace'
              },
              children: "1000567035658"
            })]
          }), /*#__PURE__*/_jsxs("p", {
            style: {
              margin: 0
            },
            children: ["\uD83D\uDCF1 ", /*#__PURE__*/_jsx("strong", {
              children: "Telebirr:"
            }), " ", /*#__PURE__*/_jsx("span", {
              style: {
                color: '#f59e0b',
                fontFamily: 'monospace'
              },
              children: "0942979347"
            })]
          })]
        }), /*#__PURE__*/_jsxs("div", {
          children: [/*#__PURE__*/_jsx("label", {
            style: {
              display: 'block',
              fontSize: '0.75rem',
              color: '#94a3b8',
              marginBottom: '0.25rem'
            },
            children: "Lakkoofsa Resiitii / Transaction No."
          }), /*#__PURE__*/_jsx("input", {
            type: "text",
            value: txRefInput,
            onChange: function onChange(e_5) {
              return setTxRefInput(e_5.target.value);
            },
            placeholder: "Fkn: FT26XXXXXXXX",
            style: {
              width: '100%',
              backgroundColor: '#1e293b',
              border: '1px solid #334155',
              borderRadius: '0.25rem',
              padding: '0.5rem',
              color: '#fff',
              boxSizing: 'border-box'
            }
          })]
        }), /*#__PURE__*/_jsxs("div", {
          style: {
            display: 'flex',
            gap: '0.5rem'
          },
          children: [/*#__PURE__*/_jsx("button", {
            onClick: function onClick() {
              return setIsModalOpen(false);
            },
            style: {
              width: '50%',
              backgroundColor: '#475569',
              color: '#fff',
              border: 'none',
              padding: '0.5rem',
              borderRadius: '0.25rem',
              fontWeight: 'bold',
              cursor: 'pointer'
            },
            children: "Dhiisi"
          }), /*#__PURE__*/_jsx("button", {
            onClick: handleSubmitPayment,
            style: {
              width: '50%',
              backgroundColor: '#f59e0b',
              color: '#0f172a',
              border: 'none',
              padding: '0.5rem',
              borderRadius: '0.25rem',
              fontWeight: 'bold',
              cursor: 'pointer'
            },
            children: "Ergi"
          })]
        })]
      })
    })]
  });
}