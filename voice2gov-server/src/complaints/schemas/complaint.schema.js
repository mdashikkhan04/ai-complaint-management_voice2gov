"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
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
var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
};
var __setFunctionName = (this && this.__setFunctionName) || function (f, name, prefix) {
    if (typeof name === "symbol") name = name.description ? "[".concat(name.description, "]") : "";
    return Object.defineProperty(f, "name", { configurable: true, value: prefix ? "".concat(prefix, " ", name) : name });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ComplaintSchema = exports.Complaint = void 0;
var mongoose_1 = require("@nestjs/mongoose");
var mongoose_2 = require("mongoose");
var Complaint = function () {
    var _classDecorators = [(0, mongoose_1.Schema)({ timestamps: true })];
    var _classDescriptor;
    var _classExtraInitializers = [];
    var _classThis;
    var _classSuper = mongoose_2.Document;
    var _reportText_decorators;
    var _reportText_initializers = [];
    var _reportText_extraInitializers = [];
    var _keywords_decorators;
    var _keywords_initializers = [];
    var _keywords_extraInitializers = [];
    var _category_decorators;
    var _category_initializers = [];
    var _category_extraInitializers = [];
    var _recipientEmail_decorators;
    var _recipientEmail_initializers = [];
    var _recipientEmail_extraInitializers = [];
    var _templateUsed_decorators;
    var _templateUsed_initializers = [];
    var _templateUsed_extraInitializers = [];
    var _status_decorators;
    var _status_initializers = [];
    var _status_extraInitializers = [];
    var _sentAt_decorators;
    var _sentAt_initializers = [];
    var _sentAt_extraInitializers = [];
    var _reporter_decorators;
    var _reporter_initializers = [];
    var _reporter_extraInitializers = [];
    var _location_decorators;
    var _location_initializers = [];
    var _location_extraInitializers = [];
    var _rawPayload_decorators;
    var _rawPayload_initializers = [];
    var _rawPayload_extraInitializers = [];
    var _attempts_decorators;
    var _attempts_initializers = [];
    var _attempts_extraInitializers = [];
    var Complaint = _classThis = /** @class */ (function (_super) {
        __extends(Complaint_1, _super);
        function Complaint_1() {
            var _this = _super !== null && _super.apply(this, arguments) || this;
            _this.reportText = __runInitializers(_this, _reportText_initializers, void 0);
            _this.keywords = (__runInitializers(_this, _reportText_extraInitializers), __runInitializers(_this, _keywords_initializers, void 0));
            _this.category = (__runInitializers(_this, _keywords_extraInitializers), __runInitializers(_this, _category_initializers, void 0));
            _this.recipientEmail = (__runInitializers(_this, _category_extraInitializers), __runInitializers(_this, _recipientEmail_initializers, void 0));
            _this.templateUsed = (__runInitializers(_this, _recipientEmail_extraInitializers), __runInitializers(_this, _templateUsed_initializers, void 0));
            _this.status = (__runInitializers(_this, _templateUsed_extraInitializers), __runInitializers(_this, _status_initializers, void 0));
            _this.sentAt = (__runInitializers(_this, _status_extraInitializers), __runInitializers(_this, _sentAt_initializers, void 0));
            _this.reporter = (__runInitializers(_this, _sentAt_extraInitializers), __runInitializers(_this, _reporter_initializers, void 0));
            _this.location = (__runInitializers(_this, _reporter_extraInitializers), __runInitializers(_this, _location_initializers, void 0));
            _this.rawPayload = (__runInitializers(_this, _location_extraInitializers), __runInitializers(_this, _rawPayload_initializers, void 0));
            _this.attempts = (__runInitializers(_this, _rawPayload_extraInitializers), __runInitializers(_this, _attempts_initializers, void 0));
            __runInitializers(_this, _attempts_extraInitializers);
            return _this;
        }
        return Complaint_1;
    }(_classSuper));
    __setFunctionName(_classThis, "Complaint");
    (function () {
        var _a;
        var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create((_a = _classSuper[Symbol.metadata]) !== null && _a !== void 0 ? _a : null) : void 0;
        _reportText_decorators = [(0, mongoose_1.Prop)()];
        _keywords_decorators = [(0, mongoose_1.Prop)([String])];
        _category_decorators = [(0, mongoose_1.Prop)()];
        _recipientEmail_decorators = [(0, mongoose_1.Prop)()];
        _templateUsed_decorators = [(0, mongoose_1.Prop)()];
        _status_decorators = [(0, mongoose_1.Prop)()];
        _sentAt_decorators = [(0, mongoose_1.Prop)()];
        _reporter_decorators = [(0, mongoose_1.Prop)(Object)];
        _location_decorators = [(0, mongoose_1.Prop)()];
        _rawPayload_decorators = [(0, mongoose_1.Prop)(Object)];
        _attempts_decorators = [(0, mongoose_1.Prop)()];
        __esDecorate(null, null, _reportText_decorators, { kind: "field", name: "reportText", static: false, private: false, access: { has: function (obj) { return "reportText" in obj; }, get: function (obj) { return obj.reportText; }, set: function (obj, value) { obj.reportText = value; } }, metadata: _metadata }, _reportText_initializers, _reportText_extraInitializers);
        __esDecorate(null, null, _keywords_decorators, { kind: "field", name: "keywords", static: false, private: false, access: { has: function (obj) { return "keywords" in obj; }, get: function (obj) { return obj.keywords; }, set: function (obj, value) { obj.keywords = value; } }, metadata: _metadata }, _keywords_initializers, _keywords_extraInitializers);
        __esDecorate(null, null, _category_decorators, { kind: "field", name: "category", static: false, private: false, access: { has: function (obj) { return "category" in obj; }, get: function (obj) { return obj.category; }, set: function (obj, value) { obj.category = value; } }, metadata: _metadata }, _category_initializers, _category_extraInitializers);
        __esDecorate(null, null, _recipientEmail_decorators, { kind: "field", name: "recipientEmail", static: false, private: false, access: { has: function (obj) { return "recipientEmail" in obj; }, get: function (obj) { return obj.recipientEmail; }, set: function (obj, value) { obj.recipientEmail = value; } }, metadata: _metadata }, _recipientEmail_initializers, _recipientEmail_extraInitializers);
        __esDecorate(null, null, _templateUsed_decorators, { kind: "field", name: "templateUsed", static: false, private: false, access: { has: function (obj) { return "templateUsed" in obj; }, get: function (obj) { return obj.templateUsed; }, set: function (obj, value) { obj.templateUsed = value; } }, metadata: _metadata }, _templateUsed_initializers, _templateUsed_extraInitializers);
        __esDecorate(null, null, _status_decorators, { kind: "field", name: "status", static: false, private: false, access: { has: function (obj) { return "status" in obj; }, get: function (obj) { return obj.status; }, set: function (obj, value) { obj.status = value; } }, metadata: _metadata }, _status_initializers, _status_extraInitializers);
        __esDecorate(null, null, _sentAt_decorators, { kind: "field", name: "sentAt", static: false, private: false, access: { has: function (obj) { return "sentAt" in obj; }, get: function (obj) { return obj.sentAt; }, set: function (obj, value) { obj.sentAt = value; } }, metadata: _metadata }, _sentAt_initializers, _sentAt_extraInitializers);
        __esDecorate(null, null, _reporter_decorators, { kind: "field", name: "reporter", static: false, private: false, access: { has: function (obj) { return "reporter" in obj; }, get: function (obj) { return obj.reporter; }, set: function (obj, value) { obj.reporter = value; } }, metadata: _metadata }, _reporter_initializers, _reporter_extraInitializers);
        __esDecorate(null, null, _location_decorators, { kind: "field", name: "location", static: false, private: false, access: { has: function (obj) { return "location" in obj; }, get: function (obj) { return obj.location; }, set: function (obj, value) { obj.location = value; } }, metadata: _metadata }, _location_initializers, _location_extraInitializers);
        __esDecorate(null, null, _rawPayload_decorators, { kind: "field", name: "rawPayload", static: false, private: false, access: { has: function (obj) { return "rawPayload" in obj; }, get: function (obj) { return obj.rawPayload; }, set: function (obj, value) { obj.rawPayload = value; } }, metadata: _metadata }, _rawPayload_initializers, _rawPayload_extraInitializers);
        __esDecorate(null, null, _attempts_decorators, { kind: "field", name: "attempts", static: false, private: false, access: { has: function (obj) { return "attempts" in obj; }, get: function (obj) { return obj.attempts; }, set: function (obj, value) { obj.attempts = value; } }, metadata: _metadata }, _attempts_initializers, _attempts_extraInitializers);
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        Complaint = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return Complaint = _classThis;
}();
exports.Complaint = Complaint;
exports.ComplaintSchema = mongoose_1.SchemaFactory.createForClass(Complaint);
