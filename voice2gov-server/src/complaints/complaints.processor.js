"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
};
var __esDecorate = (this && this.__esDecorate) || function (ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
    function accept(f) { if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected"); return f; }
    var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
    var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
    var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
    var _, done = false;
    for (var i = decorators.length - 1; i >= 0; i--) {
        var context = {};
        for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
        for (var p in contextIn.access) context.access[p] = contextIn.access[p];
        context.addInitializer = function (f) { if (done) throw new TypeError("Cannot add initializers after decoration has completed"); extraInitializers.push(accept(f || null)); };
        var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
        if (kind === "accessor") {
            if (result === void 0) continue;
            if (result === null || typeof result !== "object") throw new TypeError("Object expected");
            if (_ = accept(result.get)) descriptor.get = _;
            if (_ = accept(result.set)) descriptor.set = _;
            if (_ = accept(result.init)) initializers.unshift(_);
        }
        else if (_ = accept(result)) {
            if (kind === "field") initializers.unshift(_);
            else descriptor[key] = _;
        }
    }
    if (target) Object.defineProperty(target, contextIn.name, descriptor);
    done = true;
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __setFunctionName = (this && this.__setFunctionName) || function (f, name, prefix) {
    if (typeof name === "symbol") name = name.description ? "[".concat(name.description, "]") : "";
    return Object.defineProperty(f, "name", { configurable: true, value: prefix ? "".concat(prefix, " ", name) : name });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ComplaintsProcessor = void 0;
var bull_1 = require("@nestjs/bull");
var common_1 = require("@nestjs/common");
var fs = require("fs");
var path = require("path");
var Handlebars = require("handlebars");
var ComplaintsProcessor = function () {
    var _classDecorators = [(0, bull_1.Processor)('complaints'), (0, common_1.Injectable)()];
    var _classDescriptor;
    var _classExtraInitializers = [];
    var _classThis;
    var _instanceExtraInitializers = [];
    var _handleSendEmail_decorators;
    var ComplaintsProcessor = _classThis = /** @class */ (function () {
        function ComplaintsProcessor_1(complaintModel, sendgrid, notifications) {
            this.complaintModel = (__runInitializers(this, _instanceExtraInitializers), complaintModel);
            this.sendgrid = sendgrid;
            this.notifications = notifications;
            this.logger = new common_1.Logger(ComplaintsProcessor.name);
        }
        ComplaintsProcessor_1.prototype.handleSendEmail = function (job) {
            return __awaiter(this, void 0, void 0, function () {
                var _a, complaintId, callbackUrl, complaint, templatesDir, templateFile, templateSrc, template, html, err_1, err_2;
                return __generator(this, function (_b) {
                    switch (_b.label) {
                        case 0:
                            _a = job.data, complaintId = _a.complaintId, callbackUrl = _a.callbackUrl;
                            return [4 /*yield*/, this.complaintModel.findById(complaintId)];
                        case 1:
                            complaint = _b.sent();
                            if (!complaint)
                                throw new Error('Complaint not found');
                            templatesDir = path.join(__dirname, 'templates');
                            templateFile = path.join(templatesDir, "".concat(complaint.templateUsed, ".hbs"));
                            templateSrc = '';
                            if (fs.existsSync(templateFile)) {
                                templateSrc = fs.readFileSync(templateFile, 'utf8');
                            }
                            else {
                                templateSrc = "<p>Complaint regarding {{category}} at {{location}}</p><pre>{{reportText}}</pre>";
                            }
                            template = Handlebars.compile(templateSrc);
                            html = template(__assign({}, complaint.toObject()));
                            _b.label = 2;
                        case 2:
                            _b.trys.push([2, 9, , 11]);
                            return [4 /*yield*/, this.sendgrid.sendMail({
                                    to: complaint.recipientEmail,
                                    from: process.env.FROM_EMAIL,
                                    subject: "Complaint: ".concat(complaint.category, " issue at ").concat(complaint.location || 'unknown'),
                                    text: complaint.reportText,
                                    html: html
                                })];
                        case 3:
                            _b.sent();
                            complaint.status = 'sent';
                            complaint.sentAt = new Date();
                            complaint.attempts = (complaint.attempts || 0) + 1;
                            return [4 /*yield*/, complaint.save()];
                        case 4:
                            _b.sent();
                            // notify via websocket
                            this.notifications.notifyComplaintUpdate(complaint.toObject());
                            if (!callbackUrl) return [3 /*break*/, 8];
                            _b.label = 5;
                        case 5:
                            _b.trys.push([5, 7, , 8]);
                            return [4 /*yield*/, fetch(callbackUrl, {
                                    method: 'POST',
                                    headers: { 'Content-Type': 'application/json' },
                                    body: JSON.stringify({ id: complaint._id, status: 'sent' })
                                })];
                        case 6:
                            _b.sent();
                            return [3 /*break*/, 8];
                        case 7:
                            err_1 = _b.sent();
                            this.logger.warn('Callback webhook failed', err_1);
                            return [3 /*break*/, 8];
                        case 8: return [2 /*return*/, true];
                        case 9:
                            err_2 = _b.sent();
                            this.logger.error('Email send failed', err_2);
                            complaint.attempts = (complaint.attempts || 0) + 1;
                            complaint.status = 'failed';
                            return [4 /*yield*/, complaint.save()];
                        case 10:
                            _b.sent();
                            throw err_2;
                        case 11: return [2 /*return*/];
                    }
                });
            });
        };
        return ComplaintsProcessor_1;
    }());
    __setFunctionName(_classThis, "ComplaintsProcessor");
    (function () {
        var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        _handleSendEmail_decorators = [(0, bull_1.Process)({ name: 'send-email', concurrency: 3 })];
        __esDecorate(_classThis, null, _handleSendEmail_decorators, { kind: "method", name: "handleSendEmail", static: false, private: false, access: { has: function (obj) { return "handleSendEmail" in obj; }, get: function (obj) { return obj.handleSendEmail; } }, metadata: _metadata }, null, _instanceExtraInitializers);
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        ComplaintsProcessor = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return ComplaintsProcessor = _classThis;
}();
exports.ComplaintsProcessor = ComplaintsProcessor;
