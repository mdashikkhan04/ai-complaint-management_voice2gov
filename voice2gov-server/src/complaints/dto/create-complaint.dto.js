"use strict";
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
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateComplaintDto = void 0;
var class_validator_1 = require("class-validator");
var CreateComplaintDto = function () {
    var _a;
    var _reportText_decorators;
    var _reportText_initializers = [];
    var _reportText_extraInitializers = [];
    var _reporter_decorators;
    var _reporter_initializers = [];
    var _reporter_extraInitializers = [];
    var _location_decorators;
    var _location_initializers = [];
    var _location_extraInitializers = [];
    var _callbackUrl_decorators;
    var _callbackUrl_initializers = [];
    var _callbackUrl_extraInitializers = [];
    return _a = /** @class */ (function () {
            function CreateComplaintDto() {
                this.reportText = __runInitializers(this, _reportText_initializers, void 0);
                this.reporter = (__runInitializers(this, _reportText_extraInitializers), __runInitializers(this, _reporter_initializers, void 0));
                this.location = (__runInitializers(this, _reporter_extraInitializers), __runInitializers(this, _location_initializers, void 0));
                this.callbackUrl = (__runInitializers(this, _location_extraInitializers), __runInitializers(this, _callbackUrl_initializers, void 0));
                __runInitializers(this, _callbackUrl_extraInitializers);
            }
            return CreateComplaintDto;
        }()),
        (function () {
            var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
            _reportText_decorators = [(0, class_validator_1.IsString)()];
            _reporter_decorators = [(0, class_validator_1.IsOptional)(), (0, class_validator_1.IsObject)()];
            _location_decorators = [(0, class_validator_1.IsOptional)(), (0, class_validator_1.IsString)()];
            _callbackUrl_decorators = [(0, class_validator_1.IsOptional)(), (0, class_validator_1.IsString)()];
            __esDecorate(null, null, _reportText_decorators, { kind: "field", name: "reportText", static: false, private: false, access: { has: function (obj) { return "reportText" in obj; }, get: function (obj) { return obj.reportText; }, set: function (obj, value) { obj.reportText = value; } }, metadata: _metadata }, _reportText_initializers, _reportText_extraInitializers);
            __esDecorate(null, null, _reporter_decorators, { kind: "field", name: "reporter", static: false, private: false, access: { has: function (obj) { return "reporter" in obj; }, get: function (obj) { return obj.reporter; }, set: function (obj, value) { obj.reporter = value; } }, metadata: _metadata }, _reporter_initializers, _reporter_extraInitializers);
            __esDecorate(null, null, _location_decorators, { kind: "field", name: "location", static: false, private: false, access: { has: function (obj) { return "location" in obj; }, get: function (obj) { return obj.location; }, set: function (obj, value) { obj.location = value; } }, metadata: _metadata }, _location_initializers, _location_extraInitializers);
            __esDecorate(null, null, _callbackUrl_decorators, { kind: "field", name: "callbackUrl", static: false, private: false, access: { has: function (obj) { return "callbackUrl" in obj; }, get: function (obj) { return obj.callbackUrl; }, set: function (obj, value) { obj.callbackUrl = value; } }, metadata: _metadata }, _callbackUrl_initializers, _callbackUrl_extraInitializers);
            if (_metadata) Object.defineProperty(_a, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        })(),
        _a;
}();
exports.CreateComplaintDto = CreateComplaintDto;
