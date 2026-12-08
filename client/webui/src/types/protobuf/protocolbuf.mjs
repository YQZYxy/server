/*eslint-disable block-scoped-var, id-length, no-control-regex, no-magic-numbers, no-mixed-operators, no-prototype-builtins, no-redeclare, no-shadow, no-var, sort-vars, default-case, jsdoc/require-param*/
import $protobuf from "protobufjs/minimal.js";

// Common aliases
const $Reader = $protobuf.Reader, $Writer = $protobuf.Writer, $util = $protobuf.util;
const $Object = $util.global.Object, $undefined = $util.global.undefined, $Error = $util.global.Error;

// Exported root namespace
const $root = $protobuf.roots["default"] || ($protobuf.roots["default"] = {});

export const P_ServerConnectResult = $root.P_ServerConnectResult = (() => {

    /**
     * Properties of a P_ServerConnectResult.
     * @typedef {Object} P_ServerConnectResult.$Properties
     * @property {boolean|null} [success] P_ServerConnectResult success
     * @property {string|null} [error] P_ServerConnectResult error
     * @property {boolean|null} [disconnect] P_ServerConnectResult disconnect
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_ServerConnectResult.
     * @exports IP_ServerConnectResult
     * @interface IP_ServerConnectResult
     * @augments P_ServerConnectResult.$Properties
     * @deprecated Use P_ServerConnectResult.$Properties instead.
     */

    /**
     * Shape of a P_ServerConnectResult.
     * @typedef {P_ServerConnectResult.$Properties} P_ServerConnectResult.$Shape
     */

    /**
     * Constructs a new P_ServerConnectResult.
     * @exports P_ServerConnectResult
     * @classdesc Represents a P_ServerConnectResult.
     * @constructor
     * @param {P_ServerConnectResult.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_ServerConnectResult = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_ServerConnectResult success.
     * @member {boolean|null|undefined} success
     * @memberof P_ServerConnectResult
     * @instance
     */
    P_ServerConnectResult.prototype.success = null;

    /**
     * P_ServerConnectResult error.
     * @member {string|null|undefined} error
     * @memberof P_ServerConnectResult
     * @instance
     */
    P_ServerConnectResult.prototype.error = null;

    /**
     * P_ServerConnectResult disconnect.
     * @member {boolean|null|undefined} disconnect
     * @memberof P_ServerConnectResult
     * @instance
     */
    P_ServerConnectResult.prototype.disconnect = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_ServerConnectResult.prototype, "_success", {
        get: $util.oneOfGetter($oneOfFields = ["success"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_ServerConnectResult.prototype, "_error", {
        get: $util.oneOfGetter($oneOfFields = ["error"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_ServerConnectResult.prototype, "_disconnect", {
        get: $util.oneOfGetter($oneOfFields = ["disconnect"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_ServerConnectResult instance using the specified properties.
     * @function create
     * @memberof P_ServerConnectResult
     * @static
     * @param {P_ServerConnectResult.$Properties=} [properties] Properties to set
     * @returns {P_ServerConnectResult} P_ServerConnectResult instance
     * @type {{
     *   (properties: P_ServerConnectResult.$Shape): P_ServerConnectResult & P_ServerConnectResult.$Shape;
     *   (properties?: P_ServerConnectResult.$Properties): P_ServerConnectResult;
     * }}
     */
    P_ServerConnectResult.create = function(properties) {
        return new P_ServerConnectResult(properties);
    };

    /**
     * Encodes the specified P_ServerConnectResult message. Does not implicitly {@link P_ServerConnectResult.verify|verify} messages.
     * @function encode
     * @memberof P_ServerConnectResult
     * @static
     * @param {P_ServerConnectResult.$Properties} message P_ServerConnectResult message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_ServerConnectResult.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.success != null && $Object.hasOwnProperty.call(message, "success"))
            writer.uint32(/* id 1, wireType 0 =*/8).bool(message.success);
        if (message.error != null && $Object.hasOwnProperty.call(message, "error"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.error);
        if (message.disconnect != null && $Object.hasOwnProperty.call(message, "disconnect"))
            writer.uint32(/* id 3, wireType 0 =*/24).bool(message.disconnect);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_ServerConnectResult message from the specified reader or buffer.
     * @function decode
     * @memberof P_ServerConnectResult
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_ServerConnectResult & P_ServerConnectResult.$Shape} P_ServerConnectResult
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_ServerConnectResult.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_ServerConnectResult();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.success = reader.bool();
                    message._success = "success";
                    continue;
                }
            case 2: {
                    if (wireType !== 2)
                        break;
                    message.error = reader.stringVerify();
                    message._error = "error";
                    continue;
                }
            case 3: {
                    if (wireType !== 0)
                        break;
                    message.disconnect = reader.bool();
                    message._disconnect = "disconnect";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_ServerConnectResult;
})();

export const P_DBHeartbeat = $root.P_DBHeartbeat = (() => {

    /**
     * Properties of a P_DBHeartbeat.
     * @typedef {Object} P_DBHeartbeat.$Properties
     * @property {number|null} [server_id] P_DBHeartbeat server_id
     * @property {number|null} [time] P_DBHeartbeat time
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_DBHeartbeat.
     * @exports IP_DBHeartbeat
     * @interface IP_DBHeartbeat
     * @augments P_DBHeartbeat.$Properties
     * @deprecated Use P_DBHeartbeat.$Properties instead.
     */

    /**
     * Shape of a P_DBHeartbeat.
     * @typedef {P_DBHeartbeat.$Properties} P_DBHeartbeat.$Shape
     */

    /**
     * Constructs a new P_DBHeartbeat.
     * @exports P_DBHeartbeat
     * @classdesc Represents a P_DBHeartbeat.
     * @constructor
     * @param {P_DBHeartbeat.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_DBHeartbeat = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_DBHeartbeat server_id.
     * @member {number|null|undefined} server_id
     * @memberof P_DBHeartbeat
     * @instance
     */
    P_DBHeartbeat.prototype.server_id = null;

    /**
     * P_DBHeartbeat time.
     * @member {number|null|undefined} time
     * @memberof P_DBHeartbeat
     * @instance
     */
    P_DBHeartbeat.prototype.time = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_DBHeartbeat.prototype, "_server_id", {
        get: $util.oneOfGetter($oneOfFields = ["server_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_DBHeartbeat.prototype, "_time", {
        get: $util.oneOfGetter($oneOfFields = ["time"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_DBHeartbeat instance using the specified properties.
     * @function create
     * @memberof P_DBHeartbeat
     * @static
     * @param {P_DBHeartbeat.$Properties=} [properties] Properties to set
     * @returns {P_DBHeartbeat} P_DBHeartbeat instance
     * @type {{
     *   (properties: P_DBHeartbeat.$Shape): P_DBHeartbeat & P_DBHeartbeat.$Shape;
     *   (properties?: P_DBHeartbeat.$Properties): P_DBHeartbeat;
     * }}
     */
    P_DBHeartbeat.create = function(properties) {
        return new P_DBHeartbeat(properties);
    };

    /**
     * Encodes the specified P_DBHeartbeat message. Does not implicitly {@link P_DBHeartbeat.verify|verify} messages.
     * @function encode
     * @memberof P_DBHeartbeat
     * @static
     * @param {P_DBHeartbeat.$Properties} message P_DBHeartbeat message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_DBHeartbeat.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.server_id != null && $Object.hasOwnProperty.call(message, "server_id"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.server_id);
        if (message.time != null && $Object.hasOwnProperty.call(message, "time"))
            writer.uint32(/* id 2, wireType 0 =*/16).int64(message.time);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_DBHeartbeat message from the specified reader or buffer.
     * @function decode
     * @memberof P_DBHeartbeat
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_DBHeartbeat & P_DBHeartbeat.$Shape} P_DBHeartbeat
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_DBHeartbeat.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_DBHeartbeat();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.server_id = reader.int32();
                    message._server_id = "server_id";
                    continue;
                }
            case 2: {
                    if (wireType !== 0)
                        break;
                    message.time = reader.int64();
                    message._time = "time";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_DBHeartbeat;
})();

export const P_ServerlDataDb_C = $root.P_ServerlDataDb_C = (() => {

    /**
     * Properties of a P_ServerlDataDb_C.
     * @typedef {Object} P_ServerlDataDb_C.$Properties
     * @property {number|null} [req_type] P_ServerlDataDb_C req_type
     * @property {PB_ServerGlobalData.$Properties|null} [server_global_data] P_ServerlDataDb_C server_global_data
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_ServerlDataDb_C.
     * @exports IP_ServerlDataDb_C
     * @interface IP_ServerlDataDb_C
     * @augments P_ServerlDataDb_C.$Properties
     * @deprecated Use P_ServerlDataDb_C.$Properties instead.
     */

    /**
     * Shape of a P_ServerlDataDb_C.
     * @typedef {P_ServerlDataDb_C.$Properties} P_ServerlDataDb_C.$Shape
     */

    /**
     * Constructs a new P_ServerlDataDb_C.
     * @exports P_ServerlDataDb_C
     * @classdesc Represents a P_ServerlDataDb_C.
     * @constructor
     * @param {P_ServerlDataDb_C.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_ServerlDataDb_C = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_ServerlDataDb_C req_type.
     * @member {number|null|undefined} req_type
     * @memberof P_ServerlDataDb_C
     * @instance
     */
    P_ServerlDataDb_C.prototype.req_type = null;

    /**
     * P_ServerlDataDb_C server_global_data.
     * @member {PB_ServerGlobalData.$Properties|null|undefined} server_global_data
     * @memberof P_ServerlDataDb_C
     * @instance
     */
    P_ServerlDataDb_C.prototype.server_global_data = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_ServerlDataDb_C.prototype, "_req_type", {
        get: $util.oneOfGetter($oneOfFields = ["req_type"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_ServerlDataDb_C.prototype, "_server_global_data", {
        get: $util.oneOfGetter($oneOfFields = ["server_global_data"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_ServerlDataDb_C instance using the specified properties.
     * @function create
     * @memberof P_ServerlDataDb_C
     * @static
     * @param {P_ServerlDataDb_C.$Properties=} [properties] Properties to set
     * @returns {P_ServerlDataDb_C} P_ServerlDataDb_C instance
     * @type {{
     *   (properties: P_ServerlDataDb_C.$Shape): P_ServerlDataDb_C & P_ServerlDataDb_C.$Shape;
     *   (properties?: P_ServerlDataDb_C.$Properties): P_ServerlDataDb_C;
     * }}
     */
    P_ServerlDataDb_C.create = function(properties) {
        return new P_ServerlDataDb_C(properties);
    };

    /**
     * Encodes the specified P_ServerlDataDb_C message. Does not implicitly {@link P_ServerlDataDb_C.verify|verify} messages.
     * @function encode
     * @memberof P_ServerlDataDb_C
     * @static
     * @param {P_ServerlDataDb_C.$Properties} message P_ServerlDataDb_C message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_ServerlDataDb_C.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.req_type != null && $Object.hasOwnProperty.call(message, "req_type"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.req_type);
        if (message.server_global_data != null && $Object.hasOwnProperty.call(message, "server_global_data"))
            $root.PB_ServerGlobalData.encode(message.server_global_data, writer.uint32(/* id 2, wireType 2 =*/18).fork(), _depth + 1).ldelim();
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_ServerlDataDb_C message from the specified reader or buffer.
     * @function decode
     * @memberof P_ServerlDataDb_C
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_ServerlDataDb_C & P_ServerlDataDb_C.$Shape} P_ServerlDataDb_C
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_ServerlDataDb_C.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_ServerlDataDb_C();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.req_type = reader.int32();
                    message._req_type = "req_type";
                    continue;
                }
            case 2: {
                    if (wireType !== 2)
                        break;
                    message.server_global_data = $root.PB_ServerGlobalData.decode(reader, reader.uint32(), $undefined, _depth + 1, message.server_global_data);
                    message._server_global_data = "server_global_data";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_ServerlDataDb_C;
})();

export const P_ServerlDataDb_S = $root.P_ServerlDataDb_S = (() => {

    /**
     * Properties of a P_ServerlDataDb_S.
     * @typedef {Object} P_ServerlDataDb_S.$Properties
     * @property {number|null} [req_type] P_ServerlDataDb_S req_type
     * @property {number|null} [save_ret] P_ServerlDataDb_S save_ret
     * @property {PB_ServerGlobalData.$Properties|null} [server_global_data] P_ServerlDataDb_S server_global_data
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_ServerlDataDb_S.
     * @exports IP_ServerlDataDb_S
     * @interface IP_ServerlDataDb_S
     * @augments P_ServerlDataDb_S.$Properties
     * @deprecated Use P_ServerlDataDb_S.$Properties instead.
     */

    /**
     * Shape of a P_ServerlDataDb_S.
     * @typedef {P_ServerlDataDb_S.$Properties} P_ServerlDataDb_S.$Shape
     */

    /**
     * Constructs a new P_ServerlDataDb_S.
     * @exports P_ServerlDataDb_S
     * @classdesc Represents a P_ServerlDataDb_S.
     * @constructor
     * @param {P_ServerlDataDb_S.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_ServerlDataDb_S = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_ServerlDataDb_S req_type.
     * @member {number|null|undefined} req_type
     * @memberof P_ServerlDataDb_S
     * @instance
     */
    P_ServerlDataDb_S.prototype.req_type = null;

    /**
     * P_ServerlDataDb_S save_ret.
     * @member {number|null|undefined} save_ret
     * @memberof P_ServerlDataDb_S
     * @instance
     */
    P_ServerlDataDb_S.prototype.save_ret = null;

    /**
     * P_ServerlDataDb_S server_global_data.
     * @member {PB_ServerGlobalData.$Properties|null|undefined} server_global_data
     * @memberof P_ServerlDataDb_S
     * @instance
     */
    P_ServerlDataDb_S.prototype.server_global_data = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_ServerlDataDb_S.prototype, "_req_type", {
        get: $util.oneOfGetter($oneOfFields = ["req_type"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_ServerlDataDb_S.prototype, "_save_ret", {
        get: $util.oneOfGetter($oneOfFields = ["save_ret"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_ServerlDataDb_S.prototype, "_server_global_data", {
        get: $util.oneOfGetter($oneOfFields = ["server_global_data"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_ServerlDataDb_S instance using the specified properties.
     * @function create
     * @memberof P_ServerlDataDb_S
     * @static
     * @param {P_ServerlDataDb_S.$Properties=} [properties] Properties to set
     * @returns {P_ServerlDataDb_S} P_ServerlDataDb_S instance
     * @type {{
     *   (properties: P_ServerlDataDb_S.$Shape): P_ServerlDataDb_S & P_ServerlDataDb_S.$Shape;
     *   (properties?: P_ServerlDataDb_S.$Properties): P_ServerlDataDb_S;
     * }}
     */
    P_ServerlDataDb_S.create = function(properties) {
        return new P_ServerlDataDb_S(properties);
    };

    /**
     * Encodes the specified P_ServerlDataDb_S message. Does not implicitly {@link P_ServerlDataDb_S.verify|verify} messages.
     * @function encode
     * @memberof P_ServerlDataDb_S
     * @static
     * @param {P_ServerlDataDb_S.$Properties} message P_ServerlDataDb_S message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_ServerlDataDb_S.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.req_type != null && $Object.hasOwnProperty.call(message, "req_type"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.req_type);
        if (message.save_ret != null && $Object.hasOwnProperty.call(message, "save_ret"))
            writer.uint32(/* id 2, wireType 0 =*/16).int32(message.save_ret);
        if (message.server_global_data != null && $Object.hasOwnProperty.call(message, "server_global_data"))
            $root.PB_ServerGlobalData.encode(message.server_global_data, writer.uint32(/* id 3, wireType 2 =*/26).fork(), _depth + 1).ldelim();
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_ServerlDataDb_S message from the specified reader or buffer.
     * @function decode
     * @memberof P_ServerlDataDb_S
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_ServerlDataDb_S & P_ServerlDataDb_S.$Shape} P_ServerlDataDb_S
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_ServerlDataDb_S.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_ServerlDataDb_S();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.req_type = reader.int32();
                    message._req_type = "req_type";
                    continue;
                }
            case 2: {
                    if (wireType !== 0)
                        break;
                    message.save_ret = reader.int32();
                    message._save_ret = "save_ret";
                    continue;
                }
            case 3: {
                    if (wireType !== 2)
                        break;
                    message.server_global_data = $root.PB_ServerGlobalData.decode(reader, reader.uint32(), $undefined, _depth + 1, message.server_global_data);
                    message._server_global_data = "server_global_data";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_ServerlDataDb_S;
})();

export const P_GlobalDataDb_C = $root.P_GlobalDataDb_C = (() => {

    /**
     * Properties of a P_GlobalDataDb_C.
     * @typedef {Object} P_GlobalDataDb_C.$Properties
     * @property {number|null} [req_type] P_GlobalDataDb_C req_type
     * @property {Array.<PB_GlobalDataDbNode.$Properties>|null} [datas] P_GlobalDataDb_C datas
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_GlobalDataDb_C.
     * @exports IP_GlobalDataDb_C
     * @interface IP_GlobalDataDb_C
     * @augments P_GlobalDataDb_C.$Properties
     * @deprecated Use P_GlobalDataDb_C.$Properties instead.
     */

    /**
     * Shape of a P_GlobalDataDb_C.
     * @typedef {P_GlobalDataDb_C.$Properties} P_GlobalDataDb_C.$Shape
     */

    /**
     * Constructs a new P_GlobalDataDb_C.
     * @exports P_GlobalDataDb_C
     * @classdesc Represents a P_GlobalDataDb_C.
     * @constructor
     * @param {P_GlobalDataDb_C.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_GlobalDataDb_C = function (properties) {
        this.datas = [];
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_GlobalDataDb_C req_type.
     * @member {number|null|undefined} req_type
     * @memberof P_GlobalDataDb_C
     * @instance
     */
    P_GlobalDataDb_C.prototype.req_type = null;

    /**
     * P_GlobalDataDb_C datas.
     * @member {Array.<PB_GlobalDataDbNode.$Properties>} datas
     * @memberof P_GlobalDataDb_C
     * @instance
     */
    P_GlobalDataDb_C.prototype.datas = $util.emptyArray;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_GlobalDataDb_C.prototype, "_req_type", {
        get: $util.oneOfGetter($oneOfFields = ["req_type"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_GlobalDataDb_C instance using the specified properties.
     * @function create
     * @memberof P_GlobalDataDb_C
     * @static
     * @param {P_GlobalDataDb_C.$Properties=} [properties] Properties to set
     * @returns {P_GlobalDataDb_C} P_GlobalDataDb_C instance
     * @type {{
     *   (properties: P_GlobalDataDb_C.$Shape): P_GlobalDataDb_C & P_GlobalDataDb_C.$Shape;
     *   (properties?: P_GlobalDataDb_C.$Properties): P_GlobalDataDb_C;
     * }}
     */
    P_GlobalDataDb_C.create = function(properties) {
        return new P_GlobalDataDb_C(properties);
    };

    /**
     * Encodes the specified P_GlobalDataDb_C message. Does not implicitly {@link P_GlobalDataDb_C.verify|verify} messages.
     * @function encode
     * @memberof P_GlobalDataDb_C
     * @static
     * @param {P_GlobalDataDb_C.$Properties} message P_GlobalDataDb_C message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_GlobalDataDb_C.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.req_type != null && $Object.hasOwnProperty.call(message, "req_type"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.req_type);
        if (message.datas != null && message.datas.length)
            for (let i = 0; i < message.datas.length; ++i)
                $root.PB_GlobalDataDbNode.encode(message.datas[i], writer.uint32(/* id 2, wireType 2 =*/18).fork(), _depth + 1).ldelim();
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_GlobalDataDb_C message from the specified reader or buffer.
     * @function decode
     * @memberof P_GlobalDataDb_C
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_GlobalDataDb_C & P_GlobalDataDb_C.$Shape} P_GlobalDataDb_C
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_GlobalDataDb_C.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_GlobalDataDb_C();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.req_type = reader.int32();
                    message._req_type = "req_type";
                    continue;
                }
            case 2: {
                    if (wireType !== 2)
                        break;
                    if (!(message.datas && message.datas.length))
                        message.datas = [];
                    message.datas.push($root.PB_GlobalDataDbNode.decode(reader, reader.uint32(), $undefined, _depth + 1));
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_GlobalDataDb_C;
})();

export const P_GlobalDataDb_S = $root.P_GlobalDataDb_S = (() => {

    /**
     * Properties of a P_GlobalDataDb_S.
     * @typedef {Object} P_GlobalDataDb_S.$Properties
     * @property {number|null} [req_type] P_GlobalDataDb_S req_type
     * @property {Array.<PB_GlobalDataDbNode.$Properties>|null} [datas] P_GlobalDataDb_S datas
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_GlobalDataDb_S.
     * @exports IP_GlobalDataDb_S
     * @interface IP_GlobalDataDb_S
     * @augments P_GlobalDataDb_S.$Properties
     * @deprecated Use P_GlobalDataDb_S.$Properties instead.
     */

    /**
     * Shape of a P_GlobalDataDb_S.
     * @typedef {P_GlobalDataDb_S.$Properties} P_GlobalDataDb_S.$Shape
     */

    /**
     * Constructs a new P_GlobalDataDb_S.
     * @exports P_GlobalDataDb_S
     * @classdesc Represents a P_GlobalDataDb_S.
     * @constructor
     * @param {P_GlobalDataDb_S.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_GlobalDataDb_S = function (properties) {
        this.datas = [];
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_GlobalDataDb_S req_type.
     * @member {number|null|undefined} req_type
     * @memberof P_GlobalDataDb_S
     * @instance
     */
    P_GlobalDataDb_S.prototype.req_type = null;

    /**
     * P_GlobalDataDb_S datas.
     * @member {Array.<PB_GlobalDataDbNode.$Properties>} datas
     * @memberof P_GlobalDataDb_S
     * @instance
     */
    P_GlobalDataDb_S.prototype.datas = $util.emptyArray;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_GlobalDataDb_S.prototype, "_req_type", {
        get: $util.oneOfGetter($oneOfFields = ["req_type"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_GlobalDataDb_S instance using the specified properties.
     * @function create
     * @memberof P_GlobalDataDb_S
     * @static
     * @param {P_GlobalDataDb_S.$Properties=} [properties] Properties to set
     * @returns {P_GlobalDataDb_S} P_GlobalDataDb_S instance
     * @type {{
     *   (properties: P_GlobalDataDb_S.$Shape): P_GlobalDataDb_S & P_GlobalDataDb_S.$Shape;
     *   (properties?: P_GlobalDataDb_S.$Properties): P_GlobalDataDb_S;
     * }}
     */
    P_GlobalDataDb_S.create = function(properties) {
        return new P_GlobalDataDb_S(properties);
    };

    /**
     * Encodes the specified P_GlobalDataDb_S message. Does not implicitly {@link P_GlobalDataDb_S.verify|verify} messages.
     * @function encode
     * @memberof P_GlobalDataDb_S
     * @static
     * @param {P_GlobalDataDb_S.$Properties} message P_GlobalDataDb_S message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_GlobalDataDb_S.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.req_type != null && $Object.hasOwnProperty.call(message, "req_type"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.req_type);
        if (message.datas != null && message.datas.length)
            for (let i = 0; i < message.datas.length; ++i)
                $root.PB_GlobalDataDbNode.encode(message.datas[i], writer.uint32(/* id 2, wireType 2 =*/18).fork(), _depth + 1).ldelim();
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_GlobalDataDb_S message from the specified reader or buffer.
     * @function decode
     * @memberof P_GlobalDataDb_S
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_GlobalDataDb_S & P_GlobalDataDb_S.$Shape} P_GlobalDataDb_S
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_GlobalDataDb_S.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_GlobalDataDb_S();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.req_type = reader.int32();
                    message._req_type = "req_type";
                    continue;
                }
            case 2: {
                    if (wireType !== 2)
                        break;
                    if (!(message.datas && message.datas.length))
                        message.datas = [];
                    message.datas.push($root.PB_GlobalDataDbNode.decode(reader, reader.uint32(), $undefined, _depth + 1));
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_GlobalDataDb_S;
})();

export const P_ArenaDb_C = $root.P_ArenaDb_C = (() => {

    /**
     * Properties of a P_ArenaDb_C.
     * @typedef {Object} P_ArenaDb_C.$Properties
     * @property {number|null} [req_type] P_ArenaDb_C req_type
     * @property {Array.<PB_ArenaUserData.$Properties>|null} [datas] P_ArenaDb_C datas
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_ArenaDb_C.
     * @exports IP_ArenaDb_C
     * @interface IP_ArenaDb_C
     * @augments P_ArenaDb_C.$Properties
     * @deprecated Use P_ArenaDb_C.$Properties instead.
     */

    /**
     * Shape of a P_ArenaDb_C.
     * @typedef {P_ArenaDb_C.$Properties} P_ArenaDb_C.$Shape
     */

    /**
     * Constructs a new P_ArenaDb_C.
     * @exports P_ArenaDb_C
     * @classdesc Represents a P_ArenaDb_C.
     * @constructor
     * @param {P_ArenaDb_C.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_ArenaDb_C = function (properties) {
        this.datas = [];
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_ArenaDb_C req_type.
     * @member {number|null|undefined} req_type
     * @memberof P_ArenaDb_C
     * @instance
     */
    P_ArenaDb_C.prototype.req_type = null;

    /**
     * P_ArenaDb_C datas.
     * @member {Array.<PB_ArenaUserData.$Properties>} datas
     * @memberof P_ArenaDb_C
     * @instance
     */
    P_ArenaDb_C.prototype.datas = $util.emptyArray;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_ArenaDb_C.prototype, "_req_type", {
        get: $util.oneOfGetter($oneOfFields = ["req_type"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_ArenaDb_C instance using the specified properties.
     * @function create
     * @memberof P_ArenaDb_C
     * @static
     * @param {P_ArenaDb_C.$Properties=} [properties] Properties to set
     * @returns {P_ArenaDb_C} P_ArenaDb_C instance
     * @type {{
     *   (properties: P_ArenaDb_C.$Shape): P_ArenaDb_C & P_ArenaDb_C.$Shape;
     *   (properties?: P_ArenaDb_C.$Properties): P_ArenaDb_C;
     * }}
     */
    P_ArenaDb_C.create = function(properties) {
        return new P_ArenaDb_C(properties);
    };

    /**
     * Encodes the specified P_ArenaDb_C message. Does not implicitly {@link P_ArenaDb_C.verify|verify} messages.
     * @function encode
     * @memberof P_ArenaDb_C
     * @static
     * @param {P_ArenaDb_C.$Properties} message P_ArenaDb_C message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_ArenaDb_C.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.req_type != null && $Object.hasOwnProperty.call(message, "req_type"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.req_type);
        if (message.datas != null && message.datas.length)
            for (let i = 0; i < message.datas.length; ++i)
                $root.PB_ArenaUserData.encode(message.datas[i], writer.uint32(/* id 2, wireType 2 =*/18).fork(), _depth + 1).ldelim();
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_ArenaDb_C message from the specified reader or buffer.
     * @function decode
     * @memberof P_ArenaDb_C
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_ArenaDb_C & P_ArenaDb_C.$Shape} P_ArenaDb_C
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_ArenaDb_C.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_ArenaDb_C();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.req_type = reader.int32();
                    message._req_type = "req_type";
                    continue;
                }
            case 2: {
                    if (wireType !== 2)
                        break;
                    if (!(message.datas && message.datas.length))
                        message.datas = [];
                    message.datas.push($root.PB_ArenaUserData.decode(reader, reader.uint32(), $undefined, _depth + 1));
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_ArenaDb_C;
})();

export const P_ArenaDb_S = $root.P_ArenaDb_S = (() => {

    /**
     * Properties of a P_ArenaDb_S.
     * @typedef {Object} P_ArenaDb_S.$Properties
     * @property {number|null} [req_type] P_ArenaDb_S req_type
     * @property {number|null} [save_ret] P_ArenaDb_S save_ret
     * @property {Array.<PB_ArenaUserData.$Properties>|null} [datas] P_ArenaDb_S datas
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_ArenaDb_S.
     * @exports IP_ArenaDb_S
     * @interface IP_ArenaDb_S
     * @augments P_ArenaDb_S.$Properties
     * @deprecated Use P_ArenaDb_S.$Properties instead.
     */

    /**
     * Shape of a P_ArenaDb_S.
     * @typedef {P_ArenaDb_S.$Properties} P_ArenaDb_S.$Shape
     */

    /**
     * Constructs a new P_ArenaDb_S.
     * @exports P_ArenaDb_S
     * @classdesc Represents a P_ArenaDb_S.
     * @constructor
     * @param {P_ArenaDb_S.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_ArenaDb_S = function (properties) {
        this.datas = [];
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_ArenaDb_S req_type.
     * @member {number|null|undefined} req_type
     * @memberof P_ArenaDb_S
     * @instance
     */
    P_ArenaDb_S.prototype.req_type = null;

    /**
     * P_ArenaDb_S save_ret.
     * @member {number|null|undefined} save_ret
     * @memberof P_ArenaDb_S
     * @instance
     */
    P_ArenaDb_S.prototype.save_ret = null;

    /**
     * P_ArenaDb_S datas.
     * @member {Array.<PB_ArenaUserData.$Properties>} datas
     * @memberof P_ArenaDb_S
     * @instance
     */
    P_ArenaDb_S.prototype.datas = $util.emptyArray;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_ArenaDb_S.prototype, "_req_type", {
        get: $util.oneOfGetter($oneOfFields = ["req_type"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_ArenaDb_S.prototype, "_save_ret", {
        get: $util.oneOfGetter($oneOfFields = ["save_ret"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_ArenaDb_S instance using the specified properties.
     * @function create
     * @memberof P_ArenaDb_S
     * @static
     * @param {P_ArenaDb_S.$Properties=} [properties] Properties to set
     * @returns {P_ArenaDb_S} P_ArenaDb_S instance
     * @type {{
     *   (properties: P_ArenaDb_S.$Shape): P_ArenaDb_S & P_ArenaDb_S.$Shape;
     *   (properties?: P_ArenaDb_S.$Properties): P_ArenaDb_S;
     * }}
     */
    P_ArenaDb_S.create = function(properties) {
        return new P_ArenaDb_S(properties);
    };

    /**
     * Encodes the specified P_ArenaDb_S message. Does not implicitly {@link P_ArenaDb_S.verify|verify} messages.
     * @function encode
     * @memberof P_ArenaDb_S
     * @static
     * @param {P_ArenaDb_S.$Properties} message P_ArenaDb_S message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_ArenaDb_S.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.req_type != null && $Object.hasOwnProperty.call(message, "req_type"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.req_type);
        if (message.save_ret != null && $Object.hasOwnProperty.call(message, "save_ret"))
            writer.uint32(/* id 2, wireType 0 =*/16).int32(message.save_ret);
        if (message.datas != null && message.datas.length)
            for (let i = 0; i < message.datas.length; ++i)
                $root.PB_ArenaUserData.encode(message.datas[i], writer.uint32(/* id 3, wireType 2 =*/26).fork(), _depth + 1).ldelim();
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_ArenaDb_S message from the specified reader or buffer.
     * @function decode
     * @memberof P_ArenaDb_S
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_ArenaDb_S & P_ArenaDb_S.$Shape} P_ArenaDb_S
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_ArenaDb_S.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_ArenaDb_S();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.req_type = reader.int32();
                    message._req_type = "req_type";
                    continue;
                }
            case 2: {
                    if (wireType !== 0)
                        break;
                    message.save_ret = reader.int32();
                    message._save_ret = "save_ret";
                    continue;
                }
            case 3: {
                    if (wireType !== 2)
                        break;
                    if (!(message.datas && message.datas.length))
                        message.datas = [];
                    message.datas.push($root.PB_ArenaUserData.decode(reader, reader.uint32(), $undefined, _depth + 1));
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_ArenaDb_S;
})();

export const P_RankDb_C = $root.P_RankDb_C = (() => {

    /**
     * Properties of a P_RankDb_C.
     * @typedef {Object} P_RankDb_C.$Properties
     * @property {number|null} [req_type] P_RankDb_C req_type
     * @property {number|null} [rank_type] P_RankDb_C rank_type
     * @property {Array.<PB_RankNode.$Properties>|null} [datas] P_RankDb_C datas
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_RankDb_C.
     * @exports IP_RankDb_C
     * @interface IP_RankDb_C
     * @augments P_RankDb_C.$Properties
     * @deprecated Use P_RankDb_C.$Properties instead.
     */

    /**
     * Shape of a P_RankDb_C.
     * @typedef {P_RankDb_C.$Properties} P_RankDb_C.$Shape
     */

    /**
     * Constructs a new P_RankDb_C.
     * @exports P_RankDb_C
     * @classdesc Represents a P_RankDb_C.
     * @constructor
     * @param {P_RankDb_C.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_RankDb_C = function (properties) {
        this.datas = [];
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_RankDb_C req_type.
     * @member {number|null|undefined} req_type
     * @memberof P_RankDb_C
     * @instance
     */
    P_RankDb_C.prototype.req_type = null;

    /**
     * P_RankDb_C rank_type.
     * @member {number|null|undefined} rank_type
     * @memberof P_RankDb_C
     * @instance
     */
    P_RankDb_C.prototype.rank_type = null;

    /**
     * P_RankDb_C datas.
     * @member {Array.<PB_RankNode.$Properties>} datas
     * @memberof P_RankDb_C
     * @instance
     */
    P_RankDb_C.prototype.datas = $util.emptyArray;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_RankDb_C.prototype, "_req_type", {
        get: $util.oneOfGetter($oneOfFields = ["req_type"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_RankDb_C.prototype, "_rank_type", {
        get: $util.oneOfGetter($oneOfFields = ["rank_type"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_RankDb_C instance using the specified properties.
     * @function create
     * @memberof P_RankDb_C
     * @static
     * @param {P_RankDb_C.$Properties=} [properties] Properties to set
     * @returns {P_RankDb_C} P_RankDb_C instance
     * @type {{
     *   (properties: P_RankDb_C.$Shape): P_RankDb_C & P_RankDb_C.$Shape;
     *   (properties?: P_RankDb_C.$Properties): P_RankDb_C;
     * }}
     */
    P_RankDb_C.create = function(properties) {
        return new P_RankDb_C(properties);
    };

    /**
     * Encodes the specified P_RankDb_C message. Does not implicitly {@link P_RankDb_C.verify|verify} messages.
     * @function encode
     * @memberof P_RankDb_C
     * @static
     * @param {P_RankDb_C.$Properties} message P_RankDb_C message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_RankDb_C.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.req_type != null && $Object.hasOwnProperty.call(message, "req_type"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.req_type);
        if (message.rank_type != null && $Object.hasOwnProperty.call(message, "rank_type"))
            writer.uint32(/* id 2, wireType 0 =*/16).int32(message.rank_type);
        if (message.datas != null && message.datas.length)
            for (let i = 0; i < message.datas.length; ++i)
                $root.PB_RankNode.encode(message.datas[i], writer.uint32(/* id 3, wireType 2 =*/26).fork(), _depth + 1).ldelim();
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_RankDb_C message from the specified reader or buffer.
     * @function decode
     * @memberof P_RankDb_C
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_RankDb_C & P_RankDb_C.$Shape} P_RankDb_C
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_RankDb_C.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_RankDb_C();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.req_type = reader.int32();
                    message._req_type = "req_type";
                    continue;
                }
            case 2: {
                    if (wireType !== 0)
                        break;
                    message.rank_type = reader.int32();
                    message._rank_type = "rank_type";
                    continue;
                }
            case 3: {
                    if (wireType !== 2)
                        break;
                    if (!(message.datas && message.datas.length))
                        message.datas = [];
                    message.datas.push($root.PB_RankNode.decode(reader, reader.uint32(), $undefined, _depth + 1));
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_RankDb_C;
})();

export const P_RankDb_S = $root.P_RankDb_S = (() => {

    /**
     * Properties of a P_RankDb_S.
     * @typedef {Object} P_RankDb_S.$Properties
     * @property {number|null} [req_type] P_RankDb_S req_type
     * @property {number|null} [save_ret] P_RankDb_S save_ret
     * @property {number|null} [rank_type] P_RankDb_S rank_type
     * @property {Array.<PB_RankNode.$Properties>|null} [datas] P_RankDb_S datas
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_RankDb_S.
     * @exports IP_RankDb_S
     * @interface IP_RankDb_S
     * @augments P_RankDb_S.$Properties
     * @deprecated Use P_RankDb_S.$Properties instead.
     */

    /**
     * Shape of a P_RankDb_S.
     * @typedef {P_RankDb_S.$Properties} P_RankDb_S.$Shape
     */

    /**
     * Constructs a new P_RankDb_S.
     * @exports P_RankDb_S
     * @classdesc Represents a P_RankDb_S.
     * @constructor
     * @param {P_RankDb_S.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_RankDb_S = function (properties) {
        this.datas = [];
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_RankDb_S req_type.
     * @member {number|null|undefined} req_type
     * @memberof P_RankDb_S
     * @instance
     */
    P_RankDb_S.prototype.req_type = null;

    /**
     * P_RankDb_S save_ret.
     * @member {number|null|undefined} save_ret
     * @memberof P_RankDb_S
     * @instance
     */
    P_RankDb_S.prototype.save_ret = null;

    /**
     * P_RankDb_S rank_type.
     * @member {number|null|undefined} rank_type
     * @memberof P_RankDb_S
     * @instance
     */
    P_RankDb_S.prototype.rank_type = null;

    /**
     * P_RankDb_S datas.
     * @member {Array.<PB_RankNode.$Properties>} datas
     * @memberof P_RankDb_S
     * @instance
     */
    P_RankDb_S.prototype.datas = $util.emptyArray;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_RankDb_S.prototype, "_req_type", {
        get: $util.oneOfGetter($oneOfFields = ["req_type"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_RankDb_S.prototype, "_save_ret", {
        get: $util.oneOfGetter($oneOfFields = ["save_ret"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_RankDb_S.prototype, "_rank_type", {
        get: $util.oneOfGetter($oneOfFields = ["rank_type"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_RankDb_S instance using the specified properties.
     * @function create
     * @memberof P_RankDb_S
     * @static
     * @param {P_RankDb_S.$Properties=} [properties] Properties to set
     * @returns {P_RankDb_S} P_RankDb_S instance
     * @type {{
     *   (properties: P_RankDb_S.$Shape): P_RankDb_S & P_RankDb_S.$Shape;
     *   (properties?: P_RankDb_S.$Properties): P_RankDb_S;
     * }}
     */
    P_RankDb_S.create = function(properties) {
        return new P_RankDb_S(properties);
    };

    /**
     * Encodes the specified P_RankDb_S message. Does not implicitly {@link P_RankDb_S.verify|verify} messages.
     * @function encode
     * @memberof P_RankDb_S
     * @static
     * @param {P_RankDb_S.$Properties} message P_RankDb_S message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_RankDb_S.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.req_type != null && $Object.hasOwnProperty.call(message, "req_type"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.req_type);
        if (message.save_ret != null && $Object.hasOwnProperty.call(message, "save_ret"))
            writer.uint32(/* id 2, wireType 0 =*/16).int32(message.save_ret);
        if (message.rank_type != null && $Object.hasOwnProperty.call(message, "rank_type"))
            writer.uint32(/* id 3, wireType 0 =*/24).int32(message.rank_type);
        if (message.datas != null && message.datas.length)
            for (let i = 0; i < message.datas.length; ++i)
                $root.PB_RankNode.encode(message.datas[i], writer.uint32(/* id 4, wireType 2 =*/34).fork(), _depth + 1).ldelim();
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_RankDb_S message from the specified reader or buffer.
     * @function decode
     * @memberof P_RankDb_S
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_RankDb_S & P_RankDb_S.$Shape} P_RankDb_S
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_RankDb_S.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_RankDb_S();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.req_type = reader.int32();
                    message._req_type = "req_type";
                    continue;
                }
            case 2: {
                    if (wireType !== 0)
                        break;
                    message.save_ret = reader.int32();
                    message._save_ret = "save_ret";
                    continue;
                }
            case 3: {
                    if (wireType !== 0)
                        break;
                    message.rank_type = reader.int32();
                    message._rank_type = "rank_type";
                    continue;
                }
            case 4: {
                    if (wireType !== 2)
                        break;
                    if (!(message.datas && message.datas.length))
                        message.datas = [];
                    message.datas.push($root.PB_RankNode.decode(reader, reader.uint32(), $undefined, _depth + 1));
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_RankDb_S;
})();

/**
 * PE_ACTIVITY_STATE_DB_REQ_TYPE enum.
 * @name PE_ACTIVITY_STATE_DB_REQ_TYPE
 * @enum {number}
 * @property {number} PE_ACTIVITY_STATE_DB_REQ_LOAD=0 PE_ACTIVITY_STATE_DB_REQ_LOAD value
 * @property {number} PE_ACTIVITY_STATE_DB_REQ_SAVE=1 PE_ACTIVITY_STATE_DB_REQ_SAVE value
 */
export const PE_ACTIVITY_STATE_DB_REQ_TYPE = $root.PE_ACTIVITY_STATE_DB_REQ_TYPE = (() => {
    const valuesById = $Object.create(null), values = $Object.create(valuesById);
    values[valuesById[0] = "PE_ACTIVITY_STATE_DB_REQ_LOAD"] = 0;
    values[valuesById[1] = "PE_ACTIVITY_STATE_DB_REQ_SAVE"] = 1;
    return values;
})();

export const P_ActivityStateDb_C = $root.P_ActivityStateDb_C = (() => {

    /**
     * Properties of a P_ActivityStateDb_C.
     * @typedef {Object} P_ActivityStateDb_C.$Properties
     * @property {number|null} [req_type] P_ActivityStateDb_C req_type
     * @property {number|null} [server_id] P_ActivityStateDb_C server_id
     * @property {Array.<PB_ActivityState.$Properties>|null} [states] P_ActivityStateDb_C states
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_ActivityStateDb_C.
     * @exports IP_ActivityStateDb_C
     * @interface IP_ActivityStateDb_C
     * @augments P_ActivityStateDb_C.$Properties
     * @deprecated Use P_ActivityStateDb_C.$Properties instead.
     */

    /**
     * Shape of a P_ActivityStateDb_C.
     * @typedef {P_ActivityStateDb_C.$Properties} P_ActivityStateDb_C.$Shape
     */

    /**
     * Constructs a new P_ActivityStateDb_C.
     * @exports P_ActivityStateDb_C
     * @classdesc Represents a P_ActivityStateDb_C.
     * @constructor
     * @param {P_ActivityStateDb_C.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_ActivityStateDb_C = function (properties) {
        this.states = [];
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_ActivityStateDb_C req_type.
     * @member {number|null|undefined} req_type
     * @memberof P_ActivityStateDb_C
     * @instance
     */
    P_ActivityStateDb_C.prototype.req_type = null;

    /**
     * P_ActivityStateDb_C server_id.
     * @member {number|null|undefined} server_id
     * @memberof P_ActivityStateDb_C
     * @instance
     */
    P_ActivityStateDb_C.prototype.server_id = null;

    /**
     * P_ActivityStateDb_C states.
     * @member {Array.<PB_ActivityState.$Properties>} states
     * @memberof P_ActivityStateDb_C
     * @instance
     */
    P_ActivityStateDb_C.prototype.states = $util.emptyArray;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_ActivityStateDb_C.prototype, "_req_type", {
        get: $util.oneOfGetter($oneOfFields = ["req_type"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_ActivityStateDb_C.prototype, "_server_id", {
        get: $util.oneOfGetter($oneOfFields = ["server_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_ActivityStateDb_C instance using the specified properties.
     * @function create
     * @memberof P_ActivityStateDb_C
     * @static
     * @param {P_ActivityStateDb_C.$Properties=} [properties] Properties to set
     * @returns {P_ActivityStateDb_C} P_ActivityStateDb_C instance
     * @type {{
     *   (properties: P_ActivityStateDb_C.$Shape): P_ActivityStateDb_C & P_ActivityStateDb_C.$Shape;
     *   (properties?: P_ActivityStateDb_C.$Properties): P_ActivityStateDb_C;
     * }}
     */
    P_ActivityStateDb_C.create = function(properties) {
        return new P_ActivityStateDb_C(properties);
    };

    /**
     * Encodes the specified P_ActivityStateDb_C message. Does not implicitly {@link P_ActivityStateDb_C.verify|verify} messages.
     * @function encode
     * @memberof P_ActivityStateDb_C
     * @static
     * @param {P_ActivityStateDb_C.$Properties} message P_ActivityStateDb_C message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_ActivityStateDb_C.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.req_type != null && $Object.hasOwnProperty.call(message, "req_type"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.req_type);
        if (message.server_id != null && $Object.hasOwnProperty.call(message, "server_id"))
            writer.uint32(/* id 2, wireType 0 =*/16).int32(message.server_id);
        if (message.states != null && message.states.length)
            for (let i = 0; i < message.states.length; ++i)
                $root.PB_ActivityState.encode(message.states[i], writer.uint32(/* id 3, wireType 2 =*/26).fork(), _depth + 1).ldelim();
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_ActivityStateDb_C message from the specified reader or buffer.
     * @function decode
     * @memberof P_ActivityStateDb_C
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_ActivityStateDb_C & P_ActivityStateDb_C.$Shape} P_ActivityStateDb_C
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_ActivityStateDb_C.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_ActivityStateDb_C();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.req_type = reader.int32();
                    message._req_type = "req_type";
                    continue;
                }
            case 2: {
                    if (wireType !== 0)
                        break;
                    message.server_id = reader.int32();
                    message._server_id = "server_id";
                    continue;
                }
            case 3: {
                    if (wireType !== 2)
                        break;
                    if (!(message.states && message.states.length))
                        message.states = [];
                    message.states.push($root.PB_ActivityState.decode(reader, reader.uint32(), $undefined, _depth + 1));
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_ActivityStateDb_C;
})();

export const P_ActivityStateDb_S = $root.P_ActivityStateDb_S = (() => {

    /**
     * Properties of a P_ActivityStateDb_S.
     * @typedef {Object} P_ActivityStateDb_S.$Properties
     * @property {number|null} [req_type] P_ActivityStateDb_S req_type
     * @property {number|null} [ret] P_ActivityStateDb_S ret
     * @property {number|null} [server_id] P_ActivityStateDb_S server_id
     * @property {Array.<PB_ActivityState.$Properties>|null} [states] P_ActivityStateDb_S states
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_ActivityStateDb_S.
     * @exports IP_ActivityStateDb_S
     * @interface IP_ActivityStateDb_S
     * @augments P_ActivityStateDb_S.$Properties
     * @deprecated Use P_ActivityStateDb_S.$Properties instead.
     */

    /**
     * Shape of a P_ActivityStateDb_S.
     * @typedef {P_ActivityStateDb_S.$Properties} P_ActivityStateDb_S.$Shape
     */

    /**
     * Constructs a new P_ActivityStateDb_S.
     * @exports P_ActivityStateDb_S
     * @classdesc Represents a P_ActivityStateDb_S.
     * @constructor
     * @param {P_ActivityStateDb_S.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_ActivityStateDb_S = function (properties) {
        this.states = [];
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_ActivityStateDb_S req_type.
     * @member {number|null|undefined} req_type
     * @memberof P_ActivityStateDb_S
     * @instance
     */
    P_ActivityStateDb_S.prototype.req_type = null;

    /**
     * P_ActivityStateDb_S ret.
     * @member {number|null|undefined} ret
     * @memberof P_ActivityStateDb_S
     * @instance
     */
    P_ActivityStateDb_S.prototype.ret = null;

    /**
     * P_ActivityStateDb_S server_id.
     * @member {number|null|undefined} server_id
     * @memberof P_ActivityStateDb_S
     * @instance
     */
    P_ActivityStateDb_S.prototype.server_id = null;

    /**
     * P_ActivityStateDb_S states.
     * @member {Array.<PB_ActivityState.$Properties>} states
     * @memberof P_ActivityStateDb_S
     * @instance
     */
    P_ActivityStateDb_S.prototype.states = $util.emptyArray;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_ActivityStateDb_S.prototype, "_req_type", {
        get: $util.oneOfGetter($oneOfFields = ["req_type"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_ActivityStateDb_S.prototype, "_ret", {
        get: $util.oneOfGetter($oneOfFields = ["ret"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_ActivityStateDb_S.prototype, "_server_id", {
        get: $util.oneOfGetter($oneOfFields = ["server_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_ActivityStateDb_S instance using the specified properties.
     * @function create
     * @memberof P_ActivityStateDb_S
     * @static
     * @param {P_ActivityStateDb_S.$Properties=} [properties] Properties to set
     * @returns {P_ActivityStateDb_S} P_ActivityStateDb_S instance
     * @type {{
     *   (properties: P_ActivityStateDb_S.$Shape): P_ActivityStateDb_S & P_ActivityStateDb_S.$Shape;
     *   (properties?: P_ActivityStateDb_S.$Properties): P_ActivityStateDb_S;
     * }}
     */
    P_ActivityStateDb_S.create = function(properties) {
        return new P_ActivityStateDb_S(properties);
    };

    /**
     * Encodes the specified P_ActivityStateDb_S message. Does not implicitly {@link P_ActivityStateDb_S.verify|verify} messages.
     * @function encode
     * @memberof P_ActivityStateDb_S
     * @static
     * @param {P_ActivityStateDb_S.$Properties} message P_ActivityStateDb_S message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_ActivityStateDb_S.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.req_type != null && $Object.hasOwnProperty.call(message, "req_type"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.req_type);
        if (message.ret != null && $Object.hasOwnProperty.call(message, "ret"))
            writer.uint32(/* id 2, wireType 0 =*/16).int32(message.ret);
        if (message.server_id != null && $Object.hasOwnProperty.call(message, "server_id"))
            writer.uint32(/* id 3, wireType 0 =*/24).int32(message.server_id);
        if (message.states != null && message.states.length)
            for (let i = 0; i < message.states.length; ++i)
                $root.PB_ActivityState.encode(message.states[i], writer.uint32(/* id 4, wireType 2 =*/34).fork(), _depth + 1).ldelim();
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_ActivityStateDb_S message from the specified reader or buffer.
     * @function decode
     * @memberof P_ActivityStateDb_S
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_ActivityStateDb_S & P_ActivityStateDb_S.$Shape} P_ActivityStateDb_S
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_ActivityStateDb_S.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_ActivityStateDb_S();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.req_type = reader.int32();
                    message._req_type = "req_type";
                    continue;
                }
            case 2: {
                    if (wireType !== 0)
                        break;
                    message.ret = reader.int32();
                    message._ret = "ret";
                    continue;
                }
            case 3: {
                    if (wireType !== 0)
                        break;
                    message.server_id = reader.int32();
                    message._server_id = "server_id";
                    continue;
                }
            case 4: {
                    if (wireType !== 2)
                        break;
                    if (!(message.states && message.states.length))
                        message.states = [];
                    message.states.push($root.PB_ActivityState.decode(reader, reader.uint32(), $undefined, _depth + 1));
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_ActivityStateDb_S;
})();

/**
 * PE_SaveRoleData_C enum.
 * @name PE_SaveRoleData_C
 * @enum {number}
 * @property {number} PE_SAVE_TYPE_CREATE=0 PE_SAVE_TYPE_CREATE value
 * @property {number} PE_SAVE_TYPE_UPDATE=1 PE_SAVE_TYPE_UPDATE value
 * @property {number} PE_SAVE_TYPE_UPDATE_CACHE=2 PE_SAVE_TYPE_UPDATE_CACHE value
 */
export const PE_SaveRoleData_C = $root.PE_SaveRoleData_C = (() => {
    const valuesById = $Object.create(null), values = $Object.create(valuesById);
    values[valuesById[0] = "PE_SAVE_TYPE_CREATE"] = 0;
    values[valuesById[1] = "PE_SAVE_TYPE_UPDATE"] = 1;
    values[valuesById[2] = "PE_SAVE_TYPE_UPDATE_CACHE"] = 2;
    return values;
})();

export const P_SaveRoleData_C = $root.P_SaveRoleData_C = (() => {

    /**
     * Properties of a P_SaveRoleData_C.
     * @typedef {Object} P_SaveRoleData_C.$Properties
     * @property {number|null} [req_type] P_SaveRoleData_C req_type
     * @property {number|null} [netid] P_SaveRoleData_C netid
     * @property {PB_RoleData.$Properties|null} [role_data] P_SaveRoleData_C role_data
     * @property {number|null} [server_id] P_SaveRoleData_C server_id
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_SaveRoleData_C.
     * @exports IP_SaveRoleData_C
     * @interface IP_SaveRoleData_C
     * @augments P_SaveRoleData_C.$Properties
     * @deprecated Use P_SaveRoleData_C.$Properties instead.
     */

    /**
     * Shape of a P_SaveRoleData_C.
     * @typedef {P_SaveRoleData_C.$Properties} P_SaveRoleData_C.$Shape
     */

    /**
     * Constructs a new P_SaveRoleData_C.
     * @exports P_SaveRoleData_C
     * @classdesc Represents a P_SaveRoleData_C.
     * @constructor
     * @param {P_SaveRoleData_C.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_SaveRoleData_C = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_SaveRoleData_C req_type.
     * @member {number|null|undefined} req_type
     * @memberof P_SaveRoleData_C
     * @instance
     */
    P_SaveRoleData_C.prototype.req_type = null;

    /**
     * P_SaveRoleData_C netid.
     * @member {number|null|undefined} netid
     * @memberof P_SaveRoleData_C
     * @instance
     */
    P_SaveRoleData_C.prototype.netid = null;

    /**
     * P_SaveRoleData_C role_data.
     * @member {PB_RoleData.$Properties|null|undefined} role_data
     * @memberof P_SaveRoleData_C
     * @instance
     */
    P_SaveRoleData_C.prototype.role_data = null;

    /**
     * P_SaveRoleData_C server_id.
     * @member {number|null|undefined} server_id
     * @memberof P_SaveRoleData_C
     * @instance
     */
    P_SaveRoleData_C.prototype.server_id = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_SaveRoleData_C.prototype, "_req_type", {
        get: $util.oneOfGetter($oneOfFields = ["req_type"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_SaveRoleData_C.prototype, "_netid", {
        get: $util.oneOfGetter($oneOfFields = ["netid"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_SaveRoleData_C.prototype, "_role_data", {
        get: $util.oneOfGetter($oneOfFields = ["role_data"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_SaveRoleData_C.prototype, "_server_id", {
        get: $util.oneOfGetter($oneOfFields = ["server_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_SaveRoleData_C instance using the specified properties.
     * @function create
     * @memberof P_SaveRoleData_C
     * @static
     * @param {P_SaveRoleData_C.$Properties=} [properties] Properties to set
     * @returns {P_SaveRoleData_C} P_SaveRoleData_C instance
     * @type {{
     *   (properties: P_SaveRoleData_C.$Shape): P_SaveRoleData_C & P_SaveRoleData_C.$Shape;
     *   (properties?: P_SaveRoleData_C.$Properties): P_SaveRoleData_C;
     * }}
     */
    P_SaveRoleData_C.create = function(properties) {
        return new P_SaveRoleData_C(properties);
    };

    /**
     * Encodes the specified P_SaveRoleData_C message. Does not implicitly {@link P_SaveRoleData_C.verify|verify} messages.
     * @function encode
     * @memberof P_SaveRoleData_C
     * @static
     * @param {P_SaveRoleData_C.$Properties} message P_SaveRoleData_C message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_SaveRoleData_C.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.req_type != null && $Object.hasOwnProperty.call(message, "req_type"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.req_type);
        if (message.netid != null && $Object.hasOwnProperty.call(message, "netid"))
            writer.uint32(/* id 2, wireType 0 =*/16).int32(message.netid);
        if (message.role_data != null && $Object.hasOwnProperty.call(message, "role_data"))
            $root.PB_RoleData.encode(message.role_data, writer.uint32(/* id 3, wireType 2 =*/26).fork(), _depth + 1).ldelim();
        if (message.server_id != null && $Object.hasOwnProperty.call(message, "server_id"))
            writer.uint32(/* id 4, wireType 0 =*/32).int32(message.server_id);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_SaveRoleData_C message from the specified reader or buffer.
     * @function decode
     * @memberof P_SaveRoleData_C
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_SaveRoleData_C & P_SaveRoleData_C.$Shape} P_SaveRoleData_C
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_SaveRoleData_C.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_SaveRoleData_C();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.req_type = reader.int32();
                    message._req_type = "req_type";
                    continue;
                }
            case 2: {
                    if (wireType !== 0)
                        break;
                    message.netid = reader.int32();
                    message._netid = "netid";
                    continue;
                }
            case 3: {
                    if (wireType !== 2)
                        break;
                    message.role_data = $root.PB_RoleData.decode(reader, reader.uint32(), $undefined, _depth + 1, message.role_data);
                    message._role_data = "role_data";
                    continue;
                }
            case 4: {
                    if (wireType !== 0)
                        break;
                    message.server_id = reader.int32();
                    message._server_id = "server_id";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_SaveRoleData_C;
})();

export const P_SaveRoleData_S = $root.P_SaveRoleData_S = (() => {

    /**
     * Properties of a P_SaveRoleData_S.
     * @typedef {Object} P_SaveRoleData_S.$Properties
     * @property {number|null} [req_type] P_SaveRoleData_S req_type
     * @property {number|null} [netid] P_SaveRoleData_S netid
     * @property {number|null} [ret] P_SaveRoleData_S ret
     * @property {PB_RoleData.$Properties|null} [create_role_data] P_SaveRoleData_S create_role_data
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_SaveRoleData_S.
     * @exports IP_SaveRoleData_S
     * @interface IP_SaveRoleData_S
     * @augments P_SaveRoleData_S.$Properties
     * @deprecated Use P_SaveRoleData_S.$Properties instead.
     */

    /**
     * Shape of a P_SaveRoleData_S.
     * @typedef {P_SaveRoleData_S.$Properties} P_SaveRoleData_S.$Shape
     */

    /**
     * Constructs a new P_SaveRoleData_S.
     * @exports P_SaveRoleData_S
     * @classdesc Represents a P_SaveRoleData_S.
     * @constructor
     * @param {P_SaveRoleData_S.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_SaveRoleData_S = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_SaveRoleData_S req_type.
     * @member {number|null|undefined} req_type
     * @memberof P_SaveRoleData_S
     * @instance
     */
    P_SaveRoleData_S.prototype.req_type = null;

    /**
     * P_SaveRoleData_S netid.
     * @member {number|null|undefined} netid
     * @memberof P_SaveRoleData_S
     * @instance
     */
    P_SaveRoleData_S.prototype.netid = null;

    /**
     * P_SaveRoleData_S ret.
     * @member {number|null|undefined} ret
     * @memberof P_SaveRoleData_S
     * @instance
     */
    P_SaveRoleData_S.prototype.ret = null;

    /**
     * P_SaveRoleData_S create_role_data.
     * @member {PB_RoleData.$Properties|null|undefined} create_role_data
     * @memberof P_SaveRoleData_S
     * @instance
     */
    P_SaveRoleData_S.prototype.create_role_data = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_SaveRoleData_S.prototype, "_req_type", {
        get: $util.oneOfGetter($oneOfFields = ["req_type"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_SaveRoleData_S.prototype, "_netid", {
        get: $util.oneOfGetter($oneOfFields = ["netid"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_SaveRoleData_S.prototype, "_ret", {
        get: $util.oneOfGetter($oneOfFields = ["ret"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_SaveRoleData_S.prototype, "_create_role_data", {
        get: $util.oneOfGetter($oneOfFields = ["create_role_data"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_SaveRoleData_S instance using the specified properties.
     * @function create
     * @memberof P_SaveRoleData_S
     * @static
     * @param {P_SaveRoleData_S.$Properties=} [properties] Properties to set
     * @returns {P_SaveRoleData_S} P_SaveRoleData_S instance
     * @type {{
     *   (properties: P_SaveRoleData_S.$Shape): P_SaveRoleData_S & P_SaveRoleData_S.$Shape;
     *   (properties?: P_SaveRoleData_S.$Properties): P_SaveRoleData_S;
     * }}
     */
    P_SaveRoleData_S.create = function(properties) {
        return new P_SaveRoleData_S(properties);
    };

    /**
     * Encodes the specified P_SaveRoleData_S message. Does not implicitly {@link P_SaveRoleData_S.verify|verify} messages.
     * @function encode
     * @memberof P_SaveRoleData_S
     * @static
     * @param {P_SaveRoleData_S.$Properties} message P_SaveRoleData_S message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_SaveRoleData_S.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.req_type != null && $Object.hasOwnProperty.call(message, "req_type"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.req_type);
        if (message.netid != null && $Object.hasOwnProperty.call(message, "netid"))
            writer.uint32(/* id 2, wireType 0 =*/16).int32(message.netid);
        if (message.ret != null && $Object.hasOwnProperty.call(message, "ret"))
            writer.uint32(/* id 3, wireType 0 =*/24).int32(message.ret);
        if (message.create_role_data != null && $Object.hasOwnProperty.call(message, "create_role_data"))
            $root.PB_RoleData.encode(message.create_role_data, writer.uint32(/* id 4, wireType 2 =*/34).fork(), _depth + 1).ldelim();
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_SaveRoleData_S message from the specified reader or buffer.
     * @function decode
     * @memberof P_SaveRoleData_S
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_SaveRoleData_S & P_SaveRoleData_S.$Shape} P_SaveRoleData_S
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_SaveRoleData_S.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_SaveRoleData_S();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.req_type = reader.int32();
                    message._req_type = "req_type";
                    continue;
                }
            case 2: {
                    if (wireType !== 0)
                        break;
                    message.netid = reader.int32();
                    message._netid = "netid";
                    continue;
                }
            case 3: {
                    if (wireType !== 0)
                        break;
                    message.ret = reader.int32();
                    message._ret = "ret";
                    continue;
                }
            case 4: {
                    if (wireType !== 2)
                        break;
                    message.create_role_data = $root.PB_RoleData.decode(reader, reader.uint32(), $undefined, _depth + 1, message.create_role_data);
                    message._create_role_data = "create_role_data";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_SaveRoleData_S;
})();

/**
 * PE_InitRoleData_C enum.
 * @name PE_InitRoleData_C
 * @enum {number}
 * @property {number} PE_INIT_TYPE_INIT=0 PE_INIT_TYPE_INIT value
 * @property {number} PE_INIT_TYPE_LOGIN=1 PE_INIT_TYPE_LOGIN value
 * @property {number} PE_INIT_TYPE_FIND=2 PE_INIT_TYPE_FIND value
 */
export const PE_InitRoleData_C = $root.PE_InitRoleData_C = (() => {
    const valuesById = $Object.create(null), values = $Object.create(valuesById);
    values[valuesById[0] = "PE_INIT_TYPE_INIT"] = 0;
    values[valuesById[1] = "PE_INIT_TYPE_LOGIN"] = 1;
    values[valuesById[2] = "PE_INIT_TYPE_FIND"] = 2;
    return values;
})();

export const P_InitRoleData_C = $root.P_InitRoleData_C = (() => {

    /**
     * Properties of a P_InitRoleData_C.
     * @typedef {Object} P_InitRoleData_C.$Properties
     * @property {number|null} [req_type] P_InitRoleData_C req_type
     * @property {number|null} [uid] P_InitRoleData_C uid
     * @property {string|null} [user_name] P_InitRoleData_C user_name
     * @property {number|null} [netid] P_InitRoleData_C netid
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_InitRoleData_C.
     * @exports IP_InitRoleData_C
     * @interface IP_InitRoleData_C
     * @augments P_InitRoleData_C.$Properties
     * @deprecated Use P_InitRoleData_C.$Properties instead.
     */

    /**
     * Shape of a P_InitRoleData_C.
     * @typedef {P_InitRoleData_C.$Properties} P_InitRoleData_C.$Shape
     */

    /**
     * Constructs a new P_InitRoleData_C.
     * @exports P_InitRoleData_C
     * @classdesc Represents a P_InitRoleData_C.
     * @constructor
     * @param {P_InitRoleData_C.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_InitRoleData_C = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_InitRoleData_C req_type.
     * @member {number|null|undefined} req_type
     * @memberof P_InitRoleData_C
     * @instance
     */
    P_InitRoleData_C.prototype.req_type = null;

    /**
     * P_InitRoleData_C uid.
     * @member {number|null|undefined} uid
     * @memberof P_InitRoleData_C
     * @instance
     */
    P_InitRoleData_C.prototype.uid = null;

    /**
     * P_InitRoleData_C user_name.
     * @member {string|null|undefined} user_name
     * @memberof P_InitRoleData_C
     * @instance
     */
    P_InitRoleData_C.prototype.user_name = null;

    /**
     * P_InitRoleData_C netid.
     * @member {number|null|undefined} netid
     * @memberof P_InitRoleData_C
     * @instance
     */
    P_InitRoleData_C.prototype.netid = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_InitRoleData_C.prototype, "_req_type", {
        get: $util.oneOfGetter($oneOfFields = ["req_type"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_InitRoleData_C.prototype, "_uid", {
        get: $util.oneOfGetter($oneOfFields = ["uid"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_InitRoleData_C.prototype, "_user_name", {
        get: $util.oneOfGetter($oneOfFields = ["user_name"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_InitRoleData_C.prototype, "_netid", {
        get: $util.oneOfGetter($oneOfFields = ["netid"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_InitRoleData_C instance using the specified properties.
     * @function create
     * @memberof P_InitRoleData_C
     * @static
     * @param {P_InitRoleData_C.$Properties=} [properties] Properties to set
     * @returns {P_InitRoleData_C} P_InitRoleData_C instance
     * @type {{
     *   (properties: P_InitRoleData_C.$Shape): P_InitRoleData_C & P_InitRoleData_C.$Shape;
     *   (properties?: P_InitRoleData_C.$Properties): P_InitRoleData_C;
     * }}
     */
    P_InitRoleData_C.create = function(properties) {
        return new P_InitRoleData_C(properties);
    };

    /**
     * Encodes the specified P_InitRoleData_C message. Does not implicitly {@link P_InitRoleData_C.verify|verify} messages.
     * @function encode
     * @memberof P_InitRoleData_C
     * @static
     * @param {P_InitRoleData_C.$Properties} message P_InitRoleData_C message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_InitRoleData_C.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.req_type != null && $Object.hasOwnProperty.call(message, "req_type"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.req_type);
        if (message.uid != null && $Object.hasOwnProperty.call(message, "uid"))
            writer.uint32(/* id 2, wireType 0 =*/16).int64(message.uid);
        if (message.user_name != null && $Object.hasOwnProperty.call(message, "user_name"))
            writer.uint32(/* id 3, wireType 2 =*/26).string(message.user_name);
        if (message.netid != null && $Object.hasOwnProperty.call(message, "netid"))
            writer.uint32(/* id 4, wireType 0 =*/32).int32(message.netid);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_InitRoleData_C message from the specified reader or buffer.
     * @function decode
     * @memberof P_InitRoleData_C
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_InitRoleData_C & P_InitRoleData_C.$Shape} P_InitRoleData_C
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_InitRoleData_C.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_InitRoleData_C();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.req_type = reader.int32();
                    message._req_type = "req_type";
                    continue;
                }
            case 2: {
                    if (wireType !== 0)
                        break;
                    message.uid = reader.int64();
                    message._uid = "uid";
                    continue;
                }
            case 3: {
                    if (wireType !== 2)
                        break;
                    message.user_name = reader.stringVerify();
                    message._user_name = "user_name";
                    continue;
                }
            case 4: {
                    if (wireType !== 0)
                        break;
                    message.netid = reader.int32();
                    message._netid = "netid";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_InitRoleData_C;
})();

export const P_InitRoleData_S = $root.P_InitRoleData_S = (() => {

    /**
     * Properties of a P_InitRoleData_S.
     * @typedef {Object} P_InitRoleData_S.$Properties
     * @property {number|null} [req_type] P_InitRoleData_S req_type
     * @property {PB_RoleData.$Properties|null} [role_data] P_InitRoleData_S role_data
     * @property {string|null} [user_name] P_InitRoleData_S user_name
     * @property {number|null} [netid] P_InitRoleData_S netid
     * @property {number|null} [ret] P_InitRoleData_S ret
     * @property {number|null} [uid] P_InitRoleData_S uid
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_InitRoleData_S.
     * @exports IP_InitRoleData_S
     * @interface IP_InitRoleData_S
     * @augments P_InitRoleData_S.$Properties
     * @deprecated Use P_InitRoleData_S.$Properties instead.
     */

    /**
     * Shape of a P_InitRoleData_S.
     * @typedef {P_InitRoleData_S.$Properties} P_InitRoleData_S.$Shape
     */

    /**
     * Constructs a new P_InitRoleData_S.
     * @exports P_InitRoleData_S
     * @classdesc Represents a P_InitRoleData_S.
     * @constructor
     * @param {P_InitRoleData_S.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_InitRoleData_S = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_InitRoleData_S req_type.
     * @member {number|null|undefined} req_type
     * @memberof P_InitRoleData_S
     * @instance
     */
    P_InitRoleData_S.prototype.req_type = null;

    /**
     * P_InitRoleData_S role_data.
     * @member {PB_RoleData.$Properties|null|undefined} role_data
     * @memberof P_InitRoleData_S
     * @instance
     */
    P_InitRoleData_S.prototype.role_data = null;

    /**
     * P_InitRoleData_S user_name.
     * @member {string|null|undefined} user_name
     * @memberof P_InitRoleData_S
     * @instance
     */
    P_InitRoleData_S.prototype.user_name = null;

    /**
     * P_InitRoleData_S netid.
     * @member {number|null|undefined} netid
     * @memberof P_InitRoleData_S
     * @instance
     */
    P_InitRoleData_S.prototype.netid = null;

    /**
     * P_InitRoleData_S ret.
     * @member {number|null|undefined} ret
     * @memberof P_InitRoleData_S
     * @instance
     */
    P_InitRoleData_S.prototype.ret = null;

    /**
     * P_InitRoleData_S uid.
     * @member {number|null|undefined} uid
     * @memberof P_InitRoleData_S
     * @instance
     */
    P_InitRoleData_S.prototype.uid = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_InitRoleData_S.prototype, "_req_type", {
        get: $util.oneOfGetter($oneOfFields = ["req_type"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_InitRoleData_S.prototype, "_role_data", {
        get: $util.oneOfGetter($oneOfFields = ["role_data"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_InitRoleData_S.prototype, "_user_name", {
        get: $util.oneOfGetter($oneOfFields = ["user_name"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_InitRoleData_S.prototype, "_netid", {
        get: $util.oneOfGetter($oneOfFields = ["netid"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_InitRoleData_S.prototype, "_ret", {
        get: $util.oneOfGetter($oneOfFields = ["ret"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_InitRoleData_S.prototype, "_uid", {
        get: $util.oneOfGetter($oneOfFields = ["uid"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_InitRoleData_S instance using the specified properties.
     * @function create
     * @memberof P_InitRoleData_S
     * @static
     * @param {P_InitRoleData_S.$Properties=} [properties] Properties to set
     * @returns {P_InitRoleData_S} P_InitRoleData_S instance
     * @type {{
     *   (properties: P_InitRoleData_S.$Shape): P_InitRoleData_S & P_InitRoleData_S.$Shape;
     *   (properties?: P_InitRoleData_S.$Properties): P_InitRoleData_S;
     * }}
     */
    P_InitRoleData_S.create = function(properties) {
        return new P_InitRoleData_S(properties);
    };

    /**
     * Encodes the specified P_InitRoleData_S message. Does not implicitly {@link P_InitRoleData_S.verify|verify} messages.
     * @function encode
     * @memberof P_InitRoleData_S
     * @static
     * @param {P_InitRoleData_S.$Properties} message P_InitRoleData_S message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_InitRoleData_S.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.req_type != null && $Object.hasOwnProperty.call(message, "req_type"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.req_type);
        if (message.role_data != null && $Object.hasOwnProperty.call(message, "role_data"))
            $root.PB_RoleData.encode(message.role_data, writer.uint32(/* id 2, wireType 2 =*/18).fork(), _depth + 1).ldelim();
        if (message.user_name != null && $Object.hasOwnProperty.call(message, "user_name"))
            writer.uint32(/* id 3, wireType 2 =*/26).string(message.user_name);
        if (message.netid != null && $Object.hasOwnProperty.call(message, "netid"))
            writer.uint32(/* id 4, wireType 0 =*/32).int32(message.netid);
        if (message.ret != null && $Object.hasOwnProperty.call(message, "ret"))
            writer.uint32(/* id 5, wireType 0 =*/40).int32(message.ret);
        if (message.uid != null && $Object.hasOwnProperty.call(message, "uid"))
            writer.uint32(/* id 6, wireType 0 =*/48).int64(message.uid);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_InitRoleData_S message from the specified reader or buffer.
     * @function decode
     * @memberof P_InitRoleData_S
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_InitRoleData_S & P_InitRoleData_S.$Shape} P_InitRoleData_S
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_InitRoleData_S.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_InitRoleData_S();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.req_type = reader.int32();
                    message._req_type = "req_type";
                    continue;
                }
            case 2: {
                    if (wireType !== 2)
                        break;
                    message.role_data = $root.PB_RoleData.decode(reader, reader.uint32(), $undefined, _depth + 1, message.role_data);
                    message._role_data = "role_data";
                    continue;
                }
            case 3: {
                    if (wireType !== 2)
                        break;
                    message.user_name = reader.stringVerify();
                    message._user_name = "user_name";
                    continue;
                }
            case 4: {
                    if (wireType !== 0)
                        break;
                    message.netid = reader.int32();
                    message._netid = "netid";
                    continue;
                }
            case 5: {
                    if (wireType !== 0)
                        break;
                    message.ret = reader.int32();
                    message._ret = "ret";
                    continue;
                }
            case 6: {
                    if (wireType !== 0)
                        break;
                    message.uid = reader.int64();
                    message._uid = "uid";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_InitRoleData_S;
})();

export const P_SaveMultipleRoleData_C = $root.P_SaveMultipleRoleData_C = (() => {

    /**
     * Properties of a P_SaveMultipleRoleData_C.
     * @typedef {Object} P_SaveMultipleRoleData_C.$Properties
     * @property {number|null} [req_type] P_SaveMultipleRoleData_C req_type
     * @property {Array.<P_SaveRoleData_C.$Properties>|null} [datas] P_SaveMultipleRoleData_C datas
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_SaveMultipleRoleData_C.
     * @exports IP_SaveMultipleRoleData_C
     * @interface IP_SaveMultipleRoleData_C
     * @augments P_SaveMultipleRoleData_C.$Properties
     * @deprecated Use P_SaveMultipleRoleData_C.$Properties instead.
     */

    /**
     * Shape of a P_SaveMultipleRoleData_C.
     * @typedef {P_SaveMultipleRoleData_C.$Properties} P_SaveMultipleRoleData_C.$Shape
     */

    /**
     * Constructs a new P_SaveMultipleRoleData_C.
     * @exports P_SaveMultipleRoleData_C
     * @classdesc Represents a P_SaveMultipleRoleData_C.
     * @constructor
     * @param {P_SaveMultipleRoleData_C.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_SaveMultipleRoleData_C = function (properties) {
        this.datas = [];
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_SaveMultipleRoleData_C req_type.
     * @member {number|null|undefined} req_type
     * @memberof P_SaveMultipleRoleData_C
     * @instance
     */
    P_SaveMultipleRoleData_C.prototype.req_type = null;

    /**
     * P_SaveMultipleRoleData_C datas.
     * @member {Array.<P_SaveRoleData_C.$Properties>} datas
     * @memberof P_SaveMultipleRoleData_C
     * @instance
     */
    P_SaveMultipleRoleData_C.prototype.datas = $util.emptyArray;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_SaveMultipleRoleData_C.prototype, "_req_type", {
        get: $util.oneOfGetter($oneOfFields = ["req_type"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_SaveMultipleRoleData_C instance using the specified properties.
     * @function create
     * @memberof P_SaveMultipleRoleData_C
     * @static
     * @param {P_SaveMultipleRoleData_C.$Properties=} [properties] Properties to set
     * @returns {P_SaveMultipleRoleData_C} P_SaveMultipleRoleData_C instance
     * @type {{
     *   (properties: P_SaveMultipleRoleData_C.$Shape): P_SaveMultipleRoleData_C & P_SaveMultipleRoleData_C.$Shape;
     *   (properties?: P_SaveMultipleRoleData_C.$Properties): P_SaveMultipleRoleData_C;
     * }}
     */
    P_SaveMultipleRoleData_C.create = function(properties) {
        return new P_SaveMultipleRoleData_C(properties);
    };

    /**
     * Encodes the specified P_SaveMultipleRoleData_C message. Does not implicitly {@link P_SaveMultipleRoleData_C.verify|verify} messages.
     * @function encode
     * @memberof P_SaveMultipleRoleData_C
     * @static
     * @param {P_SaveMultipleRoleData_C.$Properties} message P_SaveMultipleRoleData_C message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_SaveMultipleRoleData_C.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.req_type != null && $Object.hasOwnProperty.call(message, "req_type"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.req_type);
        if (message.datas != null && message.datas.length)
            for (let i = 0; i < message.datas.length; ++i)
                $root.P_SaveRoleData_C.encode(message.datas[i], writer.uint32(/* id 2, wireType 2 =*/18).fork(), _depth + 1).ldelim();
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_SaveMultipleRoleData_C message from the specified reader or buffer.
     * @function decode
     * @memberof P_SaveMultipleRoleData_C
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_SaveMultipleRoleData_C & P_SaveMultipleRoleData_C.$Shape} P_SaveMultipleRoleData_C
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_SaveMultipleRoleData_C.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_SaveMultipleRoleData_C();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.req_type = reader.int32();
                    message._req_type = "req_type";
                    continue;
                }
            case 2: {
                    if (wireType !== 2)
                        break;
                    if (!(message.datas && message.datas.length))
                        message.datas = [];
                    message.datas.push($root.P_SaveRoleData_C.decode(reader, reader.uint32(), $undefined, _depth + 1));
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_SaveMultipleRoleData_C;
})();

export const P_SaveMultipleRoleData_S = $root.P_SaveMultipleRoleData_S = (() => {

    /**
     * Properties of a P_SaveMultipleRoleData_S.
     * @typedef {Object} P_SaveMultipleRoleData_S.$Properties
     * @property {number|null} [req_type] P_SaveMultipleRoleData_S req_type
     * @property {Array.<P_SaveRoleData_S.$Properties>|null} [datas] P_SaveMultipleRoleData_S datas
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_SaveMultipleRoleData_S.
     * @exports IP_SaveMultipleRoleData_S
     * @interface IP_SaveMultipleRoleData_S
     * @augments P_SaveMultipleRoleData_S.$Properties
     * @deprecated Use P_SaveMultipleRoleData_S.$Properties instead.
     */

    /**
     * Shape of a P_SaveMultipleRoleData_S.
     * @typedef {P_SaveMultipleRoleData_S.$Properties} P_SaveMultipleRoleData_S.$Shape
     */

    /**
     * Constructs a new P_SaveMultipleRoleData_S.
     * @exports P_SaveMultipleRoleData_S
     * @classdesc Represents a P_SaveMultipleRoleData_S.
     * @constructor
     * @param {P_SaveMultipleRoleData_S.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_SaveMultipleRoleData_S = function (properties) {
        this.datas = [];
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_SaveMultipleRoleData_S req_type.
     * @member {number|null|undefined} req_type
     * @memberof P_SaveMultipleRoleData_S
     * @instance
     */
    P_SaveMultipleRoleData_S.prototype.req_type = null;

    /**
     * P_SaveMultipleRoleData_S datas.
     * @member {Array.<P_SaveRoleData_S.$Properties>} datas
     * @memberof P_SaveMultipleRoleData_S
     * @instance
     */
    P_SaveMultipleRoleData_S.prototype.datas = $util.emptyArray;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_SaveMultipleRoleData_S.prototype, "_req_type", {
        get: $util.oneOfGetter($oneOfFields = ["req_type"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_SaveMultipleRoleData_S instance using the specified properties.
     * @function create
     * @memberof P_SaveMultipleRoleData_S
     * @static
     * @param {P_SaveMultipleRoleData_S.$Properties=} [properties] Properties to set
     * @returns {P_SaveMultipleRoleData_S} P_SaveMultipleRoleData_S instance
     * @type {{
     *   (properties: P_SaveMultipleRoleData_S.$Shape): P_SaveMultipleRoleData_S & P_SaveMultipleRoleData_S.$Shape;
     *   (properties?: P_SaveMultipleRoleData_S.$Properties): P_SaveMultipleRoleData_S;
     * }}
     */
    P_SaveMultipleRoleData_S.create = function(properties) {
        return new P_SaveMultipleRoleData_S(properties);
    };

    /**
     * Encodes the specified P_SaveMultipleRoleData_S message. Does not implicitly {@link P_SaveMultipleRoleData_S.verify|verify} messages.
     * @function encode
     * @memberof P_SaveMultipleRoleData_S
     * @static
     * @param {P_SaveMultipleRoleData_S.$Properties} message P_SaveMultipleRoleData_S message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_SaveMultipleRoleData_S.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.req_type != null && $Object.hasOwnProperty.call(message, "req_type"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.req_type);
        if (message.datas != null && message.datas.length)
            for (let i = 0; i < message.datas.length; ++i)
                $root.P_SaveRoleData_S.encode(message.datas[i], writer.uint32(/* id 2, wireType 2 =*/18).fork(), _depth + 1).ldelim();
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_SaveMultipleRoleData_S message from the specified reader or buffer.
     * @function decode
     * @memberof P_SaveMultipleRoleData_S
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_SaveMultipleRoleData_S & P_SaveMultipleRoleData_S.$Shape} P_SaveMultipleRoleData_S
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_SaveMultipleRoleData_S.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_SaveMultipleRoleData_S();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.req_type = reader.int32();
                    message._req_type = "req_type";
                    continue;
                }
            case 2: {
                    if (wireType !== 2)
                        break;
                    if (!(message.datas && message.datas.length))
                        message.datas = [];
                    message.datas.push($root.P_SaveRoleData_S.decode(reader, reader.uint32(), $undefined, _depth + 1));
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_SaveMultipleRoleData_S;
})();

export const P_InitMultipleRoleData_C = $root.P_InitMultipleRoleData_C = (() => {

    /**
     * Properties of a P_InitMultipleRoleData_C.
     * @typedef {Object} P_InitMultipleRoleData_C.$Properties
     * @property {number|null} [req_type] P_InitMultipleRoleData_C req_type
     * @property {Array.<P_InitRoleData_C.$Properties>|null} [datas] P_InitMultipleRoleData_C datas
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_InitMultipleRoleData_C.
     * @exports IP_InitMultipleRoleData_C
     * @interface IP_InitMultipleRoleData_C
     * @augments P_InitMultipleRoleData_C.$Properties
     * @deprecated Use P_InitMultipleRoleData_C.$Properties instead.
     */

    /**
     * Shape of a P_InitMultipleRoleData_C.
     * @typedef {P_InitMultipleRoleData_C.$Properties} P_InitMultipleRoleData_C.$Shape
     */

    /**
     * Constructs a new P_InitMultipleRoleData_C.
     * @exports P_InitMultipleRoleData_C
     * @classdesc Represents a P_InitMultipleRoleData_C.
     * @constructor
     * @param {P_InitMultipleRoleData_C.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_InitMultipleRoleData_C = function (properties) {
        this.datas = [];
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_InitMultipleRoleData_C req_type.
     * @member {number|null|undefined} req_type
     * @memberof P_InitMultipleRoleData_C
     * @instance
     */
    P_InitMultipleRoleData_C.prototype.req_type = null;

    /**
     * P_InitMultipleRoleData_C datas.
     * @member {Array.<P_InitRoleData_C.$Properties>} datas
     * @memberof P_InitMultipleRoleData_C
     * @instance
     */
    P_InitMultipleRoleData_C.prototype.datas = $util.emptyArray;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_InitMultipleRoleData_C.prototype, "_req_type", {
        get: $util.oneOfGetter($oneOfFields = ["req_type"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_InitMultipleRoleData_C instance using the specified properties.
     * @function create
     * @memberof P_InitMultipleRoleData_C
     * @static
     * @param {P_InitMultipleRoleData_C.$Properties=} [properties] Properties to set
     * @returns {P_InitMultipleRoleData_C} P_InitMultipleRoleData_C instance
     * @type {{
     *   (properties: P_InitMultipleRoleData_C.$Shape): P_InitMultipleRoleData_C & P_InitMultipleRoleData_C.$Shape;
     *   (properties?: P_InitMultipleRoleData_C.$Properties): P_InitMultipleRoleData_C;
     * }}
     */
    P_InitMultipleRoleData_C.create = function(properties) {
        return new P_InitMultipleRoleData_C(properties);
    };

    /**
     * Encodes the specified P_InitMultipleRoleData_C message. Does not implicitly {@link P_InitMultipleRoleData_C.verify|verify} messages.
     * @function encode
     * @memberof P_InitMultipleRoleData_C
     * @static
     * @param {P_InitMultipleRoleData_C.$Properties} message P_InitMultipleRoleData_C message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_InitMultipleRoleData_C.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.req_type != null && $Object.hasOwnProperty.call(message, "req_type"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.req_type);
        if (message.datas != null && message.datas.length)
            for (let i = 0; i < message.datas.length; ++i)
                $root.P_InitRoleData_C.encode(message.datas[i], writer.uint32(/* id 2, wireType 2 =*/18).fork(), _depth + 1).ldelim();
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_InitMultipleRoleData_C message from the specified reader or buffer.
     * @function decode
     * @memberof P_InitMultipleRoleData_C
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_InitMultipleRoleData_C & P_InitMultipleRoleData_C.$Shape} P_InitMultipleRoleData_C
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_InitMultipleRoleData_C.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_InitMultipleRoleData_C();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.req_type = reader.int32();
                    message._req_type = "req_type";
                    continue;
                }
            case 2: {
                    if (wireType !== 2)
                        break;
                    if (!(message.datas && message.datas.length))
                        message.datas = [];
                    message.datas.push($root.P_InitRoleData_C.decode(reader, reader.uint32(), $undefined, _depth + 1));
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_InitMultipleRoleData_C;
})();

export const P_InitMultipleRoleData_S = $root.P_InitMultipleRoleData_S = (() => {

    /**
     * Properties of a P_InitMultipleRoleData_S.
     * @typedef {Object} P_InitMultipleRoleData_S.$Properties
     * @property {number|null} [req_type] P_InitMultipleRoleData_S req_type
     * @property {Array.<P_InitRoleData_S.$Properties>|null} [datas] P_InitMultipleRoleData_S datas
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_InitMultipleRoleData_S.
     * @exports IP_InitMultipleRoleData_S
     * @interface IP_InitMultipleRoleData_S
     * @augments P_InitMultipleRoleData_S.$Properties
     * @deprecated Use P_InitMultipleRoleData_S.$Properties instead.
     */

    /**
     * Shape of a P_InitMultipleRoleData_S.
     * @typedef {P_InitMultipleRoleData_S.$Properties} P_InitMultipleRoleData_S.$Shape
     */

    /**
     * Constructs a new P_InitMultipleRoleData_S.
     * @exports P_InitMultipleRoleData_S
     * @classdesc Represents a P_InitMultipleRoleData_S.
     * @constructor
     * @param {P_InitMultipleRoleData_S.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_InitMultipleRoleData_S = function (properties) {
        this.datas = [];
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_InitMultipleRoleData_S req_type.
     * @member {number|null|undefined} req_type
     * @memberof P_InitMultipleRoleData_S
     * @instance
     */
    P_InitMultipleRoleData_S.prototype.req_type = null;

    /**
     * P_InitMultipleRoleData_S datas.
     * @member {Array.<P_InitRoleData_S.$Properties>} datas
     * @memberof P_InitMultipleRoleData_S
     * @instance
     */
    P_InitMultipleRoleData_S.prototype.datas = $util.emptyArray;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_InitMultipleRoleData_S.prototype, "_req_type", {
        get: $util.oneOfGetter($oneOfFields = ["req_type"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_InitMultipleRoleData_S instance using the specified properties.
     * @function create
     * @memberof P_InitMultipleRoleData_S
     * @static
     * @param {P_InitMultipleRoleData_S.$Properties=} [properties] Properties to set
     * @returns {P_InitMultipleRoleData_S} P_InitMultipleRoleData_S instance
     * @type {{
     *   (properties: P_InitMultipleRoleData_S.$Shape): P_InitMultipleRoleData_S & P_InitMultipleRoleData_S.$Shape;
     *   (properties?: P_InitMultipleRoleData_S.$Properties): P_InitMultipleRoleData_S;
     * }}
     */
    P_InitMultipleRoleData_S.create = function(properties) {
        return new P_InitMultipleRoleData_S(properties);
    };

    /**
     * Encodes the specified P_InitMultipleRoleData_S message. Does not implicitly {@link P_InitMultipleRoleData_S.verify|verify} messages.
     * @function encode
     * @memberof P_InitMultipleRoleData_S
     * @static
     * @param {P_InitMultipleRoleData_S.$Properties} message P_InitMultipleRoleData_S message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_InitMultipleRoleData_S.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.req_type != null && $Object.hasOwnProperty.call(message, "req_type"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.req_type);
        if (message.datas != null && message.datas.length)
            for (let i = 0; i < message.datas.length; ++i)
                $root.P_InitRoleData_S.encode(message.datas[i], writer.uint32(/* id 2, wireType 2 =*/18).fork(), _depth + 1).ldelim();
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_InitMultipleRoleData_S message from the specified reader or buffer.
     * @function decode
     * @memberof P_InitMultipleRoleData_S
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_InitMultipleRoleData_S & P_InitMultipleRoleData_S.$Shape} P_InitMultipleRoleData_S
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_InitMultipleRoleData_S.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_InitMultipleRoleData_S();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.req_type = reader.int32();
                    message._req_type = "req_type";
                    continue;
                }
            case 2: {
                    if (wireType !== 2)
                        break;
                    if (!(message.datas && message.datas.length))
                        message.datas = [];
                    message.datas.push($root.P_InitRoleData_S.decode(reader, reader.uint32(), $undefined, _depth + 1));
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_InitMultipleRoleData_S;
})();

export const P_ChatDb_C = $root.P_ChatDb_C = (() => {

    /**
     * Properties of a P_ChatDb_C.
     * @typedef {Object} P_ChatDb_C.$Properties
     * @property {number|null} [req_type] P_ChatDb_C req_type
     * @property {Object.<string,PB_InnerChatMap.$Properties>|null} [types] P_ChatDb_C types
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_ChatDb_C.
     * @exports IP_ChatDb_C
     * @interface IP_ChatDb_C
     * @augments P_ChatDb_C.$Properties
     * @deprecated Use P_ChatDb_C.$Properties instead.
     */

    /**
     * Shape of a P_ChatDb_C.
     * @typedef {P_ChatDb_C.$Properties} P_ChatDb_C.$Shape
     */

    /**
     * Constructs a new P_ChatDb_C.
     * @exports P_ChatDb_C
     * @classdesc Represents a P_ChatDb_C.
     * @constructor
     * @param {P_ChatDb_C.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_ChatDb_C = function (properties) {
        this.types = {};
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_ChatDb_C req_type.
     * @member {number|null|undefined} req_type
     * @memberof P_ChatDb_C
     * @instance
     */
    P_ChatDb_C.prototype.req_type = null;

    /**
     * P_ChatDb_C types.
     * @member {Object.<string,PB_InnerChatMap.$Properties>} types
     * @memberof P_ChatDb_C
     * @instance
     */
    P_ChatDb_C.prototype.types = $util.emptyObject;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_ChatDb_C.prototype, "_req_type", {
        get: $util.oneOfGetter($oneOfFields = ["req_type"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_ChatDb_C instance using the specified properties.
     * @function create
     * @memberof P_ChatDb_C
     * @static
     * @param {P_ChatDb_C.$Properties=} [properties] Properties to set
     * @returns {P_ChatDb_C} P_ChatDb_C instance
     * @type {{
     *   (properties: P_ChatDb_C.$Shape): P_ChatDb_C & P_ChatDb_C.$Shape;
     *   (properties?: P_ChatDb_C.$Properties): P_ChatDb_C;
     * }}
     */
    P_ChatDb_C.create = function(properties) {
        return new P_ChatDb_C(properties);
    };

    /**
     * Encodes the specified P_ChatDb_C message. Does not implicitly {@link P_ChatDb_C.verify|verify} messages.
     * @function encode
     * @memberof P_ChatDb_C
     * @static
     * @param {P_ChatDb_C.$Properties} message P_ChatDb_C message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_ChatDb_C.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.req_type != null && $Object.hasOwnProperty.call(message, "req_type"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.req_type);
        if (message.types != null && $Object.hasOwnProperty.call(message, "types"))
            for (let keys = $Object.keys(message.types), i = 0; i < keys.length; ++i) {
                writer.uint32(/* id 2, wireType 2 =*/18).fork().uint32(/* id 1, wireType 0 =*/8).int32(keys[i]);
                $root.PB_InnerChatMap.encode(message.types[keys[i]], writer.uint32(/* id 2, wireType 2 =*/18).fork(), _depth + 1).ldelim().ldelim();
            }
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_ChatDb_C message from the specified reader or buffer.
     * @function decode
     * @memberof P_ChatDb_C
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_ChatDb_C & P_ChatDb_C.$Shape} P_ChatDb_C
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_ChatDb_C.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_ChatDb_C(), key, value;
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.req_type = reader.int32();
                    message._req_type = "req_type";
                    continue;
                }
            case 2: {
                    if (wireType !== 2)
                        break;
                    if (message.types === $util.emptyObject)
                        message.types = {};
                    let end2 = reader.uint32() + reader.pos;
                    key = 0;
                    value = null;
                    while (reader.pos < end2) {
                        let tag2 = reader.tag();
                        wireType = tag2 & 7;
                        switch (tag2 >>>= 3) {
                        case 1:
                            if (wireType !== 0)
                                break;
                            key = reader.int32();
                            continue;
                        case 2:
                            if (wireType !== 2)
                                break;
                            value = $root.PB_InnerChatMap.decode(reader, reader.uint32(), $undefined, _depth + 1, value);
                            continue;
                        }
                        reader.skipType(wireType, _depth, tag2);
                    }
                    message.types[key] = value || new $root.PB_InnerChatMap();
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_ChatDb_C;
})();

export const P_ChatDb_S = $root.P_ChatDb_S = (() => {

    /**
     * Properties of a P_ChatDb_S.
     * @typedef {Object} P_ChatDb_S.$Properties
     * @property {number|null} [req_type] P_ChatDb_S req_type
     * @property {Object.<string,PB_InnerChatMap.$Properties>|null} [types] P_ChatDb_S types
     * @property {number|null} [save_ret] P_ChatDb_S save_ret
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_ChatDb_S.
     * @exports IP_ChatDb_S
     * @interface IP_ChatDb_S
     * @augments P_ChatDb_S.$Properties
     * @deprecated Use P_ChatDb_S.$Properties instead.
     */

    /**
     * Shape of a P_ChatDb_S.
     * @typedef {P_ChatDb_S.$Properties} P_ChatDb_S.$Shape
     */

    /**
     * Constructs a new P_ChatDb_S.
     * @exports P_ChatDb_S
     * @classdesc Represents a P_ChatDb_S.
     * @constructor
     * @param {P_ChatDb_S.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_ChatDb_S = function (properties) {
        this.types = {};
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_ChatDb_S req_type.
     * @member {number|null|undefined} req_type
     * @memberof P_ChatDb_S
     * @instance
     */
    P_ChatDb_S.prototype.req_type = null;

    /**
     * P_ChatDb_S types.
     * @member {Object.<string,PB_InnerChatMap.$Properties>} types
     * @memberof P_ChatDb_S
     * @instance
     */
    P_ChatDb_S.prototype.types = $util.emptyObject;

    /**
     * P_ChatDb_S save_ret.
     * @member {number|null|undefined} save_ret
     * @memberof P_ChatDb_S
     * @instance
     */
    P_ChatDb_S.prototype.save_ret = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_ChatDb_S.prototype, "_req_type", {
        get: $util.oneOfGetter($oneOfFields = ["req_type"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_ChatDb_S.prototype, "_save_ret", {
        get: $util.oneOfGetter($oneOfFields = ["save_ret"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_ChatDb_S instance using the specified properties.
     * @function create
     * @memberof P_ChatDb_S
     * @static
     * @param {P_ChatDb_S.$Properties=} [properties] Properties to set
     * @returns {P_ChatDb_S} P_ChatDb_S instance
     * @type {{
     *   (properties: P_ChatDb_S.$Shape): P_ChatDb_S & P_ChatDb_S.$Shape;
     *   (properties?: P_ChatDb_S.$Properties): P_ChatDb_S;
     * }}
     */
    P_ChatDb_S.create = function(properties) {
        return new P_ChatDb_S(properties);
    };

    /**
     * Encodes the specified P_ChatDb_S message. Does not implicitly {@link P_ChatDb_S.verify|verify} messages.
     * @function encode
     * @memberof P_ChatDb_S
     * @static
     * @param {P_ChatDb_S.$Properties} message P_ChatDb_S message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_ChatDb_S.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.req_type != null && $Object.hasOwnProperty.call(message, "req_type"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.req_type);
        if (message.types != null && $Object.hasOwnProperty.call(message, "types"))
            for (let keys = $Object.keys(message.types), i = 0; i < keys.length; ++i) {
                writer.uint32(/* id 2, wireType 2 =*/18).fork().uint32(/* id 1, wireType 0 =*/8).int32(keys[i]);
                $root.PB_InnerChatMap.encode(message.types[keys[i]], writer.uint32(/* id 2, wireType 2 =*/18).fork(), _depth + 1).ldelim().ldelim();
            }
        if (message.save_ret != null && $Object.hasOwnProperty.call(message, "save_ret"))
            writer.uint32(/* id 3, wireType 0 =*/24).int32(message.save_ret);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_ChatDb_S message from the specified reader or buffer.
     * @function decode
     * @memberof P_ChatDb_S
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_ChatDb_S & P_ChatDb_S.$Shape} P_ChatDb_S
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_ChatDb_S.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_ChatDb_S(), key, value;
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.req_type = reader.int32();
                    message._req_type = "req_type";
                    continue;
                }
            case 2: {
                    if (wireType !== 2)
                        break;
                    if (message.types === $util.emptyObject)
                        message.types = {};
                    let end2 = reader.uint32() + reader.pos;
                    key = 0;
                    value = null;
                    while (reader.pos < end2) {
                        let tag2 = reader.tag();
                        wireType = tag2 & 7;
                        switch (tag2 >>>= 3) {
                        case 1:
                            if (wireType !== 0)
                                break;
                            key = reader.int32();
                            continue;
                        case 2:
                            if (wireType !== 2)
                                break;
                            value = $root.PB_InnerChatMap.decode(reader, reader.uint32(), $undefined, _depth + 1, value);
                            continue;
                        }
                        reader.skipType(wireType, _depth, tag2);
                    }
                    message.types[key] = value || new $root.PB_InnerChatMap();
                    continue;
                }
            case 3: {
                    if (wireType !== 0)
                        break;
                    message.save_ret = reader.int32();
                    message._save_ret = "save_ret";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_ChatDb_S;
})();

export const P_SessionBind_S = $root.P_SessionBind_S = (() => {

    /**
     * Properties of a P_SessionBind_S.
     * @typedef {Object} P_SessionBind_S.$Properties
     * @property {number|null} [role_uid] P_SessionBind_S role_uid
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_SessionBind_S.
     * @exports IP_SessionBind_S
     * @interface IP_SessionBind_S
     * @augments P_SessionBind_S.$Properties
     * @deprecated Use P_SessionBind_S.$Properties instead.
     */

    /**
     * Shape of a P_SessionBind_S.
     * @typedef {P_SessionBind_S.$Properties} P_SessionBind_S.$Shape
     */

    /**
     * Constructs a new P_SessionBind_S.
     * @exports P_SessionBind_S
     * @classdesc Represents a P_SessionBind_S.
     * @constructor
     * @param {P_SessionBind_S.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_SessionBind_S = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_SessionBind_S role_uid.
     * @member {number|null|undefined} role_uid
     * @memberof P_SessionBind_S
     * @instance
     */
    P_SessionBind_S.prototype.role_uid = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_SessionBind_S.prototype, "_role_uid", {
        get: $util.oneOfGetter($oneOfFields = ["role_uid"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_SessionBind_S instance using the specified properties.
     * @function create
     * @memberof P_SessionBind_S
     * @static
     * @param {P_SessionBind_S.$Properties=} [properties] Properties to set
     * @returns {P_SessionBind_S} P_SessionBind_S instance
     * @type {{
     *   (properties: P_SessionBind_S.$Shape): P_SessionBind_S & P_SessionBind_S.$Shape;
     *   (properties?: P_SessionBind_S.$Properties): P_SessionBind_S;
     * }}
     */
    P_SessionBind_S.create = function(properties) {
        return new P_SessionBind_S(properties);
    };

    /**
     * Encodes the specified P_SessionBind_S message. Does not implicitly {@link P_SessionBind_S.verify|verify} messages.
     * @function encode
     * @memberof P_SessionBind_S
     * @static
     * @param {P_SessionBind_S.$Properties} message P_SessionBind_S message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_SessionBind_S.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.role_uid != null && $Object.hasOwnProperty.call(message, "role_uid"))
            writer.uint32(/* id 1, wireType 0 =*/8).uint64(message.role_uid);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_SessionBind_S message from the specified reader or buffer.
     * @function decode
     * @memberof P_SessionBind_S
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_SessionBind_S & P_SessionBind_S.$Shape} P_SessionBind_S
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_SessionBind_S.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_SessionBind_S();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.role_uid = reader.uint64();
                    message._role_uid = "role_uid";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_SessionBind_S;
})();

export const P_SessionMigrate_S = $root.P_SessionMigrate_S = (() => {

    /**
     * Properties of a P_SessionMigrate_S.
     * @typedef {Object} P_SessionMigrate_S.$Properties
     * @property {number|null} [role_uid] P_SessionMigrate_S role_uid
     * @property {number|null} [server_id] P_SessionMigrate_S server_id
     * @property {string|null} [connect_ip] P_SessionMigrate_S connect_ip
     * @property {number|null} [connect_port] P_SessionMigrate_S connect_port
     * @property {string|null} [token] P_SessionMigrate_S token
     * @property {number|null} [expire_time] P_SessionMigrate_S expire_time
     * @property {number|null} [scene_id] P_SessionMigrate_S scene_id
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_SessionMigrate_S.
     * @exports IP_SessionMigrate_S
     * @interface IP_SessionMigrate_S
     * @augments P_SessionMigrate_S.$Properties
     * @deprecated Use P_SessionMigrate_S.$Properties instead.
     */

    /**
     * Shape of a P_SessionMigrate_S.
     * @typedef {P_SessionMigrate_S.$Properties} P_SessionMigrate_S.$Shape
     */

    /**
     * Constructs a new P_SessionMigrate_S.
     * @exports P_SessionMigrate_S
     * @classdesc Represents a P_SessionMigrate_S.
     * @constructor
     * @param {P_SessionMigrate_S.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_SessionMigrate_S = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_SessionMigrate_S role_uid.
     * @member {number|null|undefined} role_uid
     * @memberof P_SessionMigrate_S
     * @instance
     */
    P_SessionMigrate_S.prototype.role_uid = null;

    /**
     * P_SessionMigrate_S server_id.
     * @member {number|null|undefined} server_id
     * @memberof P_SessionMigrate_S
     * @instance
     */
    P_SessionMigrate_S.prototype.server_id = null;

    /**
     * P_SessionMigrate_S connect_ip.
     * @member {string|null|undefined} connect_ip
     * @memberof P_SessionMigrate_S
     * @instance
     */
    P_SessionMigrate_S.prototype.connect_ip = null;

    /**
     * P_SessionMigrate_S connect_port.
     * @member {number|null|undefined} connect_port
     * @memberof P_SessionMigrate_S
     * @instance
     */
    P_SessionMigrate_S.prototype.connect_port = null;

    /**
     * P_SessionMigrate_S token.
     * @member {string|null|undefined} token
     * @memberof P_SessionMigrate_S
     * @instance
     */
    P_SessionMigrate_S.prototype.token = null;

    /**
     * P_SessionMigrate_S expire_time.
     * @member {number|null|undefined} expire_time
     * @memberof P_SessionMigrate_S
     * @instance
     */
    P_SessionMigrate_S.prototype.expire_time = null;

    /**
     * P_SessionMigrate_S scene_id.
     * @member {number|null|undefined} scene_id
     * @memberof P_SessionMigrate_S
     * @instance
     */
    P_SessionMigrate_S.prototype.scene_id = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_SessionMigrate_S.prototype, "_role_uid", {
        get: $util.oneOfGetter($oneOfFields = ["role_uid"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_SessionMigrate_S.prototype, "_server_id", {
        get: $util.oneOfGetter($oneOfFields = ["server_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_SessionMigrate_S.prototype, "_connect_ip", {
        get: $util.oneOfGetter($oneOfFields = ["connect_ip"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_SessionMigrate_S.prototype, "_connect_port", {
        get: $util.oneOfGetter($oneOfFields = ["connect_port"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_SessionMigrate_S.prototype, "_token", {
        get: $util.oneOfGetter($oneOfFields = ["token"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_SessionMigrate_S.prototype, "_expire_time", {
        get: $util.oneOfGetter($oneOfFields = ["expire_time"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_SessionMigrate_S.prototype, "_scene_id", {
        get: $util.oneOfGetter($oneOfFields = ["scene_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_SessionMigrate_S instance using the specified properties.
     * @function create
     * @memberof P_SessionMigrate_S
     * @static
     * @param {P_SessionMigrate_S.$Properties=} [properties] Properties to set
     * @returns {P_SessionMigrate_S} P_SessionMigrate_S instance
     * @type {{
     *   (properties: P_SessionMigrate_S.$Shape): P_SessionMigrate_S & P_SessionMigrate_S.$Shape;
     *   (properties?: P_SessionMigrate_S.$Properties): P_SessionMigrate_S;
     * }}
     */
    P_SessionMigrate_S.create = function(properties) {
        return new P_SessionMigrate_S(properties);
    };

    /**
     * Encodes the specified P_SessionMigrate_S message. Does not implicitly {@link P_SessionMigrate_S.verify|verify} messages.
     * @function encode
     * @memberof P_SessionMigrate_S
     * @static
     * @param {P_SessionMigrate_S.$Properties} message P_SessionMigrate_S message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_SessionMigrate_S.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.role_uid != null && $Object.hasOwnProperty.call(message, "role_uid"))
            writer.uint32(/* id 1, wireType 0 =*/8).uint64(message.role_uid);
        if (message.server_id != null && $Object.hasOwnProperty.call(message, "server_id"))
            writer.uint32(/* id 2, wireType 0 =*/16).uint32(message.server_id);
        if (message.connect_ip != null && $Object.hasOwnProperty.call(message, "connect_ip"))
            writer.uint32(/* id 3, wireType 2 =*/26).string(message.connect_ip);
        if (message.connect_port != null && $Object.hasOwnProperty.call(message, "connect_port"))
            writer.uint32(/* id 4, wireType 0 =*/32).uint32(message.connect_port);
        if (message.token != null && $Object.hasOwnProperty.call(message, "token"))
            writer.uint32(/* id 5, wireType 2 =*/42).string(message.token);
        if (message.expire_time != null && $Object.hasOwnProperty.call(message, "expire_time"))
            writer.uint32(/* id 6, wireType 0 =*/48).uint64(message.expire_time);
        if (message.scene_id != null && $Object.hasOwnProperty.call(message, "scene_id"))
            writer.uint32(/* id 7, wireType 0 =*/56).uint32(message.scene_id);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_SessionMigrate_S message from the specified reader or buffer.
     * @function decode
     * @memberof P_SessionMigrate_S
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_SessionMigrate_S & P_SessionMigrate_S.$Shape} P_SessionMigrate_S
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_SessionMigrate_S.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_SessionMigrate_S();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.role_uid = reader.uint64();
                    message._role_uid = "role_uid";
                    continue;
                }
            case 2: {
                    if (wireType !== 0)
                        break;
                    message.server_id = reader.uint32();
                    message._server_id = "server_id";
                    continue;
                }
            case 3: {
                    if (wireType !== 2)
                        break;
                    message.connect_ip = reader.stringVerify();
                    message._connect_ip = "connect_ip";
                    continue;
                }
            case 4: {
                    if (wireType !== 0)
                        break;
                    message.connect_port = reader.uint32();
                    message._connect_port = "connect_port";
                    continue;
                }
            case 5: {
                    if (wireType !== 2)
                        break;
                    message.token = reader.stringVerify();
                    message._token = "token";
                    continue;
                }
            case 6: {
                    if (wireType !== 0)
                        break;
                    message.expire_time = reader.uint64();
                    message._expire_time = "expire_time";
                    continue;
                }
            case 7: {
                    if (wireType !== 0)
                        break;
                    message.scene_id = reader.uint32();
                    message._scene_id = "scene_id";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_SessionMigrate_S;
})();

export const P_SessionAuth_CS = $root.P_SessionAuth_CS = (() => {

    /**
     * Properties of a P_SessionAuth_CS.
     * @typedef {Object} P_SessionAuth_CS.$Properties
     * @property {number|null} [role_uid] P_SessionAuth_CS role_uid
     * @property {string|null} [token] P_SessionAuth_CS token
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_SessionAuth_CS.
     * @exports IP_SessionAuth_CS
     * @interface IP_SessionAuth_CS
     * @augments P_SessionAuth_CS.$Properties
     * @deprecated Use P_SessionAuth_CS.$Properties instead.
     */

    /**
     * Shape of a P_SessionAuth_CS.
     * @typedef {P_SessionAuth_CS.$Properties} P_SessionAuth_CS.$Shape
     */

    /**
     * Constructs a new P_SessionAuth_CS.
     * @exports P_SessionAuth_CS
     * @classdesc Represents a P_SessionAuth_CS.
     * @constructor
     * @param {P_SessionAuth_CS.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_SessionAuth_CS = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_SessionAuth_CS role_uid.
     * @member {number|null|undefined} role_uid
     * @memberof P_SessionAuth_CS
     * @instance
     */
    P_SessionAuth_CS.prototype.role_uid = null;

    /**
     * P_SessionAuth_CS token.
     * @member {string|null|undefined} token
     * @memberof P_SessionAuth_CS
     * @instance
     */
    P_SessionAuth_CS.prototype.token = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_SessionAuth_CS.prototype, "_role_uid", {
        get: $util.oneOfGetter($oneOfFields = ["role_uid"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_SessionAuth_CS.prototype, "_token", {
        get: $util.oneOfGetter($oneOfFields = ["token"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_SessionAuth_CS instance using the specified properties.
     * @function create
     * @memberof P_SessionAuth_CS
     * @static
     * @param {P_SessionAuth_CS.$Properties=} [properties] Properties to set
     * @returns {P_SessionAuth_CS} P_SessionAuth_CS instance
     * @type {{
     *   (properties: P_SessionAuth_CS.$Shape): P_SessionAuth_CS & P_SessionAuth_CS.$Shape;
     *   (properties?: P_SessionAuth_CS.$Properties): P_SessionAuth_CS;
     * }}
     */
    P_SessionAuth_CS.create = function(properties) {
        return new P_SessionAuth_CS(properties);
    };

    /**
     * Encodes the specified P_SessionAuth_CS message. Does not implicitly {@link P_SessionAuth_CS.verify|verify} messages.
     * @function encode
     * @memberof P_SessionAuth_CS
     * @static
     * @param {P_SessionAuth_CS.$Properties} message P_SessionAuth_CS message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_SessionAuth_CS.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.role_uid != null && $Object.hasOwnProperty.call(message, "role_uid"))
            writer.uint32(/* id 1, wireType 0 =*/8).uint64(message.role_uid);
        if (message.token != null && $Object.hasOwnProperty.call(message, "token"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.token);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_SessionAuth_CS message from the specified reader or buffer.
     * @function decode
     * @memberof P_SessionAuth_CS
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_SessionAuth_CS & P_SessionAuth_CS.$Shape} P_SessionAuth_CS
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_SessionAuth_CS.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_SessionAuth_CS();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.role_uid = reader.uint64();
                    message._role_uid = "role_uid";
                    continue;
                }
            case 2: {
                    if (wireType !== 2)
                        break;
                    message.token = reader.stringVerify();
                    message._token = "token";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_SessionAuth_CS;
})();

export const P_SessionAuth_SC = $root.P_SessionAuth_SC = (() => {

    /**
     * Properties of a P_SessionAuth_SC.
     * @typedef {Object} P_SessionAuth_SC.$Properties
     * @property {boolean|null} [success] P_SessionAuth_SC success
     * @property {string|null} [error] P_SessionAuth_SC error
     * @property {number|null} [role_uid] P_SessionAuth_SC role_uid
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_SessionAuth_SC.
     * @exports IP_SessionAuth_SC
     * @interface IP_SessionAuth_SC
     * @augments P_SessionAuth_SC.$Properties
     * @deprecated Use P_SessionAuth_SC.$Properties instead.
     */

    /**
     * Shape of a P_SessionAuth_SC.
     * @typedef {P_SessionAuth_SC.$Properties} P_SessionAuth_SC.$Shape
     */

    /**
     * Constructs a new P_SessionAuth_SC.
     * @exports P_SessionAuth_SC
     * @classdesc Represents a P_SessionAuth_SC.
     * @constructor
     * @param {P_SessionAuth_SC.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_SessionAuth_SC = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_SessionAuth_SC success.
     * @member {boolean|null|undefined} success
     * @memberof P_SessionAuth_SC
     * @instance
     */
    P_SessionAuth_SC.prototype.success = null;

    /**
     * P_SessionAuth_SC error.
     * @member {string|null|undefined} error
     * @memberof P_SessionAuth_SC
     * @instance
     */
    P_SessionAuth_SC.prototype.error = null;

    /**
     * P_SessionAuth_SC role_uid.
     * @member {number|null|undefined} role_uid
     * @memberof P_SessionAuth_SC
     * @instance
     */
    P_SessionAuth_SC.prototype.role_uid = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_SessionAuth_SC.prototype, "_success", {
        get: $util.oneOfGetter($oneOfFields = ["success"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_SessionAuth_SC.prototype, "_error", {
        get: $util.oneOfGetter($oneOfFields = ["error"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_SessionAuth_SC.prototype, "_role_uid", {
        get: $util.oneOfGetter($oneOfFields = ["role_uid"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_SessionAuth_SC instance using the specified properties.
     * @function create
     * @memberof P_SessionAuth_SC
     * @static
     * @param {P_SessionAuth_SC.$Properties=} [properties] Properties to set
     * @returns {P_SessionAuth_SC} P_SessionAuth_SC instance
     * @type {{
     *   (properties: P_SessionAuth_SC.$Shape): P_SessionAuth_SC & P_SessionAuth_SC.$Shape;
     *   (properties?: P_SessionAuth_SC.$Properties): P_SessionAuth_SC;
     * }}
     */
    P_SessionAuth_SC.create = function(properties) {
        return new P_SessionAuth_SC(properties);
    };

    /**
     * Encodes the specified P_SessionAuth_SC message. Does not implicitly {@link P_SessionAuth_SC.verify|verify} messages.
     * @function encode
     * @memberof P_SessionAuth_SC
     * @static
     * @param {P_SessionAuth_SC.$Properties} message P_SessionAuth_SC message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_SessionAuth_SC.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.success != null && $Object.hasOwnProperty.call(message, "success"))
            writer.uint32(/* id 1, wireType 0 =*/8).bool(message.success);
        if (message.error != null && $Object.hasOwnProperty.call(message, "error"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.error);
        if (message.role_uid != null && $Object.hasOwnProperty.call(message, "role_uid"))
            writer.uint32(/* id 3, wireType 0 =*/24).uint64(message.role_uid);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_SessionAuth_SC message from the specified reader or buffer.
     * @function decode
     * @memberof P_SessionAuth_SC
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_SessionAuth_SC & P_SessionAuth_SC.$Shape} P_SessionAuth_SC
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_SessionAuth_SC.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_SessionAuth_SC();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.success = reader.bool();
                    message._success = "success";
                    continue;
                }
            case 2: {
                    if (wireType !== 2)
                        break;
                    message.error = reader.stringVerify();
                    message._error = "error";
                    continue;
                }
            case 3: {
                    if (wireType !== 0)
                        break;
                    message.role_uid = reader.uint64();
                    message._role_uid = "role_uid";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_SessionAuth_SC;
})();

export const P_SessionMigrateFail_S = $root.P_SessionMigrateFail_S = (() => {

    /**
     * Properties of a P_SessionMigrateFail_S.
     * @typedef {Object} P_SessionMigrateFail_S.$Properties
     * @property {number|null} [role_uid] P_SessionMigrateFail_S role_uid
     * @property {string|null} [reason] P_SessionMigrateFail_S reason
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_SessionMigrateFail_S.
     * @exports IP_SessionMigrateFail_S
     * @interface IP_SessionMigrateFail_S
     * @augments P_SessionMigrateFail_S.$Properties
     * @deprecated Use P_SessionMigrateFail_S.$Properties instead.
     */

    /**
     * Shape of a P_SessionMigrateFail_S.
     * @typedef {P_SessionMigrateFail_S.$Properties} P_SessionMigrateFail_S.$Shape
     */

    /**
     * Constructs a new P_SessionMigrateFail_S.
     * @exports P_SessionMigrateFail_S
     * @classdesc Represents a P_SessionMigrateFail_S.
     * @constructor
     * @param {P_SessionMigrateFail_S.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_SessionMigrateFail_S = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_SessionMigrateFail_S role_uid.
     * @member {number|null|undefined} role_uid
     * @memberof P_SessionMigrateFail_S
     * @instance
     */
    P_SessionMigrateFail_S.prototype.role_uid = null;

    /**
     * P_SessionMigrateFail_S reason.
     * @member {string|null|undefined} reason
     * @memberof P_SessionMigrateFail_S
     * @instance
     */
    P_SessionMigrateFail_S.prototype.reason = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_SessionMigrateFail_S.prototype, "_role_uid", {
        get: $util.oneOfGetter($oneOfFields = ["role_uid"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_SessionMigrateFail_S.prototype, "_reason", {
        get: $util.oneOfGetter($oneOfFields = ["reason"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_SessionMigrateFail_S instance using the specified properties.
     * @function create
     * @memberof P_SessionMigrateFail_S
     * @static
     * @param {P_SessionMigrateFail_S.$Properties=} [properties] Properties to set
     * @returns {P_SessionMigrateFail_S} P_SessionMigrateFail_S instance
     * @type {{
     *   (properties: P_SessionMigrateFail_S.$Shape): P_SessionMigrateFail_S & P_SessionMigrateFail_S.$Shape;
     *   (properties?: P_SessionMigrateFail_S.$Properties): P_SessionMigrateFail_S;
     * }}
     */
    P_SessionMigrateFail_S.create = function(properties) {
        return new P_SessionMigrateFail_S(properties);
    };

    /**
     * Encodes the specified P_SessionMigrateFail_S message. Does not implicitly {@link P_SessionMigrateFail_S.verify|verify} messages.
     * @function encode
     * @memberof P_SessionMigrateFail_S
     * @static
     * @param {P_SessionMigrateFail_S.$Properties} message P_SessionMigrateFail_S message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_SessionMigrateFail_S.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.role_uid != null && $Object.hasOwnProperty.call(message, "role_uid"))
            writer.uint32(/* id 1, wireType 0 =*/8).uint64(message.role_uid);
        if (message.reason != null && $Object.hasOwnProperty.call(message, "reason"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.reason);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_SessionMigrateFail_S message from the specified reader or buffer.
     * @function decode
     * @memberof P_SessionMigrateFail_S
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_SessionMigrateFail_S & P_SessionMigrateFail_S.$Shape} P_SessionMigrateFail_S
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_SessionMigrateFail_S.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_SessionMigrateFail_S();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.role_uid = reader.uint64();
                    message._role_uid = "role_uid";
                    continue;
                }
            case 2: {
                    if (wireType !== 2)
                        break;
                    message.reason = reader.stringVerify();
                    message._reason = "reason";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_SessionMigrateFail_S;
})();

export const P_UeServerRegister = $root.P_UeServerRegister = (() => {

    /**
     * Properties of a P_UeServerRegister.
     * @typedef {Object} P_UeServerRegister.$Properties
     * @property {number|null} [ue_id] P_UeServerRegister ue_id
     * @property {string|null} [ip] P_UeServerRegister ip
     * @property {number|null} [port] P_UeServerRegister port
     * @property {number|null} [weight] P_UeServerRegister weight
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_UeServerRegister.
     * @exports IP_UeServerRegister
     * @interface IP_UeServerRegister
     * @augments P_UeServerRegister.$Properties
     * @deprecated Use P_UeServerRegister.$Properties instead.
     */

    /**
     * Shape of a P_UeServerRegister.
     * @typedef {P_UeServerRegister.$Properties} P_UeServerRegister.$Shape
     */

    /**
     * Constructs a new P_UeServerRegister.
     * @exports P_UeServerRegister
     * @classdesc Represents a P_UeServerRegister.
     * @constructor
     * @param {P_UeServerRegister.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_UeServerRegister = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_UeServerRegister ue_id.
     * @member {number|null|undefined} ue_id
     * @memberof P_UeServerRegister
     * @instance
     */
    P_UeServerRegister.prototype.ue_id = null;

    /**
     * P_UeServerRegister ip.
     * @member {string|null|undefined} ip
     * @memberof P_UeServerRegister
     * @instance
     */
    P_UeServerRegister.prototype.ip = null;

    /**
     * P_UeServerRegister port.
     * @member {number|null|undefined} port
     * @memberof P_UeServerRegister
     * @instance
     */
    P_UeServerRegister.prototype.port = null;

    /**
     * P_UeServerRegister weight.
     * @member {number|null|undefined} weight
     * @memberof P_UeServerRegister
     * @instance
     */
    P_UeServerRegister.prototype.weight = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_UeServerRegister.prototype, "_ue_id", {
        get: $util.oneOfGetter($oneOfFields = ["ue_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_UeServerRegister.prototype, "_ip", {
        get: $util.oneOfGetter($oneOfFields = ["ip"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_UeServerRegister.prototype, "_port", {
        get: $util.oneOfGetter($oneOfFields = ["port"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_UeServerRegister.prototype, "_weight", {
        get: $util.oneOfGetter($oneOfFields = ["weight"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_UeServerRegister instance using the specified properties.
     * @function create
     * @memberof P_UeServerRegister
     * @static
     * @param {P_UeServerRegister.$Properties=} [properties] Properties to set
     * @returns {P_UeServerRegister} P_UeServerRegister instance
     * @type {{
     *   (properties: P_UeServerRegister.$Shape): P_UeServerRegister & P_UeServerRegister.$Shape;
     *   (properties?: P_UeServerRegister.$Properties): P_UeServerRegister;
     * }}
     */
    P_UeServerRegister.create = function(properties) {
        return new P_UeServerRegister(properties);
    };

    /**
     * Encodes the specified P_UeServerRegister message. Does not implicitly {@link P_UeServerRegister.verify|verify} messages.
     * @function encode
     * @memberof P_UeServerRegister
     * @static
     * @param {P_UeServerRegister.$Properties} message P_UeServerRegister message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_UeServerRegister.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.ue_id != null && $Object.hasOwnProperty.call(message, "ue_id"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.ue_id);
        if (message.ip != null && $Object.hasOwnProperty.call(message, "ip"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.ip);
        if (message.port != null && $Object.hasOwnProperty.call(message, "port"))
            writer.uint32(/* id 3, wireType 0 =*/24).int32(message.port);
        if (message.weight != null && $Object.hasOwnProperty.call(message, "weight"))
            writer.uint32(/* id 4, wireType 0 =*/32).int32(message.weight);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_UeServerRegister message from the specified reader or buffer.
     * @function decode
     * @memberof P_UeServerRegister
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_UeServerRegister & P_UeServerRegister.$Shape} P_UeServerRegister
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_UeServerRegister.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_UeServerRegister();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.ue_id = reader.int32();
                    message._ue_id = "ue_id";
                    continue;
                }
            case 2: {
                    if (wireType !== 2)
                        break;
                    message.ip = reader.stringVerify();
                    message._ip = "ip";
                    continue;
                }
            case 3: {
                    if (wireType !== 0)
                        break;
                    message.port = reader.int32();
                    message._port = "port";
                    continue;
                }
            case 4: {
                    if (wireType !== 0)
                        break;
                    message.weight = reader.int32();
                    message._weight = "weight";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_UeServerRegister;
})();

export const P_UeServerHeartbeat = $root.P_UeServerHeartbeat = (() => {

    /**
     * Properties of a P_UeServerHeartbeat.
     * @typedef {Object} P_UeServerHeartbeat.$Properties
     * @property {number|null} [ue_id] P_UeServerHeartbeat ue_id
     * @property {number|null} [player_count] P_UeServerHeartbeat player_count
     * @property {number|null} [cpu_usage] P_UeServerHeartbeat cpu_usage
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_UeServerHeartbeat.
     * @exports IP_UeServerHeartbeat
     * @interface IP_UeServerHeartbeat
     * @augments P_UeServerHeartbeat.$Properties
     * @deprecated Use P_UeServerHeartbeat.$Properties instead.
     */

    /**
     * Shape of a P_UeServerHeartbeat.
     * @typedef {P_UeServerHeartbeat.$Properties} P_UeServerHeartbeat.$Shape
     */

    /**
     * Constructs a new P_UeServerHeartbeat.
     * @exports P_UeServerHeartbeat
     * @classdesc Represents a P_UeServerHeartbeat.
     * @constructor
     * @param {P_UeServerHeartbeat.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_UeServerHeartbeat = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_UeServerHeartbeat ue_id.
     * @member {number|null|undefined} ue_id
     * @memberof P_UeServerHeartbeat
     * @instance
     */
    P_UeServerHeartbeat.prototype.ue_id = null;

    /**
     * P_UeServerHeartbeat player_count.
     * @member {number|null|undefined} player_count
     * @memberof P_UeServerHeartbeat
     * @instance
     */
    P_UeServerHeartbeat.prototype.player_count = null;

    /**
     * P_UeServerHeartbeat cpu_usage.
     * @member {number|null|undefined} cpu_usage
     * @memberof P_UeServerHeartbeat
     * @instance
     */
    P_UeServerHeartbeat.prototype.cpu_usage = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_UeServerHeartbeat.prototype, "_ue_id", {
        get: $util.oneOfGetter($oneOfFields = ["ue_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_UeServerHeartbeat.prototype, "_player_count", {
        get: $util.oneOfGetter($oneOfFields = ["player_count"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_UeServerHeartbeat.prototype, "_cpu_usage", {
        get: $util.oneOfGetter($oneOfFields = ["cpu_usage"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_UeServerHeartbeat instance using the specified properties.
     * @function create
     * @memberof P_UeServerHeartbeat
     * @static
     * @param {P_UeServerHeartbeat.$Properties=} [properties] Properties to set
     * @returns {P_UeServerHeartbeat} P_UeServerHeartbeat instance
     * @type {{
     *   (properties: P_UeServerHeartbeat.$Shape): P_UeServerHeartbeat & P_UeServerHeartbeat.$Shape;
     *   (properties?: P_UeServerHeartbeat.$Properties): P_UeServerHeartbeat;
     * }}
     */
    P_UeServerHeartbeat.create = function(properties) {
        return new P_UeServerHeartbeat(properties);
    };

    /**
     * Encodes the specified P_UeServerHeartbeat message. Does not implicitly {@link P_UeServerHeartbeat.verify|verify} messages.
     * @function encode
     * @memberof P_UeServerHeartbeat
     * @static
     * @param {P_UeServerHeartbeat.$Properties} message P_UeServerHeartbeat message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_UeServerHeartbeat.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.ue_id != null && $Object.hasOwnProperty.call(message, "ue_id"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.ue_id);
        if (message.player_count != null && $Object.hasOwnProperty.call(message, "player_count"))
            writer.uint32(/* id 2, wireType 0 =*/16).int32(message.player_count);
        if (message.cpu_usage != null && $Object.hasOwnProperty.call(message, "cpu_usage"))
            writer.uint32(/* id 3, wireType 1 =*/25).double(message.cpu_usage);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_UeServerHeartbeat message from the specified reader or buffer.
     * @function decode
     * @memberof P_UeServerHeartbeat
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_UeServerHeartbeat & P_UeServerHeartbeat.$Shape} P_UeServerHeartbeat
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_UeServerHeartbeat.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_UeServerHeartbeat();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.ue_id = reader.int32();
                    message._ue_id = "ue_id";
                    continue;
                }
            case 2: {
                    if (wireType !== 0)
                        break;
                    message.player_count = reader.int32();
                    message._player_count = "player_count";
                    continue;
                }
            case 3: {
                    if (wireType !== 1)
                        break;
                    message.cpu_usage = reader.double();
                    message._cpu_usage = "cpu_usage";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_UeServerHeartbeat;
})();

export const P_UeServerCommand = $root.P_UeServerCommand = (() => {

    /**
     * Properties of a P_UeServerCommand.
     * @typedef {Object} P_UeServerCommand.$Properties
     * @property {number|null} [ue_id] P_UeServerCommand ue_id
     * @property {string|null} [command] P_UeServerCommand command
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_UeServerCommand.
     * @exports IP_UeServerCommand
     * @interface IP_UeServerCommand
     * @augments P_UeServerCommand.$Properties
     * @deprecated Use P_UeServerCommand.$Properties instead.
     */

    /**
     * Shape of a P_UeServerCommand.
     * @typedef {P_UeServerCommand.$Properties} P_UeServerCommand.$Shape
     */

    /**
     * Constructs a new P_UeServerCommand.
     * @exports P_UeServerCommand
     * @classdesc Represents a P_UeServerCommand.
     * @constructor
     * @param {P_UeServerCommand.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_UeServerCommand = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_UeServerCommand ue_id.
     * @member {number|null|undefined} ue_id
     * @memberof P_UeServerCommand
     * @instance
     */
    P_UeServerCommand.prototype.ue_id = null;

    /**
     * P_UeServerCommand command.
     * @member {string|null|undefined} command
     * @memberof P_UeServerCommand
     * @instance
     */
    P_UeServerCommand.prototype.command = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_UeServerCommand.prototype, "_ue_id", {
        get: $util.oneOfGetter($oneOfFields = ["ue_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_UeServerCommand.prototype, "_command", {
        get: $util.oneOfGetter($oneOfFields = ["command"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_UeServerCommand instance using the specified properties.
     * @function create
     * @memberof P_UeServerCommand
     * @static
     * @param {P_UeServerCommand.$Properties=} [properties] Properties to set
     * @returns {P_UeServerCommand} P_UeServerCommand instance
     * @type {{
     *   (properties: P_UeServerCommand.$Shape): P_UeServerCommand & P_UeServerCommand.$Shape;
     *   (properties?: P_UeServerCommand.$Properties): P_UeServerCommand;
     * }}
     */
    P_UeServerCommand.create = function(properties) {
        return new P_UeServerCommand(properties);
    };

    /**
     * Encodes the specified P_UeServerCommand message. Does not implicitly {@link P_UeServerCommand.verify|verify} messages.
     * @function encode
     * @memberof P_UeServerCommand
     * @static
     * @param {P_UeServerCommand.$Properties} message P_UeServerCommand message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_UeServerCommand.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.ue_id != null && $Object.hasOwnProperty.call(message, "ue_id"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.ue_id);
        if (message.command != null && $Object.hasOwnProperty.call(message, "command"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.command);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_UeServerCommand message from the specified reader or buffer.
     * @function decode
     * @memberof P_UeServerCommand
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_UeServerCommand & P_UeServerCommand.$Shape} P_UeServerCommand
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_UeServerCommand.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_UeServerCommand();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.ue_id = reader.int32();
                    message._ue_id = "ue_id";
                    continue;
                }
            case 2: {
                    if (wireType !== 2)
                        break;
                    message.command = reader.stringVerify();
                    message._command = "command";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_UeServerCommand;
})();

export const P_UeServerStatus = $root.P_UeServerStatus = (() => {

    /**
     * Properties of a P_UeServerStatus.
     * @typedef {Object} P_UeServerStatus.$Properties
     * @property {number|null} [ue_id] P_UeServerStatus ue_id
     * @property {boolean|null} [alive] P_UeServerStatus alive
     * @property {number|null} [player_count] P_UeServerStatus player_count
     * @property {number|null} [cpu_usage] P_UeServerStatus cpu_usage
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_UeServerStatus.
     * @exports IP_UeServerStatus
     * @interface IP_UeServerStatus
     * @augments P_UeServerStatus.$Properties
     * @deprecated Use P_UeServerStatus.$Properties instead.
     */

    /**
     * Shape of a P_UeServerStatus.
     * @typedef {P_UeServerStatus.$Properties} P_UeServerStatus.$Shape
     */

    /**
     * Constructs a new P_UeServerStatus.
     * @exports P_UeServerStatus
     * @classdesc Represents a P_UeServerStatus.
     * @constructor
     * @param {P_UeServerStatus.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_UeServerStatus = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_UeServerStatus ue_id.
     * @member {number|null|undefined} ue_id
     * @memberof P_UeServerStatus
     * @instance
     */
    P_UeServerStatus.prototype.ue_id = null;

    /**
     * P_UeServerStatus alive.
     * @member {boolean|null|undefined} alive
     * @memberof P_UeServerStatus
     * @instance
     */
    P_UeServerStatus.prototype.alive = null;

    /**
     * P_UeServerStatus player_count.
     * @member {number|null|undefined} player_count
     * @memberof P_UeServerStatus
     * @instance
     */
    P_UeServerStatus.prototype.player_count = null;

    /**
     * P_UeServerStatus cpu_usage.
     * @member {number|null|undefined} cpu_usage
     * @memberof P_UeServerStatus
     * @instance
     */
    P_UeServerStatus.prototype.cpu_usage = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_UeServerStatus.prototype, "_ue_id", {
        get: $util.oneOfGetter($oneOfFields = ["ue_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_UeServerStatus.prototype, "_alive", {
        get: $util.oneOfGetter($oneOfFields = ["alive"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_UeServerStatus.prototype, "_player_count", {
        get: $util.oneOfGetter($oneOfFields = ["player_count"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_UeServerStatus.prototype, "_cpu_usage", {
        get: $util.oneOfGetter($oneOfFields = ["cpu_usage"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_UeServerStatus instance using the specified properties.
     * @function create
     * @memberof P_UeServerStatus
     * @static
     * @param {P_UeServerStatus.$Properties=} [properties] Properties to set
     * @returns {P_UeServerStatus} P_UeServerStatus instance
     * @type {{
     *   (properties: P_UeServerStatus.$Shape): P_UeServerStatus & P_UeServerStatus.$Shape;
     *   (properties?: P_UeServerStatus.$Properties): P_UeServerStatus;
     * }}
     */
    P_UeServerStatus.create = function(properties) {
        return new P_UeServerStatus(properties);
    };

    /**
     * Encodes the specified P_UeServerStatus message. Does not implicitly {@link P_UeServerStatus.verify|verify} messages.
     * @function encode
     * @memberof P_UeServerStatus
     * @static
     * @param {P_UeServerStatus.$Properties} message P_UeServerStatus message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_UeServerStatus.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.ue_id != null && $Object.hasOwnProperty.call(message, "ue_id"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.ue_id);
        if (message.alive != null && $Object.hasOwnProperty.call(message, "alive"))
            writer.uint32(/* id 2, wireType 0 =*/16).bool(message.alive);
        if (message.player_count != null && $Object.hasOwnProperty.call(message, "player_count"))
            writer.uint32(/* id 3, wireType 0 =*/24).int32(message.player_count);
        if (message.cpu_usage != null && $Object.hasOwnProperty.call(message, "cpu_usage"))
            writer.uint32(/* id 4, wireType 1 =*/33).double(message.cpu_usage);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_UeServerStatus message from the specified reader or buffer.
     * @function decode
     * @memberof P_UeServerStatus
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_UeServerStatus & P_UeServerStatus.$Shape} P_UeServerStatus
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_UeServerStatus.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_UeServerStatus();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.ue_id = reader.int32();
                    message._ue_id = "ue_id";
                    continue;
                }
            case 2: {
                    if (wireType !== 0)
                        break;
                    message.alive = reader.bool();
                    message._alive = "alive";
                    continue;
                }
            case 3: {
                    if (wireType !== 0)
                        break;
                    message.player_count = reader.int32();
                    message._player_count = "player_count";
                    continue;
                }
            case 4: {
                    if (wireType !== 1)
                        break;
                    message.cpu_usage = reader.double();
                    message._cpu_usage = "cpu_usage";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_UeServerStatus;
})();

export const P_UeServerRegisterTokenAndRoleData = $root.P_UeServerRegisterTokenAndRoleData = (() => {

    /**
     * Properties of a P_UeServerRegisterTokenAndRoleData.
     * @typedef {Object} P_UeServerRegisterTokenAndRoleData.$Properties
     * @property {number|null} [ue_id] P_UeServerRegisterTokenAndRoleData ue_id
     * @property {PB_RoleData.$Properties|null} [role_data] P_UeServerRegisterTokenAndRoleData role_data
     * @property {string|null} [token] P_UeServerRegisterTokenAndRoleData token
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_UeServerRegisterTokenAndRoleData.
     * @exports IP_UeServerRegisterTokenAndRoleData
     * @interface IP_UeServerRegisterTokenAndRoleData
     * @augments P_UeServerRegisterTokenAndRoleData.$Properties
     * @deprecated Use P_UeServerRegisterTokenAndRoleData.$Properties instead.
     */

    /**
     * Shape of a P_UeServerRegisterTokenAndRoleData.
     * @typedef {P_UeServerRegisterTokenAndRoleData.$Properties} P_UeServerRegisterTokenAndRoleData.$Shape
     */

    /**
     * Constructs a new P_UeServerRegisterTokenAndRoleData.
     * @exports P_UeServerRegisterTokenAndRoleData
     * @classdesc Represents a P_UeServerRegisterTokenAndRoleData.
     * @constructor
     * @param {P_UeServerRegisterTokenAndRoleData.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_UeServerRegisterTokenAndRoleData = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_UeServerRegisterTokenAndRoleData ue_id.
     * @member {number|null|undefined} ue_id
     * @memberof P_UeServerRegisterTokenAndRoleData
     * @instance
     */
    P_UeServerRegisterTokenAndRoleData.prototype.ue_id = null;

    /**
     * P_UeServerRegisterTokenAndRoleData role_data.
     * @member {PB_RoleData.$Properties|null|undefined} role_data
     * @memberof P_UeServerRegisterTokenAndRoleData
     * @instance
     */
    P_UeServerRegisterTokenAndRoleData.prototype.role_data = null;

    /**
     * P_UeServerRegisterTokenAndRoleData token.
     * @member {string|null|undefined} token
     * @memberof P_UeServerRegisterTokenAndRoleData
     * @instance
     */
    P_UeServerRegisterTokenAndRoleData.prototype.token = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_UeServerRegisterTokenAndRoleData.prototype, "_ue_id", {
        get: $util.oneOfGetter($oneOfFields = ["ue_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_UeServerRegisterTokenAndRoleData.prototype, "_role_data", {
        get: $util.oneOfGetter($oneOfFields = ["role_data"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_UeServerRegisterTokenAndRoleData.prototype, "_token", {
        get: $util.oneOfGetter($oneOfFields = ["token"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_UeServerRegisterTokenAndRoleData instance using the specified properties.
     * @function create
     * @memberof P_UeServerRegisterTokenAndRoleData
     * @static
     * @param {P_UeServerRegisterTokenAndRoleData.$Properties=} [properties] Properties to set
     * @returns {P_UeServerRegisterTokenAndRoleData} P_UeServerRegisterTokenAndRoleData instance
     * @type {{
     *   (properties: P_UeServerRegisterTokenAndRoleData.$Shape): P_UeServerRegisterTokenAndRoleData & P_UeServerRegisterTokenAndRoleData.$Shape;
     *   (properties?: P_UeServerRegisterTokenAndRoleData.$Properties): P_UeServerRegisterTokenAndRoleData;
     * }}
     */
    P_UeServerRegisterTokenAndRoleData.create = function(properties) {
        return new P_UeServerRegisterTokenAndRoleData(properties);
    };

    /**
     * Encodes the specified P_UeServerRegisterTokenAndRoleData message. Does not implicitly {@link P_UeServerRegisterTokenAndRoleData.verify|verify} messages.
     * @function encode
     * @memberof P_UeServerRegisterTokenAndRoleData
     * @static
     * @param {P_UeServerRegisterTokenAndRoleData.$Properties} message P_UeServerRegisterTokenAndRoleData message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_UeServerRegisterTokenAndRoleData.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.ue_id != null && $Object.hasOwnProperty.call(message, "ue_id"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.ue_id);
        if (message.role_data != null && $Object.hasOwnProperty.call(message, "role_data"))
            $root.PB_RoleData.encode(message.role_data, writer.uint32(/* id 2, wireType 2 =*/18).fork(), _depth + 1).ldelim();
        if (message.token != null && $Object.hasOwnProperty.call(message, "token"))
            writer.uint32(/* id 3, wireType 2 =*/26).string(message.token);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_UeServerRegisterTokenAndRoleData message from the specified reader or buffer.
     * @function decode
     * @memberof P_UeServerRegisterTokenAndRoleData
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_UeServerRegisterTokenAndRoleData & P_UeServerRegisterTokenAndRoleData.$Shape} P_UeServerRegisterTokenAndRoleData
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_UeServerRegisterTokenAndRoleData.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_UeServerRegisterTokenAndRoleData();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.ue_id = reader.int32();
                    message._ue_id = "ue_id";
                    continue;
                }
            case 2: {
                    if (wireType !== 2)
                        break;
                    message.role_data = $root.PB_RoleData.decode(reader, reader.uint32(), $undefined, _depth + 1, message.role_data);
                    message._role_data = "role_data";
                    continue;
                }
            case 3: {
                    if (wireType !== 2)
                        break;
                    message.token = reader.stringVerify();
                    message._token = "token";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_UeServerRegisterTokenAndRoleData;
})();

export const P_UeServerSaveRoleData = $root.P_UeServerSaveRoleData = (() => {

    /**
     * Properties of a P_UeServerSaveRoleData.
     * @typedef {Object} P_UeServerSaveRoleData.$Properties
     * @property {PB_RoleData.$Properties|null} [role_data] P_UeServerSaveRoleData role_data
     * @property {string|null} [token] P_UeServerSaveRoleData token
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_UeServerSaveRoleData.
     * @exports IP_UeServerSaveRoleData
     * @interface IP_UeServerSaveRoleData
     * @augments P_UeServerSaveRoleData.$Properties
     * @deprecated Use P_UeServerSaveRoleData.$Properties instead.
     */

    /**
     * Shape of a P_UeServerSaveRoleData.
     * @typedef {P_UeServerSaveRoleData.$Properties} P_UeServerSaveRoleData.$Shape
     */

    /**
     * Constructs a new P_UeServerSaveRoleData.
     * @exports P_UeServerSaveRoleData
     * @classdesc Represents a P_UeServerSaveRoleData.
     * @constructor
     * @param {P_UeServerSaveRoleData.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_UeServerSaveRoleData = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_UeServerSaveRoleData role_data.
     * @member {PB_RoleData.$Properties|null|undefined} role_data
     * @memberof P_UeServerSaveRoleData
     * @instance
     */
    P_UeServerSaveRoleData.prototype.role_data = null;

    /**
     * P_UeServerSaveRoleData token.
     * @member {string|null|undefined} token
     * @memberof P_UeServerSaveRoleData
     * @instance
     */
    P_UeServerSaveRoleData.prototype.token = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_UeServerSaveRoleData.prototype, "_role_data", {
        get: $util.oneOfGetter($oneOfFields = ["role_data"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_UeServerSaveRoleData.prototype, "_token", {
        get: $util.oneOfGetter($oneOfFields = ["token"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_UeServerSaveRoleData instance using the specified properties.
     * @function create
     * @memberof P_UeServerSaveRoleData
     * @static
     * @param {P_UeServerSaveRoleData.$Properties=} [properties] Properties to set
     * @returns {P_UeServerSaveRoleData} P_UeServerSaveRoleData instance
     * @type {{
     *   (properties: P_UeServerSaveRoleData.$Shape): P_UeServerSaveRoleData & P_UeServerSaveRoleData.$Shape;
     *   (properties?: P_UeServerSaveRoleData.$Properties): P_UeServerSaveRoleData;
     * }}
     */
    P_UeServerSaveRoleData.create = function(properties) {
        return new P_UeServerSaveRoleData(properties);
    };

    /**
     * Encodes the specified P_UeServerSaveRoleData message. Does not implicitly {@link P_UeServerSaveRoleData.verify|verify} messages.
     * @function encode
     * @memberof P_UeServerSaveRoleData
     * @static
     * @param {P_UeServerSaveRoleData.$Properties} message P_UeServerSaveRoleData message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_UeServerSaveRoleData.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.role_data != null && $Object.hasOwnProperty.call(message, "role_data"))
            $root.PB_RoleData.encode(message.role_data, writer.uint32(/* id 1, wireType 2 =*/10).fork(), _depth + 1).ldelim();
        if (message.token != null && $Object.hasOwnProperty.call(message, "token"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.token);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_UeServerSaveRoleData message from the specified reader or buffer.
     * @function decode
     * @memberof P_UeServerSaveRoleData
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_UeServerSaveRoleData & P_UeServerSaveRoleData.$Shape} P_UeServerSaveRoleData
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_UeServerSaveRoleData.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_UeServerSaveRoleData();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 2)
                        break;
                    message.role_data = $root.PB_RoleData.decode(reader, reader.uint32(), $undefined, _depth + 1, message.role_data);
                    message._role_data = "role_data";
                    continue;
                }
            case 2: {
                    if (wireType !== 2)
                        break;
                    message.token = reader.stringVerify();
                    message._token = "token";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_UeServerSaveRoleData;
})();

export const P_UeServerKickOutRole = $root.P_UeServerKickOutRole = (() => {

    /**
     * Properties of a P_UeServerKickOutRole.
     * @typedef {Object} P_UeServerKickOutRole.$Properties
     * @property {number|null} [uid] P_UeServerKickOutRole uid
     * @property {string|null} [token] P_UeServerKickOutRole token
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_UeServerKickOutRole.
     * @exports IP_UeServerKickOutRole
     * @interface IP_UeServerKickOutRole
     * @augments P_UeServerKickOutRole.$Properties
     * @deprecated Use P_UeServerKickOutRole.$Properties instead.
     */

    /**
     * Shape of a P_UeServerKickOutRole.
     * @typedef {P_UeServerKickOutRole.$Properties} P_UeServerKickOutRole.$Shape
     */

    /**
     * Constructs a new P_UeServerKickOutRole.
     * @exports P_UeServerKickOutRole
     * @classdesc Represents a P_UeServerKickOutRole.
     * @constructor
     * @param {P_UeServerKickOutRole.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_UeServerKickOutRole = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_UeServerKickOutRole uid.
     * @member {number|null|undefined} uid
     * @memberof P_UeServerKickOutRole
     * @instance
     */
    P_UeServerKickOutRole.prototype.uid = null;

    /**
     * P_UeServerKickOutRole token.
     * @member {string|null|undefined} token
     * @memberof P_UeServerKickOutRole
     * @instance
     */
    P_UeServerKickOutRole.prototype.token = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_UeServerKickOutRole.prototype, "_uid", {
        get: $util.oneOfGetter($oneOfFields = ["uid"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_UeServerKickOutRole.prototype, "_token", {
        get: $util.oneOfGetter($oneOfFields = ["token"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_UeServerKickOutRole instance using the specified properties.
     * @function create
     * @memberof P_UeServerKickOutRole
     * @static
     * @param {P_UeServerKickOutRole.$Properties=} [properties] Properties to set
     * @returns {P_UeServerKickOutRole} P_UeServerKickOutRole instance
     * @type {{
     *   (properties: P_UeServerKickOutRole.$Shape): P_UeServerKickOutRole & P_UeServerKickOutRole.$Shape;
     *   (properties?: P_UeServerKickOutRole.$Properties): P_UeServerKickOutRole;
     * }}
     */
    P_UeServerKickOutRole.create = function(properties) {
        return new P_UeServerKickOutRole(properties);
    };

    /**
     * Encodes the specified P_UeServerKickOutRole message. Does not implicitly {@link P_UeServerKickOutRole.verify|verify} messages.
     * @function encode
     * @memberof P_UeServerKickOutRole
     * @static
     * @param {P_UeServerKickOutRole.$Properties} message P_UeServerKickOutRole message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_UeServerKickOutRole.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.uid != null && $Object.hasOwnProperty.call(message, "uid"))
            writer.uint32(/* id 1, wireType 0 =*/8).int64(message.uid);
        if (message.token != null && $Object.hasOwnProperty.call(message, "token"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.token);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_UeServerKickOutRole message from the specified reader or buffer.
     * @function decode
     * @memberof P_UeServerKickOutRole
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_UeServerKickOutRole & P_UeServerKickOutRole.$Shape} P_UeServerKickOutRole
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_UeServerKickOutRole.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_UeServerKickOutRole();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.uid = reader.int64();
                    message._uid = "uid";
                    continue;
                }
            case 2: {
                    if (wireType !== 2)
                        break;
                    message.token = reader.stringVerify();
                    message._token = "token";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_UeServerKickOutRole;
})();

export const P_LoginReq_CS = $root.P_LoginReq_CS = (() => {

    /**
     * Properties of a P_LoginReq_CS.
     * @typedef {Object} P_LoginReq_CS.$Properties
     * @property {string|null} [login_user_name] P_LoginReq_CS login_user_name
     * @property {string|null} [token] P_LoginReq_CS token
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_LoginReq_CS.
     * @exports IP_LoginReq_CS
     * @interface IP_LoginReq_CS
     * @augments P_LoginReq_CS.$Properties
     * @deprecated Use P_LoginReq_CS.$Properties instead.
     */

    /**
     * Shape of a P_LoginReq_CS.
     * @typedef {P_LoginReq_CS.$Properties} P_LoginReq_CS.$Shape
     */

    /**
     * Constructs a new P_LoginReq_CS.
     * @exports P_LoginReq_CS
     * @classdesc Represents a P_LoginReq_CS.
     * @constructor
     * @param {P_LoginReq_CS.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_LoginReq_CS = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_LoginReq_CS login_user_name.
     * @member {string|null|undefined} login_user_name
     * @memberof P_LoginReq_CS
     * @instance
     */
    P_LoginReq_CS.prototype.login_user_name = null;

    /**
     * P_LoginReq_CS token.
     * @member {string|null|undefined} token
     * @memberof P_LoginReq_CS
     * @instance
     */
    P_LoginReq_CS.prototype.token = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_LoginReq_CS.prototype, "_login_user_name", {
        get: $util.oneOfGetter($oneOfFields = ["login_user_name"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_LoginReq_CS.prototype, "_token", {
        get: $util.oneOfGetter($oneOfFields = ["token"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_LoginReq_CS instance using the specified properties.
     * @function create
     * @memberof P_LoginReq_CS
     * @static
     * @param {P_LoginReq_CS.$Properties=} [properties] Properties to set
     * @returns {P_LoginReq_CS} P_LoginReq_CS instance
     * @type {{
     *   (properties: P_LoginReq_CS.$Shape): P_LoginReq_CS & P_LoginReq_CS.$Shape;
     *   (properties?: P_LoginReq_CS.$Properties): P_LoginReq_CS;
     * }}
     */
    P_LoginReq_CS.create = function(properties) {
        return new P_LoginReq_CS(properties);
    };

    /**
     * Encodes the specified P_LoginReq_CS message. Does not implicitly {@link P_LoginReq_CS.verify|verify} messages.
     * @function encode
     * @memberof P_LoginReq_CS
     * @static
     * @param {P_LoginReq_CS.$Properties} message P_LoginReq_CS message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_LoginReq_CS.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.login_user_name != null && $Object.hasOwnProperty.call(message, "login_user_name"))
            writer.uint32(/* id 1, wireType 2 =*/10).string(message.login_user_name);
        if (message.token != null && $Object.hasOwnProperty.call(message, "token"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.token);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_LoginReq_CS message from the specified reader or buffer.
     * @function decode
     * @memberof P_LoginReq_CS
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_LoginReq_CS & P_LoginReq_CS.$Shape} P_LoginReq_CS
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_LoginReq_CS.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_LoginReq_CS();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 2)
                        break;
                    message.login_user_name = reader.stringVerify();
                    message._login_user_name = "login_user_name";
                    continue;
                }
            case 2: {
                    if (wireType !== 2)
                        break;
                    message.token = reader.stringVerify();
                    message._token = "token";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_LoginReq_CS;
})();

export const P_LoginReq_SC = $root.P_LoginReq_SC = (() => {

    /**
     * Properties of a P_LoginReq_SC.
     * @typedef {Object} P_LoginReq_SC.$Properties
     * @property {string|null} [error_message] P_LoginReq_SC error_message
     * @property {string|null} [token] P_LoginReq_SC token
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_LoginReq_SC.
     * @exports IP_LoginReq_SC
     * @interface IP_LoginReq_SC
     * @augments P_LoginReq_SC.$Properties
     * @deprecated Use P_LoginReq_SC.$Properties instead.
     */

    /**
     * Shape of a P_LoginReq_SC.
     * @typedef {P_LoginReq_SC.$Properties} P_LoginReq_SC.$Shape
     */

    /**
     * Constructs a new P_LoginReq_SC.
     * @exports P_LoginReq_SC
     * @classdesc Represents a P_LoginReq_SC.
     * @constructor
     * @param {P_LoginReq_SC.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_LoginReq_SC = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_LoginReq_SC error_message.
     * @member {string|null|undefined} error_message
     * @memberof P_LoginReq_SC
     * @instance
     */
    P_LoginReq_SC.prototype.error_message = null;

    /**
     * P_LoginReq_SC token.
     * @member {string|null|undefined} token
     * @memberof P_LoginReq_SC
     * @instance
     */
    P_LoginReq_SC.prototype.token = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_LoginReq_SC.prototype, "_error_message", {
        get: $util.oneOfGetter($oneOfFields = ["error_message"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_LoginReq_SC.prototype, "_token", {
        get: $util.oneOfGetter($oneOfFields = ["token"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_LoginReq_SC instance using the specified properties.
     * @function create
     * @memberof P_LoginReq_SC
     * @static
     * @param {P_LoginReq_SC.$Properties=} [properties] Properties to set
     * @returns {P_LoginReq_SC} P_LoginReq_SC instance
     * @type {{
     *   (properties: P_LoginReq_SC.$Shape): P_LoginReq_SC & P_LoginReq_SC.$Shape;
     *   (properties?: P_LoginReq_SC.$Properties): P_LoginReq_SC;
     * }}
     */
    P_LoginReq_SC.create = function(properties) {
        return new P_LoginReq_SC(properties);
    };

    /**
     * Encodes the specified P_LoginReq_SC message. Does not implicitly {@link P_LoginReq_SC.verify|verify} messages.
     * @function encode
     * @memberof P_LoginReq_SC
     * @static
     * @param {P_LoginReq_SC.$Properties} message P_LoginReq_SC message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_LoginReq_SC.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.error_message != null && $Object.hasOwnProperty.call(message, "error_message"))
            writer.uint32(/* id 1, wireType 2 =*/10).string(message.error_message);
        if (message.token != null && $Object.hasOwnProperty.call(message, "token"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.token);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_LoginReq_SC message from the specified reader or buffer.
     * @function decode
     * @memberof P_LoginReq_SC
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_LoginReq_SC & P_LoginReq_SC.$Shape} P_LoginReq_SC
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_LoginReq_SC.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_LoginReq_SC();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 2)
                        break;
                    message.error_message = reader.stringVerify();
                    message._error_message = "error_message";
                    continue;
                }
            case 2: {
                    if (wireType !== 2)
                        break;
                    message.token = reader.stringVerify();
                    message._token = "token";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_LoginReq_SC;
})();

export const P_UserHeartbeat = $root.P_UserHeartbeat = (() => {

    /**
     * Properties of a P_UserHeartbeat.
     * @typedef {Object} P_UserHeartbeat.$Properties
     * @property {number|null} [time] P_UserHeartbeat time
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_UserHeartbeat.
     * @exports IP_UserHeartbeat
     * @interface IP_UserHeartbeat
     * @augments P_UserHeartbeat.$Properties
     * @deprecated Use P_UserHeartbeat.$Properties instead.
     */

    /**
     * Shape of a P_UserHeartbeat.
     * @typedef {P_UserHeartbeat.$Properties} P_UserHeartbeat.$Shape
     */

    /**
     * Constructs a new P_UserHeartbeat.
     * @exports P_UserHeartbeat
     * @classdesc Represents a P_UserHeartbeat.
     * @constructor
     * @param {P_UserHeartbeat.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_UserHeartbeat = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_UserHeartbeat time.
     * @member {number|null|undefined} time
     * @memberof P_UserHeartbeat
     * @instance
     */
    P_UserHeartbeat.prototype.time = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_UserHeartbeat.prototype, "_time", {
        get: $util.oneOfGetter($oneOfFields = ["time"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_UserHeartbeat instance using the specified properties.
     * @function create
     * @memberof P_UserHeartbeat
     * @static
     * @param {P_UserHeartbeat.$Properties=} [properties] Properties to set
     * @returns {P_UserHeartbeat} P_UserHeartbeat instance
     * @type {{
     *   (properties: P_UserHeartbeat.$Shape): P_UserHeartbeat & P_UserHeartbeat.$Shape;
     *   (properties?: P_UserHeartbeat.$Properties): P_UserHeartbeat;
     * }}
     */
    P_UserHeartbeat.create = function(properties) {
        return new P_UserHeartbeat(properties);
    };

    /**
     * Encodes the specified P_UserHeartbeat message. Does not implicitly {@link P_UserHeartbeat.verify|verify} messages.
     * @function encode
     * @memberof P_UserHeartbeat
     * @static
     * @param {P_UserHeartbeat.$Properties} message P_UserHeartbeat message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_UserHeartbeat.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.time != null && $Object.hasOwnProperty.call(message, "time"))
            writer.uint32(/* id 1, wireType 0 =*/8).int64(message.time);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_UserHeartbeat message from the specified reader or buffer.
     * @function decode
     * @memberof P_UserHeartbeat
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_UserHeartbeat & P_UserHeartbeat.$Shape} P_UserHeartbeat
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_UserHeartbeat.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_UserHeartbeat();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.time = reader.int64();
                    message._time = "time";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_UserHeartbeat;
})();

export const P_Chat_CS = $root.P_Chat_CS = (() => {

    /**
     * Properties of a P_Chat_CS.
     * @typedef {Object} P_Chat_CS.$Properties
     * @property {number|null} [req_type] P_Chat_CS req_type
     * @property {number|null} [type] P_Chat_CS type
     * @property {string|null} [chat_msg] P_Chat_CS chat_msg
     * @property {number|null} [begin_id] P_Chat_CS begin_id
     * @property {number|null} [get_count] P_Chat_CS get_count
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_Chat_CS.
     * @exports IP_Chat_CS
     * @interface IP_Chat_CS
     * @augments P_Chat_CS.$Properties
     * @deprecated Use P_Chat_CS.$Properties instead.
     */

    /**
     * Shape of a P_Chat_CS.
     * @typedef {P_Chat_CS.$Properties} P_Chat_CS.$Shape
     */

    /**
     * Constructs a new P_Chat_CS.
     * @exports P_Chat_CS
     * @classdesc Represents a P_Chat_CS.
     * @constructor
     * @param {P_Chat_CS.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_Chat_CS = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_Chat_CS req_type.
     * @member {number|null|undefined} req_type
     * @memberof P_Chat_CS
     * @instance
     */
    P_Chat_CS.prototype.req_type = null;

    /**
     * P_Chat_CS type.
     * @member {number|null|undefined} type
     * @memberof P_Chat_CS
     * @instance
     */
    P_Chat_CS.prototype.type = null;

    /**
     * P_Chat_CS chat_msg.
     * @member {string|null|undefined} chat_msg
     * @memberof P_Chat_CS
     * @instance
     */
    P_Chat_CS.prototype.chat_msg = null;

    /**
     * P_Chat_CS begin_id.
     * @member {number|null|undefined} begin_id
     * @memberof P_Chat_CS
     * @instance
     */
    P_Chat_CS.prototype.begin_id = null;

    /**
     * P_Chat_CS get_count.
     * @member {number|null|undefined} get_count
     * @memberof P_Chat_CS
     * @instance
     */
    P_Chat_CS.prototype.get_count = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_Chat_CS.prototype, "_req_type", {
        get: $util.oneOfGetter($oneOfFields = ["req_type"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_Chat_CS.prototype, "_type", {
        get: $util.oneOfGetter($oneOfFields = ["type"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_Chat_CS.prototype, "_chat_msg", {
        get: $util.oneOfGetter($oneOfFields = ["chat_msg"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_Chat_CS.prototype, "_begin_id", {
        get: $util.oneOfGetter($oneOfFields = ["begin_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_Chat_CS.prototype, "_get_count", {
        get: $util.oneOfGetter($oneOfFields = ["get_count"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_Chat_CS instance using the specified properties.
     * @function create
     * @memberof P_Chat_CS
     * @static
     * @param {P_Chat_CS.$Properties=} [properties] Properties to set
     * @returns {P_Chat_CS} P_Chat_CS instance
     * @type {{
     *   (properties: P_Chat_CS.$Shape): P_Chat_CS & P_Chat_CS.$Shape;
     *   (properties?: P_Chat_CS.$Properties): P_Chat_CS;
     * }}
     */
    P_Chat_CS.create = function(properties) {
        return new P_Chat_CS(properties);
    };

    /**
     * Encodes the specified P_Chat_CS message. Does not implicitly {@link P_Chat_CS.verify|verify} messages.
     * @function encode
     * @memberof P_Chat_CS
     * @static
     * @param {P_Chat_CS.$Properties} message P_Chat_CS message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_Chat_CS.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.req_type != null && $Object.hasOwnProperty.call(message, "req_type"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.req_type);
        if (message.type != null && $Object.hasOwnProperty.call(message, "type"))
            writer.uint32(/* id 2, wireType 0 =*/16).int32(message.type);
        if (message.chat_msg != null && $Object.hasOwnProperty.call(message, "chat_msg"))
            writer.uint32(/* id 3, wireType 2 =*/26).string(message.chat_msg);
        if (message.begin_id != null && $Object.hasOwnProperty.call(message, "begin_id"))
            writer.uint32(/* id 4, wireType 0 =*/32).uint64(message.begin_id);
        if (message.get_count != null && $Object.hasOwnProperty.call(message, "get_count"))
            writer.uint32(/* id 5, wireType 0 =*/40).uint64(message.get_count);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_Chat_CS message from the specified reader or buffer.
     * @function decode
     * @memberof P_Chat_CS
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_Chat_CS & P_Chat_CS.$Shape} P_Chat_CS
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_Chat_CS.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_Chat_CS();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.req_type = reader.int32();
                    message._req_type = "req_type";
                    continue;
                }
            case 2: {
                    if (wireType !== 0)
                        break;
                    message.type = reader.int32();
                    message._type = "type";
                    continue;
                }
            case 3: {
                    if (wireType !== 2)
                        break;
                    message.chat_msg = reader.stringVerify();
                    message._chat_msg = "chat_msg";
                    continue;
                }
            case 4: {
                    if (wireType !== 0)
                        break;
                    message.begin_id = reader.uint64();
                    message._begin_id = "begin_id";
                    continue;
                }
            case 5: {
                    if (wireType !== 0)
                        break;
                    message.get_count = reader.uint64();
                    message._get_count = "get_count";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_Chat_CS;
})();

export const P_Chat_SC = $root.P_Chat_SC = (() => {

    /**
     * Properties of a P_Chat_SC.
     * @typedef {Object} P_Chat_SC.$Properties
     * @property {number|null} [type] P_Chat_SC type
     * @property {number|null} [begin_id] P_Chat_SC begin_id
     * @property {number|null} [end_id] P_Chat_SC end_id
     * @property {Array.<PB_ChatData.$Properties>|null} [chat_msgs] P_Chat_SC chat_msgs
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_Chat_SC.
     * @exports IP_Chat_SC
     * @interface IP_Chat_SC
     * @augments P_Chat_SC.$Properties
     * @deprecated Use P_Chat_SC.$Properties instead.
     */

    /**
     * Shape of a P_Chat_SC.
     * @typedef {P_Chat_SC.$Properties} P_Chat_SC.$Shape
     */

    /**
     * Constructs a new P_Chat_SC.
     * @exports P_Chat_SC
     * @classdesc Represents a P_Chat_SC.
     * @constructor
     * @param {P_Chat_SC.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_Chat_SC = function (properties) {
        this.chat_msgs = [];
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_Chat_SC type.
     * @member {number|null|undefined} type
     * @memberof P_Chat_SC
     * @instance
     */
    P_Chat_SC.prototype.type = null;

    /**
     * P_Chat_SC begin_id.
     * @member {number|null|undefined} begin_id
     * @memberof P_Chat_SC
     * @instance
     */
    P_Chat_SC.prototype.begin_id = null;

    /**
     * P_Chat_SC end_id.
     * @member {number|null|undefined} end_id
     * @memberof P_Chat_SC
     * @instance
     */
    P_Chat_SC.prototype.end_id = null;

    /**
     * P_Chat_SC chat_msgs.
     * @member {Array.<PB_ChatData.$Properties>} chat_msgs
     * @memberof P_Chat_SC
     * @instance
     */
    P_Chat_SC.prototype.chat_msgs = $util.emptyArray;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_Chat_SC.prototype, "_type", {
        get: $util.oneOfGetter($oneOfFields = ["type"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_Chat_SC.prototype, "_begin_id", {
        get: $util.oneOfGetter($oneOfFields = ["begin_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_Chat_SC.prototype, "_end_id", {
        get: $util.oneOfGetter($oneOfFields = ["end_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_Chat_SC instance using the specified properties.
     * @function create
     * @memberof P_Chat_SC
     * @static
     * @param {P_Chat_SC.$Properties=} [properties] Properties to set
     * @returns {P_Chat_SC} P_Chat_SC instance
     * @type {{
     *   (properties: P_Chat_SC.$Shape): P_Chat_SC & P_Chat_SC.$Shape;
     *   (properties?: P_Chat_SC.$Properties): P_Chat_SC;
     * }}
     */
    P_Chat_SC.create = function(properties) {
        return new P_Chat_SC(properties);
    };

    /**
     * Encodes the specified P_Chat_SC message. Does not implicitly {@link P_Chat_SC.verify|verify} messages.
     * @function encode
     * @memberof P_Chat_SC
     * @static
     * @param {P_Chat_SC.$Properties} message P_Chat_SC message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_Chat_SC.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.type != null && $Object.hasOwnProperty.call(message, "type"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.type);
        if (message.begin_id != null && $Object.hasOwnProperty.call(message, "begin_id"))
            writer.uint32(/* id 2, wireType 0 =*/16).uint64(message.begin_id);
        if (message.end_id != null && $Object.hasOwnProperty.call(message, "end_id"))
            writer.uint32(/* id 3, wireType 0 =*/24).uint64(message.end_id);
        if (message.chat_msgs != null && message.chat_msgs.length)
            for (let i = 0; i < message.chat_msgs.length; ++i)
                $root.PB_ChatData.encode(message.chat_msgs[i], writer.uint32(/* id 4, wireType 2 =*/34).fork(), _depth + 1).ldelim();
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_Chat_SC message from the specified reader or buffer.
     * @function decode
     * @memberof P_Chat_SC
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_Chat_SC & P_Chat_SC.$Shape} P_Chat_SC
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_Chat_SC.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_Chat_SC();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.type = reader.int32();
                    message._type = "type";
                    continue;
                }
            case 2: {
                    if (wireType !== 0)
                        break;
                    message.begin_id = reader.uint64();
                    message._begin_id = "begin_id";
                    continue;
                }
            case 3: {
                    if (wireType !== 0)
                        break;
                    message.end_id = reader.uint64();
                    message._end_id = "end_id";
                    continue;
                }
            case 4: {
                    if (wireType !== 2)
                        break;
                    if (!(message.chat_msgs && message.chat_msgs.length))
                        message.chat_msgs = [];
                    message.chat_msgs.push($root.PB_ChatData.decode(reader, reader.uint32(), $undefined, _depth + 1));
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_Chat_SC;
})();

export const P_Rank_CS = $root.P_Rank_CS = (() => {

    /**
     * Properties of a P_Rank_CS.
     * @typedef {Object} P_Rank_CS.$Properties
     * @property {number|null} [rank_type] P_Rank_CS rank_type
     * @property {number|null} [rank_offset] P_Rank_CS rank_offset
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_Rank_CS.
     * @exports IP_Rank_CS
     * @interface IP_Rank_CS
     * @augments P_Rank_CS.$Properties
     * @deprecated Use P_Rank_CS.$Properties instead.
     */

    /**
     * Shape of a P_Rank_CS.
     * @typedef {P_Rank_CS.$Properties} P_Rank_CS.$Shape
     */

    /**
     * Constructs a new P_Rank_CS.
     * @exports P_Rank_CS
     * @classdesc Represents a P_Rank_CS.
     * @constructor
     * @param {P_Rank_CS.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_Rank_CS = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_Rank_CS rank_type.
     * @member {number|null|undefined} rank_type
     * @memberof P_Rank_CS
     * @instance
     */
    P_Rank_CS.prototype.rank_type = null;

    /**
     * P_Rank_CS rank_offset.
     * @member {number|null|undefined} rank_offset
     * @memberof P_Rank_CS
     * @instance
     */
    P_Rank_CS.prototype.rank_offset = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_Rank_CS.prototype, "_rank_type", {
        get: $util.oneOfGetter($oneOfFields = ["rank_type"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_Rank_CS.prototype, "_rank_offset", {
        get: $util.oneOfGetter($oneOfFields = ["rank_offset"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_Rank_CS instance using the specified properties.
     * @function create
     * @memberof P_Rank_CS
     * @static
     * @param {P_Rank_CS.$Properties=} [properties] Properties to set
     * @returns {P_Rank_CS} P_Rank_CS instance
     * @type {{
     *   (properties: P_Rank_CS.$Shape): P_Rank_CS & P_Rank_CS.$Shape;
     *   (properties?: P_Rank_CS.$Properties): P_Rank_CS;
     * }}
     */
    P_Rank_CS.create = function(properties) {
        return new P_Rank_CS(properties);
    };

    /**
     * Encodes the specified P_Rank_CS message. Does not implicitly {@link P_Rank_CS.verify|verify} messages.
     * @function encode
     * @memberof P_Rank_CS
     * @static
     * @param {P_Rank_CS.$Properties} message P_Rank_CS message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_Rank_CS.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.rank_type != null && $Object.hasOwnProperty.call(message, "rank_type"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.rank_type);
        if (message.rank_offset != null && $Object.hasOwnProperty.call(message, "rank_offset"))
            writer.uint32(/* id 2, wireType 0 =*/16).int32(message.rank_offset);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_Rank_CS message from the specified reader or buffer.
     * @function decode
     * @memberof P_Rank_CS
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_Rank_CS & P_Rank_CS.$Shape} P_Rank_CS
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_Rank_CS.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_Rank_CS();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.rank_type = reader.int32();
                    message._rank_type = "rank_type";
                    continue;
                }
            case 2: {
                    if (wireType !== 0)
                        break;
                    message.rank_offset = reader.int32();
                    message._rank_offset = "rank_offset";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_Rank_CS;
})();

export const P_Rank_SC = $root.P_Rank_SC = (() => {

    /**
     * Properties of a P_Rank_SC.
     * @typedef {Object} P_Rank_SC.$Properties
     * @property {number|null} [rank_type] P_Rank_SC rank_type
     * @property {number|null} [ret] P_Rank_SC ret
     * @property {Array.<PB_RankNode.$Properties>|null} [rank_list] P_Rank_SC rank_list
     * @property {boolean|null} [has_more] P_Rank_SC has_more
     * @property {number|null} [total] P_Rank_SC total
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_Rank_SC.
     * @exports IP_Rank_SC
     * @interface IP_Rank_SC
     * @augments P_Rank_SC.$Properties
     * @deprecated Use P_Rank_SC.$Properties instead.
     */

    /**
     * Shape of a P_Rank_SC.
     * @typedef {P_Rank_SC.$Properties} P_Rank_SC.$Shape
     */

    /**
     * Constructs a new P_Rank_SC.
     * @exports P_Rank_SC
     * @classdesc Represents a P_Rank_SC.
     * @constructor
     * @param {P_Rank_SC.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_Rank_SC = function (properties) {
        this.rank_list = [];
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_Rank_SC rank_type.
     * @member {number|null|undefined} rank_type
     * @memberof P_Rank_SC
     * @instance
     */
    P_Rank_SC.prototype.rank_type = null;

    /**
     * P_Rank_SC ret.
     * @member {number|null|undefined} ret
     * @memberof P_Rank_SC
     * @instance
     */
    P_Rank_SC.prototype.ret = null;

    /**
     * P_Rank_SC rank_list.
     * @member {Array.<PB_RankNode.$Properties>} rank_list
     * @memberof P_Rank_SC
     * @instance
     */
    P_Rank_SC.prototype.rank_list = $util.emptyArray;

    /**
     * P_Rank_SC has_more.
     * @member {boolean|null|undefined} has_more
     * @memberof P_Rank_SC
     * @instance
     */
    P_Rank_SC.prototype.has_more = null;

    /**
     * P_Rank_SC total.
     * @member {number|null|undefined} total
     * @memberof P_Rank_SC
     * @instance
     */
    P_Rank_SC.prototype.total = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_Rank_SC.prototype, "_rank_type", {
        get: $util.oneOfGetter($oneOfFields = ["rank_type"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_Rank_SC.prototype, "_ret", {
        get: $util.oneOfGetter($oneOfFields = ["ret"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_Rank_SC.prototype, "_has_more", {
        get: $util.oneOfGetter($oneOfFields = ["has_more"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_Rank_SC.prototype, "_total", {
        get: $util.oneOfGetter($oneOfFields = ["total"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_Rank_SC instance using the specified properties.
     * @function create
     * @memberof P_Rank_SC
     * @static
     * @param {P_Rank_SC.$Properties=} [properties] Properties to set
     * @returns {P_Rank_SC} P_Rank_SC instance
     * @type {{
     *   (properties: P_Rank_SC.$Shape): P_Rank_SC & P_Rank_SC.$Shape;
     *   (properties?: P_Rank_SC.$Properties): P_Rank_SC;
     * }}
     */
    P_Rank_SC.create = function(properties) {
        return new P_Rank_SC(properties);
    };

    /**
     * Encodes the specified P_Rank_SC message. Does not implicitly {@link P_Rank_SC.verify|verify} messages.
     * @function encode
     * @memberof P_Rank_SC
     * @static
     * @param {P_Rank_SC.$Properties} message P_Rank_SC message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_Rank_SC.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.rank_type != null && $Object.hasOwnProperty.call(message, "rank_type"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.rank_type);
        if (message.ret != null && $Object.hasOwnProperty.call(message, "ret"))
            writer.uint32(/* id 2, wireType 0 =*/16).int32(message.ret);
        if (message.rank_list != null && message.rank_list.length)
            for (let i = 0; i < message.rank_list.length; ++i)
                $root.PB_RankNode.encode(message.rank_list[i], writer.uint32(/* id 3, wireType 2 =*/26).fork(), _depth + 1).ldelim();
        if (message.has_more != null && $Object.hasOwnProperty.call(message, "has_more"))
            writer.uint32(/* id 4, wireType 0 =*/32).bool(message.has_more);
        if (message.total != null && $Object.hasOwnProperty.call(message, "total"))
            writer.uint32(/* id 5, wireType 0 =*/40).int32(message.total);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_Rank_SC message from the specified reader or buffer.
     * @function decode
     * @memberof P_Rank_SC
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_Rank_SC & P_Rank_SC.$Shape} P_Rank_SC
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_Rank_SC.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_Rank_SC();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.rank_type = reader.int32();
                    message._rank_type = "rank_type";
                    continue;
                }
            case 2: {
                    if (wireType !== 0)
                        break;
                    message.ret = reader.int32();
                    message._ret = "ret";
                    continue;
                }
            case 3: {
                    if (wireType !== 2)
                        break;
                    if (!(message.rank_list && message.rank_list.length))
                        message.rank_list = [];
                    message.rank_list.push($root.PB_RankNode.decode(reader, reader.uint32(), $undefined, _depth + 1));
                    continue;
                }
            case 4: {
                    if (wireType !== 0)
                        break;
                    message.has_more = reader.bool();
                    message._has_more = "has_more";
                    continue;
                }
            case 5: {
                    if (wireType !== 0)
                        break;
                    message.total = reader.int32();
                    message._total = "total";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_Rank_SC;
})();

export const P_Arena_CS = $root.P_Arena_CS = (() => {

    /**
     * Properties of a P_Arena_CS.
     * @typedef {Object} P_Arena_CS.$Properties
     * @property {number|null} [req_type] P_Arena_CS req_type
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_Arena_CS.
     * @exports IP_Arena_CS
     * @interface IP_Arena_CS
     * @augments P_Arena_CS.$Properties
     * @deprecated Use P_Arena_CS.$Properties instead.
     */

    /**
     * Shape of a P_Arena_CS.
     * @typedef {P_Arena_CS.$Properties} P_Arena_CS.$Shape
     */

    /**
     * Constructs a new P_Arena_CS.
     * @exports P_Arena_CS
     * @classdesc Represents a P_Arena_CS.
     * @constructor
     * @param {P_Arena_CS.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_Arena_CS = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_Arena_CS req_type.
     * @member {number|null|undefined} req_type
     * @memberof P_Arena_CS
     * @instance
     */
    P_Arena_CS.prototype.req_type = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_Arena_CS.prototype, "_req_type", {
        get: $util.oneOfGetter($oneOfFields = ["req_type"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_Arena_CS instance using the specified properties.
     * @function create
     * @memberof P_Arena_CS
     * @static
     * @param {P_Arena_CS.$Properties=} [properties] Properties to set
     * @returns {P_Arena_CS} P_Arena_CS instance
     * @type {{
     *   (properties: P_Arena_CS.$Shape): P_Arena_CS & P_Arena_CS.$Shape;
     *   (properties?: P_Arena_CS.$Properties): P_Arena_CS;
     * }}
     */
    P_Arena_CS.create = function(properties) {
        return new P_Arena_CS(properties);
    };

    /**
     * Encodes the specified P_Arena_CS message. Does not implicitly {@link P_Arena_CS.verify|verify} messages.
     * @function encode
     * @memberof P_Arena_CS
     * @static
     * @param {P_Arena_CS.$Properties} message P_Arena_CS message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_Arena_CS.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.req_type != null && $Object.hasOwnProperty.call(message, "req_type"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.req_type);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_Arena_CS message from the specified reader or buffer.
     * @function decode
     * @memberof P_Arena_CS
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_Arena_CS & P_Arena_CS.$Shape} P_Arena_CS
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_Arena_CS.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_Arena_CS();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.req_type = reader.int32();
                    message._req_type = "req_type";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_Arena_CS;
})();

export const P_Arena_SC = $root.P_Arena_SC = (() => {

    /**
     * Properties of a P_Arena_SC.
     * @typedef {Object} P_Arena_SC.$Properties
     * @property {number|null} [req_type] P_Arena_SC req_type
     * @property {number|null} [ret] P_Arena_SC ret
     * @property {number|null} [score] P_Arena_SC score
     * @property {number|null} [remain_daily_challenge] P_Arena_SC remain_daily_challenge
     * @property {number|null} [remain_daily_free_refresh] P_Arena_SC remain_daily_free_refresh
     * @property {Array.<PB_ArenaOpponentInfo.$Properties>|null} [opponents] P_Arena_SC opponents
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_Arena_SC.
     * @exports IP_Arena_SC
     * @interface IP_Arena_SC
     * @augments P_Arena_SC.$Properties
     * @deprecated Use P_Arena_SC.$Properties instead.
     */

    /**
     * Shape of a P_Arena_SC.
     * @typedef {P_Arena_SC.$Properties} P_Arena_SC.$Shape
     */

    /**
     * Constructs a new P_Arena_SC.
     * @exports P_Arena_SC
     * @classdesc Represents a P_Arena_SC.
     * @constructor
     * @param {P_Arena_SC.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_Arena_SC = function (properties) {
        this.opponents = [];
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_Arena_SC req_type.
     * @member {number|null|undefined} req_type
     * @memberof P_Arena_SC
     * @instance
     */
    P_Arena_SC.prototype.req_type = null;

    /**
     * P_Arena_SC ret.
     * @member {number|null|undefined} ret
     * @memberof P_Arena_SC
     * @instance
     */
    P_Arena_SC.prototype.ret = null;

    /**
     * P_Arena_SC score.
     * @member {number|null|undefined} score
     * @memberof P_Arena_SC
     * @instance
     */
    P_Arena_SC.prototype.score = null;

    /**
     * P_Arena_SC remain_daily_challenge.
     * @member {number|null|undefined} remain_daily_challenge
     * @memberof P_Arena_SC
     * @instance
     */
    P_Arena_SC.prototype.remain_daily_challenge = null;

    /**
     * P_Arena_SC remain_daily_free_refresh.
     * @member {number|null|undefined} remain_daily_free_refresh
     * @memberof P_Arena_SC
     * @instance
     */
    P_Arena_SC.prototype.remain_daily_free_refresh = null;

    /**
     * P_Arena_SC opponents.
     * @member {Array.<PB_ArenaOpponentInfo.$Properties>} opponents
     * @memberof P_Arena_SC
     * @instance
     */
    P_Arena_SC.prototype.opponents = $util.emptyArray;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_Arena_SC.prototype, "_req_type", {
        get: $util.oneOfGetter($oneOfFields = ["req_type"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_Arena_SC.prototype, "_ret", {
        get: $util.oneOfGetter($oneOfFields = ["ret"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_Arena_SC.prototype, "_score", {
        get: $util.oneOfGetter($oneOfFields = ["score"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_Arena_SC.prototype, "_remain_daily_challenge", {
        get: $util.oneOfGetter($oneOfFields = ["remain_daily_challenge"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_Arena_SC.prototype, "_remain_daily_free_refresh", {
        get: $util.oneOfGetter($oneOfFields = ["remain_daily_free_refresh"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_Arena_SC instance using the specified properties.
     * @function create
     * @memberof P_Arena_SC
     * @static
     * @param {P_Arena_SC.$Properties=} [properties] Properties to set
     * @returns {P_Arena_SC} P_Arena_SC instance
     * @type {{
     *   (properties: P_Arena_SC.$Shape): P_Arena_SC & P_Arena_SC.$Shape;
     *   (properties?: P_Arena_SC.$Properties): P_Arena_SC;
     * }}
     */
    P_Arena_SC.create = function(properties) {
        return new P_Arena_SC(properties);
    };

    /**
     * Encodes the specified P_Arena_SC message. Does not implicitly {@link P_Arena_SC.verify|verify} messages.
     * @function encode
     * @memberof P_Arena_SC
     * @static
     * @param {P_Arena_SC.$Properties} message P_Arena_SC message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_Arena_SC.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.req_type != null && $Object.hasOwnProperty.call(message, "req_type"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.req_type);
        if (message.ret != null && $Object.hasOwnProperty.call(message, "ret"))
            writer.uint32(/* id 2, wireType 0 =*/16).int32(message.ret);
        if (message.score != null && $Object.hasOwnProperty.call(message, "score"))
            writer.uint32(/* id 3, wireType 0 =*/24).int32(message.score);
        if (message.remain_daily_challenge != null && $Object.hasOwnProperty.call(message, "remain_daily_challenge"))
            writer.uint32(/* id 4, wireType 0 =*/32).int32(message.remain_daily_challenge);
        if (message.remain_daily_free_refresh != null && $Object.hasOwnProperty.call(message, "remain_daily_free_refresh"))
            writer.uint32(/* id 5, wireType 0 =*/40).int32(message.remain_daily_free_refresh);
        if (message.opponents != null && message.opponents.length)
            for (let i = 0; i < message.opponents.length; ++i)
                $root.PB_ArenaOpponentInfo.encode(message.opponents[i], writer.uint32(/* id 6, wireType 2 =*/50).fork(), _depth + 1).ldelim();
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_Arena_SC message from the specified reader or buffer.
     * @function decode
     * @memberof P_Arena_SC
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_Arena_SC & P_Arena_SC.$Shape} P_Arena_SC
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_Arena_SC.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_Arena_SC();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.req_type = reader.int32();
                    message._req_type = "req_type";
                    continue;
                }
            case 2: {
                    if (wireType !== 0)
                        break;
                    message.ret = reader.int32();
                    message._ret = "ret";
                    continue;
                }
            case 3: {
                    if (wireType !== 0)
                        break;
                    message.score = reader.int32();
                    message._score = "score";
                    continue;
                }
            case 4: {
                    if (wireType !== 0)
                        break;
                    message.remain_daily_challenge = reader.int32();
                    message._remain_daily_challenge = "remain_daily_challenge";
                    continue;
                }
            case 5: {
                    if (wireType !== 0)
                        break;
                    message.remain_daily_free_refresh = reader.int32();
                    message._remain_daily_free_refresh = "remain_daily_free_refresh";
                    continue;
                }
            case 6: {
                    if (wireType !== 2)
                        break;
                    if (!(message.opponents && message.opponents.length))
                        message.opponents = [];
                    message.opponents.push($root.PB_ArenaOpponentInfo.decode(reader, reader.uint32(), $undefined, _depth + 1));
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_Arena_SC;
})();

export const P_ArenaBattleLog_SC = $root.P_ArenaBattleLog_SC = (() => {

    /**
     * Properties of a P_ArenaBattleLog_SC.
     * @typedef {Object} P_ArenaBattleLog_SC.$Properties
     * @property {number|null} [ret] P_ArenaBattleLog_SC ret
     * @property {Array.<PB_ArenaBattleLog.$Properties>|null} [battle_logs] P_ArenaBattleLog_SC battle_logs
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_ArenaBattleLog_SC.
     * @exports IP_ArenaBattleLog_SC
     * @interface IP_ArenaBattleLog_SC
     * @augments P_ArenaBattleLog_SC.$Properties
     * @deprecated Use P_ArenaBattleLog_SC.$Properties instead.
     */

    /**
     * Shape of a P_ArenaBattleLog_SC.
     * @typedef {P_ArenaBattleLog_SC.$Properties} P_ArenaBattleLog_SC.$Shape
     */

    /**
     * Constructs a new P_ArenaBattleLog_SC.
     * @exports P_ArenaBattleLog_SC
     * @classdesc Represents a P_ArenaBattleLog_SC.
     * @constructor
     * @param {P_ArenaBattleLog_SC.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_ArenaBattleLog_SC = function (properties) {
        this.battle_logs = [];
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_ArenaBattleLog_SC ret.
     * @member {number|null|undefined} ret
     * @memberof P_ArenaBattleLog_SC
     * @instance
     */
    P_ArenaBattleLog_SC.prototype.ret = null;

    /**
     * P_ArenaBattleLog_SC battle_logs.
     * @member {Array.<PB_ArenaBattleLog.$Properties>} battle_logs
     * @memberof P_ArenaBattleLog_SC
     * @instance
     */
    P_ArenaBattleLog_SC.prototype.battle_logs = $util.emptyArray;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_ArenaBattleLog_SC.prototype, "_ret", {
        get: $util.oneOfGetter($oneOfFields = ["ret"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_ArenaBattleLog_SC instance using the specified properties.
     * @function create
     * @memberof P_ArenaBattleLog_SC
     * @static
     * @param {P_ArenaBattleLog_SC.$Properties=} [properties] Properties to set
     * @returns {P_ArenaBattleLog_SC} P_ArenaBattleLog_SC instance
     * @type {{
     *   (properties: P_ArenaBattleLog_SC.$Shape): P_ArenaBattleLog_SC & P_ArenaBattleLog_SC.$Shape;
     *   (properties?: P_ArenaBattleLog_SC.$Properties): P_ArenaBattleLog_SC;
     * }}
     */
    P_ArenaBattleLog_SC.create = function(properties) {
        return new P_ArenaBattleLog_SC(properties);
    };

    /**
     * Encodes the specified P_ArenaBattleLog_SC message. Does not implicitly {@link P_ArenaBattleLog_SC.verify|verify} messages.
     * @function encode
     * @memberof P_ArenaBattleLog_SC
     * @static
     * @param {P_ArenaBattleLog_SC.$Properties} message P_ArenaBattleLog_SC message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_ArenaBattleLog_SC.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.ret != null && $Object.hasOwnProperty.call(message, "ret"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.ret);
        if (message.battle_logs != null && message.battle_logs.length)
            for (let i = 0; i < message.battle_logs.length; ++i)
                $root.PB_ArenaBattleLog.encode(message.battle_logs[i], writer.uint32(/* id 2, wireType 2 =*/18).fork(), _depth + 1).ldelim();
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_ArenaBattleLog_SC message from the specified reader or buffer.
     * @function decode
     * @memberof P_ArenaBattleLog_SC
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_ArenaBattleLog_SC & P_ArenaBattleLog_SC.$Shape} P_ArenaBattleLog_SC
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_ArenaBattleLog_SC.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_ArenaBattleLog_SC();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.ret = reader.int32();
                    message._ret = "ret";
                    continue;
                }
            case 2: {
                    if (wireType !== 2)
                        break;
                    if (!(message.battle_logs && message.battle_logs.length))
                        message.battle_logs = [];
                    message.battle_logs.push($root.PB_ArenaBattleLog.decode(reader, reader.uint32(), $undefined, _depth + 1));
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_ArenaBattleLog_SC;
})();

export const P_UeServer_CS = $root.P_UeServer_CS = (() => {

    /**
     * Properties of a P_UeServer_CS.
     * @typedef {Object} P_UeServer_CS.$Properties
     * @property {Array.<number>|null} [param] P_UeServer_CS param
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_UeServer_CS.
     * @exports IP_UeServer_CS
     * @interface IP_UeServer_CS
     * @augments P_UeServer_CS.$Properties
     * @deprecated Use P_UeServer_CS.$Properties instead.
     */

    /**
     * Shape of a P_UeServer_CS.
     * @typedef {P_UeServer_CS.$Properties} P_UeServer_CS.$Shape
     */

    /**
     * Constructs a new P_UeServer_CS.
     * @exports P_UeServer_CS
     * @classdesc Represents a P_UeServer_CS.
     * @constructor
     * @param {P_UeServer_CS.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_UeServer_CS = function (properties) {
        this.param = [];
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_UeServer_CS param.
     * @member {Array.<number>} param
     * @memberof P_UeServer_CS
     * @instance
     */
    P_UeServer_CS.prototype.param = $util.emptyArray;

    /**
     * Creates a new P_UeServer_CS instance using the specified properties.
     * @function create
     * @memberof P_UeServer_CS
     * @static
     * @param {P_UeServer_CS.$Properties=} [properties] Properties to set
     * @returns {P_UeServer_CS} P_UeServer_CS instance
     * @type {{
     *   (properties: P_UeServer_CS.$Shape): P_UeServer_CS & P_UeServer_CS.$Shape;
     *   (properties?: P_UeServer_CS.$Properties): P_UeServer_CS;
     * }}
     */
    P_UeServer_CS.create = function(properties) {
        return new P_UeServer_CS(properties);
    };

    /**
     * Encodes the specified P_UeServer_CS message. Does not implicitly {@link P_UeServer_CS.verify|verify} messages.
     * @function encode
     * @memberof P_UeServer_CS
     * @static
     * @param {P_UeServer_CS.$Properties} message P_UeServer_CS message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_UeServer_CS.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.param != null && message.param.length)
            writer.uint32(/* id 1, wireType 2 =*/10).int32s(message.param);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_UeServer_CS message from the specified reader or buffer.
     * @function decode
     * @memberof P_UeServer_CS
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_UeServer_CS & P_UeServer_CS.$Shape} P_UeServer_CS
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_UeServer_CS.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_UeServer_CS();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType === 2) {
                        if (!(message.param && message.param.length))
                            message.param = [];
                        reader.int32s(message.param);
                        continue;
                    }
                    if (wireType !== 0)
                        break;
                    if (!(message.param && message.param.length))
                        message.param = [];
                    message.param.push(reader.int32());
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_UeServer_CS;
})();

export const P_UeServer_SC = $root.P_UeServer_SC = (() => {

    /**
     * Properties of a P_UeServer_SC.
     * @typedef {Object} P_UeServer_SC.$Properties
     * @property {number|null} [ret] P_UeServer_SC ret
     * @property {string|null} [server_ip] P_UeServer_SC server_ip
     * @property {number|null} [server_port] P_UeServer_SC server_port
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_UeServer_SC.
     * @exports IP_UeServer_SC
     * @interface IP_UeServer_SC
     * @augments P_UeServer_SC.$Properties
     * @deprecated Use P_UeServer_SC.$Properties instead.
     */

    /**
     * Shape of a P_UeServer_SC.
     * @typedef {P_UeServer_SC.$Properties} P_UeServer_SC.$Shape
     */

    /**
     * Constructs a new P_UeServer_SC.
     * @exports P_UeServer_SC
     * @classdesc Represents a P_UeServer_SC.
     * @constructor
     * @param {P_UeServer_SC.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_UeServer_SC = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_UeServer_SC ret.
     * @member {number|null|undefined} ret
     * @memberof P_UeServer_SC
     * @instance
     */
    P_UeServer_SC.prototype.ret = null;

    /**
     * P_UeServer_SC server_ip.
     * @member {string|null|undefined} server_ip
     * @memberof P_UeServer_SC
     * @instance
     */
    P_UeServer_SC.prototype.server_ip = null;

    /**
     * P_UeServer_SC server_port.
     * @member {number|null|undefined} server_port
     * @memberof P_UeServer_SC
     * @instance
     */
    P_UeServer_SC.prototype.server_port = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_UeServer_SC.prototype, "_ret", {
        get: $util.oneOfGetter($oneOfFields = ["ret"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_UeServer_SC.prototype, "_server_ip", {
        get: $util.oneOfGetter($oneOfFields = ["server_ip"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_UeServer_SC.prototype, "_server_port", {
        get: $util.oneOfGetter($oneOfFields = ["server_port"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_UeServer_SC instance using the specified properties.
     * @function create
     * @memberof P_UeServer_SC
     * @static
     * @param {P_UeServer_SC.$Properties=} [properties] Properties to set
     * @returns {P_UeServer_SC} P_UeServer_SC instance
     * @type {{
     *   (properties: P_UeServer_SC.$Shape): P_UeServer_SC & P_UeServer_SC.$Shape;
     *   (properties?: P_UeServer_SC.$Properties): P_UeServer_SC;
     * }}
     */
    P_UeServer_SC.create = function(properties) {
        return new P_UeServer_SC(properties);
    };

    /**
     * Encodes the specified P_UeServer_SC message. Does not implicitly {@link P_UeServer_SC.verify|verify} messages.
     * @function encode
     * @memberof P_UeServer_SC
     * @static
     * @param {P_UeServer_SC.$Properties} message P_UeServer_SC message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_UeServer_SC.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.ret != null && $Object.hasOwnProperty.call(message, "ret"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.ret);
        if (message.server_ip != null && $Object.hasOwnProperty.call(message, "server_ip"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.server_ip);
        if (message.server_port != null && $Object.hasOwnProperty.call(message, "server_port"))
            writer.uint32(/* id 3, wireType 0 =*/24).int32(message.server_port);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_UeServer_SC message from the specified reader or buffer.
     * @function decode
     * @memberof P_UeServer_SC
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_UeServer_SC & P_UeServer_SC.$Shape} P_UeServer_SC
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_UeServer_SC.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_UeServer_SC();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.ret = reader.int32();
                    message._ret = "ret";
                    continue;
                }
            case 2: {
                    if (wireType !== 2)
                        break;
                    message.server_ip = reader.stringVerify();
                    message._server_ip = "server_ip";
                    continue;
                }
            case 3: {
                    if (wireType !== 0)
                        break;
                    message.server_port = reader.int32();
                    message._server_port = "server_port";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_UeServer_SC;
})();

export const P_GasBattle_CS = $root.P_GasBattle_CS = (() => {

    /**
     * Properties of a P_GasBattle_CS.
     * @typedef {Object} P_GasBattle_CS.$Properties
     * @property {number|null} [req_type] P_GasBattle_CS req_type
     * @property {number|null} [battle_type] P_GasBattle_CS battle_type
     * @property {number|null} [target_id] P_GasBattle_CS target_id
     * @property {string|null} [report_key] P_GasBattle_CS report_key
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_GasBattle_CS.
     * @exports IP_GasBattle_CS
     * @interface IP_GasBattle_CS
     * @augments P_GasBattle_CS.$Properties
     * @deprecated Use P_GasBattle_CS.$Properties instead.
     */

    /**
     * Shape of a P_GasBattle_CS.
     * @typedef {P_GasBattle_CS.$Properties} P_GasBattle_CS.$Shape
     */

    /**
     * Constructs a new P_GasBattle_CS.
     * @exports P_GasBattle_CS
     * @classdesc Represents a P_GasBattle_CS.
     * @constructor
     * @param {P_GasBattle_CS.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_GasBattle_CS = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_GasBattle_CS req_type.
     * @member {number|null|undefined} req_type
     * @memberof P_GasBattle_CS
     * @instance
     */
    P_GasBattle_CS.prototype.req_type = null;

    /**
     * P_GasBattle_CS battle_type.
     * @member {number|null|undefined} battle_type
     * @memberof P_GasBattle_CS
     * @instance
     */
    P_GasBattle_CS.prototype.battle_type = null;

    /**
     * P_GasBattle_CS target_id.
     * @member {number|null|undefined} target_id
     * @memberof P_GasBattle_CS
     * @instance
     */
    P_GasBattle_CS.prototype.target_id = null;

    /**
     * P_GasBattle_CS report_key.
     * @member {string|null|undefined} report_key
     * @memberof P_GasBattle_CS
     * @instance
     */
    P_GasBattle_CS.prototype.report_key = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_GasBattle_CS.prototype, "_req_type", {
        get: $util.oneOfGetter($oneOfFields = ["req_type"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_GasBattle_CS.prototype, "_battle_type", {
        get: $util.oneOfGetter($oneOfFields = ["battle_type"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_GasBattle_CS.prototype, "_target_id", {
        get: $util.oneOfGetter($oneOfFields = ["target_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_GasBattle_CS.prototype, "_report_key", {
        get: $util.oneOfGetter($oneOfFields = ["report_key"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_GasBattle_CS instance using the specified properties.
     * @function create
     * @memberof P_GasBattle_CS
     * @static
     * @param {P_GasBattle_CS.$Properties=} [properties] Properties to set
     * @returns {P_GasBattle_CS} P_GasBattle_CS instance
     * @type {{
     *   (properties: P_GasBattle_CS.$Shape): P_GasBattle_CS & P_GasBattle_CS.$Shape;
     *   (properties?: P_GasBattle_CS.$Properties): P_GasBattle_CS;
     * }}
     */
    P_GasBattle_CS.create = function(properties) {
        return new P_GasBattle_CS(properties);
    };

    /**
     * Encodes the specified P_GasBattle_CS message. Does not implicitly {@link P_GasBattle_CS.verify|verify} messages.
     * @function encode
     * @memberof P_GasBattle_CS
     * @static
     * @param {P_GasBattle_CS.$Properties} message P_GasBattle_CS message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_GasBattle_CS.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.req_type != null && $Object.hasOwnProperty.call(message, "req_type"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.req_type);
        if (message.battle_type != null && $Object.hasOwnProperty.call(message, "battle_type"))
            writer.uint32(/* id 2, wireType 0 =*/16).int32(message.battle_type);
        if (message.target_id != null && $Object.hasOwnProperty.call(message, "target_id"))
            writer.uint32(/* id 3, wireType 0 =*/24).int64(message.target_id);
        if (message.report_key != null && $Object.hasOwnProperty.call(message, "report_key"))
            writer.uint32(/* id 4, wireType 2 =*/34).string(message.report_key);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_GasBattle_CS message from the specified reader or buffer.
     * @function decode
     * @memberof P_GasBattle_CS
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_GasBattle_CS & P_GasBattle_CS.$Shape} P_GasBattle_CS
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_GasBattle_CS.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_GasBattle_CS();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.req_type = reader.int32();
                    message._req_type = "req_type";
                    continue;
                }
            case 2: {
                    if (wireType !== 0)
                        break;
                    message.battle_type = reader.int32();
                    message._battle_type = "battle_type";
                    continue;
                }
            case 3: {
                    if (wireType !== 0)
                        break;
                    message.target_id = reader.int64();
                    message._target_id = "target_id";
                    continue;
                }
            case 4: {
                    if (wireType !== 2)
                        break;
                    message.report_key = reader.stringVerify();
                    message._report_key = "report_key";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_GasBattle_CS;
})();

export const P_GasBattle_SC = $root.P_GasBattle_SC = (() => {

    /**
     * Properties of a P_GasBattle_SC.
     * @typedef {Object} P_GasBattle_SC.$Properties
     * @property {number|null} [ret_type] P_GasBattle_SC ret_type
     * @property {number|null} [battle_type] P_GasBattle_SC battle_type
     * @property {number|null} [target_id] P_GasBattle_SC target_id
     * @property {number|null} [total_matches] P_GasBattle_SC total_matches
     * @property {number|null} [series_result] P_GasBattle_SC series_result
     * @property {number|null} [win_matches] P_GasBattle_SC win_matches
     * @property {Array.<PB_BattleMatchResult.$Properties>|null} [matches] P_GasBattle_SC matches
     * @property {number|null} [score_change] P_GasBattle_SC score_change
     * @property {number|null} [score_after] P_GasBattle_SC score_after
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_GasBattle_SC.
     * @exports IP_GasBattle_SC
     * @interface IP_GasBattle_SC
     * @augments P_GasBattle_SC.$Properties
     * @deprecated Use P_GasBattle_SC.$Properties instead.
     */

    /**
     * Shape of a P_GasBattle_SC.
     * @typedef {P_GasBattle_SC.$Properties} P_GasBattle_SC.$Shape
     */

    /**
     * Constructs a new P_GasBattle_SC.
     * @exports P_GasBattle_SC
     * @classdesc Represents a P_GasBattle_SC.
     * @constructor
     * @param {P_GasBattle_SC.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_GasBattle_SC = function (properties) {
        this.matches = [];
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_GasBattle_SC ret_type.
     * @member {number|null|undefined} ret_type
     * @memberof P_GasBattle_SC
     * @instance
     */
    P_GasBattle_SC.prototype.ret_type = null;

    /**
     * P_GasBattle_SC battle_type.
     * @member {number|null|undefined} battle_type
     * @memberof P_GasBattle_SC
     * @instance
     */
    P_GasBattle_SC.prototype.battle_type = null;

    /**
     * P_GasBattle_SC target_id.
     * @member {number|null|undefined} target_id
     * @memberof P_GasBattle_SC
     * @instance
     */
    P_GasBattle_SC.prototype.target_id = null;

    /**
     * P_GasBattle_SC total_matches.
     * @member {number|null|undefined} total_matches
     * @memberof P_GasBattle_SC
     * @instance
     */
    P_GasBattle_SC.prototype.total_matches = null;

    /**
     * P_GasBattle_SC series_result.
     * @member {number|null|undefined} series_result
     * @memberof P_GasBattle_SC
     * @instance
     */
    P_GasBattle_SC.prototype.series_result = null;

    /**
     * P_GasBattle_SC win_matches.
     * @member {number|null|undefined} win_matches
     * @memberof P_GasBattle_SC
     * @instance
     */
    P_GasBattle_SC.prototype.win_matches = null;

    /**
     * P_GasBattle_SC matches.
     * @member {Array.<PB_BattleMatchResult.$Properties>} matches
     * @memberof P_GasBattle_SC
     * @instance
     */
    P_GasBattle_SC.prototype.matches = $util.emptyArray;

    /**
     * P_GasBattle_SC score_change.
     * @member {number|null|undefined} score_change
     * @memberof P_GasBattle_SC
     * @instance
     */
    P_GasBattle_SC.prototype.score_change = null;

    /**
     * P_GasBattle_SC score_after.
     * @member {number|null|undefined} score_after
     * @memberof P_GasBattle_SC
     * @instance
     */
    P_GasBattle_SC.prototype.score_after = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_GasBattle_SC.prototype, "_ret_type", {
        get: $util.oneOfGetter($oneOfFields = ["ret_type"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_GasBattle_SC.prototype, "_battle_type", {
        get: $util.oneOfGetter($oneOfFields = ["battle_type"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_GasBattle_SC.prototype, "_target_id", {
        get: $util.oneOfGetter($oneOfFields = ["target_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_GasBattle_SC.prototype, "_total_matches", {
        get: $util.oneOfGetter($oneOfFields = ["total_matches"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_GasBattle_SC.prototype, "_series_result", {
        get: $util.oneOfGetter($oneOfFields = ["series_result"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_GasBattle_SC.prototype, "_win_matches", {
        get: $util.oneOfGetter($oneOfFields = ["win_matches"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_GasBattle_SC.prototype, "_score_change", {
        get: $util.oneOfGetter($oneOfFields = ["score_change"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_GasBattle_SC.prototype, "_score_after", {
        get: $util.oneOfGetter($oneOfFields = ["score_after"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_GasBattle_SC instance using the specified properties.
     * @function create
     * @memberof P_GasBattle_SC
     * @static
     * @param {P_GasBattle_SC.$Properties=} [properties] Properties to set
     * @returns {P_GasBattle_SC} P_GasBattle_SC instance
     * @type {{
     *   (properties: P_GasBattle_SC.$Shape): P_GasBattle_SC & P_GasBattle_SC.$Shape;
     *   (properties?: P_GasBattle_SC.$Properties): P_GasBattle_SC;
     * }}
     */
    P_GasBattle_SC.create = function(properties) {
        return new P_GasBattle_SC(properties);
    };

    /**
     * Encodes the specified P_GasBattle_SC message. Does not implicitly {@link P_GasBattle_SC.verify|verify} messages.
     * @function encode
     * @memberof P_GasBattle_SC
     * @static
     * @param {P_GasBattle_SC.$Properties} message P_GasBattle_SC message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_GasBattle_SC.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.ret_type != null && $Object.hasOwnProperty.call(message, "ret_type"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.ret_type);
        if (message.battle_type != null && $Object.hasOwnProperty.call(message, "battle_type"))
            writer.uint32(/* id 2, wireType 0 =*/16).int32(message.battle_type);
        if (message.target_id != null && $Object.hasOwnProperty.call(message, "target_id"))
            writer.uint32(/* id 3, wireType 0 =*/24).int64(message.target_id);
        if (message.total_matches != null && $Object.hasOwnProperty.call(message, "total_matches"))
            writer.uint32(/* id 4, wireType 0 =*/32).int32(message.total_matches);
        if (message.series_result != null && $Object.hasOwnProperty.call(message, "series_result"))
            writer.uint32(/* id 5, wireType 0 =*/40).int32(message.series_result);
        if (message.win_matches != null && $Object.hasOwnProperty.call(message, "win_matches"))
            writer.uint32(/* id 6, wireType 0 =*/48).int32(message.win_matches);
        if (message.matches != null && message.matches.length)
            for (let i = 0; i < message.matches.length; ++i)
                $root.PB_BattleMatchResult.encode(message.matches[i], writer.uint32(/* id 7, wireType 2 =*/58).fork(), _depth + 1).ldelim();
        if (message.score_change != null && $Object.hasOwnProperty.call(message, "score_change"))
            writer.uint32(/* id 8, wireType 0 =*/64).int32(message.score_change);
        if (message.score_after != null && $Object.hasOwnProperty.call(message, "score_after"))
            writer.uint32(/* id 9, wireType 0 =*/72).int32(message.score_after);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_GasBattle_SC message from the specified reader or buffer.
     * @function decode
     * @memberof P_GasBattle_SC
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_GasBattle_SC & P_GasBattle_SC.$Shape} P_GasBattle_SC
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_GasBattle_SC.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_GasBattle_SC();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.ret_type = reader.int32();
                    message._ret_type = "ret_type";
                    continue;
                }
            case 2: {
                    if (wireType !== 0)
                        break;
                    message.battle_type = reader.int32();
                    message._battle_type = "battle_type";
                    continue;
                }
            case 3: {
                    if (wireType !== 0)
                        break;
                    message.target_id = reader.int64();
                    message._target_id = "target_id";
                    continue;
                }
            case 4: {
                    if (wireType !== 0)
                        break;
                    message.total_matches = reader.int32();
                    message._total_matches = "total_matches";
                    continue;
                }
            case 5: {
                    if (wireType !== 0)
                        break;
                    message.series_result = reader.int32();
                    message._series_result = "series_result";
                    continue;
                }
            case 6: {
                    if (wireType !== 0)
                        break;
                    message.win_matches = reader.int32();
                    message._win_matches = "win_matches";
                    continue;
                }
            case 7: {
                    if (wireType !== 2)
                        break;
                    if (!(message.matches && message.matches.length))
                        message.matches = [];
                    message.matches.push($root.PB_BattleMatchResult.decode(reader, reader.uint32(), $undefined, _depth + 1));
                    continue;
                }
            case 8: {
                    if (wireType !== 0)
                        break;
                    message.score_change = reader.int32();
                    message._score_change = "score_change";
                    continue;
                }
            case 9: {
                    if (wireType !== 0)
                        break;
                    message.score_after = reader.int32();
                    message._score_after = "score_after";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_GasBattle_SC;
})();

export const P_MmoEnterScene_CS = $root.P_MmoEnterScene_CS = (() => {

    /**
     * Properties of a P_MmoEnterScene_CS.
     * @typedef {Object} P_MmoEnterScene_CS.$Properties
     * @property {PB_ScenePos.$Properties|null} [place] P_MmoEnterScene_CS place
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_MmoEnterScene_CS.
     * @exports IP_MmoEnterScene_CS
     * @interface IP_MmoEnterScene_CS
     * @augments P_MmoEnterScene_CS.$Properties
     * @deprecated Use P_MmoEnterScene_CS.$Properties instead.
     */

    /**
     * Shape of a P_MmoEnterScene_CS.
     * @typedef {P_MmoEnterScene_CS.$Properties} P_MmoEnterScene_CS.$Shape
     */

    /**
     * Constructs a new P_MmoEnterScene_CS.
     * @exports P_MmoEnterScene_CS
     * @classdesc Represents a P_MmoEnterScene_CS.
     * @constructor
     * @param {P_MmoEnterScene_CS.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_MmoEnterScene_CS = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_MmoEnterScene_CS place.
     * @member {PB_ScenePos.$Properties|null|undefined} place
     * @memberof P_MmoEnterScene_CS
     * @instance
     */
    P_MmoEnterScene_CS.prototype.place = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_MmoEnterScene_CS.prototype, "_place", {
        get: $util.oneOfGetter($oneOfFields = ["place"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_MmoEnterScene_CS instance using the specified properties.
     * @function create
     * @memberof P_MmoEnterScene_CS
     * @static
     * @param {P_MmoEnterScene_CS.$Properties=} [properties] Properties to set
     * @returns {P_MmoEnterScene_CS} P_MmoEnterScene_CS instance
     * @type {{
     *   (properties: P_MmoEnterScene_CS.$Shape): P_MmoEnterScene_CS & P_MmoEnterScene_CS.$Shape;
     *   (properties?: P_MmoEnterScene_CS.$Properties): P_MmoEnterScene_CS;
     * }}
     */
    P_MmoEnterScene_CS.create = function(properties) {
        return new P_MmoEnterScene_CS(properties);
    };

    /**
     * Encodes the specified P_MmoEnterScene_CS message. Does not implicitly {@link P_MmoEnterScene_CS.verify|verify} messages.
     * @function encode
     * @memberof P_MmoEnterScene_CS
     * @static
     * @param {P_MmoEnterScene_CS.$Properties} message P_MmoEnterScene_CS message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_MmoEnterScene_CS.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.place != null && $Object.hasOwnProperty.call(message, "place"))
            $root.PB_ScenePos.encode(message.place, writer.uint32(/* id 1, wireType 2 =*/10).fork(), _depth + 1).ldelim();
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_MmoEnterScene_CS message from the specified reader or buffer.
     * @function decode
     * @memberof P_MmoEnterScene_CS
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_MmoEnterScene_CS & P_MmoEnterScene_CS.$Shape} P_MmoEnterScene_CS
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_MmoEnterScene_CS.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_MmoEnterScene_CS();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 2)
                        break;
                    message.place = $root.PB_ScenePos.decode(reader, reader.uint32(), $undefined, _depth + 1, message.place);
                    message._place = "place";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_MmoEnterScene_CS;
})();

export const P_MmoLeaveScene_CS = $root.P_MmoLeaveScene_CS = (() => {

    /**
     * Properties of a P_MmoLeaveScene_CS.
     * @typedef {Object} P_MmoLeaveScene_CS.$Properties
     * @property {number|null} [scene_id] P_MmoLeaveScene_CS scene_id
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_MmoLeaveScene_CS.
     * @exports IP_MmoLeaveScene_CS
     * @interface IP_MmoLeaveScene_CS
     * @augments P_MmoLeaveScene_CS.$Properties
     * @deprecated Use P_MmoLeaveScene_CS.$Properties instead.
     */

    /**
     * Shape of a P_MmoLeaveScene_CS.
     * @typedef {P_MmoLeaveScene_CS.$Properties} P_MmoLeaveScene_CS.$Shape
     */

    /**
     * Constructs a new P_MmoLeaveScene_CS.
     * @exports P_MmoLeaveScene_CS
     * @classdesc Represents a P_MmoLeaveScene_CS.
     * @constructor
     * @param {P_MmoLeaveScene_CS.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_MmoLeaveScene_CS = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_MmoLeaveScene_CS scene_id.
     * @member {number|null|undefined} scene_id
     * @memberof P_MmoLeaveScene_CS
     * @instance
     */
    P_MmoLeaveScene_CS.prototype.scene_id = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_MmoLeaveScene_CS.prototype, "_scene_id", {
        get: $util.oneOfGetter($oneOfFields = ["scene_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_MmoLeaveScene_CS instance using the specified properties.
     * @function create
     * @memberof P_MmoLeaveScene_CS
     * @static
     * @param {P_MmoLeaveScene_CS.$Properties=} [properties] Properties to set
     * @returns {P_MmoLeaveScene_CS} P_MmoLeaveScene_CS instance
     * @type {{
     *   (properties: P_MmoLeaveScene_CS.$Shape): P_MmoLeaveScene_CS & P_MmoLeaveScene_CS.$Shape;
     *   (properties?: P_MmoLeaveScene_CS.$Properties): P_MmoLeaveScene_CS;
     * }}
     */
    P_MmoLeaveScene_CS.create = function(properties) {
        return new P_MmoLeaveScene_CS(properties);
    };

    /**
     * Encodes the specified P_MmoLeaveScene_CS message. Does not implicitly {@link P_MmoLeaveScene_CS.verify|verify} messages.
     * @function encode
     * @memberof P_MmoLeaveScene_CS
     * @static
     * @param {P_MmoLeaveScene_CS.$Properties} message P_MmoLeaveScene_CS message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_MmoLeaveScene_CS.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.scene_id != null && $Object.hasOwnProperty.call(message, "scene_id"))
            writer.uint32(/* id 1, wireType 0 =*/8).uint64(message.scene_id);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_MmoLeaveScene_CS message from the specified reader or buffer.
     * @function decode
     * @memberof P_MmoLeaveScene_CS
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_MmoLeaveScene_CS & P_MmoLeaveScene_CS.$Shape} P_MmoLeaveScene_CS
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_MmoLeaveScene_CS.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_MmoLeaveScene_CS();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.scene_id = reader.uint64();
                    message._scene_id = "scene_id";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_MmoLeaveScene_CS;
})();

export const P_MmoMove_CS = $root.P_MmoMove_CS = (() => {

    /**
     * Properties of a P_MmoMove_CS.
     * @typedef {Object} P_MmoMove_CS.$Properties
     * @property {PB_Vector3.$Properties|null} [pos] P_MmoMove_CS pos
     * @property {number|null} [speed] P_MmoMove_CS speed
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_MmoMove_CS.
     * @exports IP_MmoMove_CS
     * @interface IP_MmoMove_CS
     * @augments P_MmoMove_CS.$Properties
     * @deprecated Use P_MmoMove_CS.$Properties instead.
     */

    /**
     * Shape of a P_MmoMove_CS.
     * @typedef {P_MmoMove_CS.$Properties} P_MmoMove_CS.$Shape
     */

    /**
     * Constructs a new P_MmoMove_CS.
     * @exports P_MmoMove_CS
     * @classdesc Represents a P_MmoMove_CS.
     * @constructor
     * @param {P_MmoMove_CS.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_MmoMove_CS = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_MmoMove_CS pos.
     * @member {PB_Vector3.$Properties|null|undefined} pos
     * @memberof P_MmoMove_CS
     * @instance
     */
    P_MmoMove_CS.prototype.pos = null;

    /**
     * P_MmoMove_CS speed.
     * @member {number|null|undefined} speed
     * @memberof P_MmoMove_CS
     * @instance
     */
    P_MmoMove_CS.prototype.speed = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_MmoMove_CS.prototype, "_pos", {
        get: $util.oneOfGetter($oneOfFields = ["pos"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_MmoMove_CS.prototype, "_speed", {
        get: $util.oneOfGetter($oneOfFields = ["speed"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_MmoMove_CS instance using the specified properties.
     * @function create
     * @memberof P_MmoMove_CS
     * @static
     * @param {P_MmoMove_CS.$Properties=} [properties] Properties to set
     * @returns {P_MmoMove_CS} P_MmoMove_CS instance
     * @type {{
     *   (properties: P_MmoMove_CS.$Shape): P_MmoMove_CS & P_MmoMove_CS.$Shape;
     *   (properties?: P_MmoMove_CS.$Properties): P_MmoMove_CS;
     * }}
     */
    P_MmoMove_CS.create = function(properties) {
        return new P_MmoMove_CS(properties);
    };

    /**
     * Encodes the specified P_MmoMove_CS message. Does not implicitly {@link P_MmoMove_CS.verify|verify} messages.
     * @function encode
     * @memberof P_MmoMove_CS
     * @static
     * @param {P_MmoMove_CS.$Properties} message P_MmoMove_CS message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_MmoMove_CS.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.pos != null && $Object.hasOwnProperty.call(message, "pos"))
            $root.PB_Vector3.encode(message.pos, writer.uint32(/* id 1, wireType 2 =*/10).fork(), _depth + 1).ldelim();
        if (message.speed != null && $Object.hasOwnProperty.call(message, "speed"))
            writer.uint32(/* id 2, wireType 5 =*/21).float(message.speed);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_MmoMove_CS message from the specified reader or buffer.
     * @function decode
     * @memberof P_MmoMove_CS
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_MmoMove_CS & P_MmoMove_CS.$Shape} P_MmoMove_CS
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_MmoMove_CS.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_MmoMove_CS();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 2)
                        break;
                    message.pos = $root.PB_Vector3.decode(reader, reader.uint32(), $undefined, _depth + 1, message.pos);
                    message._pos = "pos";
                    continue;
                }
            case 2: {
                    if (wireType !== 5)
                        break;
                    message.speed = reader.float();
                    message._speed = "speed";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_MmoMove_CS;
})();

export const P_MmoStopMove_CS = $root.P_MmoStopMove_CS = (() => {

    /**
     * Properties of a P_MmoStopMove_CS.
     * @typedef {Object} P_MmoStopMove_CS.$Properties
     * @property {PB_Vector3.$Properties|null} [pos] P_MmoStopMove_CS pos
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_MmoStopMove_CS.
     * @exports IP_MmoStopMove_CS
     * @interface IP_MmoStopMove_CS
     * @augments P_MmoStopMove_CS.$Properties
     * @deprecated Use P_MmoStopMove_CS.$Properties instead.
     */

    /**
     * Shape of a P_MmoStopMove_CS.
     * @typedef {P_MmoStopMove_CS.$Properties} P_MmoStopMove_CS.$Shape
     */

    /**
     * Constructs a new P_MmoStopMove_CS.
     * @exports P_MmoStopMove_CS
     * @classdesc Represents a P_MmoStopMove_CS.
     * @constructor
     * @param {P_MmoStopMove_CS.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_MmoStopMove_CS = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_MmoStopMove_CS pos.
     * @member {PB_Vector3.$Properties|null|undefined} pos
     * @memberof P_MmoStopMove_CS
     * @instance
     */
    P_MmoStopMove_CS.prototype.pos = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_MmoStopMove_CS.prototype, "_pos", {
        get: $util.oneOfGetter($oneOfFields = ["pos"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_MmoStopMove_CS instance using the specified properties.
     * @function create
     * @memberof P_MmoStopMove_CS
     * @static
     * @param {P_MmoStopMove_CS.$Properties=} [properties] Properties to set
     * @returns {P_MmoStopMove_CS} P_MmoStopMove_CS instance
     * @type {{
     *   (properties: P_MmoStopMove_CS.$Shape): P_MmoStopMove_CS & P_MmoStopMove_CS.$Shape;
     *   (properties?: P_MmoStopMove_CS.$Properties): P_MmoStopMove_CS;
     * }}
     */
    P_MmoStopMove_CS.create = function(properties) {
        return new P_MmoStopMove_CS(properties);
    };

    /**
     * Encodes the specified P_MmoStopMove_CS message. Does not implicitly {@link P_MmoStopMove_CS.verify|verify} messages.
     * @function encode
     * @memberof P_MmoStopMove_CS
     * @static
     * @param {P_MmoStopMove_CS.$Properties} message P_MmoStopMove_CS message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_MmoStopMove_CS.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.pos != null && $Object.hasOwnProperty.call(message, "pos"))
            $root.PB_Vector3.encode(message.pos, writer.uint32(/* id 1, wireType 2 =*/10).fork(), _depth + 1).ldelim();
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_MmoStopMove_CS message from the specified reader or buffer.
     * @function decode
     * @memberof P_MmoStopMove_CS
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_MmoStopMove_CS & P_MmoStopMove_CS.$Shape} P_MmoStopMove_CS
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_MmoStopMove_CS.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_MmoStopMove_CS();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 2)
                        break;
                    message.pos = $root.PB_Vector3.decode(reader, reader.uint32(), $undefined, _depth + 1, message.pos);
                    message._pos = "pos";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_MmoStopMove_CS;
})();

export const P_MmoSyncEntity_SC = $root.P_MmoSyncEntity_SC = (() => {

    /**
     * Properties of a P_MmoSyncEntity_SC.
     * @typedef {Object} P_MmoSyncEntity_SC.$Properties
     * @property {number|null} [obj_id] P_MmoSyncEntity_SC obj_id
     * @property {number|null} [owner_uid] P_MmoSyncEntity_SC owner_uid
     * @property {number|null} [obj_type] P_MmoSyncEntity_SC obj_type
     * @property {PB_Vector3.$Properties|null} [pos] P_MmoSyncEntity_SC pos
     * @property {string|null} [role_name] P_MmoSyncEntity_SC role_name
     * @property {number|null} [level] P_MmoSyncEntity_SC level
     * @property {number|null} [hp] P_MmoSyncEntity_SC hp
     * @property {number|null} [max_hp] P_MmoSyncEntity_SC max_hp
     * @property {boolean|null} [dead] P_MmoSyncEntity_SC dead
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_MmoSyncEntity_SC.
     * @exports IP_MmoSyncEntity_SC
     * @interface IP_MmoSyncEntity_SC
     * @augments P_MmoSyncEntity_SC.$Properties
     * @deprecated Use P_MmoSyncEntity_SC.$Properties instead.
     */

    /**
     * Shape of a P_MmoSyncEntity_SC.
     * @typedef {P_MmoSyncEntity_SC.$Properties} P_MmoSyncEntity_SC.$Shape
     */

    /**
     * Constructs a new P_MmoSyncEntity_SC.
     * @exports P_MmoSyncEntity_SC
     * @classdesc Represents a P_MmoSyncEntity_SC.
     * @constructor
     * @param {P_MmoSyncEntity_SC.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_MmoSyncEntity_SC = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_MmoSyncEntity_SC obj_id.
     * @member {number|null|undefined} obj_id
     * @memberof P_MmoSyncEntity_SC
     * @instance
     */
    P_MmoSyncEntity_SC.prototype.obj_id = null;

    /**
     * P_MmoSyncEntity_SC owner_uid.
     * @member {number|null|undefined} owner_uid
     * @memberof P_MmoSyncEntity_SC
     * @instance
     */
    P_MmoSyncEntity_SC.prototype.owner_uid = null;

    /**
     * P_MmoSyncEntity_SC obj_type.
     * @member {number|null|undefined} obj_type
     * @memberof P_MmoSyncEntity_SC
     * @instance
     */
    P_MmoSyncEntity_SC.prototype.obj_type = null;

    /**
     * P_MmoSyncEntity_SC pos.
     * @member {PB_Vector3.$Properties|null|undefined} pos
     * @memberof P_MmoSyncEntity_SC
     * @instance
     */
    P_MmoSyncEntity_SC.prototype.pos = null;

    /**
     * P_MmoSyncEntity_SC role_name.
     * @member {string|null|undefined} role_name
     * @memberof P_MmoSyncEntity_SC
     * @instance
     */
    P_MmoSyncEntity_SC.prototype.role_name = null;

    /**
     * P_MmoSyncEntity_SC level.
     * @member {number|null|undefined} level
     * @memberof P_MmoSyncEntity_SC
     * @instance
     */
    P_MmoSyncEntity_SC.prototype.level = null;

    /**
     * P_MmoSyncEntity_SC hp.
     * @member {number|null|undefined} hp
     * @memberof P_MmoSyncEntity_SC
     * @instance
     */
    P_MmoSyncEntity_SC.prototype.hp = null;

    /**
     * P_MmoSyncEntity_SC max_hp.
     * @member {number|null|undefined} max_hp
     * @memberof P_MmoSyncEntity_SC
     * @instance
     */
    P_MmoSyncEntity_SC.prototype.max_hp = null;

    /**
     * P_MmoSyncEntity_SC dead.
     * @member {boolean|null|undefined} dead
     * @memberof P_MmoSyncEntity_SC
     * @instance
     */
    P_MmoSyncEntity_SC.prototype.dead = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_MmoSyncEntity_SC.prototype, "_obj_id", {
        get: $util.oneOfGetter($oneOfFields = ["obj_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_MmoSyncEntity_SC.prototype, "_owner_uid", {
        get: $util.oneOfGetter($oneOfFields = ["owner_uid"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_MmoSyncEntity_SC.prototype, "_obj_type", {
        get: $util.oneOfGetter($oneOfFields = ["obj_type"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_MmoSyncEntity_SC.prototype, "_pos", {
        get: $util.oneOfGetter($oneOfFields = ["pos"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_MmoSyncEntity_SC.prototype, "_role_name", {
        get: $util.oneOfGetter($oneOfFields = ["role_name"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_MmoSyncEntity_SC.prototype, "_level", {
        get: $util.oneOfGetter($oneOfFields = ["level"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_MmoSyncEntity_SC.prototype, "_hp", {
        get: $util.oneOfGetter($oneOfFields = ["hp"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_MmoSyncEntity_SC.prototype, "_max_hp", {
        get: $util.oneOfGetter($oneOfFields = ["max_hp"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_MmoSyncEntity_SC.prototype, "_dead", {
        get: $util.oneOfGetter($oneOfFields = ["dead"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_MmoSyncEntity_SC instance using the specified properties.
     * @function create
     * @memberof P_MmoSyncEntity_SC
     * @static
     * @param {P_MmoSyncEntity_SC.$Properties=} [properties] Properties to set
     * @returns {P_MmoSyncEntity_SC} P_MmoSyncEntity_SC instance
     * @type {{
     *   (properties: P_MmoSyncEntity_SC.$Shape): P_MmoSyncEntity_SC & P_MmoSyncEntity_SC.$Shape;
     *   (properties?: P_MmoSyncEntity_SC.$Properties): P_MmoSyncEntity_SC;
     * }}
     */
    P_MmoSyncEntity_SC.create = function(properties) {
        return new P_MmoSyncEntity_SC(properties);
    };

    /**
     * Encodes the specified P_MmoSyncEntity_SC message. Does not implicitly {@link P_MmoSyncEntity_SC.verify|verify} messages.
     * @function encode
     * @memberof P_MmoSyncEntity_SC
     * @static
     * @param {P_MmoSyncEntity_SC.$Properties} message P_MmoSyncEntity_SC message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_MmoSyncEntity_SC.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.obj_id != null && $Object.hasOwnProperty.call(message, "obj_id"))
            writer.uint32(/* id 1, wireType 0 =*/8).uint64(message.obj_id);
        if (message.owner_uid != null && $Object.hasOwnProperty.call(message, "owner_uid"))
            writer.uint32(/* id 2, wireType 0 =*/16).uint64(message.owner_uid);
        if (message.obj_type != null && $Object.hasOwnProperty.call(message, "obj_type"))
            writer.uint32(/* id 3, wireType 0 =*/24).int32(message.obj_type);
        if (message.pos != null && $Object.hasOwnProperty.call(message, "pos"))
            $root.PB_Vector3.encode(message.pos, writer.uint32(/* id 4, wireType 2 =*/34).fork(), _depth + 1).ldelim();
        if (message.role_name != null && $Object.hasOwnProperty.call(message, "role_name"))
            writer.uint32(/* id 5, wireType 2 =*/42).string(message.role_name);
        if (message.level != null && $Object.hasOwnProperty.call(message, "level"))
            writer.uint32(/* id 6, wireType 0 =*/48).int32(message.level);
        if (message.hp != null && $Object.hasOwnProperty.call(message, "hp"))
            writer.uint32(/* id 7, wireType 0 =*/56).int32(message.hp);
        if (message.max_hp != null && $Object.hasOwnProperty.call(message, "max_hp"))
            writer.uint32(/* id 8, wireType 0 =*/64).int32(message.max_hp);
        if (message.dead != null && $Object.hasOwnProperty.call(message, "dead"))
            writer.uint32(/* id 9, wireType 0 =*/72).bool(message.dead);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_MmoSyncEntity_SC message from the specified reader or buffer.
     * @function decode
     * @memberof P_MmoSyncEntity_SC
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_MmoSyncEntity_SC & P_MmoSyncEntity_SC.$Shape} P_MmoSyncEntity_SC
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_MmoSyncEntity_SC.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_MmoSyncEntity_SC();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.obj_id = reader.uint64();
                    message._obj_id = "obj_id";
                    continue;
                }
            case 2: {
                    if (wireType !== 0)
                        break;
                    message.owner_uid = reader.uint64();
                    message._owner_uid = "owner_uid";
                    continue;
                }
            case 3: {
                    if (wireType !== 0)
                        break;
                    message.obj_type = reader.int32();
                    message._obj_type = "obj_type";
                    continue;
                }
            case 4: {
                    if (wireType !== 2)
                        break;
                    message.pos = $root.PB_Vector3.decode(reader, reader.uint32(), $undefined, _depth + 1, message.pos);
                    message._pos = "pos";
                    continue;
                }
            case 5: {
                    if (wireType !== 2)
                        break;
                    message.role_name = reader.stringVerify();
                    message._role_name = "role_name";
                    continue;
                }
            case 6: {
                    if (wireType !== 0)
                        break;
                    message.level = reader.int32();
                    message._level = "level";
                    continue;
                }
            case 7: {
                    if (wireType !== 0)
                        break;
                    message.hp = reader.int32();
                    message._hp = "hp";
                    continue;
                }
            case 8: {
                    if (wireType !== 0)
                        break;
                    message.max_hp = reader.int32();
                    message._max_hp = "max_hp";
                    continue;
                }
            case 9: {
                    if (wireType !== 0)
                        break;
                    message.dead = reader.bool();
                    message._dead = "dead";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_MmoSyncEntity_SC;
})();

export const P_MmoSyncLeaveEntity_SC = $root.P_MmoSyncLeaveEntity_SC = (() => {

    /**
     * Properties of a P_MmoSyncLeaveEntity_SC.
     * @typedef {Object} P_MmoSyncLeaveEntity_SC.$Properties
     * @property {number|null} [obj_id] P_MmoSyncLeaveEntity_SC obj_id
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_MmoSyncLeaveEntity_SC.
     * @exports IP_MmoSyncLeaveEntity_SC
     * @interface IP_MmoSyncLeaveEntity_SC
     * @augments P_MmoSyncLeaveEntity_SC.$Properties
     * @deprecated Use P_MmoSyncLeaveEntity_SC.$Properties instead.
     */

    /**
     * Shape of a P_MmoSyncLeaveEntity_SC.
     * @typedef {P_MmoSyncLeaveEntity_SC.$Properties} P_MmoSyncLeaveEntity_SC.$Shape
     */

    /**
     * Constructs a new P_MmoSyncLeaveEntity_SC.
     * @exports P_MmoSyncLeaveEntity_SC
     * @classdesc Represents a P_MmoSyncLeaveEntity_SC.
     * @constructor
     * @param {P_MmoSyncLeaveEntity_SC.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_MmoSyncLeaveEntity_SC = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_MmoSyncLeaveEntity_SC obj_id.
     * @member {number|null|undefined} obj_id
     * @memberof P_MmoSyncLeaveEntity_SC
     * @instance
     */
    P_MmoSyncLeaveEntity_SC.prototype.obj_id = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_MmoSyncLeaveEntity_SC.prototype, "_obj_id", {
        get: $util.oneOfGetter($oneOfFields = ["obj_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_MmoSyncLeaveEntity_SC instance using the specified properties.
     * @function create
     * @memberof P_MmoSyncLeaveEntity_SC
     * @static
     * @param {P_MmoSyncLeaveEntity_SC.$Properties=} [properties] Properties to set
     * @returns {P_MmoSyncLeaveEntity_SC} P_MmoSyncLeaveEntity_SC instance
     * @type {{
     *   (properties: P_MmoSyncLeaveEntity_SC.$Shape): P_MmoSyncLeaveEntity_SC & P_MmoSyncLeaveEntity_SC.$Shape;
     *   (properties?: P_MmoSyncLeaveEntity_SC.$Properties): P_MmoSyncLeaveEntity_SC;
     * }}
     */
    P_MmoSyncLeaveEntity_SC.create = function(properties) {
        return new P_MmoSyncLeaveEntity_SC(properties);
    };

    /**
     * Encodes the specified P_MmoSyncLeaveEntity_SC message. Does not implicitly {@link P_MmoSyncLeaveEntity_SC.verify|verify} messages.
     * @function encode
     * @memberof P_MmoSyncLeaveEntity_SC
     * @static
     * @param {P_MmoSyncLeaveEntity_SC.$Properties} message P_MmoSyncLeaveEntity_SC message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_MmoSyncLeaveEntity_SC.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.obj_id != null && $Object.hasOwnProperty.call(message, "obj_id"))
            writer.uint32(/* id 1, wireType 0 =*/8).uint64(message.obj_id);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_MmoSyncLeaveEntity_SC message from the specified reader or buffer.
     * @function decode
     * @memberof P_MmoSyncLeaveEntity_SC
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_MmoSyncLeaveEntity_SC & P_MmoSyncLeaveEntity_SC.$Shape} P_MmoSyncLeaveEntity_SC
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_MmoSyncLeaveEntity_SC.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_MmoSyncLeaveEntity_SC();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.obj_id = reader.uint64();
                    message._obj_id = "obj_id";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_MmoSyncLeaveEntity_SC;
})();

export const P_MmoSyncMove_SC = $root.P_MmoSyncMove_SC = (() => {

    /**
     * Properties of a P_MmoSyncMove_SC.
     * @typedef {Object} P_MmoSyncMove_SC.$Properties
     * @property {number|null} [obj_id] P_MmoSyncMove_SC obj_id
     * @property {PB_Vector3.$Properties|null} [pos] P_MmoSyncMove_SC pos
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_MmoSyncMove_SC.
     * @exports IP_MmoSyncMove_SC
     * @interface IP_MmoSyncMove_SC
     * @augments P_MmoSyncMove_SC.$Properties
     * @deprecated Use P_MmoSyncMove_SC.$Properties instead.
     */

    /**
     * Shape of a P_MmoSyncMove_SC.
     * @typedef {P_MmoSyncMove_SC.$Properties} P_MmoSyncMove_SC.$Shape
     */

    /**
     * Constructs a new P_MmoSyncMove_SC.
     * @exports P_MmoSyncMove_SC
     * @classdesc Represents a P_MmoSyncMove_SC.
     * @constructor
     * @param {P_MmoSyncMove_SC.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_MmoSyncMove_SC = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_MmoSyncMove_SC obj_id.
     * @member {number|null|undefined} obj_id
     * @memberof P_MmoSyncMove_SC
     * @instance
     */
    P_MmoSyncMove_SC.prototype.obj_id = null;

    /**
     * P_MmoSyncMove_SC pos.
     * @member {PB_Vector3.$Properties|null|undefined} pos
     * @memberof P_MmoSyncMove_SC
     * @instance
     */
    P_MmoSyncMove_SC.prototype.pos = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_MmoSyncMove_SC.prototype, "_obj_id", {
        get: $util.oneOfGetter($oneOfFields = ["obj_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_MmoSyncMove_SC.prototype, "_pos", {
        get: $util.oneOfGetter($oneOfFields = ["pos"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_MmoSyncMove_SC instance using the specified properties.
     * @function create
     * @memberof P_MmoSyncMove_SC
     * @static
     * @param {P_MmoSyncMove_SC.$Properties=} [properties] Properties to set
     * @returns {P_MmoSyncMove_SC} P_MmoSyncMove_SC instance
     * @type {{
     *   (properties: P_MmoSyncMove_SC.$Shape): P_MmoSyncMove_SC & P_MmoSyncMove_SC.$Shape;
     *   (properties?: P_MmoSyncMove_SC.$Properties): P_MmoSyncMove_SC;
     * }}
     */
    P_MmoSyncMove_SC.create = function(properties) {
        return new P_MmoSyncMove_SC(properties);
    };

    /**
     * Encodes the specified P_MmoSyncMove_SC message. Does not implicitly {@link P_MmoSyncMove_SC.verify|verify} messages.
     * @function encode
     * @memberof P_MmoSyncMove_SC
     * @static
     * @param {P_MmoSyncMove_SC.$Properties} message P_MmoSyncMove_SC message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_MmoSyncMove_SC.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.obj_id != null && $Object.hasOwnProperty.call(message, "obj_id"))
            writer.uint32(/* id 1, wireType 0 =*/8).uint64(message.obj_id);
        if (message.pos != null && $Object.hasOwnProperty.call(message, "pos"))
            $root.PB_Vector3.encode(message.pos, writer.uint32(/* id 2, wireType 2 =*/18).fork(), _depth + 1).ldelim();
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_MmoSyncMove_SC message from the specified reader or buffer.
     * @function decode
     * @memberof P_MmoSyncMove_SC
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_MmoSyncMove_SC & P_MmoSyncMove_SC.$Shape} P_MmoSyncMove_SC
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_MmoSyncMove_SC.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_MmoSyncMove_SC();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.obj_id = reader.uint64();
                    message._obj_id = "obj_id";
                    continue;
                }
            case 2: {
                    if (wireType !== 2)
                        break;
                    message.pos = $root.PB_Vector3.decode(reader, reader.uint32(), $undefined, _depth + 1, message.pos);
                    message._pos = "pos";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_MmoSyncMove_SC;
})();

export const P_MmoAttack_CS = $root.P_MmoAttack_CS = (() => {

    /**
     * Properties of a P_MmoAttack_CS.
     * @typedef {Object} P_MmoAttack_CS.$Properties
     * @property {number|null} [target_obj_id] P_MmoAttack_CS target_obj_id
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_MmoAttack_CS.
     * @exports IP_MmoAttack_CS
     * @interface IP_MmoAttack_CS
     * @augments P_MmoAttack_CS.$Properties
     * @deprecated Use P_MmoAttack_CS.$Properties instead.
     */

    /**
     * Shape of a P_MmoAttack_CS.
     * @typedef {P_MmoAttack_CS.$Properties} P_MmoAttack_CS.$Shape
     */

    /**
     * Constructs a new P_MmoAttack_CS.
     * @exports P_MmoAttack_CS
     * @classdesc Represents a P_MmoAttack_CS.
     * @constructor
     * @param {P_MmoAttack_CS.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_MmoAttack_CS = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_MmoAttack_CS target_obj_id.
     * @member {number|null|undefined} target_obj_id
     * @memberof P_MmoAttack_CS
     * @instance
     */
    P_MmoAttack_CS.prototype.target_obj_id = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_MmoAttack_CS.prototype, "_target_obj_id", {
        get: $util.oneOfGetter($oneOfFields = ["target_obj_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_MmoAttack_CS instance using the specified properties.
     * @function create
     * @memberof P_MmoAttack_CS
     * @static
     * @param {P_MmoAttack_CS.$Properties=} [properties] Properties to set
     * @returns {P_MmoAttack_CS} P_MmoAttack_CS instance
     * @type {{
     *   (properties: P_MmoAttack_CS.$Shape): P_MmoAttack_CS & P_MmoAttack_CS.$Shape;
     *   (properties?: P_MmoAttack_CS.$Properties): P_MmoAttack_CS;
     * }}
     */
    P_MmoAttack_CS.create = function(properties) {
        return new P_MmoAttack_CS(properties);
    };

    /**
     * Encodes the specified P_MmoAttack_CS message. Does not implicitly {@link P_MmoAttack_CS.verify|verify} messages.
     * @function encode
     * @memberof P_MmoAttack_CS
     * @static
     * @param {P_MmoAttack_CS.$Properties} message P_MmoAttack_CS message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_MmoAttack_CS.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.target_obj_id != null && $Object.hasOwnProperty.call(message, "target_obj_id"))
            writer.uint32(/* id 1, wireType 0 =*/8).uint64(message.target_obj_id);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_MmoAttack_CS message from the specified reader or buffer.
     * @function decode
     * @memberof P_MmoAttack_CS
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_MmoAttack_CS & P_MmoAttack_CS.$Shape} P_MmoAttack_CS
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_MmoAttack_CS.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_MmoAttack_CS();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.target_obj_id = reader.uint64();
                    message._target_obj_id = "target_obj_id";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_MmoAttack_CS;
})();

export const P_MmoSkill_CS = $root.P_MmoSkill_CS = (() => {

    /**
     * Properties of a P_MmoSkill_CS.
     * @typedef {Object} P_MmoSkill_CS.$Properties
     * @property {number|null} [skill_id] P_MmoSkill_CS skill_id
     * @property {number|null} [target_obj_id] P_MmoSkill_CS target_obj_id
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_MmoSkill_CS.
     * @exports IP_MmoSkill_CS
     * @interface IP_MmoSkill_CS
     * @augments P_MmoSkill_CS.$Properties
     * @deprecated Use P_MmoSkill_CS.$Properties instead.
     */

    /**
     * Shape of a P_MmoSkill_CS.
     * @typedef {P_MmoSkill_CS.$Properties} P_MmoSkill_CS.$Shape
     */

    /**
     * Constructs a new P_MmoSkill_CS.
     * @exports P_MmoSkill_CS
     * @classdesc Represents a P_MmoSkill_CS.
     * @constructor
     * @param {P_MmoSkill_CS.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_MmoSkill_CS = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_MmoSkill_CS skill_id.
     * @member {number|null|undefined} skill_id
     * @memberof P_MmoSkill_CS
     * @instance
     */
    P_MmoSkill_CS.prototype.skill_id = null;

    /**
     * P_MmoSkill_CS target_obj_id.
     * @member {number|null|undefined} target_obj_id
     * @memberof P_MmoSkill_CS
     * @instance
     */
    P_MmoSkill_CS.prototype.target_obj_id = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_MmoSkill_CS.prototype, "_skill_id", {
        get: $util.oneOfGetter($oneOfFields = ["skill_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_MmoSkill_CS.prototype, "_target_obj_id", {
        get: $util.oneOfGetter($oneOfFields = ["target_obj_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_MmoSkill_CS instance using the specified properties.
     * @function create
     * @memberof P_MmoSkill_CS
     * @static
     * @param {P_MmoSkill_CS.$Properties=} [properties] Properties to set
     * @returns {P_MmoSkill_CS} P_MmoSkill_CS instance
     * @type {{
     *   (properties: P_MmoSkill_CS.$Shape): P_MmoSkill_CS & P_MmoSkill_CS.$Shape;
     *   (properties?: P_MmoSkill_CS.$Properties): P_MmoSkill_CS;
     * }}
     */
    P_MmoSkill_CS.create = function(properties) {
        return new P_MmoSkill_CS(properties);
    };

    /**
     * Encodes the specified P_MmoSkill_CS message. Does not implicitly {@link P_MmoSkill_CS.verify|verify} messages.
     * @function encode
     * @memberof P_MmoSkill_CS
     * @static
     * @param {P_MmoSkill_CS.$Properties} message P_MmoSkill_CS message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_MmoSkill_CS.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.skill_id != null && $Object.hasOwnProperty.call(message, "skill_id"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.skill_id);
        if (message.target_obj_id != null && $Object.hasOwnProperty.call(message, "target_obj_id"))
            writer.uint32(/* id 2, wireType 0 =*/16).uint64(message.target_obj_id);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_MmoSkill_CS message from the specified reader or buffer.
     * @function decode
     * @memberof P_MmoSkill_CS
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_MmoSkill_CS & P_MmoSkill_CS.$Shape} P_MmoSkill_CS
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_MmoSkill_CS.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_MmoSkill_CS();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.skill_id = reader.int32();
                    message._skill_id = "skill_id";
                    continue;
                }
            case 2: {
                    if (wireType !== 0)
                        break;
                    message.target_obj_id = reader.uint64();
                    message._target_obj_id = "target_obj_id";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_MmoSkill_CS;
})();

export const P_MmoDamage_SC = $root.P_MmoDamage_SC = (() => {

    /**
     * Properties of a P_MmoDamage_SC.
     * @typedef {Object} P_MmoDamage_SC.$Properties
     * @property {number|null} [obj_id] P_MmoDamage_SC obj_id
     * @property {number|null} [attacker_uid] P_MmoDamage_SC attacker_uid
     * @property {number|null} [damage] P_MmoDamage_SC damage
     * @property {number|null} [hp] P_MmoDamage_SC hp
     * @property {boolean|null} [dead] P_MmoDamage_SC dead
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_MmoDamage_SC.
     * @exports IP_MmoDamage_SC
     * @interface IP_MmoDamage_SC
     * @augments P_MmoDamage_SC.$Properties
     * @deprecated Use P_MmoDamage_SC.$Properties instead.
     */

    /**
     * Shape of a P_MmoDamage_SC.
     * @typedef {P_MmoDamage_SC.$Properties} P_MmoDamage_SC.$Shape
     */

    /**
     * Constructs a new P_MmoDamage_SC.
     * @exports P_MmoDamage_SC
     * @classdesc Represents a P_MmoDamage_SC.
     * @constructor
     * @param {P_MmoDamage_SC.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_MmoDamage_SC = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_MmoDamage_SC obj_id.
     * @member {number|null|undefined} obj_id
     * @memberof P_MmoDamage_SC
     * @instance
     */
    P_MmoDamage_SC.prototype.obj_id = null;

    /**
     * P_MmoDamage_SC attacker_uid.
     * @member {number|null|undefined} attacker_uid
     * @memberof P_MmoDamage_SC
     * @instance
     */
    P_MmoDamage_SC.prototype.attacker_uid = null;

    /**
     * P_MmoDamage_SC damage.
     * @member {number|null|undefined} damage
     * @memberof P_MmoDamage_SC
     * @instance
     */
    P_MmoDamage_SC.prototype.damage = null;

    /**
     * P_MmoDamage_SC hp.
     * @member {number|null|undefined} hp
     * @memberof P_MmoDamage_SC
     * @instance
     */
    P_MmoDamage_SC.prototype.hp = null;

    /**
     * P_MmoDamage_SC dead.
     * @member {boolean|null|undefined} dead
     * @memberof P_MmoDamage_SC
     * @instance
     */
    P_MmoDamage_SC.prototype.dead = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_MmoDamage_SC.prototype, "_obj_id", {
        get: $util.oneOfGetter($oneOfFields = ["obj_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_MmoDamage_SC.prototype, "_attacker_uid", {
        get: $util.oneOfGetter($oneOfFields = ["attacker_uid"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_MmoDamage_SC.prototype, "_damage", {
        get: $util.oneOfGetter($oneOfFields = ["damage"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_MmoDamage_SC.prototype, "_hp", {
        get: $util.oneOfGetter($oneOfFields = ["hp"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_MmoDamage_SC.prototype, "_dead", {
        get: $util.oneOfGetter($oneOfFields = ["dead"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_MmoDamage_SC instance using the specified properties.
     * @function create
     * @memberof P_MmoDamage_SC
     * @static
     * @param {P_MmoDamage_SC.$Properties=} [properties] Properties to set
     * @returns {P_MmoDamage_SC} P_MmoDamage_SC instance
     * @type {{
     *   (properties: P_MmoDamage_SC.$Shape): P_MmoDamage_SC & P_MmoDamage_SC.$Shape;
     *   (properties?: P_MmoDamage_SC.$Properties): P_MmoDamage_SC;
     * }}
     */
    P_MmoDamage_SC.create = function(properties) {
        return new P_MmoDamage_SC(properties);
    };

    /**
     * Encodes the specified P_MmoDamage_SC message. Does not implicitly {@link P_MmoDamage_SC.verify|verify} messages.
     * @function encode
     * @memberof P_MmoDamage_SC
     * @static
     * @param {P_MmoDamage_SC.$Properties} message P_MmoDamage_SC message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_MmoDamage_SC.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.obj_id != null && $Object.hasOwnProperty.call(message, "obj_id"))
            writer.uint32(/* id 1, wireType 0 =*/8).uint64(message.obj_id);
        if (message.attacker_uid != null && $Object.hasOwnProperty.call(message, "attacker_uid"))
            writer.uint32(/* id 2, wireType 0 =*/16).uint64(message.attacker_uid);
        if (message.damage != null && $Object.hasOwnProperty.call(message, "damage"))
            writer.uint32(/* id 3, wireType 0 =*/24).int32(message.damage);
        if (message.hp != null && $Object.hasOwnProperty.call(message, "hp"))
            writer.uint32(/* id 4, wireType 0 =*/32).int32(message.hp);
        if (message.dead != null && $Object.hasOwnProperty.call(message, "dead"))
            writer.uint32(/* id 5, wireType 0 =*/40).bool(message.dead);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_MmoDamage_SC message from the specified reader or buffer.
     * @function decode
     * @memberof P_MmoDamage_SC
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_MmoDamage_SC & P_MmoDamage_SC.$Shape} P_MmoDamage_SC
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_MmoDamage_SC.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_MmoDamage_SC();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.obj_id = reader.uint64();
                    message._obj_id = "obj_id";
                    continue;
                }
            case 2: {
                    if (wireType !== 0)
                        break;
                    message.attacker_uid = reader.uint64();
                    message._attacker_uid = "attacker_uid";
                    continue;
                }
            case 3: {
                    if (wireType !== 0)
                        break;
                    message.damage = reader.int32();
                    message._damage = "damage";
                    continue;
                }
            case 4: {
                    if (wireType !== 0)
                        break;
                    message.hp = reader.int32();
                    message._hp = "hp";
                    continue;
                }
            case 5: {
                    if (wireType !== 0)
                        break;
                    message.dead = reader.bool();
                    message._dead = "dead";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_MmoDamage_SC;
})();

export const P_MmoRoleState_SC = $root.P_MmoRoleState_SC = (() => {

    /**
     * Properties of a P_MmoRoleState_SC.
     * @typedef {Object} P_MmoRoleState_SC.$Properties
     * @property {number|null} [obj_id] P_MmoRoleState_SC obj_id
     * @property {number|null} [owner_uid] P_MmoRoleState_SC owner_uid
     * @property {number|null} [hp] P_MmoRoleState_SC hp
     * @property {number|null} [max_hp] P_MmoRoleState_SC max_hp
     * @property {boolean|null} [dead] P_MmoRoleState_SC dead
     * @property {number|null} [value] P_MmoRoleState_SC value
     * @property {PB_Vector3.$Properties|null} [pos] P_MmoRoleState_SC pos
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_MmoRoleState_SC.
     * @exports IP_MmoRoleState_SC
     * @interface IP_MmoRoleState_SC
     * @augments P_MmoRoleState_SC.$Properties
     * @deprecated Use P_MmoRoleState_SC.$Properties instead.
     */

    /**
     * Shape of a P_MmoRoleState_SC.
     * @typedef {P_MmoRoleState_SC.$Properties} P_MmoRoleState_SC.$Shape
     */

    /**
     * Constructs a new P_MmoRoleState_SC.
     * @exports P_MmoRoleState_SC
     * @classdesc Represents a P_MmoRoleState_SC.
     * @constructor
     * @param {P_MmoRoleState_SC.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_MmoRoleState_SC = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_MmoRoleState_SC obj_id.
     * @member {number|null|undefined} obj_id
     * @memberof P_MmoRoleState_SC
     * @instance
     */
    P_MmoRoleState_SC.prototype.obj_id = null;

    /**
     * P_MmoRoleState_SC owner_uid.
     * @member {number|null|undefined} owner_uid
     * @memberof P_MmoRoleState_SC
     * @instance
     */
    P_MmoRoleState_SC.prototype.owner_uid = null;

    /**
     * P_MmoRoleState_SC hp.
     * @member {number|null|undefined} hp
     * @memberof P_MmoRoleState_SC
     * @instance
     */
    P_MmoRoleState_SC.prototype.hp = null;

    /**
     * P_MmoRoleState_SC max_hp.
     * @member {number|null|undefined} max_hp
     * @memberof P_MmoRoleState_SC
     * @instance
     */
    P_MmoRoleState_SC.prototype.max_hp = null;

    /**
     * P_MmoRoleState_SC dead.
     * @member {boolean|null|undefined} dead
     * @memberof P_MmoRoleState_SC
     * @instance
     */
    P_MmoRoleState_SC.prototype.dead = null;

    /**
     * P_MmoRoleState_SC value.
     * @member {number|null|undefined} value
     * @memberof P_MmoRoleState_SC
     * @instance
     */
    P_MmoRoleState_SC.prototype.value = null;

    /**
     * P_MmoRoleState_SC pos.
     * @member {PB_Vector3.$Properties|null|undefined} pos
     * @memberof P_MmoRoleState_SC
     * @instance
     */
    P_MmoRoleState_SC.prototype.pos = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_MmoRoleState_SC.prototype, "_obj_id", {
        get: $util.oneOfGetter($oneOfFields = ["obj_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_MmoRoleState_SC.prototype, "_owner_uid", {
        get: $util.oneOfGetter($oneOfFields = ["owner_uid"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_MmoRoleState_SC.prototype, "_hp", {
        get: $util.oneOfGetter($oneOfFields = ["hp"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_MmoRoleState_SC.prototype, "_max_hp", {
        get: $util.oneOfGetter($oneOfFields = ["max_hp"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_MmoRoleState_SC.prototype, "_dead", {
        get: $util.oneOfGetter($oneOfFields = ["dead"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_MmoRoleState_SC.prototype, "_value", {
        get: $util.oneOfGetter($oneOfFields = ["value"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_MmoRoleState_SC.prototype, "_pos", {
        get: $util.oneOfGetter($oneOfFields = ["pos"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_MmoRoleState_SC instance using the specified properties.
     * @function create
     * @memberof P_MmoRoleState_SC
     * @static
     * @param {P_MmoRoleState_SC.$Properties=} [properties] Properties to set
     * @returns {P_MmoRoleState_SC} P_MmoRoleState_SC instance
     * @type {{
     *   (properties: P_MmoRoleState_SC.$Shape): P_MmoRoleState_SC & P_MmoRoleState_SC.$Shape;
     *   (properties?: P_MmoRoleState_SC.$Properties): P_MmoRoleState_SC;
     * }}
     */
    P_MmoRoleState_SC.create = function(properties) {
        return new P_MmoRoleState_SC(properties);
    };

    /**
     * Encodes the specified P_MmoRoleState_SC message. Does not implicitly {@link P_MmoRoleState_SC.verify|verify} messages.
     * @function encode
     * @memberof P_MmoRoleState_SC
     * @static
     * @param {P_MmoRoleState_SC.$Properties} message P_MmoRoleState_SC message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_MmoRoleState_SC.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.obj_id != null && $Object.hasOwnProperty.call(message, "obj_id"))
            writer.uint32(/* id 1, wireType 0 =*/8).uint64(message.obj_id);
        if (message.owner_uid != null && $Object.hasOwnProperty.call(message, "owner_uid"))
            writer.uint32(/* id 2, wireType 0 =*/16).uint64(message.owner_uid);
        if (message.hp != null && $Object.hasOwnProperty.call(message, "hp"))
            writer.uint32(/* id 3, wireType 0 =*/24).int32(message.hp);
        if (message.max_hp != null && $Object.hasOwnProperty.call(message, "max_hp"))
            writer.uint32(/* id 4, wireType 0 =*/32).int32(message.max_hp);
        if (message.dead != null && $Object.hasOwnProperty.call(message, "dead"))
            writer.uint32(/* id 5, wireType 0 =*/40).bool(message.dead);
        if (message.value != null && $Object.hasOwnProperty.call(message, "value"))
            writer.uint32(/* id 6, wireType 0 =*/48).int32(message.value);
        if (message.pos != null && $Object.hasOwnProperty.call(message, "pos"))
            $root.PB_Vector3.encode(message.pos, writer.uint32(/* id 7, wireType 2 =*/58).fork(), _depth + 1).ldelim();
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_MmoRoleState_SC message from the specified reader or buffer.
     * @function decode
     * @memberof P_MmoRoleState_SC
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_MmoRoleState_SC & P_MmoRoleState_SC.$Shape} P_MmoRoleState_SC
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_MmoRoleState_SC.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_MmoRoleState_SC();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.obj_id = reader.uint64();
                    message._obj_id = "obj_id";
                    continue;
                }
            case 2: {
                    if (wireType !== 0)
                        break;
                    message.owner_uid = reader.uint64();
                    message._owner_uid = "owner_uid";
                    continue;
                }
            case 3: {
                    if (wireType !== 0)
                        break;
                    message.hp = reader.int32();
                    message._hp = "hp";
                    continue;
                }
            case 4: {
                    if (wireType !== 0)
                        break;
                    message.max_hp = reader.int32();
                    message._max_hp = "max_hp";
                    continue;
                }
            case 5: {
                    if (wireType !== 0)
                        break;
                    message.dead = reader.bool();
                    message._dead = "dead";
                    continue;
                }
            case 6: {
                    if (wireType !== 0)
                        break;
                    message.value = reader.int32();
                    message._value = "value";
                    continue;
                }
            case 7: {
                    if (wireType !== 2)
                        break;
                    message.pos = $root.PB_Vector3.decode(reader, reader.uint32(), $undefined, _depth + 1, message.pos);
                    message._pos = "pos";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_MmoRoleState_SC;
})();

export const P_SceneEnter_CS = $root.P_SceneEnter_CS = (() => {

    /**
     * Properties of a P_SceneEnter_CS.
     * @typedef {Object} P_SceneEnter_CS.$Properties
     * @property {number|null} [scene_id] P_SceneEnter_CS scene_id
     * @property {number|null} [activity_id] P_SceneEnter_CS activity_id
     * @property {number|null} [line_id] P_SceneEnter_CS line_id
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_SceneEnter_CS.
     * @exports IP_SceneEnter_CS
     * @interface IP_SceneEnter_CS
     * @augments P_SceneEnter_CS.$Properties
     * @deprecated Use P_SceneEnter_CS.$Properties instead.
     */

    /**
     * Shape of a P_SceneEnter_CS.
     * @typedef {P_SceneEnter_CS.$Properties} P_SceneEnter_CS.$Shape
     */

    /**
     * Constructs a new P_SceneEnter_CS.
     * @exports P_SceneEnter_CS
     * @classdesc Represents a P_SceneEnter_CS.
     * @constructor
     * @param {P_SceneEnter_CS.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_SceneEnter_CS = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_SceneEnter_CS scene_id.
     * @member {number|null|undefined} scene_id
     * @memberof P_SceneEnter_CS
     * @instance
     */
    P_SceneEnter_CS.prototype.scene_id = null;

    /**
     * P_SceneEnter_CS activity_id.
     * @member {number|null|undefined} activity_id
     * @memberof P_SceneEnter_CS
     * @instance
     */
    P_SceneEnter_CS.prototype.activity_id = null;

    /**
     * P_SceneEnter_CS line_id.
     * @member {number|null|undefined} line_id
     * @memberof P_SceneEnter_CS
     * @instance
     */
    P_SceneEnter_CS.prototype.line_id = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_SceneEnter_CS.prototype, "_scene_id", {
        get: $util.oneOfGetter($oneOfFields = ["scene_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_SceneEnter_CS.prototype, "_activity_id", {
        get: $util.oneOfGetter($oneOfFields = ["activity_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_SceneEnter_CS.prototype, "_line_id", {
        get: $util.oneOfGetter($oneOfFields = ["line_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_SceneEnter_CS instance using the specified properties.
     * @function create
     * @memberof P_SceneEnter_CS
     * @static
     * @param {P_SceneEnter_CS.$Properties=} [properties] Properties to set
     * @returns {P_SceneEnter_CS} P_SceneEnter_CS instance
     * @type {{
     *   (properties: P_SceneEnter_CS.$Shape): P_SceneEnter_CS & P_SceneEnter_CS.$Shape;
     *   (properties?: P_SceneEnter_CS.$Properties): P_SceneEnter_CS;
     * }}
     */
    P_SceneEnter_CS.create = function(properties) {
        return new P_SceneEnter_CS(properties);
    };

    /**
     * Encodes the specified P_SceneEnter_CS message. Does not implicitly {@link P_SceneEnter_CS.verify|verify} messages.
     * @function encode
     * @memberof P_SceneEnter_CS
     * @static
     * @param {P_SceneEnter_CS.$Properties} message P_SceneEnter_CS message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_SceneEnter_CS.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.scene_id != null && $Object.hasOwnProperty.call(message, "scene_id"))
            writer.uint32(/* id 1, wireType 0 =*/8).uint32(message.scene_id);
        if (message.activity_id != null && $Object.hasOwnProperty.call(message, "activity_id"))
            writer.uint32(/* id 2, wireType 0 =*/16).uint32(message.activity_id);
        if (message.line_id != null && $Object.hasOwnProperty.call(message, "line_id"))
            writer.uint32(/* id 3, wireType 0 =*/24).uint32(message.line_id);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_SceneEnter_CS message from the specified reader or buffer.
     * @function decode
     * @memberof P_SceneEnter_CS
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_SceneEnter_CS & P_SceneEnter_CS.$Shape} P_SceneEnter_CS
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_SceneEnter_CS.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_SceneEnter_CS();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.scene_id = reader.uint32();
                    message._scene_id = "scene_id";
                    continue;
                }
            case 2: {
                    if (wireType !== 0)
                        break;
                    message.activity_id = reader.uint32();
                    message._activity_id = "activity_id";
                    continue;
                }
            case 3: {
                    if (wireType !== 0)
                        break;
                    message.line_id = reader.uint32();
                    message._line_id = "line_id";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_SceneEnter_CS;
})();

export const P_SceneEnter_SC = $root.P_SceneEnter_SC = (() => {

    /**
     * Properties of a P_SceneEnter_SC.
     * @typedef {Object} P_SceneEnter_SC.$Properties
     * @property {boolean|null} [success] P_SceneEnter_SC success
     * @property {string|null} [error] P_SceneEnter_SC error
     * @property {number|null} [scene_id] P_SceneEnter_SC scene_id
     * @property {boolean|null} [remote_scene] P_SceneEnter_SC remote_scene
     * @property {number|null} [line_id] P_SceneEnter_SC line_id
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_SceneEnter_SC.
     * @exports IP_SceneEnter_SC
     * @interface IP_SceneEnter_SC
     * @augments P_SceneEnter_SC.$Properties
     * @deprecated Use P_SceneEnter_SC.$Properties instead.
     */

    /**
     * Shape of a P_SceneEnter_SC.
     * @typedef {P_SceneEnter_SC.$Properties} P_SceneEnter_SC.$Shape
     */

    /**
     * Constructs a new P_SceneEnter_SC.
     * @exports P_SceneEnter_SC
     * @classdesc Represents a P_SceneEnter_SC.
     * @constructor
     * @param {P_SceneEnter_SC.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_SceneEnter_SC = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_SceneEnter_SC success.
     * @member {boolean|null|undefined} success
     * @memberof P_SceneEnter_SC
     * @instance
     */
    P_SceneEnter_SC.prototype.success = null;

    /**
     * P_SceneEnter_SC error.
     * @member {string|null|undefined} error
     * @memberof P_SceneEnter_SC
     * @instance
     */
    P_SceneEnter_SC.prototype.error = null;

    /**
     * P_SceneEnter_SC scene_id.
     * @member {number|null|undefined} scene_id
     * @memberof P_SceneEnter_SC
     * @instance
     */
    P_SceneEnter_SC.prototype.scene_id = null;

    /**
     * P_SceneEnter_SC remote_scene.
     * @member {boolean|null|undefined} remote_scene
     * @memberof P_SceneEnter_SC
     * @instance
     */
    P_SceneEnter_SC.prototype.remote_scene = null;

    /**
     * P_SceneEnter_SC line_id.
     * @member {number|null|undefined} line_id
     * @memberof P_SceneEnter_SC
     * @instance
     */
    P_SceneEnter_SC.prototype.line_id = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_SceneEnter_SC.prototype, "_success", {
        get: $util.oneOfGetter($oneOfFields = ["success"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_SceneEnter_SC.prototype, "_error", {
        get: $util.oneOfGetter($oneOfFields = ["error"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_SceneEnter_SC.prototype, "_scene_id", {
        get: $util.oneOfGetter($oneOfFields = ["scene_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_SceneEnter_SC.prototype, "_remote_scene", {
        get: $util.oneOfGetter($oneOfFields = ["remote_scene"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_SceneEnter_SC.prototype, "_line_id", {
        get: $util.oneOfGetter($oneOfFields = ["line_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_SceneEnter_SC instance using the specified properties.
     * @function create
     * @memberof P_SceneEnter_SC
     * @static
     * @param {P_SceneEnter_SC.$Properties=} [properties] Properties to set
     * @returns {P_SceneEnter_SC} P_SceneEnter_SC instance
     * @type {{
     *   (properties: P_SceneEnter_SC.$Shape): P_SceneEnter_SC & P_SceneEnter_SC.$Shape;
     *   (properties?: P_SceneEnter_SC.$Properties): P_SceneEnter_SC;
     * }}
     */
    P_SceneEnter_SC.create = function(properties) {
        return new P_SceneEnter_SC(properties);
    };

    /**
     * Encodes the specified P_SceneEnter_SC message. Does not implicitly {@link P_SceneEnter_SC.verify|verify} messages.
     * @function encode
     * @memberof P_SceneEnter_SC
     * @static
     * @param {P_SceneEnter_SC.$Properties} message P_SceneEnter_SC message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_SceneEnter_SC.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.success != null && $Object.hasOwnProperty.call(message, "success"))
            writer.uint32(/* id 1, wireType 0 =*/8).bool(message.success);
        if (message.error != null && $Object.hasOwnProperty.call(message, "error"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.error);
        if (message.scene_id != null && $Object.hasOwnProperty.call(message, "scene_id"))
            writer.uint32(/* id 3, wireType 0 =*/24).uint32(message.scene_id);
        if (message.remote_scene != null && $Object.hasOwnProperty.call(message, "remote_scene"))
            writer.uint32(/* id 4, wireType 0 =*/32).bool(message.remote_scene);
        if (message.line_id != null && $Object.hasOwnProperty.call(message, "line_id"))
            writer.uint32(/* id 5, wireType 0 =*/40).uint32(message.line_id);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_SceneEnter_SC message from the specified reader or buffer.
     * @function decode
     * @memberof P_SceneEnter_SC
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_SceneEnter_SC & P_SceneEnter_SC.$Shape} P_SceneEnter_SC
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_SceneEnter_SC.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_SceneEnter_SC();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.success = reader.bool();
                    message._success = "success";
                    continue;
                }
            case 2: {
                    if (wireType !== 2)
                        break;
                    message.error = reader.stringVerify();
                    message._error = "error";
                    continue;
                }
            case 3: {
                    if (wireType !== 0)
                        break;
                    message.scene_id = reader.uint32();
                    message._scene_id = "scene_id";
                    continue;
                }
            case 4: {
                    if (wireType !== 0)
                        break;
                    message.remote_scene = reader.bool();
                    message._remote_scene = "remote_scene";
                    continue;
                }
            case 5: {
                    if (wireType !== 0)
                        break;
                    message.line_id = reader.uint32();
                    message._line_id = "line_id";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_SceneEnter_SC;
})();

export const P_SceneLeave_CS = $root.P_SceneLeave_CS = (() => {

    /**
     * Properties of a P_SceneLeave_CS.
     * @typedef {Object} P_SceneLeave_CS.$Properties
     * @property {number|null} [scene_id] P_SceneLeave_CS scene_id
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_SceneLeave_CS.
     * @exports IP_SceneLeave_CS
     * @interface IP_SceneLeave_CS
     * @augments P_SceneLeave_CS.$Properties
     * @deprecated Use P_SceneLeave_CS.$Properties instead.
     */

    /**
     * Shape of a P_SceneLeave_CS.
     * @typedef {P_SceneLeave_CS.$Properties} P_SceneLeave_CS.$Shape
     */

    /**
     * Constructs a new P_SceneLeave_CS.
     * @exports P_SceneLeave_CS
     * @classdesc Represents a P_SceneLeave_CS.
     * @constructor
     * @param {P_SceneLeave_CS.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_SceneLeave_CS = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_SceneLeave_CS scene_id.
     * @member {number|null|undefined} scene_id
     * @memberof P_SceneLeave_CS
     * @instance
     */
    P_SceneLeave_CS.prototype.scene_id = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_SceneLeave_CS.prototype, "_scene_id", {
        get: $util.oneOfGetter($oneOfFields = ["scene_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_SceneLeave_CS instance using the specified properties.
     * @function create
     * @memberof P_SceneLeave_CS
     * @static
     * @param {P_SceneLeave_CS.$Properties=} [properties] Properties to set
     * @returns {P_SceneLeave_CS} P_SceneLeave_CS instance
     * @type {{
     *   (properties: P_SceneLeave_CS.$Shape): P_SceneLeave_CS & P_SceneLeave_CS.$Shape;
     *   (properties?: P_SceneLeave_CS.$Properties): P_SceneLeave_CS;
     * }}
     */
    P_SceneLeave_CS.create = function(properties) {
        return new P_SceneLeave_CS(properties);
    };

    /**
     * Encodes the specified P_SceneLeave_CS message. Does not implicitly {@link P_SceneLeave_CS.verify|verify} messages.
     * @function encode
     * @memberof P_SceneLeave_CS
     * @static
     * @param {P_SceneLeave_CS.$Properties} message P_SceneLeave_CS message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_SceneLeave_CS.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.scene_id != null && $Object.hasOwnProperty.call(message, "scene_id"))
            writer.uint32(/* id 1, wireType 0 =*/8).uint32(message.scene_id);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_SceneLeave_CS message from the specified reader or buffer.
     * @function decode
     * @memberof P_SceneLeave_CS
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_SceneLeave_CS & P_SceneLeave_CS.$Shape} P_SceneLeave_CS
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_SceneLeave_CS.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_SceneLeave_CS();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.scene_id = reader.uint32();
                    message._scene_id = "scene_id";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_SceneLeave_CS;
})();

export const P_SceneLeave_SC = $root.P_SceneLeave_SC = (() => {

    /**
     * Properties of a P_SceneLeave_SC.
     * @typedef {Object} P_SceneLeave_SC.$Properties
     * @property {boolean|null} [success] P_SceneLeave_SC success
     * @property {string|null} [error] P_SceneLeave_SC error
     * @property {number|null} [scene_id] P_SceneLeave_SC scene_id
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_SceneLeave_SC.
     * @exports IP_SceneLeave_SC
     * @interface IP_SceneLeave_SC
     * @augments P_SceneLeave_SC.$Properties
     * @deprecated Use P_SceneLeave_SC.$Properties instead.
     */

    /**
     * Shape of a P_SceneLeave_SC.
     * @typedef {P_SceneLeave_SC.$Properties} P_SceneLeave_SC.$Shape
     */

    /**
     * Constructs a new P_SceneLeave_SC.
     * @exports P_SceneLeave_SC
     * @classdesc Represents a P_SceneLeave_SC.
     * @constructor
     * @param {P_SceneLeave_SC.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_SceneLeave_SC = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_SceneLeave_SC success.
     * @member {boolean|null|undefined} success
     * @memberof P_SceneLeave_SC
     * @instance
     */
    P_SceneLeave_SC.prototype.success = null;

    /**
     * P_SceneLeave_SC error.
     * @member {string|null|undefined} error
     * @memberof P_SceneLeave_SC
     * @instance
     */
    P_SceneLeave_SC.prototype.error = null;

    /**
     * P_SceneLeave_SC scene_id.
     * @member {number|null|undefined} scene_id
     * @memberof P_SceneLeave_SC
     * @instance
     */
    P_SceneLeave_SC.prototype.scene_id = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_SceneLeave_SC.prototype, "_success", {
        get: $util.oneOfGetter($oneOfFields = ["success"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_SceneLeave_SC.prototype, "_error", {
        get: $util.oneOfGetter($oneOfFields = ["error"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_SceneLeave_SC.prototype, "_scene_id", {
        get: $util.oneOfGetter($oneOfFields = ["scene_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_SceneLeave_SC instance using the specified properties.
     * @function create
     * @memberof P_SceneLeave_SC
     * @static
     * @param {P_SceneLeave_SC.$Properties=} [properties] Properties to set
     * @returns {P_SceneLeave_SC} P_SceneLeave_SC instance
     * @type {{
     *   (properties: P_SceneLeave_SC.$Shape): P_SceneLeave_SC & P_SceneLeave_SC.$Shape;
     *   (properties?: P_SceneLeave_SC.$Properties): P_SceneLeave_SC;
     * }}
     */
    P_SceneLeave_SC.create = function(properties) {
        return new P_SceneLeave_SC(properties);
    };

    /**
     * Encodes the specified P_SceneLeave_SC message. Does not implicitly {@link P_SceneLeave_SC.verify|verify} messages.
     * @function encode
     * @memberof P_SceneLeave_SC
     * @static
     * @param {P_SceneLeave_SC.$Properties} message P_SceneLeave_SC message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_SceneLeave_SC.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.success != null && $Object.hasOwnProperty.call(message, "success"))
            writer.uint32(/* id 1, wireType 0 =*/8).bool(message.success);
        if (message.error != null && $Object.hasOwnProperty.call(message, "error"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.error);
        if (message.scene_id != null && $Object.hasOwnProperty.call(message, "scene_id"))
            writer.uint32(/* id 3, wireType 0 =*/24).uint64(message.scene_id);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_SceneLeave_SC message from the specified reader or buffer.
     * @function decode
     * @memberof P_SceneLeave_SC
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_SceneLeave_SC & P_SceneLeave_SC.$Shape} P_SceneLeave_SC
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_SceneLeave_SC.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_SceneLeave_SC();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.success = reader.bool();
                    message._success = "success";
                    continue;
                }
            case 2: {
                    if (wireType !== 2)
                        break;
                    message.error = reader.stringVerify();
                    message._error = "error";
                    continue;
                }
            case 3: {
                    if (wireType !== 0)
                        break;
                    message.scene_id = reader.uint64();
                    message._scene_id = "scene_id";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_SceneLeave_SC;
})();

export const P_SceneKick_SC = $root.P_SceneKick_SC = (() => {

    /**
     * Properties of a P_SceneKick_SC.
     * @typedef {Object} P_SceneKick_SC.$Properties
     * @property {number|null} [scene_id] P_SceneKick_SC scene_id
     * @property {number|null} [line_id] P_SceneKick_SC line_id
     * @property {string|null} [reason] P_SceneKick_SC reason
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_SceneKick_SC.
     * @exports IP_SceneKick_SC
     * @interface IP_SceneKick_SC
     * @augments P_SceneKick_SC.$Properties
     * @deprecated Use P_SceneKick_SC.$Properties instead.
     */

    /**
     * Shape of a P_SceneKick_SC.
     * @typedef {P_SceneKick_SC.$Properties} P_SceneKick_SC.$Shape
     */

    /**
     * Constructs a new P_SceneKick_SC.
     * @exports P_SceneKick_SC
     * @classdesc Represents a P_SceneKick_SC.
     * @constructor
     * @param {P_SceneKick_SC.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_SceneKick_SC = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_SceneKick_SC scene_id.
     * @member {number|null|undefined} scene_id
     * @memberof P_SceneKick_SC
     * @instance
     */
    P_SceneKick_SC.prototype.scene_id = null;

    /**
     * P_SceneKick_SC line_id.
     * @member {number|null|undefined} line_id
     * @memberof P_SceneKick_SC
     * @instance
     */
    P_SceneKick_SC.prototype.line_id = null;

    /**
     * P_SceneKick_SC reason.
     * @member {string|null|undefined} reason
     * @memberof P_SceneKick_SC
     * @instance
     */
    P_SceneKick_SC.prototype.reason = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_SceneKick_SC.prototype, "_scene_id", {
        get: $util.oneOfGetter($oneOfFields = ["scene_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_SceneKick_SC.prototype, "_line_id", {
        get: $util.oneOfGetter($oneOfFields = ["line_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_SceneKick_SC.prototype, "_reason", {
        get: $util.oneOfGetter($oneOfFields = ["reason"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_SceneKick_SC instance using the specified properties.
     * @function create
     * @memberof P_SceneKick_SC
     * @static
     * @param {P_SceneKick_SC.$Properties=} [properties] Properties to set
     * @returns {P_SceneKick_SC} P_SceneKick_SC instance
     * @type {{
     *   (properties: P_SceneKick_SC.$Shape): P_SceneKick_SC & P_SceneKick_SC.$Shape;
     *   (properties?: P_SceneKick_SC.$Properties): P_SceneKick_SC;
     * }}
     */
    P_SceneKick_SC.create = function(properties) {
        return new P_SceneKick_SC(properties);
    };

    /**
     * Encodes the specified P_SceneKick_SC message. Does not implicitly {@link P_SceneKick_SC.verify|verify} messages.
     * @function encode
     * @memberof P_SceneKick_SC
     * @static
     * @param {P_SceneKick_SC.$Properties} message P_SceneKick_SC message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_SceneKick_SC.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.scene_id != null && $Object.hasOwnProperty.call(message, "scene_id"))
            writer.uint32(/* id 1, wireType 0 =*/8).uint32(message.scene_id);
        if (message.line_id != null && $Object.hasOwnProperty.call(message, "line_id"))
            writer.uint32(/* id 2, wireType 0 =*/16).uint32(message.line_id);
        if (message.reason != null && $Object.hasOwnProperty.call(message, "reason"))
            writer.uint32(/* id 3, wireType 2 =*/26).string(message.reason);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_SceneKick_SC message from the specified reader or buffer.
     * @function decode
     * @memberof P_SceneKick_SC
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_SceneKick_SC & P_SceneKick_SC.$Shape} P_SceneKick_SC
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_SceneKick_SC.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_SceneKick_SC();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.scene_id = reader.uint32();
                    message._scene_id = "scene_id";
                    continue;
                }
            case 2: {
                    if (wireType !== 0)
                        break;
                    message.line_id = reader.uint32();
                    message._line_id = "line_id";
                    continue;
                }
            case 3: {
                    if (wireType !== 2)
                        break;
                    message.reason = reader.stringVerify();
                    message._reason = "reason";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_SceneKick_SC;
})();

export const P_SyncRoleInfoReq_CS = $root.P_SyncRoleInfoReq_CS = (() => {

    /**
     * Properties of a P_SyncRoleInfoReq_CS.
     * @typedef {Object} P_SyncRoleInfoReq_CS.$Properties
     * @property {number|null} [req_type] P_SyncRoleInfoReq_CS req_type
     * @property {number|null} [token] P_SyncRoleInfoReq_CS token
     * @property {string|null} [user_name] P_SyncRoleInfoReq_CS user_name
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_SyncRoleInfoReq_CS.
     * @exports IP_SyncRoleInfoReq_CS
     * @interface IP_SyncRoleInfoReq_CS
     * @augments P_SyncRoleInfoReq_CS.$Properties
     * @deprecated Use P_SyncRoleInfoReq_CS.$Properties instead.
     */

    /**
     * Shape of a P_SyncRoleInfoReq_CS.
     * @typedef {P_SyncRoleInfoReq_CS.$Properties} P_SyncRoleInfoReq_CS.$Shape
     */

    /**
     * Constructs a new P_SyncRoleInfoReq_CS.
     * @exports P_SyncRoleInfoReq_CS
     * @classdesc Represents a P_SyncRoleInfoReq_CS.
     * @constructor
     * @param {P_SyncRoleInfoReq_CS.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_SyncRoleInfoReq_CS = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_SyncRoleInfoReq_CS req_type.
     * @member {number|null|undefined} req_type
     * @memberof P_SyncRoleInfoReq_CS
     * @instance
     */
    P_SyncRoleInfoReq_CS.prototype.req_type = null;

    /**
     * P_SyncRoleInfoReq_CS token.
     * @member {number|null|undefined} token
     * @memberof P_SyncRoleInfoReq_CS
     * @instance
     */
    P_SyncRoleInfoReq_CS.prototype.token = null;

    /**
     * P_SyncRoleInfoReq_CS user_name.
     * @member {string|null|undefined} user_name
     * @memberof P_SyncRoleInfoReq_CS
     * @instance
     */
    P_SyncRoleInfoReq_CS.prototype.user_name = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_SyncRoleInfoReq_CS.prototype, "_req_type", {
        get: $util.oneOfGetter($oneOfFields = ["req_type"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_SyncRoleInfoReq_CS.prototype, "_token", {
        get: $util.oneOfGetter($oneOfFields = ["token"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_SyncRoleInfoReq_CS.prototype, "_user_name", {
        get: $util.oneOfGetter($oneOfFields = ["user_name"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_SyncRoleInfoReq_CS instance using the specified properties.
     * @function create
     * @memberof P_SyncRoleInfoReq_CS
     * @static
     * @param {P_SyncRoleInfoReq_CS.$Properties=} [properties] Properties to set
     * @returns {P_SyncRoleInfoReq_CS} P_SyncRoleInfoReq_CS instance
     * @type {{
     *   (properties: P_SyncRoleInfoReq_CS.$Shape): P_SyncRoleInfoReq_CS & P_SyncRoleInfoReq_CS.$Shape;
     *   (properties?: P_SyncRoleInfoReq_CS.$Properties): P_SyncRoleInfoReq_CS;
     * }}
     */
    P_SyncRoleInfoReq_CS.create = function(properties) {
        return new P_SyncRoleInfoReq_CS(properties);
    };

    /**
     * Encodes the specified P_SyncRoleInfoReq_CS message. Does not implicitly {@link P_SyncRoleInfoReq_CS.verify|verify} messages.
     * @function encode
     * @memberof P_SyncRoleInfoReq_CS
     * @static
     * @param {P_SyncRoleInfoReq_CS.$Properties} message P_SyncRoleInfoReq_CS message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_SyncRoleInfoReq_CS.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.req_type != null && $Object.hasOwnProperty.call(message, "req_type"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.req_type);
        if (message.token != null && $Object.hasOwnProperty.call(message, "token"))
            writer.uint32(/* id 2, wireType 0 =*/16).int32(message.token);
        if (message.user_name != null && $Object.hasOwnProperty.call(message, "user_name"))
            writer.uint32(/* id 3, wireType 2 =*/26).string(message.user_name);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_SyncRoleInfoReq_CS message from the specified reader or buffer.
     * @function decode
     * @memberof P_SyncRoleInfoReq_CS
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_SyncRoleInfoReq_CS & P_SyncRoleInfoReq_CS.$Shape} P_SyncRoleInfoReq_CS
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_SyncRoleInfoReq_CS.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_SyncRoleInfoReq_CS();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.req_type = reader.int32();
                    message._req_type = "req_type";
                    continue;
                }
            case 2: {
                    if (wireType !== 0)
                        break;
                    message.token = reader.int32();
                    message._token = "token";
                    continue;
                }
            case 3: {
                    if (wireType !== 2)
                        break;
                    message.user_name = reader.stringVerify();
                    message._user_name = "user_name";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_SyncRoleInfoReq_CS;
})();

export const P_SyncRoleInfoRet_SC = $root.P_SyncRoleInfoRet_SC = (() => {

    /**
     * Properties of a P_SyncRoleInfoRet_SC.
     * @typedef {Object} P_SyncRoleInfoRet_SC.$Properties
     * @property {PB_RoleBaseInfo.$Properties|null} [role_base_info] P_SyncRoleInfoRet_SC role_base_info
     * @property {number|null} [server_id] P_SyncRoleInfoRet_SC server_id
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_SyncRoleInfoRet_SC.
     * @exports IP_SyncRoleInfoRet_SC
     * @interface IP_SyncRoleInfoRet_SC
     * @augments P_SyncRoleInfoRet_SC.$Properties
     * @deprecated Use P_SyncRoleInfoRet_SC.$Properties instead.
     */

    /**
     * Shape of a P_SyncRoleInfoRet_SC.
     * @typedef {P_SyncRoleInfoRet_SC.$Properties} P_SyncRoleInfoRet_SC.$Shape
     */

    /**
     * Constructs a new P_SyncRoleInfoRet_SC.
     * @exports P_SyncRoleInfoRet_SC
     * @classdesc Represents a P_SyncRoleInfoRet_SC.
     * @constructor
     * @param {P_SyncRoleInfoRet_SC.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_SyncRoleInfoRet_SC = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_SyncRoleInfoRet_SC role_base_info.
     * @member {PB_RoleBaseInfo.$Properties|null|undefined} role_base_info
     * @memberof P_SyncRoleInfoRet_SC
     * @instance
     */
    P_SyncRoleInfoRet_SC.prototype.role_base_info = null;

    /**
     * P_SyncRoleInfoRet_SC server_id.
     * @member {number|null|undefined} server_id
     * @memberof P_SyncRoleInfoRet_SC
     * @instance
     */
    P_SyncRoleInfoRet_SC.prototype.server_id = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_SyncRoleInfoRet_SC.prototype, "_role_base_info", {
        get: $util.oneOfGetter($oneOfFields = ["role_base_info"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_SyncRoleInfoRet_SC.prototype, "_server_id", {
        get: $util.oneOfGetter($oneOfFields = ["server_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_SyncRoleInfoRet_SC instance using the specified properties.
     * @function create
     * @memberof P_SyncRoleInfoRet_SC
     * @static
     * @param {P_SyncRoleInfoRet_SC.$Properties=} [properties] Properties to set
     * @returns {P_SyncRoleInfoRet_SC} P_SyncRoleInfoRet_SC instance
     * @type {{
     *   (properties: P_SyncRoleInfoRet_SC.$Shape): P_SyncRoleInfoRet_SC & P_SyncRoleInfoRet_SC.$Shape;
     *   (properties?: P_SyncRoleInfoRet_SC.$Properties): P_SyncRoleInfoRet_SC;
     * }}
     */
    P_SyncRoleInfoRet_SC.create = function(properties) {
        return new P_SyncRoleInfoRet_SC(properties);
    };

    /**
     * Encodes the specified P_SyncRoleInfoRet_SC message. Does not implicitly {@link P_SyncRoleInfoRet_SC.verify|verify} messages.
     * @function encode
     * @memberof P_SyncRoleInfoRet_SC
     * @static
     * @param {P_SyncRoleInfoRet_SC.$Properties} message P_SyncRoleInfoRet_SC message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_SyncRoleInfoRet_SC.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.role_base_info != null && $Object.hasOwnProperty.call(message, "role_base_info"))
            $root.PB_RoleBaseInfo.encode(message.role_base_info, writer.uint32(/* id 1, wireType 2 =*/10).fork(), _depth + 1).ldelim();
        if (message.server_id != null && $Object.hasOwnProperty.call(message, "server_id"))
            writer.uint32(/* id 2, wireType 0 =*/16).int32(message.server_id);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_SyncRoleInfoRet_SC message from the specified reader or buffer.
     * @function decode
     * @memberof P_SyncRoleInfoRet_SC
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_SyncRoleInfoRet_SC & P_SyncRoleInfoRet_SC.$Shape} P_SyncRoleInfoRet_SC
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_SyncRoleInfoRet_SC.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_SyncRoleInfoRet_SC();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 2)
                        break;
                    message.role_base_info = $root.PB_RoleBaseInfo.decode(reader, reader.uint32(), $undefined, _depth + 1, message.role_base_info);
                    message._role_base_info = "role_base_info";
                    continue;
                }
            case 2: {
                    if (wireType !== 0)
                        break;
                    message.server_id = reader.int32();
                    message._server_id = "server_id";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_SyncRoleInfoRet_SC;
})();

export const P_SyncKnapsackData_SC = $root.P_SyncKnapsackData_SC = (() => {

    /**
     * Properties of a P_SyncKnapsackData_SC.
     * @typedef {Object} P_SyncKnapsackData_SC.$Properties
     * @property {PB_KnapsackData.$Properties|null} [knapsack_data] P_SyncKnapsackData_SC knapsack_data
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_SyncKnapsackData_SC.
     * @exports IP_SyncKnapsackData_SC
     * @interface IP_SyncKnapsackData_SC
     * @augments P_SyncKnapsackData_SC.$Properties
     * @deprecated Use P_SyncKnapsackData_SC.$Properties instead.
     */

    /**
     * Shape of a P_SyncKnapsackData_SC.
     * @typedef {P_SyncKnapsackData_SC.$Properties} P_SyncKnapsackData_SC.$Shape
     */

    /**
     * Constructs a new P_SyncKnapsackData_SC.
     * @exports P_SyncKnapsackData_SC
     * @classdesc Represents a P_SyncKnapsackData_SC.
     * @constructor
     * @param {P_SyncKnapsackData_SC.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_SyncKnapsackData_SC = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_SyncKnapsackData_SC knapsack_data.
     * @member {PB_KnapsackData.$Properties|null|undefined} knapsack_data
     * @memberof P_SyncKnapsackData_SC
     * @instance
     */
    P_SyncKnapsackData_SC.prototype.knapsack_data = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_SyncKnapsackData_SC.prototype, "_knapsack_data", {
        get: $util.oneOfGetter($oneOfFields = ["knapsack_data"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_SyncKnapsackData_SC instance using the specified properties.
     * @function create
     * @memberof P_SyncKnapsackData_SC
     * @static
     * @param {P_SyncKnapsackData_SC.$Properties=} [properties] Properties to set
     * @returns {P_SyncKnapsackData_SC} P_SyncKnapsackData_SC instance
     * @type {{
     *   (properties: P_SyncKnapsackData_SC.$Shape): P_SyncKnapsackData_SC & P_SyncKnapsackData_SC.$Shape;
     *   (properties?: P_SyncKnapsackData_SC.$Properties): P_SyncKnapsackData_SC;
     * }}
     */
    P_SyncKnapsackData_SC.create = function(properties) {
        return new P_SyncKnapsackData_SC(properties);
    };

    /**
     * Encodes the specified P_SyncKnapsackData_SC message. Does not implicitly {@link P_SyncKnapsackData_SC.verify|verify} messages.
     * @function encode
     * @memberof P_SyncKnapsackData_SC
     * @static
     * @param {P_SyncKnapsackData_SC.$Properties} message P_SyncKnapsackData_SC message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_SyncKnapsackData_SC.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.knapsack_data != null && $Object.hasOwnProperty.call(message, "knapsack_data"))
            $root.PB_KnapsackData.encode(message.knapsack_data, writer.uint32(/* id 1, wireType 2 =*/10).fork(), _depth + 1).ldelim();
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_SyncKnapsackData_SC message from the specified reader or buffer.
     * @function decode
     * @memberof P_SyncKnapsackData_SC
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_SyncKnapsackData_SC & P_SyncKnapsackData_SC.$Shape} P_SyncKnapsackData_SC
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_SyncKnapsackData_SC.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_SyncKnapsackData_SC();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 2)
                        break;
                    message.knapsack_data = $root.PB_KnapsackData.decode(reader, reader.uint32(), $undefined, _depth + 1, message.knapsack_data);
                    message._knapsack_data = "knapsack_data";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_SyncKnapsackData_SC;
})();

export const P_SyncRoleExtraData_SC = $root.P_SyncRoleExtraData_SC = (() => {

    /**
     * Properties of a P_SyncRoleExtraData_SC.
     * @typedef {Object} P_SyncRoleExtraData_SC.$Properties
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_SyncRoleExtraData_SC.
     * @exports IP_SyncRoleExtraData_SC
     * @interface IP_SyncRoleExtraData_SC
     * @augments P_SyncRoleExtraData_SC.$Properties
     * @deprecated Use P_SyncRoleExtraData_SC.$Properties instead.
     */

    /**
     * Shape of a P_SyncRoleExtraData_SC.
     * @typedef {P_SyncRoleExtraData_SC.$Properties} P_SyncRoleExtraData_SC.$Shape
     */

    /**
     * Constructs a new P_SyncRoleExtraData_SC.
     * @exports P_SyncRoleExtraData_SC
     * @classdesc Represents a P_SyncRoleExtraData_SC.
     * @constructor
     * @param {P_SyncRoleExtraData_SC.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_SyncRoleExtraData_SC = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * Creates a new P_SyncRoleExtraData_SC instance using the specified properties.
     * @function create
     * @memberof P_SyncRoleExtraData_SC
     * @static
     * @param {P_SyncRoleExtraData_SC.$Properties=} [properties] Properties to set
     * @returns {P_SyncRoleExtraData_SC} P_SyncRoleExtraData_SC instance
     * @type {{
     *   (properties: P_SyncRoleExtraData_SC.$Shape): P_SyncRoleExtraData_SC & P_SyncRoleExtraData_SC.$Shape;
     *   (properties?: P_SyncRoleExtraData_SC.$Properties): P_SyncRoleExtraData_SC;
     * }}
     */
    P_SyncRoleExtraData_SC.create = function(properties) {
        return new P_SyncRoleExtraData_SC(properties);
    };

    /**
     * Encodes the specified P_SyncRoleExtraData_SC message. Does not implicitly {@link P_SyncRoleExtraData_SC.verify|verify} messages.
     * @function encode
     * @memberof P_SyncRoleExtraData_SC
     * @static
     * @param {P_SyncRoleExtraData_SC.$Properties} message P_SyncRoleExtraData_SC message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_SyncRoleExtraData_SC.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_SyncRoleExtraData_SC message from the specified reader or buffer.
     * @function decode
     * @memberof P_SyncRoleExtraData_SC
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_SyncRoleExtraData_SC & P_SyncRoleExtraData_SC.$Shape} P_SyncRoleExtraData_SC
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_SyncRoleExtraData_SC.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_SyncRoleExtraData_SC();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            reader.skipType(tag & 7, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_SyncRoleExtraData_SC;
})();

export const P_SyncTaskData_SC = $root.P_SyncTaskData_SC = (() => {

    /**
     * Properties of a P_SyncTaskData_SC.
     * @typedef {Object} P_SyncTaskData_SC.$Properties
     * @property {PB_TaskData.$Properties|null} [task_data] P_SyncTaskData_SC task_data
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_SyncTaskData_SC.
     * @exports IP_SyncTaskData_SC
     * @interface IP_SyncTaskData_SC
     * @augments P_SyncTaskData_SC.$Properties
     * @deprecated Use P_SyncTaskData_SC.$Properties instead.
     */

    /**
     * Shape of a P_SyncTaskData_SC.
     * @typedef {P_SyncTaskData_SC.$Properties} P_SyncTaskData_SC.$Shape
     */

    /**
     * Constructs a new P_SyncTaskData_SC.
     * @exports P_SyncTaskData_SC
     * @classdesc Represents a P_SyncTaskData_SC.
     * @constructor
     * @param {P_SyncTaskData_SC.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_SyncTaskData_SC = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_SyncTaskData_SC task_data.
     * @member {PB_TaskData.$Properties|null|undefined} task_data
     * @memberof P_SyncTaskData_SC
     * @instance
     */
    P_SyncTaskData_SC.prototype.task_data = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_SyncTaskData_SC.prototype, "_task_data", {
        get: $util.oneOfGetter($oneOfFields = ["task_data"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_SyncTaskData_SC instance using the specified properties.
     * @function create
     * @memberof P_SyncTaskData_SC
     * @static
     * @param {P_SyncTaskData_SC.$Properties=} [properties] Properties to set
     * @returns {P_SyncTaskData_SC} P_SyncTaskData_SC instance
     * @type {{
     *   (properties: P_SyncTaskData_SC.$Shape): P_SyncTaskData_SC & P_SyncTaskData_SC.$Shape;
     *   (properties?: P_SyncTaskData_SC.$Properties): P_SyncTaskData_SC;
     * }}
     */
    P_SyncTaskData_SC.create = function(properties) {
        return new P_SyncTaskData_SC(properties);
    };

    /**
     * Encodes the specified P_SyncTaskData_SC message. Does not implicitly {@link P_SyncTaskData_SC.verify|verify} messages.
     * @function encode
     * @memberof P_SyncTaskData_SC
     * @static
     * @param {P_SyncTaskData_SC.$Properties} message P_SyncTaskData_SC message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_SyncTaskData_SC.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.task_data != null && $Object.hasOwnProperty.call(message, "task_data"))
            $root.PB_TaskData.encode(message.task_data, writer.uint32(/* id 1, wireType 2 =*/10).fork(), _depth + 1).ldelim();
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_SyncTaskData_SC message from the specified reader or buffer.
     * @function decode
     * @memberof P_SyncTaskData_SC
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_SyncTaskData_SC & P_SyncTaskData_SC.$Shape} P_SyncTaskData_SC
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_SyncTaskData_SC.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_SyncTaskData_SC();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 2)
                        break;
                    message.task_data = $root.PB_TaskData.decode(reader, reader.uint32(), $undefined, _depth + 1, message.task_data);
                    message._task_data = "task_data";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_SyncTaskData_SC;
})();

export const P_SyncHeroData_SC = $root.P_SyncHeroData_SC = (() => {

    /**
     * Properties of a P_SyncHeroData_SC.
     * @typedef {Object} P_SyncHeroData_SC.$Properties
     * @property {PB_HeroListData.$Properties|null} [hero_data] P_SyncHeroData_SC hero_data
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_SyncHeroData_SC.
     * @exports IP_SyncHeroData_SC
     * @interface IP_SyncHeroData_SC
     * @augments P_SyncHeroData_SC.$Properties
     * @deprecated Use P_SyncHeroData_SC.$Properties instead.
     */

    /**
     * Shape of a P_SyncHeroData_SC.
     * @typedef {P_SyncHeroData_SC.$Properties} P_SyncHeroData_SC.$Shape
     */

    /**
     * Constructs a new P_SyncHeroData_SC.
     * @exports P_SyncHeroData_SC
     * @classdesc Represents a P_SyncHeroData_SC.
     * @constructor
     * @param {P_SyncHeroData_SC.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_SyncHeroData_SC = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_SyncHeroData_SC hero_data.
     * @member {PB_HeroListData.$Properties|null|undefined} hero_data
     * @memberof P_SyncHeroData_SC
     * @instance
     */
    P_SyncHeroData_SC.prototype.hero_data = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_SyncHeroData_SC.prototype, "_hero_data", {
        get: $util.oneOfGetter($oneOfFields = ["hero_data"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_SyncHeroData_SC instance using the specified properties.
     * @function create
     * @memberof P_SyncHeroData_SC
     * @static
     * @param {P_SyncHeroData_SC.$Properties=} [properties] Properties to set
     * @returns {P_SyncHeroData_SC} P_SyncHeroData_SC instance
     * @type {{
     *   (properties: P_SyncHeroData_SC.$Shape): P_SyncHeroData_SC & P_SyncHeroData_SC.$Shape;
     *   (properties?: P_SyncHeroData_SC.$Properties): P_SyncHeroData_SC;
     * }}
     */
    P_SyncHeroData_SC.create = function(properties) {
        return new P_SyncHeroData_SC(properties);
    };

    /**
     * Encodes the specified P_SyncHeroData_SC message. Does not implicitly {@link P_SyncHeroData_SC.verify|verify} messages.
     * @function encode
     * @memberof P_SyncHeroData_SC
     * @static
     * @param {P_SyncHeroData_SC.$Properties} message P_SyncHeroData_SC message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_SyncHeroData_SC.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.hero_data != null && $Object.hasOwnProperty.call(message, "hero_data"))
            $root.PB_HeroListData.encode(message.hero_data, writer.uint32(/* id 1, wireType 2 =*/10).fork(), _depth + 1).ldelim();
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_SyncHeroData_SC message from the specified reader or buffer.
     * @function decode
     * @memberof P_SyncHeroData_SC
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_SyncHeroData_SC & P_SyncHeroData_SC.$Shape} P_SyncHeroData_SC
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_SyncHeroData_SC.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_SyncHeroData_SC();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 2)
                        break;
                    message.hero_data = $root.PB_HeroListData.decode(reader, reader.uint32(), $undefined, _depth + 1, message.hero_data);
                    message._hero_data = "hero_data";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_SyncHeroData_SC;
})();

export const P_SyncLineupData_SC = $root.P_SyncLineupData_SC = (() => {

    /**
     * Properties of a P_SyncLineupData_SC.
     * @typedef {Object} P_SyncLineupData_SC.$Properties
     * @property {PB_LineupListData.$Properties|null} [lineup_data] P_SyncLineupData_SC lineup_data
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_SyncLineupData_SC.
     * @exports IP_SyncLineupData_SC
     * @interface IP_SyncLineupData_SC
     * @augments P_SyncLineupData_SC.$Properties
     * @deprecated Use P_SyncLineupData_SC.$Properties instead.
     */

    /**
     * Shape of a P_SyncLineupData_SC.
     * @typedef {P_SyncLineupData_SC.$Properties} P_SyncLineupData_SC.$Shape
     */

    /**
     * Constructs a new P_SyncLineupData_SC.
     * @exports P_SyncLineupData_SC
     * @classdesc Represents a P_SyncLineupData_SC.
     * @constructor
     * @param {P_SyncLineupData_SC.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_SyncLineupData_SC = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_SyncLineupData_SC lineup_data.
     * @member {PB_LineupListData.$Properties|null|undefined} lineup_data
     * @memberof P_SyncLineupData_SC
     * @instance
     */
    P_SyncLineupData_SC.prototype.lineup_data = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_SyncLineupData_SC.prototype, "_lineup_data", {
        get: $util.oneOfGetter($oneOfFields = ["lineup_data"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_SyncLineupData_SC instance using the specified properties.
     * @function create
     * @memberof P_SyncLineupData_SC
     * @static
     * @param {P_SyncLineupData_SC.$Properties=} [properties] Properties to set
     * @returns {P_SyncLineupData_SC} P_SyncLineupData_SC instance
     * @type {{
     *   (properties: P_SyncLineupData_SC.$Shape): P_SyncLineupData_SC & P_SyncLineupData_SC.$Shape;
     *   (properties?: P_SyncLineupData_SC.$Properties): P_SyncLineupData_SC;
     * }}
     */
    P_SyncLineupData_SC.create = function(properties) {
        return new P_SyncLineupData_SC(properties);
    };

    /**
     * Encodes the specified P_SyncLineupData_SC message. Does not implicitly {@link P_SyncLineupData_SC.verify|verify} messages.
     * @function encode
     * @memberof P_SyncLineupData_SC
     * @static
     * @param {P_SyncLineupData_SC.$Properties} message P_SyncLineupData_SC message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_SyncLineupData_SC.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.lineup_data != null && $Object.hasOwnProperty.call(message, "lineup_data"))
            $root.PB_LineupListData.encode(message.lineup_data, writer.uint32(/* id 1, wireType 2 =*/10).fork(), _depth + 1).ldelim();
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_SyncLineupData_SC message from the specified reader or buffer.
     * @function decode
     * @memberof P_SyncLineupData_SC
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_SyncLineupData_SC & P_SyncLineupData_SC.$Shape} P_SyncLineupData_SC
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_SyncLineupData_SC.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_SyncLineupData_SC();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 2)
                        break;
                    message.lineup_data = $root.PB_LineupListData.decode(reader, reader.uint32(), $undefined, _depth + 1, message.lineup_data);
                    message._lineup_data = "lineup_data";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_SyncLineupData_SC;
})();

export const P_SyncLineupUpdate_CS = $root.P_SyncLineupUpdate_CS = (() => {

    /**
     * Properties of a P_SyncLineupUpdate_CS.
     * @typedef {Object} P_SyncLineupUpdate_CS.$Properties
     * @property {number|null} [battle_type] P_SyncLineupUpdate_CS battle_type
     * @property {Array.<number>|null} [hero_ids] P_SyncLineupUpdate_CS hero_ids
     * @property {number|null} [slot] P_SyncLineupUpdate_CS slot
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_SyncLineupUpdate_CS.
     * @exports IP_SyncLineupUpdate_CS
     * @interface IP_SyncLineupUpdate_CS
     * @augments P_SyncLineupUpdate_CS.$Properties
     * @deprecated Use P_SyncLineupUpdate_CS.$Properties instead.
     */

    /**
     * Shape of a P_SyncLineupUpdate_CS.
     * @typedef {P_SyncLineupUpdate_CS.$Properties} P_SyncLineupUpdate_CS.$Shape
     */

    /**
     * Constructs a new P_SyncLineupUpdate_CS.
     * @exports P_SyncLineupUpdate_CS
     * @classdesc Represents a P_SyncLineupUpdate_CS.
     * @constructor
     * @param {P_SyncLineupUpdate_CS.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_SyncLineupUpdate_CS = function (properties) {
        this.hero_ids = [];
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_SyncLineupUpdate_CS battle_type.
     * @member {number|null|undefined} battle_type
     * @memberof P_SyncLineupUpdate_CS
     * @instance
     */
    P_SyncLineupUpdate_CS.prototype.battle_type = null;

    /**
     * P_SyncLineupUpdate_CS hero_ids.
     * @member {Array.<number>} hero_ids
     * @memberof P_SyncLineupUpdate_CS
     * @instance
     */
    P_SyncLineupUpdate_CS.prototype.hero_ids = $util.emptyArray;

    /**
     * P_SyncLineupUpdate_CS slot.
     * @member {number|null|undefined} slot
     * @memberof P_SyncLineupUpdate_CS
     * @instance
     */
    P_SyncLineupUpdate_CS.prototype.slot = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_SyncLineupUpdate_CS.prototype, "_battle_type", {
        get: $util.oneOfGetter($oneOfFields = ["battle_type"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_SyncLineupUpdate_CS.prototype, "_slot", {
        get: $util.oneOfGetter($oneOfFields = ["slot"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_SyncLineupUpdate_CS instance using the specified properties.
     * @function create
     * @memberof P_SyncLineupUpdate_CS
     * @static
     * @param {P_SyncLineupUpdate_CS.$Properties=} [properties] Properties to set
     * @returns {P_SyncLineupUpdate_CS} P_SyncLineupUpdate_CS instance
     * @type {{
     *   (properties: P_SyncLineupUpdate_CS.$Shape): P_SyncLineupUpdate_CS & P_SyncLineupUpdate_CS.$Shape;
     *   (properties?: P_SyncLineupUpdate_CS.$Properties): P_SyncLineupUpdate_CS;
     * }}
     */
    P_SyncLineupUpdate_CS.create = function(properties) {
        return new P_SyncLineupUpdate_CS(properties);
    };

    /**
     * Encodes the specified P_SyncLineupUpdate_CS message. Does not implicitly {@link P_SyncLineupUpdate_CS.verify|verify} messages.
     * @function encode
     * @memberof P_SyncLineupUpdate_CS
     * @static
     * @param {P_SyncLineupUpdate_CS.$Properties} message P_SyncLineupUpdate_CS message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_SyncLineupUpdate_CS.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.battle_type != null && $Object.hasOwnProperty.call(message, "battle_type"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.battle_type);
        if (message.hero_ids != null && message.hero_ids.length)
            writer.uint32(/* id 2, wireType 2 =*/18).int32s(message.hero_ids);
        if (message.slot != null && $Object.hasOwnProperty.call(message, "slot"))
            writer.uint32(/* id 3, wireType 0 =*/24).int32(message.slot);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_SyncLineupUpdate_CS message from the specified reader or buffer.
     * @function decode
     * @memberof P_SyncLineupUpdate_CS
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_SyncLineupUpdate_CS & P_SyncLineupUpdate_CS.$Shape} P_SyncLineupUpdate_CS
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_SyncLineupUpdate_CS.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_SyncLineupUpdate_CS();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.battle_type = reader.int32();
                    message._battle_type = "battle_type";
                    continue;
                }
            case 2: {
                    if (wireType === 2) {
                        if (!(message.hero_ids && message.hero_ids.length))
                            message.hero_ids = [];
                        reader.int32s(message.hero_ids);
                        continue;
                    }
                    if (wireType !== 0)
                        break;
                    if (!(message.hero_ids && message.hero_ids.length))
                        message.hero_ids = [];
                    message.hero_ids.push(reader.int32());
                    continue;
                }
            case 3: {
                    if (wireType !== 0)
                        break;
                    message.slot = reader.int32();
                    message._slot = "slot";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_SyncLineupUpdate_CS;
})();

export const P_UseItem_CS = $root.P_UseItem_CS = (() => {

    /**
     * Properties of a P_UseItem_CS.
     * @typedef {Object} P_UseItem_CS.$Properties
     * @property {number|null} [slot_index] P_UseItem_CS slot_index
     * @property {number|null} [num] P_UseItem_CS num
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_UseItem_CS.
     * @exports IP_UseItem_CS
     * @interface IP_UseItem_CS
     * @augments P_UseItem_CS.$Properties
     * @deprecated Use P_UseItem_CS.$Properties instead.
     */

    /**
     * Shape of a P_UseItem_CS.
     * @typedef {P_UseItem_CS.$Properties} P_UseItem_CS.$Shape
     */

    /**
     * Constructs a new P_UseItem_CS.
     * @exports P_UseItem_CS
     * @classdesc Represents a P_UseItem_CS.
     * @constructor
     * @param {P_UseItem_CS.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_UseItem_CS = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_UseItem_CS slot_index.
     * @member {number|null|undefined} slot_index
     * @memberof P_UseItem_CS
     * @instance
     */
    P_UseItem_CS.prototype.slot_index = null;

    /**
     * P_UseItem_CS num.
     * @member {number|null|undefined} num
     * @memberof P_UseItem_CS
     * @instance
     */
    P_UseItem_CS.prototype.num = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_UseItem_CS.prototype, "_slot_index", {
        get: $util.oneOfGetter($oneOfFields = ["slot_index"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_UseItem_CS.prototype, "_num", {
        get: $util.oneOfGetter($oneOfFields = ["num"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_UseItem_CS instance using the specified properties.
     * @function create
     * @memberof P_UseItem_CS
     * @static
     * @param {P_UseItem_CS.$Properties=} [properties] Properties to set
     * @returns {P_UseItem_CS} P_UseItem_CS instance
     * @type {{
     *   (properties: P_UseItem_CS.$Shape): P_UseItem_CS & P_UseItem_CS.$Shape;
     *   (properties?: P_UseItem_CS.$Properties): P_UseItem_CS;
     * }}
     */
    P_UseItem_CS.create = function(properties) {
        return new P_UseItem_CS(properties);
    };

    /**
     * Encodes the specified P_UseItem_CS message. Does not implicitly {@link P_UseItem_CS.verify|verify} messages.
     * @function encode
     * @memberof P_UseItem_CS
     * @static
     * @param {P_UseItem_CS.$Properties} message P_UseItem_CS message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_UseItem_CS.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.slot_index != null && $Object.hasOwnProperty.call(message, "slot_index"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.slot_index);
        if (message.num != null && $Object.hasOwnProperty.call(message, "num"))
            writer.uint32(/* id 2, wireType 0 =*/16).int32(message.num);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_UseItem_CS message from the specified reader or buffer.
     * @function decode
     * @memberof P_UseItem_CS
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_UseItem_CS & P_UseItem_CS.$Shape} P_UseItem_CS
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_UseItem_CS.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_UseItem_CS();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.slot_index = reader.int32();
                    message._slot_index = "slot_index";
                    continue;
                }
            case 2: {
                    if (wireType !== 0)
                        break;
                    message.num = reader.int32();
                    message._num = "num";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_UseItem_CS;
})();

export const P_UseItem_SC = $root.P_UseItem_SC = (() => {

    /**
     * Properties of a P_UseItem_SC.
     * @typedef {Object} P_UseItem_SC.$Properties
     * @property {boolean|null} [success] P_UseItem_SC success
     * @property {string|null} [error] P_UseItem_SC error
     * @property {number|null} [slot_index] P_UseItem_SC slot_index
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_UseItem_SC.
     * @exports IP_UseItem_SC
     * @interface IP_UseItem_SC
     * @augments P_UseItem_SC.$Properties
     * @deprecated Use P_UseItem_SC.$Properties instead.
     */

    /**
     * Shape of a P_UseItem_SC.
     * @typedef {P_UseItem_SC.$Properties} P_UseItem_SC.$Shape
     */

    /**
     * Constructs a new P_UseItem_SC.
     * @exports P_UseItem_SC
     * @classdesc Represents a P_UseItem_SC.
     * @constructor
     * @param {P_UseItem_SC.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_UseItem_SC = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_UseItem_SC success.
     * @member {boolean|null|undefined} success
     * @memberof P_UseItem_SC
     * @instance
     */
    P_UseItem_SC.prototype.success = null;

    /**
     * P_UseItem_SC error.
     * @member {string|null|undefined} error
     * @memberof P_UseItem_SC
     * @instance
     */
    P_UseItem_SC.prototype.error = null;

    /**
     * P_UseItem_SC slot_index.
     * @member {number|null|undefined} slot_index
     * @memberof P_UseItem_SC
     * @instance
     */
    P_UseItem_SC.prototype.slot_index = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_UseItem_SC.prototype, "_success", {
        get: $util.oneOfGetter($oneOfFields = ["success"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_UseItem_SC.prototype, "_error", {
        get: $util.oneOfGetter($oneOfFields = ["error"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_UseItem_SC.prototype, "_slot_index", {
        get: $util.oneOfGetter($oneOfFields = ["slot_index"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_UseItem_SC instance using the specified properties.
     * @function create
     * @memberof P_UseItem_SC
     * @static
     * @param {P_UseItem_SC.$Properties=} [properties] Properties to set
     * @returns {P_UseItem_SC} P_UseItem_SC instance
     * @type {{
     *   (properties: P_UseItem_SC.$Shape): P_UseItem_SC & P_UseItem_SC.$Shape;
     *   (properties?: P_UseItem_SC.$Properties): P_UseItem_SC;
     * }}
     */
    P_UseItem_SC.create = function(properties) {
        return new P_UseItem_SC(properties);
    };

    /**
     * Encodes the specified P_UseItem_SC message. Does not implicitly {@link P_UseItem_SC.verify|verify} messages.
     * @function encode
     * @memberof P_UseItem_SC
     * @static
     * @param {P_UseItem_SC.$Properties} message P_UseItem_SC message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_UseItem_SC.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.success != null && $Object.hasOwnProperty.call(message, "success"))
            writer.uint32(/* id 1, wireType 0 =*/8).bool(message.success);
        if (message.error != null && $Object.hasOwnProperty.call(message, "error"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.error);
        if (message.slot_index != null && $Object.hasOwnProperty.call(message, "slot_index"))
            writer.uint32(/* id 3, wireType 0 =*/24).int32(message.slot_index);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_UseItem_SC message from the specified reader or buffer.
     * @function decode
     * @memberof P_UseItem_SC
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_UseItem_SC & P_UseItem_SC.$Shape} P_UseItem_SC
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_UseItem_SC.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_UseItem_SC();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.success = reader.bool();
                    message._success = "success";
                    continue;
                }
            case 2: {
                    if (wireType !== 2)
                        break;
                    message.error = reader.stringVerify();
                    message._error = "error";
                    continue;
                }
            case 3: {
                    if (wireType !== 0)
                        break;
                    message.slot_index = reader.int32();
                    message._slot_index = "slot_index";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_UseItem_SC;
})();

export const P_GM_CS = $root.P_GM_CS = (() => {

    /**
     * Properties of a P_GM_CS.
     * @typedef {Object} P_GM_CS.$Properties
     * @property {string|null} [params] P_GM_CS params
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_GM_CS.
     * @exports IP_GM_CS
     * @interface IP_GM_CS
     * @augments P_GM_CS.$Properties
     * @deprecated Use P_GM_CS.$Properties instead.
     */

    /**
     * Shape of a P_GM_CS.
     * @typedef {P_GM_CS.$Properties} P_GM_CS.$Shape
     */

    /**
     * Constructs a new P_GM_CS.
     * @exports P_GM_CS
     * @classdesc Represents a P_GM_CS.
     * @constructor
     * @param {P_GM_CS.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_GM_CS = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_GM_CS params.
     * @member {string|null|undefined} params
     * @memberof P_GM_CS
     * @instance
     */
    P_GM_CS.prototype.params = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_GM_CS.prototype, "_params", {
        get: $util.oneOfGetter($oneOfFields = ["params"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_GM_CS instance using the specified properties.
     * @function create
     * @memberof P_GM_CS
     * @static
     * @param {P_GM_CS.$Properties=} [properties] Properties to set
     * @returns {P_GM_CS} P_GM_CS instance
     * @type {{
     *   (properties: P_GM_CS.$Shape): P_GM_CS & P_GM_CS.$Shape;
     *   (properties?: P_GM_CS.$Properties): P_GM_CS;
     * }}
     */
    P_GM_CS.create = function(properties) {
        return new P_GM_CS(properties);
    };

    /**
     * Encodes the specified P_GM_CS message. Does not implicitly {@link P_GM_CS.verify|verify} messages.
     * @function encode
     * @memberof P_GM_CS
     * @static
     * @param {P_GM_CS.$Properties} message P_GM_CS message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_GM_CS.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.params != null && $Object.hasOwnProperty.call(message, "params"))
            writer.uint32(/* id 1, wireType 2 =*/10).string(message.params);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_GM_CS message from the specified reader or buffer.
     * @function decode
     * @memberof P_GM_CS
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_GM_CS & P_GM_CS.$Shape} P_GM_CS
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_GM_CS.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_GM_CS();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 2)
                        break;
                    message.params = reader.stringVerify();
                    message._params = "params";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_GM_CS;
})();

export const P_GM_SC = $root.P_GM_SC = (() => {

    /**
     * Properties of a P_GM_SC.
     * @typedef {Object} P_GM_SC.$Properties
     * @property {string|null} [params] P_GM_SC params
     * @property {number|null} [ret] P_GM_SC ret
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_GM_SC.
     * @exports IP_GM_SC
     * @interface IP_GM_SC
     * @augments P_GM_SC.$Properties
     * @deprecated Use P_GM_SC.$Properties instead.
     */

    /**
     * Shape of a P_GM_SC.
     * @typedef {P_GM_SC.$Properties} P_GM_SC.$Shape
     */

    /**
     * Constructs a new P_GM_SC.
     * @exports P_GM_SC
     * @classdesc Represents a P_GM_SC.
     * @constructor
     * @param {P_GM_SC.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_GM_SC = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_GM_SC params.
     * @member {string|null|undefined} params
     * @memberof P_GM_SC
     * @instance
     */
    P_GM_SC.prototype.params = null;

    /**
     * P_GM_SC ret.
     * @member {number|null|undefined} ret
     * @memberof P_GM_SC
     * @instance
     */
    P_GM_SC.prototype.ret = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_GM_SC.prototype, "_params", {
        get: $util.oneOfGetter($oneOfFields = ["params"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_GM_SC.prototype, "_ret", {
        get: $util.oneOfGetter($oneOfFields = ["ret"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_GM_SC instance using the specified properties.
     * @function create
     * @memberof P_GM_SC
     * @static
     * @param {P_GM_SC.$Properties=} [properties] Properties to set
     * @returns {P_GM_SC} P_GM_SC instance
     * @type {{
     *   (properties: P_GM_SC.$Shape): P_GM_SC & P_GM_SC.$Shape;
     *   (properties?: P_GM_SC.$Properties): P_GM_SC;
     * }}
     */
    P_GM_SC.create = function(properties) {
        return new P_GM_SC(properties);
    };

    /**
     * Encodes the specified P_GM_SC message. Does not implicitly {@link P_GM_SC.verify|verify} messages.
     * @function encode
     * @memberof P_GM_SC
     * @static
     * @param {P_GM_SC.$Properties} message P_GM_SC message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_GM_SC.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.params != null && $Object.hasOwnProperty.call(message, "params"))
            writer.uint32(/* id 1, wireType 2 =*/10).string(message.params);
        if (message.ret != null && $Object.hasOwnProperty.call(message, "ret"))
            writer.uint32(/* id 2, wireType 0 =*/16).int32(message.ret);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_GM_SC message from the specified reader or buffer.
     * @function decode
     * @memberof P_GM_SC
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_GM_SC & P_GM_SC.$Shape} P_GM_SC
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_GM_SC.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_GM_SC();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 2)
                        break;
                    message.params = reader.stringVerify();
                    message._params = "params";
                    continue;
                }
            case 2: {
                    if (wireType !== 0)
                        break;
                    message.ret = reader.int32();
                    message._ret = "ret";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_GM_SC;
})();

export const P_Error_SC = $root.P_Error_SC = (() => {

    /**
     * Properties of a P_Error_SC.
     * @typedef {Object} P_Error_SC.$Properties
     * @property {number|null} [err_code] P_Error_SC err_code
     * @property {string|null} [err_msg] P_Error_SC err_msg
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_Error_SC.
     * @exports IP_Error_SC
     * @interface IP_Error_SC
     * @augments P_Error_SC.$Properties
     * @deprecated Use P_Error_SC.$Properties instead.
     */

    /**
     * Shape of a P_Error_SC.
     * @typedef {P_Error_SC.$Properties} P_Error_SC.$Shape
     */

    /**
     * Constructs a new P_Error_SC.
     * @exports P_Error_SC
     * @classdesc Represents a P_Error_SC.
     * @constructor
     * @param {P_Error_SC.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_Error_SC = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_Error_SC err_code.
     * @member {number|null|undefined} err_code
     * @memberof P_Error_SC
     * @instance
     */
    P_Error_SC.prototype.err_code = null;

    /**
     * P_Error_SC err_msg.
     * @member {string|null|undefined} err_msg
     * @memberof P_Error_SC
     * @instance
     */
    P_Error_SC.prototype.err_msg = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_Error_SC.prototype, "_err_code", {
        get: $util.oneOfGetter($oneOfFields = ["err_code"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_Error_SC.prototype, "_err_msg", {
        get: $util.oneOfGetter($oneOfFields = ["err_msg"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_Error_SC instance using the specified properties.
     * @function create
     * @memberof P_Error_SC
     * @static
     * @param {P_Error_SC.$Properties=} [properties] Properties to set
     * @returns {P_Error_SC} P_Error_SC instance
     * @type {{
     *   (properties: P_Error_SC.$Shape): P_Error_SC & P_Error_SC.$Shape;
     *   (properties?: P_Error_SC.$Properties): P_Error_SC;
     * }}
     */
    P_Error_SC.create = function(properties) {
        return new P_Error_SC(properties);
    };

    /**
     * Encodes the specified P_Error_SC message. Does not implicitly {@link P_Error_SC.verify|verify} messages.
     * @function encode
     * @memberof P_Error_SC
     * @static
     * @param {P_Error_SC.$Properties} message P_Error_SC message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_Error_SC.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.err_code != null && $Object.hasOwnProperty.call(message, "err_code"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.err_code);
        if (message.err_msg != null && $Object.hasOwnProperty.call(message, "err_msg"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.err_msg);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_Error_SC message from the specified reader or buffer.
     * @function decode
     * @memberof P_Error_SC
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_Error_SC & P_Error_SC.$Shape} P_Error_SC
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_Error_SC.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_Error_SC();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.err_code = reader.int32();
                    message._err_code = "err_code";
                    continue;
                }
            case 2: {
                    if (wireType !== 2)
                        break;
                    message.err_msg = reader.stringVerify();
                    message._err_msg = "err_msg";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_Error_SC;
})();

export const P_KickOut_SC = $root.P_KickOut_SC = (() => {

    /**
     * Properties of a P_KickOut_SC.
     * @typedef {Object} P_KickOut_SC.$Properties
     * @property {string|null} [reason] P_KickOut_SC reason
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a P_KickOut_SC.
     * @exports IP_KickOut_SC
     * @interface IP_KickOut_SC
     * @augments P_KickOut_SC.$Properties
     * @deprecated Use P_KickOut_SC.$Properties instead.
     */

    /**
     * Shape of a P_KickOut_SC.
     * @typedef {P_KickOut_SC.$Properties} P_KickOut_SC.$Shape
     */

    /**
     * Constructs a new P_KickOut_SC.
     * @exports P_KickOut_SC
     * @classdesc Represents a P_KickOut_SC.
     * @constructor
     * @param {P_KickOut_SC.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const P_KickOut_SC = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * P_KickOut_SC reason.
     * @member {string|null|undefined} reason
     * @memberof P_KickOut_SC
     * @instance
     */
    P_KickOut_SC.prototype.reason = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(P_KickOut_SC.prototype, "_reason", {
        get: $util.oneOfGetter($oneOfFields = ["reason"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new P_KickOut_SC instance using the specified properties.
     * @function create
     * @memberof P_KickOut_SC
     * @static
     * @param {P_KickOut_SC.$Properties=} [properties] Properties to set
     * @returns {P_KickOut_SC} P_KickOut_SC instance
     * @type {{
     *   (properties: P_KickOut_SC.$Shape): P_KickOut_SC & P_KickOut_SC.$Shape;
     *   (properties?: P_KickOut_SC.$Properties): P_KickOut_SC;
     * }}
     */
    P_KickOut_SC.create = function(properties) {
        return new P_KickOut_SC(properties);
    };

    /**
     * Encodes the specified P_KickOut_SC message. Does not implicitly {@link P_KickOut_SC.verify|verify} messages.
     * @function encode
     * @memberof P_KickOut_SC
     * @static
     * @param {P_KickOut_SC.$Properties} message P_KickOut_SC message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    P_KickOut_SC.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.reason != null && $Object.hasOwnProperty.call(message, "reason"))
            writer.uint32(/* id 1, wireType 2 =*/10).string(message.reason);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a P_KickOut_SC message from the specified reader or buffer.
     * @function decode
     * @memberof P_KickOut_SC
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {P_KickOut_SC & P_KickOut_SC.$Shape} P_KickOut_SC
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    P_KickOut_SC.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.P_KickOut_SC();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 2)
                        break;
                    message.reason = reader.stringVerify();
                    message._reason = "reason";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return P_KickOut_SC;
})();

export const PB_MessageHead = $root.PB_MessageHead = (() => {

    /**
     * Properties of a PB_MessageHead.
     * @typedef {Object} PB_MessageHead.$Properties
     * @property {number|null} [msg_type] PB_MessageHead msg_type
     * @property {Array.<number>|null} [param] PB_MessageHead param
     * @property {string|null} [token] PB_MessageHead token
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a PB_MessageHead.
     * @exports IPB_MessageHead
     * @interface IPB_MessageHead
     * @augments PB_MessageHead.$Properties
     * @deprecated Use PB_MessageHead.$Properties instead.
     */

    /**
     * Shape of a PB_MessageHead.
     * @typedef {PB_MessageHead.$Properties} PB_MessageHead.$Shape
     */

    /**
     * Constructs a new PB_MessageHead.
     * @exports PB_MessageHead
     * @classdesc Represents a PB_MessageHead.
     * @constructor
     * @param {PB_MessageHead.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const PB_MessageHead = function (properties) {
        this.param = [];
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * PB_MessageHead msg_type.
     * @member {number|null|undefined} msg_type
     * @memberof PB_MessageHead
     * @instance
     */
    PB_MessageHead.prototype.msg_type = null;

    /**
     * PB_MessageHead param.
     * @member {Array.<number>} param
     * @memberof PB_MessageHead
     * @instance
     */
    PB_MessageHead.prototype.param = $util.emptyArray;

    /**
     * PB_MessageHead token.
     * @member {string|null|undefined} token
     * @memberof PB_MessageHead
     * @instance
     */
    PB_MessageHead.prototype.token = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_MessageHead.prototype, "_msg_type", {
        get: $util.oneOfGetter($oneOfFields = ["msg_type"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_MessageHead.prototype, "_token", {
        get: $util.oneOfGetter($oneOfFields = ["token"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new PB_MessageHead instance using the specified properties.
     * @function create
     * @memberof PB_MessageHead
     * @static
     * @param {PB_MessageHead.$Properties=} [properties] Properties to set
     * @returns {PB_MessageHead} PB_MessageHead instance
     * @type {{
     *   (properties: PB_MessageHead.$Shape): PB_MessageHead & PB_MessageHead.$Shape;
     *   (properties?: PB_MessageHead.$Properties): PB_MessageHead;
     * }}
     */
    PB_MessageHead.create = function(properties) {
        return new PB_MessageHead(properties);
    };

    /**
     * Encodes the specified PB_MessageHead message. Does not implicitly {@link PB_MessageHead.verify|verify} messages.
     * @function encode
     * @memberof PB_MessageHead
     * @static
     * @param {PB_MessageHead.$Properties} message PB_MessageHead message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    PB_MessageHead.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.msg_type != null && $Object.hasOwnProperty.call(message, "msg_type"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.msg_type);
        if (message.param != null && message.param.length)
            writer.uint32(/* id 2, wireType 2 =*/18).int32s(message.param);
        if (message.token != null && $Object.hasOwnProperty.call(message, "token"))
            writer.uint32(/* id 3, wireType 2 =*/26).string(message.token);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a PB_MessageHead message from the specified reader or buffer.
     * @function decode
     * @memberof PB_MessageHead
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {PB_MessageHead & PB_MessageHead.$Shape} PB_MessageHead
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    PB_MessageHead.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.PB_MessageHead();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.msg_type = reader.int32();
                    message._msg_type = "msg_type";
                    continue;
                }
            case 2: {
                    if (wireType === 2) {
                        if (!(message.param && message.param.length))
                            message.param = [];
                        reader.int32s(message.param);
                        continue;
                    }
                    if (wireType !== 0)
                        break;
                    if (!(message.param && message.param.length))
                        message.param = [];
                    message.param.push(reader.int32());
                    continue;
                }
            case 3: {
                    if (wireType !== 2)
                        break;
                    message.token = reader.stringVerify();
                    message._token = "token";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return PB_MessageHead;
})();

export const PB_Vector3 = $root.PB_Vector3 = (() => {

    /**
     * Properties of a PB_Vector3.
     * @typedef {Object} PB_Vector3.$Properties
     * @property {number|null} [x] PB_Vector3 x
     * @property {number|null} [y] PB_Vector3 y
     * @property {number|null} [z] PB_Vector3 z
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a PB_Vector3.
     * @exports IPB_Vector3
     * @interface IPB_Vector3
     * @augments PB_Vector3.$Properties
     * @deprecated Use PB_Vector3.$Properties instead.
     */

    /**
     * Shape of a PB_Vector3.
     * @typedef {PB_Vector3.$Properties} PB_Vector3.$Shape
     */

    /**
     * Constructs a new PB_Vector3.
     * @exports PB_Vector3
     * @classdesc Represents a PB_Vector3.
     * @constructor
     * @param {PB_Vector3.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const PB_Vector3 = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * PB_Vector3 x.
     * @member {number|null|undefined} x
     * @memberof PB_Vector3
     * @instance
     */
    PB_Vector3.prototype.x = null;

    /**
     * PB_Vector3 y.
     * @member {number|null|undefined} y
     * @memberof PB_Vector3
     * @instance
     */
    PB_Vector3.prototype.y = null;

    /**
     * PB_Vector3 z.
     * @member {number|null|undefined} z
     * @memberof PB_Vector3
     * @instance
     */
    PB_Vector3.prototype.z = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_Vector3.prototype, "_x", {
        get: $util.oneOfGetter($oneOfFields = ["x"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_Vector3.prototype, "_y", {
        get: $util.oneOfGetter($oneOfFields = ["y"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_Vector3.prototype, "_z", {
        get: $util.oneOfGetter($oneOfFields = ["z"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new PB_Vector3 instance using the specified properties.
     * @function create
     * @memberof PB_Vector3
     * @static
     * @param {PB_Vector3.$Properties=} [properties] Properties to set
     * @returns {PB_Vector3} PB_Vector3 instance
     * @type {{
     *   (properties: PB_Vector3.$Shape): PB_Vector3 & PB_Vector3.$Shape;
     *   (properties?: PB_Vector3.$Properties): PB_Vector3;
     * }}
     */
    PB_Vector3.create = function(properties) {
        return new PB_Vector3(properties);
    };

    /**
     * Encodes the specified PB_Vector3 message. Does not implicitly {@link PB_Vector3.verify|verify} messages.
     * @function encode
     * @memberof PB_Vector3
     * @static
     * @param {PB_Vector3.$Properties} message PB_Vector3 message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    PB_Vector3.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.x != null && $Object.hasOwnProperty.call(message, "x"))
            writer.uint32(/* id 1, wireType 5 =*/13).float(message.x);
        if (message.y != null && $Object.hasOwnProperty.call(message, "y"))
            writer.uint32(/* id 2, wireType 5 =*/21).float(message.y);
        if (message.z != null && $Object.hasOwnProperty.call(message, "z"))
            writer.uint32(/* id 3, wireType 5 =*/29).float(message.z);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a PB_Vector3 message from the specified reader or buffer.
     * @function decode
     * @memberof PB_Vector3
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {PB_Vector3 & PB_Vector3.$Shape} PB_Vector3
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    PB_Vector3.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.PB_Vector3();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 5)
                        break;
                    message.x = reader.float();
                    message._x = "x";
                    continue;
                }
            case 2: {
                    if (wireType !== 5)
                        break;
                    message.y = reader.float();
                    message._y = "y";
                    continue;
                }
            case 3: {
                    if (wireType !== 5)
                        break;
                    message.z = reader.float();
                    message._z = "z";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return PB_Vector3;
})();

export const PB_ScenePos = $root.PB_ScenePos = (() => {

    /**
     * Properties of a PB_ScenePos.
     * @typedef {Object} PB_ScenePos.$Properties
     * @property {number|null} [scene_id] PB_ScenePos scene_id
     * @property {PB_Vector3.$Properties|null} [pos] PB_ScenePos pos
     * @property {number|null} [line_id] PB_ScenePos line_id
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a PB_ScenePos.
     * @exports IPB_ScenePos
     * @interface IPB_ScenePos
     * @augments PB_ScenePos.$Properties
     * @deprecated Use PB_ScenePos.$Properties instead.
     */

    /**
     * Shape of a PB_ScenePos.
     * @typedef {PB_ScenePos.$Properties} PB_ScenePos.$Shape
     */

    /**
     * Constructs a new PB_ScenePos.
     * @exports PB_ScenePos
     * @classdesc Represents a PB_ScenePos.
     * @constructor
     * @param {PB_ScenePos.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const PB_ScenePos = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * PB_ScenePos scene_id.
     * @member {number|null|undefined} scene_id
     * @memberof PB_ScenePos
     * @instance
     */
    PB_ScenePos.prototype.scene_id = null;

    /**
     * PB_ScenePos pos.
     * @member {PB_Vector3.$Properties|null|undefined} pos
     * @memberof PB_ScenePos
     * @instance
     */
    PB_ScenePos.prototype.pos = null;

    /**
     * PB_ScenePos line_id.
     * @member {number|null|undefined} line_id
     * @memberof PB_ScenePos
     * @instance
     */
    PB_ScenePos.prototype.line_id = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_ScenePos.prototype, "_scene_id", {
        get: $util.oneOfGetter($oneOfFields = ["scene_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_ScenePos.prototype, "_pos", {
        get: $util.oneOfGetter($oneOfFields = ["pos"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_ScenePos.prototype, "_line_id", {
        get: $util.oneOfGetter($oneOfFields = ["line_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new PB_ScenePos instance using the specified properties.
     * @function create
     * @memberof PB_ScenePos
     * @static
     * @param {PB_ScenePos.$Properties=} [properties] Properties to set
     * @returns {PB_ScenePos} PB_ScenePos instance
     * @type {{
     *   (properties: PB_ScenePos.$Shape): PB_ScenePos & PB_ScenePos.$Shape;
     *   (properties?: PB_ScenePos.$Properties): PB_ScenePos;
     * }}
     */
    PB_ScenePos.create = function(properties) {
        return new PB_ScenePos(properties);
    };

    /**
     * Encodes the specified PB_ScenePos message. Does not implicitly {@link PB_ScenePos.verify|verify} messages.
     * @function encode
     * @memberof PB_ScenePos
     * @static
     * @param {PB_ScenePos.$Properties} message PB_ScenePos message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    PB_ScenePos.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.scene_id != null && $Object.hasOwnProperty.call(message, "scene_id"))
            writer.uint32(/* id 1, wireType 0 =*/8).uint64(message.scene_id);
        if (message.pos != null && $Object.hasOwnProperty.call(message, "pos"))
            $root.PB_Vector3.encode(message.pos, writer.uint32(/* id 2, wireType 2 =*/18).fork(), _depth + 1).ldelim();
        if (message.line_id != null && $Object.hasOwnProperty.call(message, "line_id"))
            writer.uint32(/* id 3, wireType 0 =*/24).uint32(message.line_id);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a PB_ScenePos message from the specified reader or buffer.
     * @function decode
     * @memberof PB_ScenePos
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {PB_ScenePos & PB_ScenePos.$Shape} PB_ScenePos
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    PB_ScenePos.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.PB_ScenePos();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.scene_id = reader.uint64();
                    message._scene_id = "scene_id";
                    continue;
                }
            case 2: {
                    if (wireType !== 2)
                        break;
                    message.pos = $root.PB_Vector3.decode(reader, reader.uint32(), $undefined, _depth + 1, message.pos);
                    message._pos = "pos";
                    continue;
                }
            case 3: {
                    if (wireType !== 0)
                        break;
                    message.line_id = reader.uint32();
                    message._line_id = "line_id";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return PB_ScenePos;
})();

export const PB_ActivityState = $root.PB_ActivityState = (() => {

    /**
     * Properties of a PB_ActivityState.
     * @typedef {Object} PB_ActivityState.$Properties
     * @property {number|null} [server_id] PB_ActivityState server_id
     * @property {number|null} [config_id] PB_ActivityState config_id
     * @property {number|null} [activity_id] PB_ActivityState activity_id
     * @property {number|null} [state] PB_ActivityState state
     * @property {number|null} [state_begin_time] PB_ActivityState state_begin_time
     * @property {number|null} [start_time] PB_ActivityState start_time
     * @property {number|null} [end_time] PB_ActivityState end_time
     * @property {number|null} [round] PB_ActivityState round
     * @property {number|null} [last_window_end] PB_ActivityState last_window_end
     * @property {number|null} [update_time] PB_ActivityState update_time
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a PB_ActivityState.
     * @exports IPB_ActivityState
     * @interface IPB_ActivityState
     * @augments PB_ActivityState.$Properties
     * @deprecated Use PB_ActivityState.$Properties instead.
     */

    /**
     * Shape of a PB_ActivityState.
     * @typedef {PB_ActivityState.$Properties} PB_ActivityState.$Shape
     */

    /**
     * Constructs a new PB_ActivityState.
     * @exports PB_ActivityState
     * @classdesc Represents a PB_ActivityState.
     * @constructor
     * @param {PB_ActivityState.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const PB_ActivityState = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * PB_ActivityState server_id.
     * @member {number|null|undefined} server_id
     * @memberof PB_ActivityState
     * @instance
     */
    PB_ActivityState.prototype.server_id = null;

    /**
     * PB_ActivityState config_id.
     * @member {number|null|undefined} config_id
     * @memberof PB_ActivityState
     * @instance
     */
    PB_ActivityState.prototype.config_id = null;

    /**
     * PB_ActivityState activity_id.
     * @member {number|null|undefined} activity_id
     * @memberof PB_ActivityState
     * @instance
     */
    PB_ActivityState.prototype.activity_id = null;

    /**
     * PB_ActivityState state.
     * @member {number|null|undefined} state
     * @memberof PB_ActivityState
     * @instance
     */
    PB_ActivityState.prototype.state = null;

    /**
     * PB_ActivityState state_begin_time.
     * @member {number|null|undefined} state_begin_time
     * @memberof PB_ActivityState
     * @instance
     */
    PB_ActivityState.prototype.state_begin_time = null;

    /**
     * PB_ActivityState start_time.
     * @member {number|null|undefined} start_time
     * @memberof PB_ActivityState
     * @instance
     */
    PB_ActivityState.prototype.start_time = null;

    /**
     * PB_ActivityState end_time.
     * @member {number|null|undefined} end_time
     * @memberof PB_ActivityState
     * @instance
     */
    PB_ActivityState.prototype.end_time = null;

    /**
     * PB_ActivityState round.
     * @member {number|null|undefined} round
     * @memberof PB_ActivityState
     * @instance
     */
    PB_ActivityState.prototype.round = null;

    /**
     * PB_ActivityState last_window_end.
     * @member {number|null|undefined} last_window_end
     * @memberof PB_ActivityState
     * @instance
     */
    PB_ActivityState.prototype.last_window_end = null;

    /**
     * PB_ActivityState update_time.
     * @member {number|null|undefined} update_time
     * @memberof PB_ActivityState
     * @instance
     */
    PB_ActivityState.prototype.update_time = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_ActivityState.prototype, "_server_id", {
        get: $util.oneOfGetter($oneOfFields = ["server_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_ActivityState.prototype, "_config_id", {
        get: $util.oneOfGetter($oneOfFields = ["config_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_ActivityState.prototype, "_activity_id", {
        get: $util.oneOfGetter($oneOfFields = ["activity_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_ActivityState.prototype, "_state", {
        get: $util.oneOfGetter($oneOfFields = ["state"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_ActivityState.prototype, "_state_begin_time", {
        get: $util.oneOfGetter($oneOfFields = ["state_begin_time"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_ActivityState.prototype, "_start_time", {
        get: $util.oneOfGetter($oneOfFields = ["start_time"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_ActivityState.prototype, "_end_time", {
        get: $util.oneOfGetter($oneOfFields = ["end_time"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_ActivityState.prototype, "_round", {
        get: $util.oneOfGetter($oneOfFields = ["round"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_ActivityState.prototype, "_last_window_end", {
        get: $util.oneOfGetter($oneOfFields = ["last_window_end"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_ActivityState.prototype, "_update_time", {
        get: $util.oneOfGetter($oneOfFields = ["update_time"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new PB_ActivityState instance using the specified properties.
     * @function create
     * @memberof PB_ActivityState
     * @static
     * @param {PB_ActivityState.$Properties=} [properties] Properties to set
     * @returns {PB_ActivityState} PB_ActivityState instance
     * @type {{
     *   (properties: PB_ActivityState.$Shape): PB_ActivityState & PB_ActivityState.$Shape;
     *   (properties?: PB_ActivityState.$Properties): PB_ActivityState;
     * }}
     */
    PB_ActivityState.create = function(properties) {
        return new PB_ActivityState(properties);
    };

    /**
     * Encodes the specified PB_ActivityState message. Does not implicitly {@link PB_ActivityState.verify|verify} messages.
     * @function encode
     * @memberof PB_ActivityState
     * @static
     * @param {PB_ActivityState.$Properties} message PB_ActivityState message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    PB_ActivityState.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.server_id != null && $Object.hasOwnProperty.call(message, "server_id"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.server_id);
        if (message.config_id != null && $Object.hasOwnProperty.call(message, "config_id"))
            writer.uint32(/* id 2, wireType 0 =*/16).uint32(message.config_id);
        if (message.activity_id != null && $Object.hasOwnProperty.call(message, "activity_id"))
            writer.uint32(/* id 3, wireType 0 =*/24).uint32(message.activity_id);
        if (message.state != null && $Object.hasOwnProperty.call(message, "state"))
            writer.uint32(/* id 4, wireType 0 =*/32).int32(message.state);
        if (message.state_begin_time != null && $Object.hasOwnProperty.call(message, "state_begin_time"))
            writer.uint32(/* id 5, wireType 0 =*/40).int64(message.state_begin_time);
        if (message.start_time != null && $Object.hasOwnProperty.call(message, "start_time"))
            writer.uint32(/* id 6, wireType 0 =*/48).int64(message.start_time);
        if (message.end_time != null && $Object.hasOwnProperty.call(message, "end_time"))
            writer.uint32(/* id 7, wireType 0 =*/56).int64(message.end_time);
        if (message.round != null && $Object.hasOwnProperty.call(message, "round"))
            writer.uint32(/* id 8, wireType 0 =*/64).int32(message.round);
        if (message.last_window_end != null && $Object.hasOwnProperty.call(message, "last_window_end"))
            writer.uint32(/* id 9, wireType 0 =*/72).int64(message.last_window_end);
        if (message.update_time != null && $Object.hasOwnProperty.call(message, "update_time"))
            writer.uint32(/* id 10, wireType 0 =*/80).int64(message.update_time);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a PB_ActivityState message from the specified reader or buffer.
     * @function decode
     * @memberof PB_ActivityState
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {PB_ActivityState & PB_ActivityState.$Shape} PB_ActivityState
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    PB_ActivityState.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.PB_ActivityState();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.server_id = reader.int32();
                    message._server_id = "server_id";
                    continue;
                }
            case 2: {
                    if (wireType !== 0)
                        break;
                    message.config_id = reader.uint32();
                    message._config_id = "config_id";
                    continue;
                }
            case 3: {
                    if (wireType !== 0)
                        break;
                    message.activity_id = reader.uint32();
                    message._activity_id = "activity_id";
                    continue;
                }
            case 4: {
                    if (wireType !== 0)
                        break;
                    message.state = reader.int32();
                    message._state = "state";
                    continue;
                }
            case 5: {
                    if (wireType !== 0)
                        break;
                    message.state_begin_time = reader.int64();
                    message._state_begin_time = "state_begin_time";
                    continue;
                }
            case 6: {
                    if (wireType !== 0)
                        break;
                    message.start_time = reader.int64();
                    message._start_time = "start_time";
                    continue;
                }
            case 7: {
                    if (wireType !== 0)
                        break;
                    message.end_time = reader.int64();
                    message._end_time = "end_time";
                    continue;
                }
            case 8: {
                    if (wireType !== 0)
                        break;
                    message.round = reader.int32();
                    message._round = "round";
                    continue;
                }
            case 9: {
                    if (wireType !== 0)
                        break;
                    message.last_window_end = reader.int64();
                    message._last_window_end = "last_window_end";
                    continue;
                }
            case 10: {
                    if (wireType !== 0)
                        break;
                    message.update_time = reader.int64();
                    message._update_time = "update_time";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return PB_ActivityState;
})();

export const PB_ServerGlobalData = $root.PB_ServerGlobalData = (() => {

    /**
     * Properties of a PB_ServerGlobalData.
     * @typedef {Object} PB_ServerGlobalData.$Properties
     * @property {number|null} [server_begin_timestamp] PB_ServerGlobalData server_begin_timestamp
     * @property {number|null} [next_month_timestamp] PB_ServerGlobalData next_month_timestamp
     * @property {number|null} [next_week_timestamp] PB_ServerGlobalData next_week_timestamp
     * @property {number|null} [last_update_dayid] PB_ServerGlobalData last_update_dayid
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a PB_ServerGlobalData.
     * @exports IPB_ServerGlobalData
     * @interface IPB_ServerGlobalData
     * @augments PB_ServerGlobalData.$Properties
     * @deprecated Use PB_ServerGlobalData.$Properties instead.
     */

    /**
     * Shape of a PB_ServerGlobalData.
     * @typedef {PB_ServerGlobalData.$Properties} PB_ServerGlobalData.$Shape
     */

    /**
     * Constructs a new PB_ServerGlobalData.
     * @exports PB_ServerGlobalData
     * @classdesc Represents a PB_ServerGlobalData.
     * @constructor
     * @param {PB_ServerGlobalData.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const PB_ServerGlobalData = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * PB_ServerGlobalData server_begin_timestamp.
     * @member {number|null|undefined} server_begin_timestamp
     * @memberof PB_ServerGlobalData
     * @instance
     */
    PB_ServerGlobalData.prototype.server_begin_timestamp = null;

    /**
     * PB_ServerGlobalData next_month_timestamp.
     * @member {number|null|undefined} next_month_timestamp
     * @memberof PB_ServerGlobalData
     * @instance
     */
    PB_ServerGlobalData.prototype.next_month_timestamp = null;

    /**
     * PB_ServerGlobalData next_week_timestamp.
     * @member {number|null|undefined} next_week_timestamp
     * @memberof PB_ServerGlobalData
     * @instance
     */
    PB_ServerGlobalData.prototype.next_week_timestamp = null;

    /**
     * PB_ServerGlobalData last_update_dayid.
     * @member {number|null|undefined} last_update_dayid
     * @memberof PB_ServerGlobalData
     * @instance
     */
    PB_ServerGlobalData.prototype.last_update_dayid = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_ServerGlobalData.prototype, "_server_begin_timestamp", {
        get: $util.oneOfGetter($oneOfFields = ["server_begin_timestamp"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_ServerGlobalData.prototype, "_next_month_timestamp", {
        get: $util.oneOfGetter($oneOfFields = ["next_month_timestamp"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_ServerGlobalData.prototype, "_next_week_timestamp", {
        get: $util.oneOfGetter($oneOfFields = ["next_week_timestamp"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_ServerGlobalData.prototype, "_last_update_dayid", {
        get: $util.oneOfGetter($oneOfFields = ["last_update_dayid"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new PB_ServerGlobalData instance using the specified properties.
     * @function create
     * @memberof PB_ServerGlobalData
     * @static
     * @param {PB_ServerGlobalData.$Properties=} [properties] Properties to set
     * @returns {PB_ServerGlobalData} PB_ServerGlobalData instance
     * @type {{
     *   (properties: PB_ServerGlobalData.$Shape): PB_ServerGlobalData & PB_ServerGlobalData.$Shape;
     *   (properties?: PB_ServerGlobalData.$Properties): PB_ServerGlobalData;
     * }}
     */
    PB_ServerGlobalData.create = function(properties) {
        return new PB_ServerGlobalData(properties);
    };

    /**
     * Encodes the specified PB_ServerGlobalData message. Does not implicitly {@link PB_ServerGlobalData.verify|verify} messages.
     * @function encode
     * @memberof PB_ServerGlobalData
     * @static
     * @param {PB_ServerGlobalData.$Properties} message PB_ServerGlobalData message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    PB_ServerGlobalData.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.server_begin_timestamp != null && $Object.hasOwnProperty.call(message, "server_begin_timestamp"))
            writer.uint32(/* id 1, wireType 0 =*/8).int64(message.server_begin_timestamp);
        if (message.next_month_timestamp != null && $Object.hasOwnProperty.call(message, "next_month_timestamp"))
            writer.uint32(/* id 2, wireType 0 =*/16).int64(message.next_month_timestamp);
        if (message.next_week_timestamp != null && $Object.hasOwnProperty.call(message, "next_week_timestamp"))
            writer.uint32(/* id 3, wireType 0 =*/24).int64(message.next_week_timestamp);
        if (message.last_update_dayid != null && $Object.hasOwnProperty.call(message, "last_update_dayid"))
            writer.uint32(/* id 4, wireType 0 =*/32).int64(message.last_update_dayid);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a PB_ServerGlobalData message from the specified reader or buffer.
     * @function decode
     * @memberof PB_ServerGlobalData
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {PB_ServerGlobalData & PB_ServerGlobalData.$Shape} PB_ServerGlobalData
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    PB_ServerGlobalData.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.PB_ServerGlobalData();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.server_begin_timestamp = reader.int64();
                    message._server_begin_timestamp = "server_begin_timestamp";
                    continue;
                }
            case 2: {
                    if (wireType !== 0)
                        break;
                    message.next_month_timestamp = reader.int64();
                    message._next_month_timestamp = "next_month_timestamp";
                    continue;
                }
            case 3: {
                    if (wireType !== 0)
                        break;
                    message.next_week_timestamp = reader.int64();
                    message._next_week_timestamp = "next_week_timestamp";
                    continue;
                }
            case 4: {
                    if (wireType !== 0)
                        break;
                    message.last_update_dayid = reader.int64();
                    message._last_update_dayid = "last_update_dayid";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return PB_ServerGlobalData;
})();

export const PB_ChatData = $root.PB_ChatData = (() => {

    /**
     * Properties of a PB_ChatData.
     * @typedef {Object} PB_ChatData.$Properties
     * @property {number|null} [chat_id] PB_ChatData chat_id
     * @property {string|null} [chat_msg] PB_ChatData chat_msg
     * @property {string|null} [user_name] PB_ChatData user_name
     * @property {string|null} [name] PB_ChatData name
     * @property {number|null} [uid] PB_ChatData uid
     * @property {number|null} [time] PB_ChatData time
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a PB_ChatData.
     * @exports IPB_ChatData
     * @interface IPB_ChatData
     * @augments PB_ChatData.$Properties
     * @deprecated Use PB_ChatData.$Properties instead.
     */

    /**
     * Shape of a PB_ChatData.
     * @typedef {PB_ChatData.$Properties} PB_ChatData.$Shape
     */

    /**
     * Constructs a new PB_ChatData.
     * @exports PB_ChatData
     * @classdesc Represents a PB_ChatData.
     * @constructor
     * @param {PB_ChatData.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const PB_ChatData = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * PB_ChatData chat_id.
     * @member {number|null|undefined} chat_id
     * @memberof PB_ChatData
     * @instance
     */
    PB_ChatData.prototype.chat_id = null;

    /**
     * PB_ChatData chat_msg.
     * @member {string|null|undefined} chat_msg
     * @memberof PB_ChatData
     * @instance
     */
    PB_ChatData.prototype.chat_msg = null;

    /**
     * PB_ChatData user_name.
     * @member {string|null|undefined} user_name
     * @memberof PB_ChatData
     * @instance
     */
    PB_ChatData.prototype.user_name = null;

    /**
     * PB_ChatData name.
     * @member {string|null|undefined} name
     * @memberof PB_ChatData
     * @instance
     */
    PB_ChatData.prototype.name = null;

    /**
     * PB_ChatData uid.
     * @member {number|null|undefined} uid
     * @memberof PB_ChatData
     * @instance
     */
    PB_ChatData.prototype.uid = null;

    /**
     * PB_ChatData time.
     * @member {number|null|undefined} time
     * @memberof PB_ChatData
     * @instance
     */
    PB_ChatData.prototype.time = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_ChatData.prototype, "_chat_id", {
        get: $util.oneOfGetter($oneOfFields = ["chat_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_ChatData.prototype, "_chat_msg", {
        get: $util.oneOfGetter($oneOfFields = ["chat_msg"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_ChatData.prototype, "_user_name", {
        get: $util.oneOfGetter($oneOfFields = ["user_name"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_ChatData.prototype, "_name", {
        get: $util.oneOfGetter($oneOfFields = ["name"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_ChatData.prototype, "_uid", {
        get: $util.oneOfGetter($oneOfFields = ["uid"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_ChatData.prototype, "_time", {
        get: $util.oneOfGetter($oneOfFields = ["time"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new PB_ChatData instance using the specified properties.
     * @function create
     * @memberof PB_ChatData
     * @static
     * @param {PB_ChatData.$Properties=} [properties] Properties to set
     * @returns {PB_ChatData} PB_ChatData instance
     * @type {{
     *   (properties: PB_ChatData.$Shape): PB_ChatData & PB_ChatData.$Shape;
     *   (properties?: PB_ChatData.$Properties): PB_ChatData;
     * }}
     */
    PB_ChatData.create = function(properties) {
        return new PB_ChatData(properties);
    };

    /**
     * Encodes the specified PB_ChatData message. Does not implicitly {@link PB_ChatData.verify|verify} messages.
     * @function encode
     * @memberof PB_ChatData
     * @static
     * @param {PB_ChatData.$Properties} message PB_ChatData message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    PB_ChatData.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.chat_id != null && $Object.hasOwnProperty.call(message, "chat_id"))
            writer.uint32(/* id 1, wireType 0 =*/8).uint64(message.chat_id);
        if (message.chat_msg != null && $Object.hasOwnProperty.call(message, "chat_msg"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.chat_msg);
        if (message.user_name != null && $Object.hasOwnProperty.call(message, "user_name"))
            writer.uint32(/* id 3, wireType 2 =*/26).string(message.user_name);
        if (message.name != null && $Object.hasOwnProperty.call(message, "name"))
            writer.uint32(/* id 4, wireType 2 =*/34).string(message.name);
        if (message.uid != null && $Object.hasOwnProperty.call(message, "uid"))
            writer.uint32(/* id 5, wireType 0 =*/40).int64(message.uid);
        if (message.time != null && $Object.hasOwnProperty.call(message, "time"))
            writer.uint32(/* id 6, wireType 0 =*/48).uint64(message.time);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a PB_ChatData message from the specified reader or buffer.
     * @function decode
     * @memberof PB_ChatData
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {PB_ChatData & PB_ChatData.$Shape} PB_ChatData
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    PB_ChatData.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.PB_ChatData();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.chat_id = reader.uint64();
                    message._chat_id = "chat_id";
                    continue;
                }
            case 2: {
                    if (wireType !== 2)
                        break;
                    message.chat_msg = reader.stringVerify();
                    message._chat_msg = "chat_msg";
                    continue;
                }
            case 3: {
                    if (wireType !== 2)
                        break;
                    message.user_name = reader.stringVerify();
                    message._user_name = "user_name";
                    continue;
                }
            case 4: {
                    if (wireType !== 2)
                        break;
                    message.name = reader.stringVerify();
                    message._name = "name";
                    continue;
                }
            case 5: {
                    if (wireType !== 0)
                        break;
                    message.uid = reader.int64();
                    message._uid = "uid";
                    continue;
                }
            case 6: {
                    if (wireType !== 0)
                        break;
                    message.time = reader.uint64();
                    message._time = "time";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return PB_ChatData;
})();

export const PB_Item = $root.PB_Item = (() => {

    /**
     * Properties of a PB_Item.
     * @typedef {Object} PB_Item.$Properties
     * @property {number|null} [slot_index] PB_Item slot_index
     * @property {number|null} [item_id] PB_Item item_id
     * @property {number|null} [num] PB_Item num
     * @property {Object.<string,number>|null} [stat_tags] PB_Item stat_tags
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a PB_Item.
     * @exports IPB_Item
     * @interface IPB_Item
     * @augments PB_Item.$Properties
     * @deprecated Use PB_Item.$Properties instead.
     */

    /**
     * Shape of a PB_Item.
     * @typedef {PB_Item.$Properties} PB_Item.$Shape
     */

    /**
     * Constructs a new PB_Item.
     * @exports PB_Item
     * @classdesc Represents a PB_Item.
     * @constructor
     * @param {PB_Item.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const PB_Item = function (properties) {
        this.stat_tags = {};
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * PB_Item slot_index.
     * @member {number|null|undefined} slot_index
     * @memberof PB_Item
     * @instance
     */
    PB_Item.prototype.slot_index = null;

    /**
     * PB_Item item_id.
     * @member {number|null|undefined} item_id
     * @memberof PB_Item
     * @instance
     */
    PB_Item.prototype.item_id = null;

    /**
     * PB_Item num.
     * @member {number|null|undefined} num
     * @memberof PB_Item
     * @instance
     */
    PB_Item.prototype.num = null;

    /**
     * PB_Item stat_tags.
     * @member {Object.<string,number>} stat_tags
     * @memberof PB_Item
     * @instance
     */
    PB_Item.prototype.stat_tags = $util.emptyObject;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_Item.prototype, "_slot_index", {
        get: $util.oneOfGetter($oneOfFields = ["slot_index"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_Item.prototype, "_item_id", {
        get: $util.oneOfGetter($oneOfFields = ["item_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_Item.prototype, "_num", {
        get: $util.oneOfGetter($oneOfFields = ["num"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new PB_Item instance using the specified properties.
     * @function create
     * @memberof PB_Item
     * @static
     * @param {PB_Item.$Properties=} [properties] Properties to set
     * @returns {PB_Item} PB_Item instance
     * @type {{
     *   (properties: PB_Item.$Shape): PB_Item & PB_Item.$Shape;
     *   (properties?: PB_Item.$Properties): PB_Item;
     * }}
     */
    PB_Item.create = function(properties) {
        return new PB_Item(properties);
    };

    /**
     * Encodes the specified PB_Item message. Does not implicitly {@link PB_Item.verify|verify} messages.
     * @function encode
     * @memberof PB_Item
     * @static
     * @param {PB_Item.$Properties} message PB_Item message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    PB_Item.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.slot_index != null && $Object.hasOwnProperty.call(message, "slot_index"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.slot_index);
        if (message.item_id != null && $Object.hasOwnProperty.call(message, "item_id"))
            writer.uint32(/* id 2, wireType 0 =*/16).int32(message.item_id);
        if (message.num != null && $Object.hasOwnProperty.call(message, "num"))
            writer.uint32(/* id 3, wireType 0 =*/24).int64(message.num);
        if (message.stat_tags != null && $Object.hasOwnProperty.call(message, "stat_tags"))
            for (let keys = $Object.keys(message.stat_tags), i = 0; i < keys.length; ++i)
                writer.uint32(/* id 4, wireType 2 =*/34).fork().uint32(/* id 1, wireType 2 =*/10).string(keys[i]).uint32(/* id 2, wireType 0 =*/16).int32(message.stat_tags[keys[i]]).ldelim();
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a PB_Item message from the specified reader or buffer.
     * @function decode
     * @memberof PB_Item
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {PB_Item & PB_Item.$Shape} PB_Item
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    PB_Item.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.PB_Item(), key, value;
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.slot_index = reader.int32();
                    message._slot_index = "slot_index";
                    continue;
                }
            case 2: {
                    if (wireType !== 0)
                        break;
                    message.item_id = reader.int32();
                    message._item_id = "item_id";
                    continue;
                }
            case 3: {
                    if (wireType !== 0)
                        break;
                    message.num = reader.int64();
                    message._num = "num";
                    continue;
                }
            case 4: {
                    if (wireType !== 2)
                        break;
                    if (message.stat_tags === $util.emptyObject)
                        message.stat_tags = {};
                    let end2 = reader.uint32() + reader.pos;
                    key = "";
                    value = 0;
                    while (reader.pos < end2) {
                        let tag2 = reader.tag();
                        wireType = tag2 & 7;
                        switch (tag2 >>>= 3) {
                        case 1:
                            if (wireType !== 2)
                                break;
                            key = reader.stringVerify();
                            continue;
                        case 2:
                            if (wireType !== 0)
                                break;
                            value = reader.int32();
                            continue;
                        }
                        reader.skipType(wireType, _depth, tag2);
                    }
                    if (key === "__proto__")
                        $util.makeProp(message.stat_tags, key);
                    message.stat_tags[key] = value;
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return PB_Item;
})();

export const PB_KnapsackData = $root.PB_KnapsackData = (() => {

    /**
     * Properties of a PB_KnapsackData.
     * @typedef {Object} PB_KnapsackData.$Properties
     * @property {Array.<PB_Item.$Properties>|null} [slots] PB_KnapsackData slots
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a PB_KnapsackData.
     * @exports IPB_KnapsackData
     * @interface IPB_KnapsackData
     * @augments PB_KnapsackData.$Properties
     * @deprecated Use PB_KnapsackData.$Properties instead.
     */

    /**
     * Shape of a PB_KnapsackData.
     * @typedef {PB_KnapsackData.$Properties} PB_KnapsackData.$Shape
     */

    /**
     * Constructs a new PB_KnapsackData.
     * @exports PB_KnapsackData
     * @classdesc Represents a PB_KnapsackData.
     * @constructor
     * @param {PB_KnapsackData.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const PB_KnapsackData = function (properties) {
        this.slots = [];
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * PB_KnapsackData slots.
     * @member {Array.<PB_Item.$Properties>} slots
     * @memberof PB_KnapsackData
     * @instance
     */
    PB_KnapsackData.prototype.slots = $util.emptyArray;

    /**
     * Creates a new PB_KnapsackData instance using the specified properties.
     * @function create
     * @memberof PB_KnapsackData
     * @static
     * @param {PB_KnapsackData.$Properties=} [properties] Properties to set
     * @returns {PB_KnapsackData} PB_KnapsackData instance
     * @type {{
     *   (properties: PB_KnapsackData.$Shape): PB_KnapsackData & PB_KnapsackData.$Shape;
     *   (properties?: PB_KnapsackData.$Properties): PB_KnapsackData;
     * }}
     */
    PB_KnapsackData.create = function(properties) {
        return new PB_KnapsackData(properties);
    };

    /**
     * Encodes the specified PB_KnapsackData message. Does not implicitly {@link PB_KnapsackData.verify|verify} messages.
     * @function encode
     * @memberof PB_KnapsackData
     * @static
     * @param {PB_KnapsackData.$Properties} message PB_KnapsackData message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    PB_KnapsackData.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.slots != null && message.slots.length)
            for (let i = 0; i < message.slots.length; ++i)
                $root.PB_Item.encode(message.slots[i], writer.uint32(/* id 1, wireType 2 =*/10).fork(), _depth + 1).ldelim();
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a PB_KnapsackData message from the specified reader or buffer.
     * @function decode
     * @memberof PB_KnapsackData
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {PB_KnapsackData & PB_KnapsackData.$Shape} PB_KnapsackData
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    PB_KnapsackData.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.PB_KnapsackData();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 2)
                        break;
                    if (!(message.slots && message.slots.length))
                        message.slots = [];
                    message.slots.push($root.PB_Item.decode(reader, reader.uint32(), $undefined, _depth + 1));
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return PB_KnapsackData;
})();

export const PB_AttrPair = $root.PB_AttrPair = (() => {

    /**
     * Properties of a PB_AttrPair.
     * @typedef {Object} PB_AttrPair.$Properties
     * @property {number|null} [attr_id] PB_AttrPair attr_id
     * @property {number|null} [value] PB_AttrPair value
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a PB_AttrPair.
     * @exports IPB_AttrPair
     * @interface IPB_AttrPair
     * @augments PB_AttrPair.$Properties
     * @deprecated Use PB_AttrPair.$Properties instead.
     */

    /**
     * Shape of a PB_AttrPair.
     * @typedef {PB_AttrPair.$Properties} PB_AttrPair.$Shape
     */

    /**
     * Constructs a new PB_AttrPair.
     * @exports PB_AttrPair
     * @classdesc Represents a PB_AttrPair.
     * @constructor
     * @param {PB_AttrPair.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const PB_AttrPair = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * PB_AttrPair attr_id.
     * @member {number|null|undefined} attr_id
     * @memberof PB_AttrPair
     * @instance
     */
    PB_AttrPair.prototype.attr_id = null;

    /**
     * PB_AttrPair value.
     * @member {number|null|undefined} value
     * @memberof PB_AttrPair
     * @instance
     */
    PB_AttrPair.prototype.value = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_AttrPair.prototype, "_attr_id", {
        get: $util.oneOfGetter($oneOfFields = ["attr_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_AttrPair.prototype, "_value", {
        get: $util.oneOfGetter($oneOfFields = ["value"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new PB_AttrPair instance using the specified properties.
     * @function create
     * @memberof PB_AttrPair
     * @static
     * @param {PB_AttrPair.$Properties=} [properties] Properties to set
     * @returns {PB_AttrPair} PB_AttrPair instance
     * @type {{
     *   (properties: PB_AttrPair.$Shape): PB_AttrPair & PB_AttrPair.$Shape;
     *   (properties?: PB_AttrPair.$Properties): PB_AttrPair;
     * }}
     */
    PB_AttrPair.create = function(properties) {
        return new PB_AttrPair(properties);
    };

    /**
     * Encodes the specified PB_AttrPair message. Does not implicitly {@link PB_AttrPair.verify|verify} messages.
     * @function encode
     * @memberof PB_AttrPair
     * @static
     * @param {PB_AttrPair.$Properties} message PB_AttrPair message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    PB_AttrPair.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.attr_id != null && $Object.hasOwnProperty.call(message, "attr_id"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.attr_id);
        if (message.value != null && $Object.hasOwnProperty.call(message, "value"))
            writer.uint32(/* id 2, wireType 1 =*/17).double(message.value);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a PB_AttrPair message from the specified reader or buffer.
     * @function decode
     * @memberof PB_AttrPair
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {PB_AttrPair & PB_AttrPair.$Shape} PB_AttrPair
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    PB_AttrPair.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.PB_AttrPair();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.attr_id = reader.int32();
                    message._attr_id = "attr_id";
                    continue;
                }
            case 2: {
                    if (wireType !== 1)
                        break;
                    message.value = reader.double();
                    message._value = "value";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return PB_AttrPair;
})();

export const PB_AttrData = $root.PB_AttrData = (() => {

    /**
     * Properties of a PB_AttrData.
     * @typedef {Object} PB_AttrData.$Properties
     * @property {Array.<PB_AttrPair.$Properties>|null} [attrs] PB_AttrData attrs
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a PB_AttrData.
     * @exports IPB_AttrData
     * @interface IPB_AttrData
     * @augments PB_AttrData.$Properties
     * @deprecated Use PB_AttrData.$Properties instead.
     */

    /**
     * Shape of a PB_AttrData.
     * @typedef {PB_AttrData.$Properties} PB_AttrData.$Shape
     */

    /**
     * Constructs a new PB_AttrData.
     * @exports PB_AttrData
     * @classdesc Represents a PB_AttrData.
     * @constructor
     * @param {PB_AttrData.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const PB_AttrData = function (properties) {
        this.attrs = [];
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * PB_AttrData attrs.
     * @member {Array.<PB_AttrPair.$Properties>} attrs
     * @memberof PB_AttrData
     * @instance
     */
    PB_AttrData.prototype.attrs = $util.emptyArray;

    /**
     * Creates a new PB_AttrData instance using the specified properties.
     * @function create
     * @memberof PB_AttrData
     * @static
     * @param {PB_AttrData.$Properties=} [properties] Properties to set
     * @returns {PB_AttrData} PB_AttrData instance
     * @type {{
     *   (properties: PB_AttrData.$Shape): PB_AttrData & PB_AttrData.$Shape;
     *   (properties?: PB_AttrData.$Properties): PB_AttrData;
     * }}
     */
    PB_AttrData.create = function(properties) {
        return new PB_AttrData(properties);
    };

    /**
     * Encodes the specified PB_AttrData message. Does not implicitly {@link PB_AttrData.verify|verify} messages.
     * @function encode
     * @memberof PB_AttrData
     * @static
     * @param {PB_AttrData.$Properties} message PB_AttrData message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    PB_AttrData.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.attrs != null && message.attrs.length)
            for (let i = 0; i < message.attrs.length; ++i)
                $root.PB_AttrPair.encode(message.attrs[i], writer.uint32(/* id 1, wireType 2 =*/10).fork(), _depth + 1).ldelim();
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a PB_AttrData message from the specified reader or buffer.
     * @function decode
     * @memberof PB_AttrData
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {PB_AttrData & PB_AttrData.$Shape} PB_AttrData
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    PB_AttrData.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.PB_AttrData();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 2)
                        break;
                    if (!(message.attrs && message.attrs.length))
                        message.attrs = [];
                    message.attrs.push($root.PB_AttrPair.decode(reader, reader.uint32(), $undefined, _depth + 1));
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return PB_AttrData;
})();

export const PB_AbilitiesData = $root.PB_AbilitiesData = (() => {

    /**
     * Properties of a PB_AbilitiesData.
     * @typedef {Object} PB_AbilitiesData.$Properties
     * @property {Array.<number>|null} [ability_ids] PB_AbilitiesData ability_ids
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a PB_AbilitiesData.
     * @exports IPB_AbilitiesData
     * @interface IPB_AbilitiesData
     * @augments PB_AbilitiesData.$Properties
     * @deprecated Use PB_AbilitiesData.$Properties instead.
     */

    /**
     * Shape of a PB_AbilitiesData.
     * @typedef {PB_AbilitiesData.$Properties} PB_AbilitiesData.$Shape
     */

    /**
     * Constructs a new PB_AbilitiesData.
     * @exports PB_AbilitiesData
     * @classdesc Represents a PB_AbilitiesData.
     * @constructor
     * @param {PB_AbilitiesData.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const PB_AbilitiesData = function (properties) {
        this.ability_ids = [];
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * PB_AbilitiesData ability_ids.
     * @member {Array.<number>} ability_ids
     * @memberof PB_AbilitiesData
     * @instance
     */
    PB_AbilitiesData.prototype.ability_ids = $util.emptyArray;

    /**
     * Creates a new PB_AbilitiesData instance using the specified properties.
     * @function create
     * @memberof PB_AbilitiesData
     * @static
     * @param {PB_AbilitiesData.$Properties=} [properties] Properties to set
     * @returns {PB_AbilitiesData} PB_AbilitiesData instance
     * @type {{
     *   (properties: PB_AbilitiesData.$Shape): PB_AbilitiesData & PB_AbilitiesData.$Shape;
     *   (properties?: PB_AbilitiesData.$Properties): PB_AbilitiesData;
     * }}
     */
    PB_AbilitiesData.create = function(properties) {
        return new PB_AbilitiesData(properties);
    };

    /**
     * Encodes the specified PB_AbilitiesData message. Does not implicitly {@link PB_AbilitiesData.verify|verify} messages.
     * @function encode
     * @memberof PB_AbilitiesData
     * @static
     * @param {PB_AbilitiesData.$Properties} message PB_AbilitiesData message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    PB_AbilitiesData.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.ability_ids != null && message.ability_ids.length)
            writer.uint32(/* id 1, wireType 2 =*/10).int32s(message.ability_ids);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a PB_AbilitiesData message from the specified reader or buffer.
     * @function decode
     * @memberof PB_AbilitiesData
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {PB_AbilitiesData & PB_AbilitiesData.$Shape} PB_AbilitiesData
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    PB_AbilitiesData.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.PB_AbilitiesData();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType === 2) {
                        if (!(message.ability_ids && message.ability_ids.length))
                            message.ability_ids = [];
                        reader.int32s(message.ability_ids);
                        continue;
                    }
                    if (wireType !== 0)
                        break;
                    if (!(message.ability_ids && message.ability_ids.length))
                        message.ability_ids = [];
                    message.ability_ids.push(reader.int32());
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return PB_AbilitiesData;
})();

export const PB_TaskObjectiveData = $root.PB_TaskObjectiveData = (() => {

    /**
     * Properties of a PB_TaskObjectiveData.
     * @typedef {Object} PB_TaskObjectiveData.$Properties
     * @property {number|null} [current_count] PB_TaskObjectiveData current_count
     * @property {boolean|null} [completed] PB_TaskObjectiveData completed
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a PB_TaskObjectiveData.
     * @exports IPB_TaskObjectiveData
     * @interface IPB_TaskObjectiveData
     * @augments PB_TaskObjectiveData.$Properties
     * @deprecated Use PB_TaskObjectiveData.$Properties instead.
     */

    /**
     * Shape of a PB_TaskObjectiveData.
     * @typedef {PB_TaskObjectiveData.$Properties} PB_TaskObjectiveData.$Shape
     */

    /**
     * Constructs a new PB_TaskObjectiveData.
     * @exports PB_TaskObjectiveData
     * @classdesc Represents a PB_TaskObjectiveData.
     * @constructor
     * @param {PB_TaskObjectiveData.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const PB_TaskObjectiveData = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * PB_TaskObjectiveData current_count.
     * @member {number|null|undefined} current_count
     * @memberof PB_TaskObjectiveData
     * @instance
     */
    PB_TaskObjectiveData.prototype.current_count = null;

    /**
     * PB_TaskObjectiveData completed.
     * @member {boolean|null|undefined} completed
     * @memberof PB_TaskObjectiveData
     * @instance
     */
    PB_TaskObjectiveData.prototype.completed = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_TaskObjectiveData.prototype, "_current_count", {
        get: $util.oneOfGetter($oneOfFields = ["current_count"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_TaskObjectiveData.prototype, "_completed", {
        get: $util.oneOfGetter($oneOfFields = ["completed"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new PB_TaskObjectiveData instance using the specified properties.
     * @function create
     * @memberof PB_TaskObjectiveData
     * @static
     * @param {PB_TaskObjectiveData.$Properties=} [properties] Properties to set
     * @returns {PB_TaskObjectiveData} PB_TaskObjectiveData instance
     * @type {{
     *   (properties: PB_TaskObjectiveData.$Shape): PB_TaskObjectiveData & PB_TaskObjectiveData.$Shape;
     *   (properties?: PB_TaskObjectiveData.$Properties): PB_TaskObjectiveData;
     * }}
     */
    PB_TaskObjectiveData.create = function(properties) {
        return new PB_TaskObjectiveData(properties);
    };

    /**
     * Encodes the specified PB_TaskObjectiveData message. Does not implicitly {@link PB_TaskObjectiveData.verify|verify} messages.
     * @function encode
     * @memberof PB_TaskObjectiveData
     * @static
     * @param {PB_TaskObjectiveData.$Properties} message PB_TaskObjectiveData message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    PB_TaskObjectiveData.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.current_count != null && $Object.hasOwnProperty.call(message, "current_count"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.current_count);
        if (message.completed != null && $Object.hasOwnProperty.call(message, "completed"))
            writer.uint32(/* id 2, wireType 0 =*/16).bool(message.completed);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a PB_TaskObjectiveData message from the specified reader or buffer.
     * @function decode
     * @memberof PB_TaskObjectiveData
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {PB_TaskObjectiveData & PB_TaskObjectiveData.$Shape} PB_TaskObjectiveData
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    PB_TaskObjectiveData.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.PB_TaskObjectiveData();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.current_count = reader.int32();
                    message._current_count = "current_count";
                    continue;
                }
            case 2: {
                    if (wireType !== 0)
                        break;
                    message.completed = reader.bool();
                    message._completed = "completed";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return PB_TaskObjectiveData;
})();

export const PB_TaskSaveData = $root.PB_TaskSaveData = (() => {

    /**
     * Properties of a PB_TaskSaveData.
     * @typedef {Object} PB_TaskSaveData.$Properties
     * @property {number|null} [status] PB_TaskSaveData status
     * @property {number|null} [start_time] PB_TaskSaveData start_time
     * @property {number|null} [complete_time] PB_TaskSaveData complete_time
     * @property {Array.<PB_TaskObjectiveData.$Properties>|null} [objectives] PB_TaskSaveData objectives
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a PB_TaskSaveData.
     * @exports IPB_TaskSaveData
     * @interface IPB_TaskSaveData
     * @augments PB_TaskSaveData.$Properties
     * @deprecated Use PB_TaskSaveData.$Properties instead.
     */

    /**
     * Shape of a PB_TaskSaveData.
     * @typedef {PB_TaskSaveData.$Properties} PB_TaskSaveData.$Shape
     */

    /**
     * Constructs a new PB_TaskSaveData.
     * @exports PB_TaskSaveData
     * @classdesc Represents a PB_TaskSaveData.
     * @constructor
     * @param {PB_TaskSaveData.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const PB_TaskSaveData = function (properties) {
        this.objectives = [];
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * PB_TaskSaveData status.
     * @member {number|null|undefined} status
     * @memberof PB_TaskSaveData
     * @instance
     */
    PB_TaskSaveData.prototype.status = null;

    /**
     * PB_TaskSaveData start_time.
     * @member {number|null|undefined} start_time
     * @memberof PB_TaskSaveData
     * @instance
     */
    PB_TaskSaveData.prototype.start_time = null;

    /**
     * PB_TaskSaveData complete_time.
     * @member {number|null|undefined} complete_time
     * @memberof PB_TaskSaveData
     * @instance
     */
    PB_TaskSaveData.prototype.complete_time = null;

    /**
     * PB_TaskSaveData objectives.
     * @member {Array.<PB_TaskObjectiveData.$Properties>} objectives
     * @memberof PB_TaskSaveData
     * @instance
     */
    PB_TaskSaveData.prototype.objectives = $util.emptyArray;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_TaskSaveData.prototype, "_status", {
        get: $util.oneOfGetter($oneOfFields = ["status"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_TaskSaveData.prototype, "_start_time", {
        get: $util.oneOfGetter($oneOfFields = ["start_time"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_TaskSaveData.prototype, "_complete_time", {
        get: $util.oneOfGetter($oneOfFields = ["complete_time"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new PB_TaskSaveData instance using the specified properties.
     * @function create
     * @memberof PB_TaskSaveData
     * @static
     * @param {PB_TaskSaveData.$Properties=} [properties] Properties to set
     * @returns {PB_TaskSaveData} PB_TaskSaveData instance
     * @type {{
     *   (properties: PB_TaskSaveData.$Shape): PB_TaskSaveData & PB_TaskSaveData.$Shape;
     *   (properties?: PB_TaskSaveData.$Properties): PB_TaskSaveData;
     * }}
     */
    PB_TaskSaveData.create = function(properties) {
        return new PB_TaskSaveData(properties);
    };

    /**
     * Encodes the specified PB_TaskSaveData message. Does not implicitly {@link PB_TaskSaveData.verify|verify} messages.
     * @function encode
     * @memberof PB_TaskSaveData
     * @static
     * @param {PB_TaskSaveData.$Properties} message PB_TaskSaveData message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    PB_TaskSaveData.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.status != null && $Object.hasOwnProperty.call(message, "status"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.status);
        if (message.start_time != null && $Object.hasOwnProperty.call(message, "start_time"))
            writer.uint32(/* id 2, wireType 0 =*/16).int64(message.start_time);
        if (message.complete_time != null && $Object.hasOwnProperty.call(message, "complete_time"))
            writer.uint32(/* id 3, wireType 0 =*/24).int64(message.complete_time);
        if (message.objectives != null && message.objectives.length)
            for (let i = 0; i < message.objectives.length; ++i)
                $root.PB_TaskObjectiveData.encode(message.objectives[i], writer.uint32(/* id 4, wireType 2 =*/34).fork(), _depth + 1).ldelim();
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a PB_TaskSaveData message from the specified reader or buffer.
     * @function decode
     * @memberof PB_TaskSaveData
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {PB_TaskSaveData & PB_TaskSaveData.$Shape} PB_TaskSaveData
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    PB_TaskSaveData.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.PB_TaskSaveData();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.status = reader.int32();
                    message._status = "status";
                    continue;
                }
            case 2: {
                    if (wireType !== 0)
                        break;
                    message.start_time = reader.int64();
                    message._start_time = "start_time";
                    continue;
                }
            case 3: {
                    if (wireType !== 0)
                        break;
                    message.complete_time = reader.int64();
                    message._complete_time = "complete_time";
                    continue;
                }
            case 4: {
                    if (wireType !== 2)
                        break;
                    if (!(message.objectives && message.objectives.length))
                        message.objectives = [];
                    message.objectives.push($root.PB_TaskObjectiveData.decode(reader, reader.uint32(), $undefined, _depth + 1));
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return PB_TaskSaveData;
})();

export const PB_TaskData = $root.PB_TaskData = (() => {

    /**
     * Properties of a PB_TaskData.
     * @typedef {Object} PB_TaskData.$Properties
     * @property {number|null} [max_active] PB_TaskData max_active
     * @property {Object.<string,PB_TaskSaveData.$Properties>|null} [active_tasks] PB_TaskData active_tasks
     * @property {Array.<number>|null} [completed_tasks] PB_TaskData completed_tasks
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a PB_TaskData.
     * @exports IPB_TaskData
     * @interface IPB_TaskData
     * @augments PB_TaskData.$Properties
     * @deprecated Use PB_TaskData.$Properties instead.
     */

    /**
     * Shape of a PB_TaskData.
     * @typedef {PB_TaskData.$Properties} PB_TaskData.$Shape
     */

    /**
     * Constructs a new PB_TaskData.
     * @exports PB_TaskData
     * @classdesc Represents a PB_TaskData.
     * @constructor
     * @param {PB_TaskData.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const PB_TaskData = function (properties) {
        this.active_tasks = {};
        this.completed_tasks = [];
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * PB_TaskData max_active.
     * @member {number|null|undefined} max_active
     * @memberof PB_TaskData
     * @instance
     */
    PB_TaskData.prototype.max_active = null;

    /**
     * PB_TaskData active_tasks.
     * @member {Object.<string,PB_TaskSaveData.$Properties>} active_tasks
     * @memberof PB_TaskData
     * @instance
     */
    PB_TaskData.prototype.active_tasks = $util.emptyObject;

    /**
     * PB_TaskData completed_tasks.
     * @member {Array.<number>} completed_tasks
     * @memberof PB_TaskData
     * @instance
     */
    PB_TaskData.prototype.completed_tasks = $util.emptyArray;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_TaskData.prototype, "_max_active", {
        get: $util.oneOfGetter($oneOfFields = ["max_active"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new PB_TaskData instance using the specified properties.
     * @function create
     * @memberof PB_TaskData
     * @static
     * @param {PB_TaskData.$Properties=} [properties] Properties to set
     * @returns {PB_TaskData} PB_TaskData instance
     * @type {{
     *   (properties: PB_TaskData.$Shape): PB_TaskData & PB_TaskData.$Shape;
     *   (properties?: PB_TaskData.$Properties): PB_TaskData;
     * }}
     */
    PB_TaskData.create = function(properties) {
        return new PB_TaskData(properties);
    };

    /**
     * Encodes the specified PB_TaskData message. Does not implicitly {@link PB_TaskData.verify|verify} messages.
     * @function encode
     * @memberof PB_TaskData
     * @static
     * @param {PB_TaskData.$Properties} message PB_TaskData message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    PB_TaskData.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.max_active != null && $Object.hasOwnProperty.call(message, "max_active"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.max_active);
        if (message.active_tasks != null && $Object.hasOwnProperty.call(message, "active_tasks"))
            for (let keys = $Object.keys(message.active_tasks), i = 0; i < keys.length; ++i) {
                writer.uint32(/* id 2, wireType 2 =*/18).fork().uint32(/* id 1, wireType 0 =*/8).int32(keys[i]);
                $root.PB_TaskSaveData.encode(message.active_tasks[keys[i]], writer.uint32(/* id 2, wireType 2 =*/18).fork(), _depth + 1).ldelim().ldelim();
            }
        if (message.completed_tasks != null && message.completed_tasks.length)
            writer.uint32(/* id 3, wireType 2 =*/26).int32s(message.completed_tasks);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a PB_TaskData message from the specified reader or buffer.
     * @function decode
     * @memberof PB_TaskData
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {PB_TaskData & PB_TaskData.$Shape} PB_TaskData
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    PB_TaskData.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.PB_TaskData(), key, value;
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.max_active = reader.int32();
                    message._max_active = "max_active";
                    continue;
                }
            case 2: {
                    if (wireType !== 2)
                        break;
                    if (message.active_tasks === $util.emptyObject)
                        message.active_tasks = {};
                    let end2 = reader.uint32() + reader.pos;
                    key = 0;
                    value = null;
                    while (reader.pos < end2) {
                        let tag2 = reader.tag();
                        wireType = tag2 & 7;
                        switch (tag2 >>>= 3) {
                        case 1:
                            if (wireType !== 0)
                                break;
                            key = reader.int32();
                            continue;
                        case 2:
                            if (wireType !== 2)
                                break;
                            value = $root.PB_TaskSaveData.decode(reader, reader.uint32(), $undefined, _depth + 1, value);
                            continue;
                        }
                        reader.skipType(wireType, _depth, tag2);
                    }
                    message.active_tasks[key] = value || new $root.PB_TaskSaveData();
                    continue;
                }
            case 3: {
                    if (wireType === 2) {
                        if (!(message.completed_tasks && message.completed_tasks.length))
                            message.completed_tasks = [];
                        reader.int32s(message.completed_tasks);
                        continue;
                    }
                    if (wireType !== 0)
                        break;
                    if (!(message.completed_tasks && message.completed_tasks.length))
                        message.completed_tasks = [];
                    message.completed_tasks.push(reader.int32());
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return PB_TaskData;
})();

export const PB_HeroData = $root.PB_HeroData = (() => {

    /**
     * Properties of a PB_HeroData.
     * @typedef {Object} PB_HeroData.$Properties
     * @property {number|null} [hero_id] PB_HeroData hero_id
     * @property {number|null} [level] PB_HeroData level
     * @property {number|null} [exp] PB_HeroData exp
     * @property {PB_AbilitiesData.$Properties|null} [abilities] PB_HeroData abilities
     * @property {PB_AttrData.$Properties|null} [attrs] PB_HeroData attrs
     * @property {number|null} [combat_power] PB_HeroData combat_power
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a PB_HeroData.
     * @exports IPB_HeroData
     * @interface IPB_HeroData
     * @augments PB_HeroData.$Properties
     * @deprecated Use PB_HeroData.$Properties instead.
     */

    /**
     * Shape of a PB_HeroData.
     * @typedef {PB_HeroData.$Properties} PB_HeroData.$Shape
     */

    /**
     * Constructs a new PB_HeroData.
     * @exports PB_HeroData
     * @classdesc Represents a PB_HeroData.
     * @constructor
     * @param {PB_HeroData.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const PB_HeroData = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * PB_HeroData hero_id.
     * @member {number|null|undefined} hero_id
     * @memberof PB_HeroData
     * @instance
     */
    PB_HeroData.prototype.hero_id = null;

    /**
     * PB_HeroData level.
     * @member {number|null|undefined} level
     * @memberof PB_HeroData
     * @instance
     */
    PB_HeroData.prototype.level = null;

    /**
     * PB_HeroData exp.
     * @member {number|null|undefined} exp
     * @memberof PB_HeroData
     * @instance
     */
    PB_HeroData.prototype.exp = null;

    /**
     * PB_HeroData abilities.
     * @member {PB_AbilitiesData.$Properties|null|undefined} abilities
     * @memberof PB_HeroData
     * @instance
     */
    PB_HeroData.prototype.abilities = null;

    /**
     * PB_HeroData attrs.
     * @member {PB_AttrData.$Properties|null|undefined} attrs
     * @memberof PB_HeroData
     * @instance
     */
    PB_HeroData.prototype.attrs = null;

    /**
     * PB_HeroData combat_power.
     * @member {number|null|undefined} combat_power
     * @memberof PB_HeroData
     * @instance
     */
    PB_HeroData.prototype.combat_power = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_HeroData.prototype, "_hero_id", {
        get: $util.oneOfGetter($oneOfFields = ["hero_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_HeroData.prototype, "_level", {
        get: $util.oneOfGetter($oneOfFields = ["level"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_HeroData.prototype, "_exp", {
        get: $util.oneOfGetter($oneOfFields = ["exp"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_HeroData.prototype, "_abilities", {
        get: $util.oneOfGetter($oneOfFields = ["abilities"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_HeroData.prototype, "_attrs", {
        get: $util.oneOfGetter($oneOfFields = ["attrs"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_HeroData.prototype, "_combat_power", {
        get: $util.oneOfGetter($oneOfFields = ["combat_power"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new PB_HeroData instance using the specified properties.
     * @function create
     * @memberof PB_HeroData
     * @static
     * @param {PB_HeroData.$Properties=} [properties] Properties to set
     * @returns {PB_HeroData} PB_HeroData instance
     * @type {{
     *   (properties: PB_HeroData.$Shape): PB_HeroData & PB_HeroData.$Shape;
     *   (properties?: PB_HeroData.$Properties): PB_HeroData;
     * }}
     */
    PB_HeroData.create = function(properties) {
        return new PB_HeroData(properties);
    };

    /**
     * Encodes the specified PB_HeroData message. Does not implicitly {@link PB_HeroData.verify|verify} messages.
     * @function encode
     * @memberof PB_HeroData
     * @static
     * @param {PB_HeroData.$Properties} message PB_HeroData message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    PB_HeroData.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.hero_id != null && $Object.hasOwnProperty.call(message, "hero_id"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.hero_id);
        if (message.level != null && $Object.hasOwnProperty.call(message, "level"))
            writer.uint32(/* id 2, wireType 0 =*/16).int32(message.level);
        if (message.exp != null && $Object.hasOwnProperty.call(message, "exp"))
            writer.uint32(/* id 3, wireType 0 =*/24).int64(message.exp);
        if (message.abilities != null && $Object.hasOwnProperty.call(message, "abilities"))
            $root.PB_AbilitiesData.encode(message.abilities, writer.uint32(/* id 4, wireType 2 =*/34).fork(), _depth + 1).ldelim();
        if (message.attrs != null && $Object.hasOwnProperty.call(message, "attrs"))
            $root.PB_AttrData.encode(message.attrs, writer.uint32(/* id 5, wireType 2 =*/42).fork(), _depth + 1).ldelim();
        if (message.combat_power != null && $Object.hasOwnProperty.call(message, "combat_power"))
            writer.uint32(/* id 6, wireType 0 =*/48).int64(message.combat_power);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a PB_HeroData message from the specified reader or buffer.
     * @function decode
     * @memberof PB_HeroData
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {PB_HeroData & PB_HeroData.$Shape} PB_HeroData
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    PB_HeroData.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.PB_HeroData();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.hero_id = reader.int32();
                    message._hero_id = "hero_id";
                    continue;
                }
            case 2: {
                    if (wireType !== 0)
                        break;
                    message.level = reader.int32();
                    message._level = "level";
                    continue;
                }
            case 3: {
                    if (wireType !== 0)
                        break;
                    message.exp = reader.int64();
                    message._exp = "exp";
                    continue;
                }
            case 4: {
                    if (wireType !== 2)
                        break;
                    message.abilities = $root.PB_AbilitiesData.decode(reader, reader.uint32(), $undefined, _depth + 1, message.abilities);
                    message._abilities = "abilities";
                    continue;
                }
            case 5: {
                    if (wireType !== 2)
                        break;
                    message.attrs = $root.PB_AttrData.decode(reader, reader.uint32(), $undefined, _depth + 1, message.attrs);
                    message._attrs = "attrs";
                    continue;
                }
            case 6: {
                    if (wireType !== 0)
                        break;
                    message.combat_power = reader.int64();
                    message._combat_power = "combat_power";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return PB_HeroData;
})();

export const PB_HeroListData = $root.PB_HeroListData = (() => {

    /**
     * Properties of a PB_HeroListData.
     * @typedef {Object} PB_HeroListData.$Properties
     * @property {Array.<PB_HeroData.$Properties>|null} [heroes] PB_HeroListData heroes
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a PB_HeroListData.
     * @exports IPB_HeroListData
     * @interface IPB_HeroListData
     * @augments PB_HeroListData.$Properties
     * @deprecated Use PB_HeroListData.$Properties instead.
     */

    /**
     * Shape of a PB_HeroListData.
     * @typedef {PB_HeroListData.$Properties} PB_HeroListData.$Shape
     */

    /**
     * Constructs a new PB_HeroListData.
     * @exports PB_HeroListData
     * @classdesc Represents a PB_HeroListData.
     * @constructor
     * @param {PB_HeroListData.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const PB_HeroListData = function (properties) {
        this.heroes = [];
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * PB_HeroListData heroes.
     * @member {Array.<PB_HeroData.$Properties>} heroes
     * @memberof PB_HeroListData
     * @instance
     */
    PB_HeroListData.prototype.heroes = $util.emptyArray;

    /**
     * Creates a new PB_HeroListData instance using the specified properties.
     * @function create
     * @memberof PB_HeroListData
     * @static
     * @param {PB_HeroListData.$Properties=} [properties] Properties to set
     * @returns {PB_HeroListData} PB_HeroListData instance
     * @type {{
     *   (properties: PB_HeroListData.$Shape): PB_HeroListData & PB_HeroListData.$Shape;
     *   (properties?: PB_HeroListData.$Properties): PB_HeroListData;
     * }}
     */
    PB_HeroListData.create = function(properties) {
        return new PB_HeroListData(properties);
    };

    /**
     * Encodes the specified PB_HeroListData message. Does not implicitly {@link PB_HeroListData.verify|verify} messages.
     * @function encode
     * @memberof PB_HeroListData
     * @static
     * @param {PB_HeroListData.$Properties} message PB_HeroListData message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    PB_HeroListData.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.heroes != null && message.heroes.length)
            for (let i = 0; i < message.heroes.length; ++i)
                $root.PB_HeroData.encode(message.heroes[i], writer.uint32(/* id 1, wireType 2 =*/10).fork(), _depth + 1).ldelim();
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a PB_HeroListData message from the specified reader or buffer.
     * @function decode
     * @memberof PB_HeroListData
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {PB_HeroListData & PB_HeroListData.$Shape} PB_HeroListData
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    PB_HeroListData.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.PB_HeroListData();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 2)
                        break;
                    if (!(message.heroes && message.heroes.length))
                        message.heroes = [];
                    message.heroes.push($root.PB_HeroData.decode(reader, reader.uint32(), $undefined, _depth + 1));
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return PB_HeroListData;
})();

export const PB_LineupData = $root.PB_LineupData = (() => {

    /**
     * Properties of a PB_LineupData.
     * @typedef {Object} PB_LineupData.$Properties
     * @property {number|null} [battle_type] PB_LineupData battle_type
     * @property {Array.<number>|null} [hero_ids] PB_LineupData hero_ids
     * @property {number|null} [combat_power] PB_LineupData combat_power
     * @property {number|null} [slot] PB_LineupData slot
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a PB_LineupData.
     * @exports IPB_LineupData
     * @interface IPB_LineupData
     * @augments PB_LineupData.$Properties
     * @deprecated Use PB_LineupData.$Properties instead.
     */

    /**
     * Shape of a PB_LineupData.
     * @typedef {PB_LineupData.$Properties} PB_LineupData.$Shape
     */

    /**
     * Constructs a new PB_LineupData.
     * @exports PB_LineupData
     * @classdesc Represents a PB_LineupData.
     * @constructor
     * @param {PB_LineupData.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const PB_LineupData = function (properties) {
        this.hero_ids = [];
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * PB_LineupData battle_type.
     * @member {number|null|undefined} battle_type
     * @memberof PB_LineupData
     * @instance
     */
    PB_LineupData.prototype.battle_type = null;

    /**
     * PB_LineupData hero_ids.
     * @member {Array.<number>} hero_ids
     * @memberof PB_LineupData
     * @instance
     */
    PB_LineupData.prototype.hero_ids = $util.emptyArray;

    /**
     * PB_LineupData combat_power.
     * @member {number|null|undefined} combat_power
     * @memberof PB_LineupData
     * @instance
     */
    PB_LineupData.prototype.combat_power = null;

    /**
     * PB_LineupData slot.
     * @member {number|null|undefined} slot
     * @memberof PB_LineupData
     * @instance
     */
    PB_LineupData.prototype.slot = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_LineupData.prototype, "_battle_type", {
        get: $util.oneOfGetter($oneOfFields = ["battle_type"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_LineupData.prototype, "_combat_power", {
        get: $util.oneOfGetter($oneOfFields = ["combat_power"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_LineupData.prototype, "_slot", {
        get: $util.oneOfGetter($oneOfFields = ["slot"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new PB_LineupData instance using the specified properties.
     * @function create
     * @memberof PB_LineupData
     * @static
     * @param {PB_LineupData.$Properties=} [properties] Properties to set
     * @returns {PB_LineupData} PB_LineupData instance
     * @type {{
     *   (properties: PB_LineupData.$Shape): PB_LineupData & PB_LineupData.$Shape;
     *   (properties?: PB_LineupData.$Properties): PB_LineupData;
     * }}
     */
    PB_LineupData.create = function(properties) {
        return new PB_LineupData(properties);
    };

    /**
     * Encodes the specified PB_LineupData message. Does not implicitly {@link PB_LineupData.verify|verify} messages.
     * @function encode
     * @memberof PB_LineupData
     * @static
     * @param {PB_LineupData.$Properties} message PB_LineupData message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    PB_LineupData.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.battle_type != null && $Object.hasOwnProperty.call(message, "battle_type"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.battle_type);
        if (message.hero_ids != null && message.hero_ids.length)
            writer.uint32(/* id 2, wireType 2 =*/18).int32s(message.hero_ids);
        if (message.combat_power != null && $Object.hasOwnProperty.call(message, "combat_power"))
            writer.uint32(/* id 3, wireType 0 =*/24).int64(message.combat_power);
        if (message.slot != null && $Object.hasOwnProperty.call(message, "slot"))
            writer.uint32(/* id 4, wireType 0 =*/32).int32(message.slot);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a PB_LineupData message from the specified reader or buffer.
     * @function decode
     * @memberof PB_LineupData
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {PB_LineupData & PB_LineupData.$Shape} PB_LineupData
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    PB_LineupData.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.PB_LineupData();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.battle_type = reader.int32();
                    message._battle_type = "battle_type";
                    continue;
                }
            case 2: {
                    if (wireType === 2) {
                        if (!(message.hero_ids && message.hero_ids.length))
                            message.hero_ids = [];
                        reader.int32s(message.hero_ids);
                        continue;
                    }
                    if (wireType !== 0)
                        break;
                    if (!(message.hero_ids && message.hero_ids.length))
                        message.hero_ids = [];
                    message.hero_ids.push(reader.int32());
                    continue;
                }
            case 3: {
                    if (wireType !== 0)
                        break;
                    message.combat_power = reader.int64();
                    message._combat_power = "combat_power";
                    continue;
                }
            case 4: {
                    if (wireType !== 0)
                        break;
                    message.slot = reader.int32();
                    message._slot = "slot";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return PB_LineupData;
})();

export const PB_LineupListData = $root.PB_LineupListData = (() => {

    /**
     * Properties of a PB_LineupListData.
     * @typedef {Object} PB_LineupListData.$Properties
     * @property {Array.<PB_LineupData.$Properties>|null} [lineups] PB_LineupListData lineups
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a PB_LineupListData.
     * @exports IPB_LineupListData
     * @interface IPB_LineupListData
     * @augments PB_LineupListData.$Properties
     * @deprecated Use PB_LineupListData.$Properties instead.
     */

    /**
     * Shape of a PB_LineupListData.
     * @typedef {PB_LineupListData.$Properties} PB_LineupListData.$Shape
     */

    /**
     * Constructs a new PB_LineupListData.
     * @exports PB_LineupListData
     * @classdesc Represents a PB_LineupListData.
     * @constructor
     * @param {PB_LineupListData.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const PB_LineupListData = function (properties) {
        this.lineups = [];
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * PB_LineupListData lineups.
     * @member {Array.<PB_LineupData.$Properties>} lineups
     * @memberof PB_LineupListData
     * @instance
     */
    PB_LineupListData.prototype.lineups = $util.emptyArray;

    /**
     * Creates a new PB_LineupListData instance using the specified properties.
     * @function create
     * @memberof PB_LineupListData
     * @static
     * @param {PB_LineupListData.$Properties=} [properties] Properties to set
     * @returns {PB_LineupListData} PB_LineupListData instance
     * @type {{
     *   (properties: PB_LineupListData.$Shape): PB_LineupListData & PB_LineupListData.$Shape;
     *   (properties?: PB_LineupListData.$Properties): PB_LineupListData;
     * }}
     */
    PB_LineupListData.create = function(properties) {
        return new PB_LineupListData(properties);
    };

    /**
     * Encodes the specified PB_LineupListData message. Does not implicitly {@link PB_LineupListData.verify|verify} messages.
     * @function encode
     * @memberof PB_LineupListData
     * @static
     * @param {PB_LineupListData.$Properties} message PB_LineupListData message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    PB_LineupListData.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.lineups != null && message.lineups.length)
            for (let i = 0; i < message.lineups.length; ++i)
                $root.PB_LineupData.encode(message.lineups[i], writer.uint32(/* id 1, wireType 2 =*/10).fork(), _depth + 1).ldelim();
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a PB_LineupListData message from the specified reader or buffer.
     * @function decode
     * @memberof PB_LineupListData
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {PB_LineupListData & PB_LineupListData.$Shape} PB_LineupListData
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    PB_LineupListData.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.PB_LineupListData();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 2)
                        break;
                    if (!(message.lineups && message.lineups.length))
                        message.lineups = [];
                    message.lineups.push($root.PB_LineupData.decode(reader, reader.uint32(), $undefined, _depth + 1));
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return PB_LineupListData;
})();

export const PB_RankNode = $root.PB_RankNode = (() => {

    /**
     * Properties of a PB_RankNode.
     * @typedef {Object} PB_RankNode.$Properties
     * @property {number|null} [rank] PB_RankNode rank
     * @property {number|null} [uid] PB_RankNode uid
     * @property {string|null} [name] PB_RankNode name
     * @property {number|null} [value] PB_RankNode value
     * @property {number|null} [param1] PB_RankNode param1
     * @property {number|null} [param2] PB_RankNode param2
     * @property {number|null} [param3] PB_RankNode param3
     * @property {number|null} [update_time] PB_RankNode update_time
     * @property {number|null} [power] PB_RankNode power
     * @property {Array.<PB_HeroData.$Properties>|null} [heroes] PB_RankNode heroes
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a PB_RankNode.
     * @exports IPB_RankNode
     * @interface IPB_RankNode
     * @augments PB_RankNode.$Properties
     * @deprecated Use PB_RankNode.$Properties instead.
     */

    /**
     * Shape of a PB_RankNode.
     * @typedef {PB_RankNode.$Properties} PB_RankNode.$Shape
     */

    /**
     * Constructs a new PB_RankNode.
     * @exports PB_RankNode
     * @classdesc Represents a PB_RankNode.
     * @constructor
     * @param {PB_RankNode.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const PB_RankNode = function (properties) {
        this.heroes = [];
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * PB_RankNode rank.
     * @member {number|null|undefined} rank
     * @memberof PB_RankNode
     * @instance
     */
    PB_RankNode.prototype.rank = null;

    /**
     * PB_RankNode uid.
     * @member {number|null|undefined} uid
     * @memberof PB_RankNode
     * @instance
     */
    PB_RankNode.prototype.uid = null;

    /**
     * PB_RankNode name.
     * @member {string|null|undefined} name
     * @memberof PB_RankNode
     * @instance
     */
    PB_RankNode.prototype.name = null;

    /**
     * PB_RankNode value.
     * @member {number|null|undefined} value
     * @memberof PB_RankNode
     * @instance
     */
    PB_RankNode.prototype.value = null;

    /**
     * PB_RankNode param1.
     * @member {number|null|undefined} param1
     * @memberof PB_RankNode
     * @instance
     */
    PB_RankNode.prototype.param1 = null;

    /**
     * PB_RankNode param2.
     * @member {number|null|undefined} param2
     * @memberof PB_RankNode
     * @instance
     */
    PB_RankNode.prototype.param2 = null;

    /**
     * PB_RankNode param3.
     * @member {number|null|undefined} param3
     * @memberof PB_RankNode
     * @instance
     */
    PB_RankNode.prototype.param3 = null;

    /**
     * PB_RankNode update_time.
     * @member {number|null|undefined} update_time
     * @memberof PB_RankNode
     * @instance
     */
    PB_RankNode.prototype.update_time = null;

    /**
     * PB_RankNode power.
     * @member {number|null|undefined} power
     * @memberof PB_RankNode
     * @instance
     */
    PB_RankNode.prototype.power = null;

    /**
     * PB_RankNode heroes.
     * @member {Array.<PB_HeroData.$Properties>} heroes
     * @memberof PB_RankNode
     * @instance
     */
    PB_RankNode.prototype.heroes = $util.emptyArray;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_RankNode.prototype, "_rank", {
        get: $util.oneOfGetter($oneOfFields = ["rank"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_RankNode.prototype, "_uid", {
        get: $util.oneOfGetter($oneOfFields = ["uid"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_RankNode.prototype, "_name", {
        get: $util.oneOfGetter($oneOfFields = ["name"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_RankNode.prototype, "_value", {
        get: $util.oneOfGetter($oneOfFields = ["value"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_RankNode.prototype, "_param1", {
        get: $util.oneOfGetter($oneOfFields = ["param1"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_RankNode.prototype, "_param2", {
        get: $util.oneOfGetter($oneOfFields = ["param2"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_RankNode.prototype, "_param3", {
        get: $util.oneOfGetter($oneOfFields = ["param3"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_RankNode.prototype, "_update_time", {
        get: $util.oneOfGetter($oneOfFields = ["update_time"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_RankNode.prototype, "_power", {
        get: $util.oneOfGetter($oneOfFields = ["power"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new PB_RankNode instance using the specified properties.
     * @function create
     * @memberof PB_RankNode
     * @static
     * @param {PB_RankNode.$Properties=} [properties] Properties to set
     * @returns {PB_RankNode} PB_RankNode instance
     * @type {{
     *   (properties: PB_RankNode.$Shape): PB_RankNode & PB_RankNode.$Shape;
     *   (properties?: PB_RankNode.$Properties): PB_RankNode;
     * }}
     */
    PB_RankNode.create = function(properties) {
        return new PB_RankNode(properties);
    };

    /**
     * Encodes the specified PB_RankNode message. Does not implicitly {@link PB_RankNode.verify|verify} messages.
     * @function encode
     * @memberof PB_RankNode
     * @static
     * @param {PB_RankNode.$Properties} message PB_RankNode message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    PB_RankNode.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.rank != null && $Object.hasOwnProperty.call(message, "rank"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.rank);
        if (message.uid != null && $Object.hasOwnProperty.call(message, "uid"))
            writer.uint32(/* id 2, wireType 0 =*/16).int64(message.uid);
        if (message.name != null && $Object.hasOwnProperty.call(message, "name"))
            writer.uint32(/* id 3, wireType 2 =*/26).string(message.name);
        if (message.value != null && $Object.hasOwnProperty.call(message, "value"))
            writer.uint32(/* id 4, wireType 0 =*/32).int64(message.value);
        if (message.param1 != null && $Object.hasOwnProperty.call(message, "param1"))
            writer.uint32(/* id 5, wireType 0 =*/40).int64(message.param1);
        if (message.param2 != null && $Object.hasOwnProperty.call(message, "param2"))
            writer.uint32(/* id 6, wireType 0 =*/48).int64(message.param2);
        if (message.param3 != null && $Object.hasOwnProperty.call(message, "param3"))
            writer.uint32(/* id 7, wireType 0 =*/56).int64(message.param3);
        if (message.update_time != null && $Object.hasOwnProperty.call(message, "update_time"))
            writer.uint32(/* id 8, wireType 0 =*/64).int64(message.update_time);
        if (message.power != null && $Object.hasOwnProperty.call(message, "power"))
            writer.uint32(/* id 9, wireType 0 =*/72).int64(message.power);
        if (message.heroes != null && message.heroes.length)
            for (let i = 0; i < message.heroes.length; ++i)
                $root.PB_HeroData.encode(message.heroes[i], writer.uint32(/* id 10, wireType 2 =*/82).fork(), _depth + 1).ldelim();
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a PB_RankNode message from the specified reader or buffer.
     * @function decode
     * @memberof PB_RankNode
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {PB_RankNode & PB_RankNode.$Shape} PB_RankNode
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    PB_RankNode.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.PB_RankNode();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.rank = reader.int32();
                    message._rank = "rank";
                    continue;
                }
            case 2: {
                    if (wireType !== 0)
                        break;
                    message.uid = reader.int64();
                    message._uid = "uid";
                    continue;
                }
            case 3: {
                    if (wireType !== 2)
                        break;
                    message.name = reader.stringVerify();
                    message._name = "name";
                    continue;
                }
            case 4: {
                    if (wireType !== 0)
                        break;
                    message.value = reader.int64();
                    message._value = "value";
                    continue;
                }
            case 5: {
                    if (wireType !== 0)
                        break;
                    message.param1 = reader.int64();
                    message._param1 = "param1";
                    continue;
                }
            case 6: {
                    if (wireType !== 0)
                        break;
                    message.param2 = reader.int64();
                    message._param2 = "param2";
                    continue;
                }
            case 7: {
                    if (wireType !== 0)
                        break;
                    message.param3 = reader.int64();
                    message._param3 = "param3";
                    continue;
                }
            case 8: {
                    if (wireType !== 0)
                        break;
                    message.update_time = reader.int64();
                    message._update_time = "update_time";
                    continue;
                }
            case 9: {
                    if (wireType !== 0)
                        break;
                    message.power = reader.int64();
                    message._power = "power";
                    continue;
                }
            case 10: {
                    if (wireType !== 2)
                        break;
                    if (!(message.heroes && message.heroes.length))
                        message.heroes = [];
                    message.heroes.push($root.PB_HeroData.decode(reader, reader.uint32(), $undefined, _depth + 1));
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return PB_RankNode;
})();

export const PB_GlobalDataDbNode = $root.PB_GlobalDataDbNode = (() => {

    /**
     * Properties of a PB_GlobalDataDbNode.
     * @typedef {Object} PB_GlobalDataDbNode.$Properties
     * @property {string|null} [key] PB_GlobalDataDbNode key
     * @property {string|null} [data] PB_GlobalDataDbNode data
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a PB_GlobalDataDbNode.
     * @exports IPB_GlobalDataDbNode
     * @interface IPB_GlobalDataDbNode
     * @augments PB_GlobalDataDbNode.$Properties
     * @deprecated Use PB_GlobalDataDbNode.$Properties instead.
     */

    /**
     * Shape of a PB_GlobalDataDbNode.
     * @typedef {PB_GlobalDataDbNode.$Properties} PB_GlobalDataDbNode.$Shape
     */

    /**
     * Constructs a new PB_GlobalDataDbNode.
     * @exports PB_GlobalDataDbNode
     * @classdesc Represents a PB_GlobalDataDbNode.
     * @constructor
     * @param {PB_GlobalDataDbNode.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const PB_GlobalDataDbNode = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * PB_GlobalDataDbNode key.
     * @member {string|null|undefined} key
     * @memberof PB_GlobalDataDbNode
     * @instance
     */
    PB_GlobalDataDbNode.prototype.key = null;

    /**
     * PB_GlobalDataDbNode data.
     * @member {string|null|undefined} data
     * @memberof PB_GlobalDataDbNode
     * @instance
     */
    PB_GlobalDataDbNode.prototype.data = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_GlobalDataDbNode.prototype, "_key", {
        get: $util.oneOfGetter($oneOfFields = ["key"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_GlobalDataDbNode.prototype, "_data", {
        get: $util.oneOfGetter($oneOfFields = ["data"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new PB_GlobalDataDbNode instance using the specified properties.
     * @function create
     * @memberof PB_GlobalDataDbNode
     * @static
     * @param {PB_GlobalDataDbNode.$Properties=} [properties] Properties to set
     * @returns {PB_GlobalDataDbNode} PB_GlobalDataDbNode instance
     * @type {{
     *   (properties: PB_GlobalDataDbNode.$Shape): PB_GlobalDataDbNode & PB_GlobalDataDbNode.$Shape;
     *   (properties?: PB_GlobalDataDbNode.$Properties): PB_GlobalDataDbNode;
     * }}
     */
    PB_GlobalDataDbNode.create = function(properties) {
        return new PB_GlobalDataDbNode(properties);
    };

    /**
     * Encodes the specified PB_GlobalDataDbNode message. Does not implicitly {@link PB_GlobalDataDbNode.verify|verify} messages.
     * @function encode
     * @memberof PB_GlobalDataDbNode
     * @static
     * @param {PB_GlobalDataDbNode.$Properties} message PB_GlobalDataDbNode message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    PB_GlobalDataDbNode.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.key != null && $Object.hasOwnProperty.call(message, "key"))
            writer.uint32(/* id 1, wireType 2 =*/10).string(message.key);
        if (message.data != null && $Object.hasOwnProperty.call(message, "data"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.data);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a PB_GlobalDataDbNode message from the specified reader or buffer.
     * @function decode
     * @memberof PB_GlobalDataDbNode
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {PB_GlobalDataDbNode & PB_GlobalDataDbNode.$Shape} PB_GlobalDataDbNode
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    PB_GlobalDataDbNode.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.PB_GlobalDataDbNode();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 2)
                        break;
                    message.key = reader.stringVerify();
                    message._key = "key";
                    continue;
                }
            case 2: {
                    if (wireType !== 2)
                        break;
                    message.data = reader.stringVerify();
                    message._data = "data";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return PB_GlobalDataDbNode;
})();

export const PB_InnerChatMap = $root.PB_InnerChatMap = (() => {

    /**
     * Properties of a PB_InnerChatMap.
     * @typedef {Object} PB_InnerChatMap.$Properties
     * @property {Object.<string,PB_ChatData.$Properties>|null} [chats] PB_InnerChatMap chats
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a PB_InnerChatMap.
     * @exports IPB_InnerChatMap
     * @interface IPB_InnerChatMap
     * @augments PB_InnerChatMap.$Properties
     * @deprecated Use PB_InnerChatMap.$Properties instead.
     */

    /**
     * Shape of a PB_InnerChatMap.
     * @typedef {PB_InnerChatMap.$Properties} PB_InnerChatMap.$Shape
     */

    /**
     * Constructs a new PB_InnerChatMap.
     * @exports PB_InnerChatMap
     * @classdesc Represents a PB_InnerChatMap.
     * @constructor
     * @param {PB_InnerChatMap.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const PB_InnerChatMap = function (properties) {
        this.chats = {};
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * PB_InnerChatMap chats.
     * @member {Object.<string,PB_ChatData.$Properties>} chats
     * @memberof PB_InnerChatMap
     * @instance
     */
    PB_InnerChatMap.prototype.chats = $util.emptyObject;

    /**
     * Creates a new PB_InnerChatMap instance using the specified properties.
     * @function create
     * @memberof PB_InnerChatMap
     * @static
     * @param {PB_InnerChatMap.$Properties=} [properties] Properties to set
     * @returns {PB_InnerChatMap} PB_InnerChatMap instance
     * @type {{
     *   (properties: PB_InnerChatMap.$Shape): PB_InnerChatMap & PB_InnerChatMap.$Shape;
     *   (properties?: PB_InnerChatMap.$Properties): PB_InnerChatMap;
     * }}
     */
    PB_InnerChatMap.create = function(properties) {
        return new PB_InnerChatMap(properties);
    };

    /**
     * Encodes the specified PB_InnerChatMap message. Does not implicitly {@link PB_InnerChatMap.verify|verify} messages.
     * @function encode
     * @memberof PB_InnerChatMap
     * @static
     * @param {PB_InnerChatMap.$Properties} message PB_InnerChatMap message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    PB_InnerChatMap.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.chats != null && $Object.hasOwnProperty.call(message, "chats"))
            for (let keys = $Object.keys(message.chats), i = 0; i < keys.length; ++i) {
                writer.uint32(/* id 1, wireType 2 =*/10).fork().uint32(/* id 1, wireType 0 =*/8).int64($util.longFromKey(keys[i], false));
                $root.PB_ChatData.encode(message.chats[keys[i]], writer.uint32(/* id 2, wireType 2 =*/18).fork(), _depth + 1).ldelim().ldelim();
            }
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a PB_InnerChatMap message from the specified reader or buffer.
     * @function decode
     * @memberof PB_InnerChatMap
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {PB_InnerChatMap & PB_InnerChatMap.$Shape} PB_InnerChatMap
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    PB_InnerChatMap.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.PB_InnerChatMap(), key, value;
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 2)
                        break;
                    if (message.chats === $util.emptyObject)
                        message.chats = {};
                    let end2 = reader.uint32() + reader.pos;
                    key = 0;
                    value = null;
                    while (reader.pos < end2) {
                        let tag2 = reader.tag();
                        wireType = tag2 & 7;
                        switch (tag2 >>>= 3) {
                        case 1:
                            if (wireType !== 0)
                                break;
                            key = reader.int64();
                            continue;
                        case 2:
                            if (wireType !== 2)
                                break;
                            value = $root.PB_ChatData.decode(reader, reader.uint32(), $undefined, _depth + 1, value);
                            continue;
                        }
                        reader.skipType(wireType, _depth, tag2);
                    }
                    message.chats[typeof key === "object" ? $util.longToHash(key) : key] = value || new $root.PB_ChatData();
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return PB_InnerChatMap;
})();

export const PB_RoleBaseInfo = $root.PB_RoleBaseInfo = (() => {

    /**
     * Properties of a PB_RoleBaseInfo.
     * @typedef {Object} PB_RoleBaseInfo.$Properties
     * @property {number|null} [uid] PB_RoleBaseInfo uid
     * @property {string|null} [name] PB_RoleBaseInfo name
     * @property {string|null} [user_name] PB_RoleBaseInfo user_name
     * @property {number|null} [level] PB_RoleBaseInfo level
     * @property {number|null} [exp] PB_RoleBaseInfo exp
     * @property {number|null} [last_login_time] PB_RoleBaseInfo last_login_time
     * @property {number|null} [knapsack_max_slots] PB_RoleBaseInfo knapsack_max_slots
     * @property {number|null} [create_time] PB_RoleBaseInfo create_time
     * @property {number|null} [hero_id] PB_RoleBaseInfo hero_id
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a PB_RoleBaseInfo.
     * @exports IPB_RoleBaseInfo
     * @interface IPB_RoleBaseInfo
     * @augments PB_RoleBaseInfo.$Properties
     * @deprecated Use PB_RoleBaseInfo.$Properties instead.
     */

    /**
     * Shape of a PB_RoleBaseInfo.
     * @typedef {PB_RoleBaseInfo.$Properties} PB_RoleBaseInfo.$Shape
     */

    /**
     * Constructs a new PB_RoleBaseInfo.
     * @exports PB_RoleBaseInfo
     * @classdesc Represents a PB_RoleBaseInfo.
     * @constructor
     * @param {PB_RoleBaseInfo.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const PB_RoleBaseInfo = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * PB_RoleBaseInfo uid.
     * @member {number|null|undefined} uid
     * @memberof PB_RoleBaseInfo
     * @instance
     */
    PB_RoleBaseInfo.prototype.uid = null;

    /**
     * PB_RoleBaseInfo name.
     * @member {string|null|undefined} name
     * @memberof PB_RoleBaseInfo
     * @instance
     */
    PB_RoleBaseInfo.prototype.name = null;

    /**
     * PB_RoleBaseInfo user_name.
     * @member {string|null|undefined} user_name
     * @memberof PB_RoleBaseInfo
     * @instance
     */
    PB_RoleBaseInfo.prototype.user_name = null;

    /**
     * PB_RoleBaseInfo level.
     * @member {number|null|undefined} level
     * @memberof PB_RoleBaseInfo
     * @instance
     */
    PB_RoleBaseInfo.prototype.level = null;

    /**
     * PB_RoleBaseInfo exp.
     * @member {number|null|undefined} exp
     * @memberof PB_RoleBaseInfo
     * @instance
     */
    PB_RoleBaseInfo.prototype.exp = null;

    /**
     * PB_RoleBaseInfo last_login_time.
     * @member {number|null|undefined} last_login_time
     * @memberof PB_RoleBaseInfo
     * @instance
     */
    PB_RoleBaseInfo.prototype.last_login_time = null;

    /**
     * PB_RoleBaseInfo knapsack_max_slots.
     * @member {number|null|undefined} knapsack_max_slots
     * @memberof PB_RoleBaseInfo
     * @instance
     */
    PB_RoleBaseInfo.prototype.knapsack_max_slots = null;

    /**
     * PB_RoleBaseInfo create_time.
     * @member {number|null|undefined} create_time
     * @memberof PB_RoleBaseInfo
     * @instance
     */
    PB_RoleBaseInfo.prototype.create_time = null;

    /**
     * PB_RoleBaseInfo hero_id.
     * @member {number|null|undefined} hero_id
     * @memberof PB_RoleBaseInfo
     * @instance
     */
    PB_RoleBaseInfo.prototype.hero_id = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_RoleBaseInfo.prototype, "_uid", {
        get: $util.oneOfGetter($oneOfFields = ["uid"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_RoleBaseInfo.prototype, "_name", {
        get: $util.oneOfGetter($oneOfFields = ["name"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_RoleBaseInfo.prototype, "_user_name", {
        get: $util.oneOfGetter($oneOfFields = ["user_name"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_RoleBaseInfo.prototype, "_level", {
        get: $util.oneOfGetter($oneOfFields = ["level"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_RoleBaseInfo.prototype, "_exp", {
        get: $util.oneOfGetter($oneOfFields = ["exp"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_RoleBaseInfo.prototype, "_last_login_time", {
        get: $util.oneOfGetter($oneOfFields = ["last_login_time"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_RoleBaseInfo.prototype, "_knapsack_max_slots", {
        get: $util.oneOfGetter($oneOfFields = ["knapsack_max_slots"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_RoleBaseInfo.prototype, "_create_time", {
        get: $util.oneOfGetter($oneOfFields = ["create_time"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_RoleBaseInfo.prototype, "_hero_id", {
        get: $util.oneOfGetter($oneOfFields = ["hero_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new PB_RoleBaseInfo instance using the specified properties.
     * @function create
     * @memberof PB_RoleBaseInfo
     * @static
     * @param {PB_RoleBaseInfo.$Properties=} [properties] Properties to set
     * @returns {PB_RoleBaseInfo} PB_RoleBaseInfo instance
     * @type {{
     *   (properties: PB_RoleBaseInfo.$Shape): PB_RoleBaseInfo & PB_RoleBaseInfo.$Shape;
     *   (properties?: PB_RoleBaseInfo.$Properties): PB_RoleBaseInfo;
     * }}
     */
    PB_RoleBaseInfo.create = function(properties) {
        return new PB_RoleBaseInfo(properties);
    };

    /**
     * Encodes the specified PB_RoleBaseInfo message. Does not implicitly {@link PB_RoleBaseInfo.verify|verify} messages.
     * @function encode
     * @memberof PB_RoleBaseInfo
     * @static
     * @param {PB_RoleBaseInfo.$Properties} message PB_RoleBaseInfo message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    PB_RoleBaseInfo.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.uid != null && $Object.hasOwnProperty.call(message, "uid"))
            writer.uint32(/* id 1, wireType 0 =*/8).int64(message.uid);
        if (message.name != null && $Object.hasOwnProperty.call(message, "name"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.name);
        if (message.user_name != null && $Object.hasOwnProperty.call(message, "user_name"))
            writer.uint32(/* id 3, wireType 2 =*/26).string(message.user_name);
        if (message.level != null && $Object.hasOwnProperty.call(message, "level"))
            writer.uint32(/* id 4, wireType 0 =*/32).int32(message.level);
        if (message.exp != null && $Object.hasOwnProperty.call(message, "exp"))
            writer.uint32(/* id 5, wireType 0 =*/40).int64(message.exp);
        if (message.last_login_time != null && $Object.hasOwnProperty.call(message, "last_login_time"))
            writer.uint32(/* id 6, wireType 0 =*/48).int64(message.last_login_time);
        if (message.knapsack_max_slots != null && $Object.hasOwnProperty.call(message, "knapsack_max_slots"))
            writer.uint32(/* id 7, wireType 0 =*/56).int32(message.knapsack_max_slots);
        if (message.create_time != null && $Object.hasOwnProperty.call(message, "create_time"))
            writer.uint32(/* id 8, wireType 0 =*/64).int64(message.create_time);
        if (message.hero_id != null && $Object.hasOwnProperty.call(message, "hero_id"))
            writer.uint32(/* id 9, wireType 0 =*/72).int32(message.hero_id);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a PB_RoleBaseInfo message from the specified reader or buffer.
     * @function decode
     * @memberof PB_RoleBaseInfo
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {PB_RoleBaseInfo & PB_RoleBaseInfo.$Shape} PB_RoleBaseInfo
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    PB_RoleBaseInfo.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.PB_RoleBaseInfo();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.uid = reader.int64();
                    message._uid = "uid";
                    continue;
                }
            case 2: {
                    if (wireType !== 2)
                        break;
                    message.name = reader.stringVerify();
                    message._name = "name";
                    continue;
                }
            case 3: {
                    if (wireType !== 2)
                        break;
                    message.user_name = reader.stringVerify();
                    message._user_name = "user_name";
                    continue;
                }
            case 4: {
                    if (wireType !== 0)
                        break;
                    message.level = reader.int32();
                    message._level = "level";
                    continue;
                }
            case 5: {
                    if (wireType !== 0)
                        break;
                    message.exp = reader.int64();
                    message._exp = "exp";
                    continue;
                }
            case 6: {
                    if (wireType !== 0)
                        break;
                    message.last_login_time = reader.int64();
                    message._last_login_time = "last_login_time";
                    continue;
                }
            case 7: {
                    if (wireType !== 0)
                        break;
                    message.knapsack_max_slots = reader.int32();
                    message._knapsack_max_slots = "knapsack_max_slots";
                    continue;
                }
            case 8: {
                    if (wireType !== 0)
                        break;
                    message.create_time = reader.int64();
                    message._create_time = "create_time";
                    continue;
                }
            case 9: {
                    if (wireType !== 0)
                        break;
                    message.hero_id = reader.int32();
                    message._hero_id = "hero_id";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return PB_RoleBaseInfo;
})();

export const PB_ActivityRoleNode = $root.PB_ActivityRoleNode = (() => {

    /**
     * Properties of a PB_ActivityRoleNode.
     * @typedef {Object} PB_ActivityRoleNode.$Properties
     * @property {number|null} [activity_id] PB_ActivityRoleNode activity_id
     * @property {number|null} [round] PB_ActivityRoleNode round
     * @property {number|null} [count] PB_ActivityRoleNode count
     * @property {number|null} [score] PB_ActivityRoleNode score
     * @property {number|null} [last_time] PB_ActivityRoleNode last_time
     * @property {boolean|null} [rewarded] PB_ActivityRoleNode rewarded
     * @property {string|null} [extra] PB_ActivityRoleNode extra
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a PB_ActivityRoleNode.
     * @exports IPB_ActivityRoleNode
     * @interface IPB_ActivityRoleNode
     * @augments PB_ActivityRoleNode.$Properties
     * @deprecated Use PB_ActivityRoleNode.$Properties instead.
     */

    /**
     * Shape of a PB_ActivityRoleNode.
     * @typedef {PB_ActivityRoleNode.$Properties} PB_ActivityRoleNode.$Shape
     */

    /**
     * Constructs a new PB_ActivityRoleNode.
     * @exports PB_ActivityRoleNode
     * @classdesc Represents a PB_ActivityRoleNode.
     * @constructor
     * @param {PB_ActivityRoleNode.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const PB_ActivityRoleNode = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * PB_ActivityRoleNode activity_id.
     * @member {number|null|undefined} activity_id
     * @memberof PB_ActivityRoleNode
     * @instance
     */
    PB_ActivityRoleNode.prototype.activity_id = null;

    /**
     * PB_ActivityRoleNode round.
     * @member {number|null|undefined} round
     * @memberof PB_ActivityRoleNode
     * @instance
     */
    PB_ActivityRoleNode.prototype.round = null;

    /**
     * PB_ActivityRoleNode count.
     * @member {number|null|undefined} count
     * @memberof PB_ActivityRoleNode
     * @instance
     */
    PB_ActivityRoleNode.prototype.count = null;

    /**
     * PB_ActivityRoleNode score.
     * @member {number|null|undefined} score
     * @memberof PB_ActivityRoleNode
     * @instance
     */
    PB_ActivityRoleNode.prototype.score = null;

    /**
     * PB_ActivityRoleNode last_time.
     * @member {number|null|undefined} last_time
     * @memberof PB_ActivityRoleNode
     * @instance
     */
    PB_ActivityRoleNode.prototype.last_time = null;

    /**
     * PB_ActivityRoleNode rewarded.
     * @member {boolean|null|undefined} rewarded
     * @memberof PB_ActivityRoleNode
     * @instance
     */
    PB_ActivityRoleNode.prototype.rewarded = null;

    /**
     * PB_ActivityRoleNode extra.
     * @member {string|null|undefined} extra
     * @memberof PB_ActivityRoleNode
     * @instance
     */
    PB_ActivityRoleNode.prototype.extra = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_ActivityRoleNode.prototype, "_activity_id", {
        get: $util.oneOfGetter($oneOfFields = ["activity_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_ActivityRoleNode.prototype, "_round", {
        get: $util.oneOfGetter($oneOfFields = ["round"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_ActivityRoleNode.prototype, "_count", {
        get: $util.oneOfGetter($oneOfFields = ["count"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_ActivityRoleNode.prototype, "_score", {
        get: $util.oneOfGetter($oneOfFields = ["score"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_ActivityRoleNode.prototype, "_last_time", {
        get: $util.oneOfGetter($oneOfFields = ["last_time"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_ActivityRoleNode.prototype, "_rewarded", {
        get: $util.oneOfGetter($oneOfFields = ["rewarded"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_ActivityRoleNode.prototype, "_extra", {
        get: $util.oneOfGetter($oneOfFields = ["extra"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new PB_ActivityRoleNode instance using the specified properties.
     * @function create
     * @memberof PB_ActivityRoleNode
     * @static
     * @param {PB_ActivityRoleNode.$Properties=} [properties] Properties to set
     * @returns {PB_ActivityRoleNode} PB_ActivityRoleNode instance
     * @type {{
     *   (properties: PB_ActivityRoleNode.$Shape): PB_ActivityRoleNode & PB_ActivityRoleNode.$Shape;
     *   (properties?: PB_ActivityRoleNode.$Properties): PB_ActivityRoleNode;
     * }}
     */
    PB_ActivityRoleNode.create = function(properties) {
        return new PB_ActivityRoleNode(properties);
    };

    /**
     * Encodes the specified PB_ActivityRoleNode message. Does not implicitly {@link PB_ActivityRoleNode.verify|verify} messages.
     * @function encode
     * @memberof PB_ActivityRoleNode
     * @static
     * @param {PB_ActivityRoleNode.$Properties} message PB_ActivityRoleNode message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    PB_ActivityRoleNode.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.activity_id != null && $Object.hasOwnProperty.call(message, "activity_id"))
            writer.uint32(/* id 1, wireType 0 =*/8).uint32(message.activity_id);
        if (message.round != null && $Object.hasOwnProperty.call(message, "round"))
            writer.uint32(/* id 2, wireType 0 =*/16).int32(message.round);
        if (message.count != null && $Object.hasOwnProperty.call(message, "count"))
            writer.uint32(/* id 3, wireType 0 =*/24).int32(message.count);
        if (message.score != null && $Object.hasOwnProperty.call(message, "score"))
            writer.uint32(/* id 4, wireType 0 =*/32).int32(message.score);
        if (message.last_time != null && $Object.hasOwnProperty.call(message, "last_time"))
            writer.uint32(/* id 5, wireType 0 =*/40).int64(message.last_time);
        if (message.rewarded != null && $Object.hasOwnProperty.call(message, "rewarded"))
            writer.uint32(/* id 6, wireType 0 =*/48).bool(message.rewarded);
        if (message.extra != null && $Object.hasOwnProperty.call(message, "extra"))
            writer.uint32(/* id 7, wireType 2 =*/58).string(message.extra);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a PB_ActivityRoleNode message from the specified reader or buffer.
     * @function decode
     * @memberof PB_ActivityRoleNode
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {PB_ActivityRoleNode & PB_ActivityRoleNode.$Shape} PB_ActivityRoleNode
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    PB_ActivityRoleNode.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.PB_ActivityRoleNode();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.activity_id = reader.uint32();
                    message._activity_id = "activity_id";
                    continue;
                }
            case 2: {
                    if (wireType !== 0)
                        break;
                    message.round = reader.int32();
                    message._round = "round";
                    continue;
                }
            case 3: {
                    if (wireType !== 0)
                        break;
                    message.count = reader.int32();
                    message._count = "count";
                    continue;
                }
            case 4: {
                    if (wireType !== 0)
                        break;
                    message.score = reader.int32();
                    message._score = "score";
                    continue;
                }
            case 5: {
                    if (wireType !== 0)
                        break;
                    message.last_time = reader.int64();
                    message._last_time = "last_time";
                    continue;
                }
            case 6: {
                    if (wireType !== 0)
                        break;
                    message.rewarded = reader.bool();
                    message._rewarded = "rewarded";
                    continue;
                }
            case 7: {
                    if (wireType !== 2)
                        break;
                    message.extra = reader.stringVerify();
                    message._extra = "extra";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return PB_ActivityRoleNode;
})();

export const PB_ActivityRoleData = $root.PB_ActivityRoleData = (() => {

    /**
     * Properties of a PB_ActivityRoleData.
     * @typedef {Object} PB_ActivityRoleData.$Properties
     * @property {Array.<PB_ActivityRoleNode.$Properties>|null} [nodes] PB_ActivityRoleData nodes
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a PB_ActivityRoleData.
     * @exports IPB_ActivityRoleData
     * @interface IPB_ActivityRoleData
     * @augments PB_ActivityRoleData.$Properties
     * @deprecated Use PB_ActivityRoleData.$Properties instead.
     */

    /**
     * Shape of a PB_ActivityRoleData.
     * @typedef {PB_ActivityRoleData.$Properties} PB_ActivityRoleData.$Shape
     */

    /**
     * Constructs a new PB_ActivityRoleData.
     * @exports PB_ActivityRoleData
     * @classdesc Represents a PB_ActivityRoleData.
     * @constructor
     * @param {PB_ActivityRoleData.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const PB_ActivityRoleData = function (properties) {
        this.nodes = [];
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * PB_ActivityRoleData nodes.
     * @member {Array.<PB_ActivityRoleNode.$Properties>} nodes
     * @memberof PB_ActivityRoleData
     * @instance
     */
    PB_ActivityRoleData.prototype.nodes = $util.emptyArray;

    /**
     * Creates a new PB_ActivityRoleData instance using the specified properties.
     * @function create
     * @memberof PB_ActivityRoleData
     * @static
     * @param {PB_ActivityRoleData.$Properties=} [properties] Properties to set
     * @returns {PB_ActivityRoleData} PB_ActivityRoleData instance
     * @type {{
     *   (properties: PB_ActivityRoleData.$Shape): PB_ActivityRoleData & PB_ActivityRoleData.$Shape;
     *   (properties?: PB_ActivityRoleData.$Properties): PB_ActivityRoleData;
     * }}
     */
    PB_ActivityRoleData.create = function(properties) {
        return new PB_ActivityRoleData(properties);
    };

    /**
     * Encodes the specified PB_ActivityRoleData message. Does not implicitly {@link PB_ActivityRoleData.verify|verify} messages.
     * @function encode
     * @memberof PB_ActivityRoleData
     * @static
     * @param {PB_ActivityRoleData.$Properties} message PB_ActivityRoleData message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    PB_ActivityRoleData.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.nodes != null && message.nodes.length)
            for (let i = 0; i < message.nodes.length; ++i)
                $root.PB_ActivityRoleNode.encode(message.nodes[i], writer.uint32(/* id 1, wireType 2 =*/10).fork(), _depth + 1).ldelim();
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a PB_ActivityRoleData message from the specified reader or buffer.
     * @function decode
     * @memberof PB_ActivityRoleData
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {PB_ActivityRoleData & PB_ActivityRoleData.$Shape} PB_ActivityRoleData
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    PB_ActivityRoleData.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.PB_ActivityRoleData();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 2)
                        break;
                    if (!(message.nodes && message.nodes.length))
                        message.nodes = [];
                    message.nodes.push($root.PB_ActivityRoleNode.decode(reader, reader.uint32(), $undefined, _depth + 1));
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return PB_ActivityRoleData;
})();

export const PB_RoleGrowthData = $root.PB_RoleGrowthData = (() => {

    /**
     * Properties of a PB_RoleGrowthData.
     * @typedef {Object} PB_RoleGrowthData.$Properties
     * @property {PB_HeroListData.$Properties|null} [hero] PB_RoleGrowthData hero
     * @property {PB_LineupListData.$Properties|null} [lineup] PB_RoleGrowthData lineup
     * @property {PB_TaskData.$Properties|null} [task] PB_RoleGrowthData task
     * @property {PB_ActivityRoleData.$Properties|null} [activity] PB_RoleGrowthData activity
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a PB_RoleGrowthData.
     * @exports IPB_RoleGrowthData
     * @interface IPB_RoleGrowthData
     * @augments PB_RoleGrowthData.$Properties
     * @deprecated Use PB_RoleGrowthData.$Properties instead.
     */

    /**
     * Shape of a PB_RoleGrowthData.
     * @typedef {PB_RoleGrowthData.$Properties} PB_RoleGrowthData.$Shape
     */

    /**
     * Constructs a new PB_RoleGrowthData.
     * @exports PB_RoleGrowthData
     * @classdesc Represents a PB_RoleGrowthData.
     * @constructor
     * @param {PB_RoleGrowthData.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const PB_RoleGrowthData = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * PB_RoleGrowthData hero.
     * @member {PB_HeroListData.$Properties|null|undefined} hero
     * @memberof PB_RoleGrowthData
     * @instance
     */
    PB_RoleGrowthData.prototype.hero = null;

    /**
     * PB_RoleGrowthData lineup.
     * @member {PB_LineupListData.$Properties|null|undefined} lineup
     * @memberof PB_RoleGrowthData
     * @instance
     */
    PB_RoleGrowthData.prototype.lineup = null;

    /**
     * PB_RoleGrowthData task.
     * @member {PB_TaskData.$Properties|null|undefined} task
     * @memberof PB_RoleGrowthData
     * @instance
     */
    PB_RoleGrowthData.prototype.task = null;

    /**
     * PB_RoleGrowthData activity.
     * @member {PB_ActivityRoleData.$Properties|null|undefined} activity
     * @memberof PB_RoleGrowthData
     * @instance
     */
    PB_RoleGrowthData.prototype.activity = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_RoleGrowthData.prototype, "_hero", {
        get: $util.oneOfGetter($oneOfFields = ["hero"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_RoleGrowthData.prototype, "_lineup", {
        get: $util.oneOfGetter($oneOfFields = ["lineup"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_RoleGrowthData.prototype, "_task", {
        get: $util.oneOfGetter($oneOfFields = ["task"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_RoleGrowthData.prototype, "_activity", {
        get: $util.oneOfGetter($oneOfFields = ["activity"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new PB_RoleGrowthData instance using the specified properties.
     * @function create
     * @memberof PB_RoleGrowthData
     * @static
     * @param {PB_RoleGrowthData.$Properties=} [properties] Properties to set
     * @returns {PB_RoleGrowthData} PB_RoleGrowthData instance
     * @type {{
     *   (properties: PB_RoleGrowthData.$Shape): PB_RoleGrowthData & PB_RoleGrowthData.$Shape;
     *   (properties?: PB_RoleGrowthData.$Properties): PB_RoleGrowthData;
     * }}
     */
    PB_RoleGrowthData.create = function(properties) {
        return new PB_RoleGrowthData(properties);
    };

    /**
     * Encodes the specified PB_RoleGrowthData message. Does not implicitly {@link PB_RoleGrowthData.verify|verify} messages.
     * @function encode
     * @memberof PB_RoleGrowthData
     * @static
     * @param {PB_RoleGrowthData.$Properties} message PB_RoleGrowthData message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    PB_RoleGrowthData.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.hero != null && $Object.hasOwnProperty.call(message, "hero"))
            $root.PB_HeroListData.encode(message.hero, writer.uint32(/* id 1, wireType 2 =*/10).fork(), _depth + 1).ldelim();
        if (message.lineup != null && $Object.hasOwnProperty.call(message, "lineup"))
            $root.PB_LineupListData.encode(message.lineup, writer.uint32(/* id 2, wireType 2 =*/18).fork(), _depth + 1).ldelim();
        if (message.task != null && $Object.hasOwnProperty.call(message, "task"))
            $root.PB_TaskData.encode(message.task, writer.uint32(/* id 3, wireType 2 =*/26).fork(), _depth + 1).ldelim();
        if (message.activity != null && $Object.hasOwnProperty.call(message, "activity"))
            $root.PB_ActivityRoleData.encode(message.activity, writer.uint32(/* id 4, wireType 2 =*/34).fork(), _depth + 1).ldelim();
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a PB_RoleGrowthData message from the specified reader or buffer.
     * @function decode
     * @memberof PB_RoleGrowthData
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {PB_RoleGrowthData & PB_RoleGrowthData.$Shape} PB_RoleGrowthData
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    PB_RoleGrowthData.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.PB_RoleGrowthData();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 2)
                        break;
                    message.hero = $root.PB_HeroListData.decode(reader, reader.uint32(), $undefined, _depth + 1, message.hero);
                    message._hero = "hero";
                    continue;
                }
            case 2: {
                    if (wireType !== 2)
                        break;
                    message.lineup = $root.PB_LineupListData.decode(reader, reader.uint32(), $undefined, _depth + 1, message.lineup);
                    message._lineup = "lineup";
                    continue;
                }
            case 3: {
                    if (wireType !== 2)
                        break;
                    message.task = $root.PB_TaskData.decode(reader, reader.uint32(), $undefined, _depth + 1, message.task);
                    message._task = "task";
                    continue;
                }
            case 4: {
                    if (wireType !== 2)
                        break;
                    message.activity = $root.PB_ActivityRoleData.decode(reader, reader.uint32(), $undefined, _depth + 1, message.activity);
                    message._activity = "activity";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return PB_RoleGrowthData;
})();

export const PB_MmoSceneExtra = $root.PB_MmoSceneExtra = (() => {

    /**
     * Properties of a PB_MmoSceneExtra.
     * @typedef {Object} PB_MmoSceneExtra.$Properties
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a PB_MmoSceneExtra.
     * @exports IPB_MmoSceneExtra
     * @interface IPB_MmoSceneExtra
     * @augments PB_MmoSceneExtra.$Properties
     * @deprecated Use PB_MmoSceneExtra.$Properties instead.
     */

    /**
     * Shape of a PB_MmoSceneExtra.
     * @typedef {PB_MmoSceneExtra.$Properties} PB_MmoSceneExtra.$Shape
     */

    /**
     * Constructs a new PB_MmoSceneExtra.
     * @exports PB_MmoSceneExtra
     * @classdesc Represents a PB_MmoSceneExtra.
     * @constructor
     * @param {PB_MmoSceneExtra.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const PB_MmoSceneExtra = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * Creates a new PB_MmoSceneExtra instance using the specified properties.
     * @function create
     * @memberof PB_MmoSceneExtra
     * @static
     * @param {PB_MmoSceneExtra.$Properties=} [properties] Properties to set
     * @returns {PB_MmoSceneExtra} PB_MmoSceneExtra instance
     * @type {{
     *   (properties: PB_MmoSceneExtra.$Shape): PB_MmoSceneExtra & PB_MmoSceneExtra.$Shape;
     *   (properties?: PB_MmoSceneExtra.$Properties): PB_MmoSceneExtra;
     * }}
     */
    PB_MmoSceneExtra.create = function(properties) {
        return new PB_MmoSceneExtra(properties);
    };

    /**
     * Encodes the specified PB_MmoSceneExtra message. Does not implicitly {@link PB_MmoSceneExtra.verify|verify} messages.
     * @function encode
     * @memberof PB_MmoSceneExtra
     * @static
     * @param {PB_MmoSceneExtra.$Properties} message PB_MmoSceneExtra message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    PB_MmoSceneExtra.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a PB_MmoSceneExtra message from the specified reader or buffer.
     * @function decode
     * @memberof PB_MmoSceneExtra
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {PB_MmoSceneExtra & PB_MmoSceneExtra.$Shape} PB_MmoSceneExtra
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    PB_MmoSceneExtra.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.PB_MmoSceneExtra();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            reader.skipType(tag & 7, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return PB_MmoSceneExtra;
})();

export const PB_MmoSceneSave = $root.PB_MmoSceneSave = (() => {

    /**
     * Properties of a PB_MmoSceneSave.
     * @typedef {Object} PB_MmoSceneSave.$Properties
     * @property {PB_ScenePos.$Properties|null} [place] PB_MmoSceneSave place
     * @property {number|null} [last_time] PB_MmoSceneSave last_time
     * @property {PB_MmoSceneExtra.$Properties|null} [extra] PB_MmoSceneSave extra
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a PB_MmoSceneSave.
     * @exports IPB_MmoSceneSave
     * @interface IPB_MmoSceneSave
     * @augments PB_MmoSceneSave.$Properties
     * @deprecated Use PB_MmoSceneSave.$Properties instead.
     */

    /**
     * Shape of a PB_MmoSceneSave.
     * @typedef {PB_MmoSceneSave.$Properties} PB_MmoSceneSave.$Shape
     */

    /**
     * Constructs a new PB_MmoSceneSave.
     * @exports PB_MmoSceneSave
     * @classdesc Represents a PB_MmoSceneSave.
     * @constructor
     * @param {PB_MmoSceneSave.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const PB_MmoSceneSave = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * PB_MmoSceneSave place.
     * @member {PB_ScenePos.$Properties|null|undefined} place
     * @memberof PB_MmoSceneSave
     * @instance
     */
    PB_MmoSceneSave.prototype.place = null;

    /**
     * PB_MmoSceneSave last_time.
     * @member {number|null|undefined} last_time
     * @memberof PB_MmoSceneSave
     * @instance
     */
    PB_MmoSceneSave.prototype.last_time = null;

    /**
     * PB_MmoSceneSave extra.
     * @member {PB_MmoSceneExtra.$Properties|null|undefined} extra
     * @memberof PB_MmoSceneSave
     * @instance
     */
    PB_MmoSceneSave.prototype.extra = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_MmoSceneSave.prototype, "_place", {
        get: $util.oneOfGetter($oneOfFields = ["place"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_MmoSceneSave.prototype, "_last_time", {
        get: $util.oneOfGetter($oneOfFields = ["last_time"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_MmoSceneSave.prototype, "_extra", {
        get: $util.oneOfGetter($oneOfFields = ["extra"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new PB_MmoSceneSave instance using the specified properties.
     * @function create
     * @memberof PB_MmoSceneSave
     * @static
     * @param {PB_MmoSceneSave.$Properties=} [properties] Properties to set
     * @returns {PB_MmoSceneSave} PB_MmoSceneSave instance
     * @type {{
     *   (properties: PB_MmoSceneSave.$Shape): PB_MmoSceneSave & PB_MmoSceneSave.$Shape;
     *   (properties?: PB_MmoSceneSave.$Properties): PB_MmoSceneSave;
     * }}
     */
    PB_MmoSceneSave.create = function(properties) {
        return new PB_MmoSceneSave(properties);
    };

    /**
     * Encodes the specified PB_MmoSceneSave message. Does not implicitly {@link PB_MmoSceneSave.verify|verify} messages.
     * @function encode
     * @memberof PB_MmoSceneSave
     * @static
     * @param {PB_MmoSceneSave.$Properties} message PB_MmoSceneSave message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    PB_MmoSceneSave.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.place != null && $Object.hasOwnProperty.call(message, "place"))
            $root.PB_ScenePos.encode(message.place, writer.uint32(/* id 1, wireType 2 =*/10).fork(), _depth + 1).ldelim();
        if (message.last_time != null && $Object.hasOwnProperty.call(message, "last_time"))
            writer.uint32(/* id 2, wireType 0 =*/16).int64(message.last_time);
        if (message.extra != null && $Object.hasOwnProperty.call(message, "extra"))
            $root.PB_MmoSceneExtra.encode(message.extra, writer.uint32(/* id 3, wireType 2 =*/26).fork(), _depth + 1).ldelim();
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a PB_MmoSceneSave message from the specified reader or buffer.
     * @function decode
     * @memberof PB_MmoSceneSave
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {PB_MmoSceneSave & PB_MmoSceneSave.$Shape} PB_MmoSceneSave
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    PB_MmoSceneSave.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.PB_MmoSceneSave();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 2)
                        break;
                    message.place = $root.PB_ScenePos.decode(reader, reader.uint32(), $undefined, _depth + 1, message.place);
                    message._place = "place";
                    continue;
                }
            case 2: {
                    if (wireType !== 0)
                        break;
                    message.last_time = reader.int64();
                    message._last_time = "last_time";
                    continue;
                }
            case 3: {
                    if (wireType !== 2)
                        break;
                    message.extra = $root.PB_MmoSceneExtra.decode(reader, reader.uint32(), $undefined, _depth + 1, message.extra);
                    message._extra = "extra";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return PB_MmoSceneSave;
})();

export const PB_MmoSceneData = $root.PB_MmoSceneData = (() => {

    /**
     * Properties of a PB_MmoSceneData.
     * @typedef {Object} PB_MmoSceneData.$Properties
     * @property {Array.<PB_MmoSceneSave.$Properties>|null} [scenes] PB_MmoSceneData scenes
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a PB_MmoSceneData.
     * @exports IPB_MmoSceneData
     * @interface IPB_MmoSceneData
     * @augments PB_MmoSceneData.$Properties
     * @deprecated Use PB_MmoSceneData.$Properties instead.
     */

    /**
     * Shape of a PB_MmoSceneData.
     * @typedef {PB_MmoSceneData.$Properties} PB_MmoSceneData.$Shape
     */

    /**
     * Constructs a new PB_MmoSceneData.
     * @exports PB_MmoSceneData
     * @classdesc Represents a PB_MmoSceneData.
     * @constructor
     * @param {PB_MmoSceneData.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const PB_MmoSceneData = function (properties) {
        this.scenes = [];
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * PB_MmoSceneData scenes.
     * @member {Array.<PB_MmoSceneSave.$Properties>} scenes
     * @memberof PB_MmoSceneData
     * @instance
     */
    PB_MmoSceneData.prototype.scenes = $util.emptyArray;

    /**
     * Creates a new PB_MmoSceneData instance using the specified properties.
     * @function create
     * @memberof PB_MmoSceneData
     * @static
     * @param {PB_MmoSceneData.$Properties=} [properties] Properties to set
     * @returns {PB_MmoSceneData} PB_MmoSceneData instance
     * @type {{
     *   (properties: PB_MmoSceneData.$Shape): PB_MmoSceneData & PB_MmoSceneData.$Shape;
     *   (properties?: PB_MmoSceneData.$Properties): PB_MmoSceneData;
     * }}
     */
    PB_MmoSceneData.create = function(properties) {
        return new PB_MmoSceneData(properties);
    };

    /**
     * Encodes the specified PB_MmoSceneData message. Does not implicitly {@link PB_MmoSceneData.verify|verify} messages.
     * @function encode
     * @memberof PB_MmoSceneData
     * @static
     * @param {PB_MmoSceneData.$Properties} message PB_MmoSceneData message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    PB_MmoSceneData.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.scenes != null && message.scenes.length)
            for (let i = 0; i < message.scenes.length; ++i)
                $root.PB_MmoSceneSave.encode(message.scenes[i], writer.uint32(/* id 1, wireType 2 =*/10).fork(), _depth + 1).ldelim();
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a PB_MmoSceneData message from the specified reader or buffer.
     * @function decode
     * @memberof PB_MmoSceneData
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {PB_MmoSceneData & PB_MmoSceneData.$Shape} PB_MmoSceneData
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    PB_MmoSceneData.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.PB_MmoSceneData();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 2)
                        break;
                    if (!(message.scenes && message.scenes.length))
                        message.scenes = [];
                    message.scenes.push($root.PB_MmoSceneSave.decode(reader, reader.uint32(), $undefined, _depth + 1));
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return PB_MmoSceneData;
})();

export const PB_RoleData = $root.PB_RoleData = (() => {

    /**
     * Properties of a PB_RoleData.
     * @typedef {Object} PB_RoleData.$Properties
     * @property {PB_RoleBaseInfo.$Properties|null} [base_info] PB_RoleData base_info
     * @property {PB_KnapsackData.$Properties|null} [knapsack] PB_RoleData knapsack
     * @property {PB_RoleGrowthData.$Properties|null} [growth] PB_RoleData growth
     * @property {PB_MmoSceneData.$Properties|null} [mmo] PB_RoleData mmo
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a PB_RoleData.
     * @exports IPB_RoleData
     * @interface IPB_RoleData
     * @augments PB_RoleData.$Properties
     * @deprecated Use PB_RoleData.$Properties instead.
     */

    /**
     * Shape of a PB_RoleData.
     * @typedef {PB_RoleData.$Properties} PB_RoleData.$Shape
     */

    /**
     * Constructs a new PB_RoleData.
     * @exports PB_RoleData
     * @classdesc Represents a PB_RoleData.
     * @constructor
     * @param {PB_RoleData.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const PB_RoleData = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * PB_RoleData base_info.
     * @member {PB_RoleBaseInfo.$Properties|null|undefined} base_info
     * @memberof PB_RoleData
     * @instance
     */
    PB_RoleData.prototype.base_info = null;

    /**
     * PB_RoleData knapsack.
     * @member {PB_KnapsackData.$Properties|null|undefined} knapsack
     * @memberof PB_RoleData
     * @instance
     */
    PB_RoleData.prototype.knapsack = null;

    /**
     * PB_RoleData growth.
     * @member {PB_RoleGrowthData.$Properties|null|undefined} growth
     * @memberof PB_RoleData
     * @instance
     */
    PB_RoleData.prototype.growth = null;

    /**
     * PB_RoleData mmo.
     * @member {PB_MmoSceneData.$Properties|null|undefined} mmo
     * @memberof PB_RoleData
     * @instance
     */
    PB_RoleData.prototype.mmo = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_RoleData.prototype, "_base_info", {
        get: $util.oneOfGetter($oneOfFields = ["base_info"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_RoleData.prototype, "_knapsack", {
        get: $util.oneOfGetter($oneOfFields = ["knapsack"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_RoleData.prototype, "_growth", {
        get: $util.oneOfGetter($oneOfFields = ["growth"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_RoleData.prototype, "_mmo", {
        get: $util.oneOfGetter($oneOfFields = ["mmo"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new PB_RoleData instance using the specified properties.
     * @function create
     * @memberof PB_RoleData
     * @static
     * @param {PB_RoleData.$Properties=} [properties] Properties to set
     * @returns {PB_RoleData} PB_RoleData instance
     * @type {{
     *   (properties: PB_RoleData.$Shape): PB_RoleData & PB_RoleData.$Shape;
     *   (properties?: PB_RoleData.$Properties): PB_RoleData;
     * }}
     */
    PB_RoleData.create = function(properties) {
        return new PB_RoleData(properties);
    };

    /**
     * Encodes the specified PB_RoleData message. Does not implicitly {@link PB_RoleData.verify|verify} messages.
     * @function encode
     * @memberof PB_RoleData
     * @static
     * @param {PB_RoleData.$Properties} message PB_RoleData message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    PB_RoleData.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.base_info != null && $Object.hasOwnProperty.call(message, "base_info"))
            $root.PB_RoleBaseInfo.encode(message.base_info, writer.uint32(/* id 1, wireType 2 =*/10).fork(), _depth + 1).ldelim();
        if (message.knapsack != null && $Object.hasOwnProperty.call(message, "knapsack"))
            $root.PB_KnapsackData.encode(message.knapsack, writer.uint32(/* id 2, wireType 2 =*/18).fork(), _depth + 1).ldelim();
        if (message.growth != null && $Object.hasOwnProperty.call(message, "growth"))
            $root.PB_RoleGrowthData.encode(message.growth, writer.uint32(/* id 3, wireType 2 =*/26).fork(), _depth + 1).ldelim();
        if (message.mmo != null && $Object.hasOwnProperty.call(message, "mmo"))
            $root.PB_MmoSceneData.encode(message.mmo, writer.uint32(/* id 4, wireType 2 =*/34).fork(), _depth + 1).ldelim();
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a PB_RoleData message from the specified reader or buffer.
     * @function decode
     * @memberof PB_RoleData
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {PB_RoleData & PB_RoleData.$Shape} PB_RoleData
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    PB_RoleData.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.PB_RoleData();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 2)
                        break;
                    message.base_info = $root.PB_RoleBaseInfo.decode(reader, reader.uint32(), $undefined, _depth + 1, message.base_info);
                    message._base_info = "base_info";
                    continue;
                }
            case 2: {
                    if (wireType !== 2)
                        break;
                    message.knapsack = $root.PB_KnapsackData.decode(reader, reader.uint32(), $undefined, _depth + 1, message.knapsack);
                    message._knapsack = "knapsack";
                    continue;
                }
            case 3: {
                    if (wireType !== 2)
                        break;
                    message.growth = $root.PB_RoleGrowthData.decode(reader, reader.uint32(), $undefined, _depth + 1, message.growth);
                    message._growth = "growth";
                    continue;
                }
            case 4: {
                    if (wireType !== 2)
                        break;
                    message.mmo = $root.PB_MmoSceneData.decode(reader, reader.uint32(), $undefined, _depth + 1, message.mmo);
                    message._mmo = "mmo";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return PB_RoleData;
})();

/**
 * PE_Attr enum.
 * @name PE_Attr
 * @enum {number}
 * @property {number} ATTR_HEALTH=0 ATTR_HEALTH value
 * @property {number} ATTR_MAX_HEALTH=1 ATTR_MAX_HEALTH value
 * @property {number} ATTR_MANA=2 ATTR_MANA value
 * @property {number} ATTR_MAX_MANA=3 ATTR_MAX_MANA value
 * @property {number} ATTR_STRENGTH=4 ATTR_STRENGTH value
 * @property {number} ATTR_AGILITY=5 ATTR_AGILITY value
 * @property {number} ATTR_INTELLIGENCE=6 ATTR_INTELLIGENCE value
 * @property {number} ATTR_VITALITY=7 ATTR_VITALITY value
 * @property {number} ATTR_LUCK=8 ATTR_LUCK value
 * @property {number} ATTR_ARMOR=9 ATTR_ARMOR value
 * @property {number} ATTR_CRIT_CHANCE=10 ATTR_CRIT_CHANCE value
 * @property {number} ATTR_CRIT_DAMAGE=11 ATTR_CRIT_DAMAGE value
 * @property {number} ATTR_ATTACK_SPEED=12 ATTR_ATTACK_SPEED value
 * @property {number} ATTR_DODGE_CHANCE=13 ATTR_DODGE_CHANCE value
 * @property {number} ATTR_BLOCK_CHANCE=14 ATTR_BLOCK_CHANCE value
 * @property {number} ATTR_DAMAGE_MULTIPLIER=15 ATTR_DAMAGE_MULTIPLIER value
 * @property {number} ATTR_MAX=16 ATTR_MAX value
 */
export const PE_Attr = $root.PE_Attr = (() => {
    const valuesById = $Object.create(null), values = $Object.create(valuesById);
    values[valuesById[0] = "ATTR_HEALTH"] = 0;
    values[valuesById[1] = "ATTR_MAX_HEALTH"] = 1;
    values[valuesById[2] = "ATTR_MANA"] = 2;
    values[valuesById[3] = "ATTR_MAX_MANA"] = 3;
    values[valuesById[4] = "ATTR_STRENGTH"] = 4;
    values[valuesById[5] = "ATTR_AGILITY"] = 5;
    values[valuesById[6] = "ATTR_INTELLIGENCE"] = 6;
    values[valuesById[7] = "ATTR_VITALITY"] = 7;
    values[valuesById[8] = "ATTR_LUCK"] = 8;
    values[valuesById[9] = "ATTR_ARMOR"] = 9;
    values[valuesById[10] = "ATTR_CRIT_CHANCE"] = 10;
    values[valuesById[11] = "ATTR_CRIT_DAMAGE"] = 11;
    values[valuesById[12] = "ATTR_ATTACK_SPEED"] = 12;
    values[valuesById[13] = "ATTR_DODGE_CHANCE"] = 13;
    values[valuesById[14] = "ATTR_BLOCK_CHANCE"] = 14;
    values[valuesById[15] = "ATTR_DAMAGE_MULTIPLIER"] = 15;
    values[valuesById[16] = "ATTR_MAX"] = 16;
    return values;
})();

/**
 * PE_BattleEventType enum.
 * @name PE_BattleEventType
 * @enum {number}
 * @property {number} BATTLE_EVENT_TYPE_NONE=0 BATTLE_EVENT_TYPE_NONE value
 * @property {number} BATTLE_EVENT_TYPE_BATTLE=1 BATTLE_EVENT_TYPE_BATTLE value
 * @property {number} BATTLE_EVENT_TYPE_TURN=10 BATTLE_EVENT_TYPE_TURN value
 * @property {number} BATTLE_EVENT_TYPE_ABILITY_ACTIVATE=20 BATTLE_EVENT_TYPE_ABILITY_ACTIVATE value
 * @property {number} BATTLE_EVENT_TYPE_DAMAGE=30 BATTLE_EVENT_TYPE_DAMAGE value
 * @property {number} BATTLE_EVENT_TYPE_HEAL=31 BATTLE_EVENT_TYPE_HEAL value
 * @property {number} BATTLE_EVENT_TYPE_EFFECT_APPLIED=40 BATTLE_EVENT_TYPE_EFFECT_APPLIED value
 * @property {number} BATTLE_EVENT_TYPE_EFFECT_REMOVED=41 BATTLE_EVENT_TYPE_EFFECT_REMOVED value
 * @property {number} BATTLE_EVENT_TYPE_EFFECT_TICK=42 BATTLE_EVENT_TYPE_EFFECT_TICK value
 * @property {number} BATTLE_EVENT_TYPE_DEATH=50 BATTLE_EVENT_TYPE_DEATH value
 * @property {number} BATTLE_EVENT_TYPE_STATUS_CHANGE=60 BATTLE_EVENT_TYPE_STATUS_CHANGE value
 * @property {number} BATTLE_EVENT_TYPE_ATTR_CHANGE=61 BATTLE_EVENT_TYPE_ATTR_CHANGE value
 * @property {number} BATTLE_EVENT_TYPE_CUSTOM=100 BATTLE_EVENT_TYPE_CUSTOM value
 */
export const PE_BattleEventType = $root.PE_BattleEventType = (() => {
    const valuesById = $Object.create(null), values = $Object.create(valuesById);
    values[valuesById[0] = "BATTLE_EVENT_TYPE_NONE"] = 0;
    values[valuesById[1] = "BATTLE_EVENT_TYPE_BATTLE"] = 1;
    values[valuesById[10] = "BATTLE_EVENT_TYPE_TURN"] = 10;
    values[valuesById[20] = "BATTLE_EVENT_TYPE_ABILITY_ACTIVATE"] = 20;
    values[valuesById[30] = "BATTLE_EVENT_TYPE_DAMAGE"] = 30;
    values[valuesById[31] = "BATTLE_EVENT_TYPE_HEAL"] = 31;
    values[valuesById[40] = "BATTLE_EVENT_TYPE_EFFECT_APPLIED"] = 40;
    values[valuesById[41] = "BATTLE_EVENT_TYPE_EFFECT_REMOVED"] = 41;
    values[valuesById[42] = "BATTLE_EVENT_TYPE_EFFECT_TICK"] = 42;
    values[valuesById[50] = "BATTLE_EVENT_TYPE_DEATH"] = 50;
    values[valuesById[60] = "BATTLE_EVENT_TYPE_STATUS_CHANGE"] = 60;
    values[valuesById[61] = "BATTLE_EVENT_TYPE_ATTR_CHANGE"] = 61;
    values[valuesById[100] = "BATTLE_EVENT_TYPE_CUSTOM"] = 100;
    return values;
})();

/**
 * PE_BattleMode enum.
 * @name PE_BattleMode
 * @enum {number}
 * @property {number} BATTLE_MODE_NONE=0 BATTLE_MODE_NONE value
 * @property {number} BATTLE_MODE_TURN_BASED=1 BATTLE_MODE_TURN_BASED value
 * @property {number} BATTLE_MODE_REALTIME=2 BATTLE_MODE_REALTIME value
 */
export const PE_BattleMode = $root.PE_BattleMode = (() => {
    const valuesById = $Object.create(null), values = $Object.create(valuesById);
    values[valuesById[0] = "BATTLE_MODE_NONE"] = 0;
    values[valuesById[1] = "BATTLE_MODE_TURN_BASED"] = 1;
    values[valuesById[2] = "BATTLE_MODE_REALTIME"] = 2;
    return values;
})();

/**
 * PE_ObjType enum.
 * @name PE_ObjType
 * @enum {number}
 * @property {number} OBJ_TYPE_NONE=0 OBJ_TYPE_NONE value
 * @property {number} OBJ_TYPE_HERO=1 OBJ_TYPE_HERO value
 * @property {number} OBJ_TYPE_MONSTER=2 OBJ_TYPE_MONSTER value
 */
export const PE_ObjType = $root.PE_ObjType = (() => {
    const valuesById = $Object.create(null), values = $Object.create(valuesById);
    values[valuesById[0] = "OBJ_TYPE_NONE"] = 0;
    values[valuesById[1] = "OBJ_TYPE_HERO"] = 1;
    values[valuesById[2] = "OBJ_TYPE_MONSTER"] = 2;
    return values;
})();

/**
 * PE_BattlePhase enum.
 * @name PE_BattlePhase
 * @enum {number}
 * @property {number} BATTLE_PHASE_NONE=0 BATTLE_PHASE_NONE value
 * @property {number} BATTLE_PHASE_PREPARING=1 BATTLE_PHASE_PREPARING value
 * @property {number} BATTLE_PHASE_STARTED=2 BATTLE_PHASE_STARTED value
 * @property {number} BATTLE_PHASE_ENDING=3 BATTLE_PHASE_ENDING value
 * @property {number} BATTLE_PHASE_FINISHED=4 BATTLE_PHASE_FINISHED value
 */
export const PE_BattlePhase = $root.PE_BattlePhase = (() => {
    const valuesById = $Object.create(null), values = $Object.create(valuesById);
    values[valuesById[0] = "BATTLE_PHASE_NONE"] = 0;
    values[valuesById[1] = "BATTLE_PHASE_PREPARING"] = 1;
    values[valuesById[2] = "BATTLE_PHASE_STARTED"] = 2;
    values[valuesById[3] = "BATTLE_PHASE_ENDING"] = 3;
    values[valuesById[4] = "BATTLE_PHASE_FINISHED"] = 4;
    return values;
})();

/**
 * PE_TeamSide enum.
 * @name PE_TeamSide
 * @enum {number}
 * @property {number} TEAM_SIDE_NONE=0 TEAM_SIDE_NONE value
 * @property {number} TEAM_SIDE_ATTACKER=1 TEAM_SIDE_ATTACKER value
 * @property {number} TEAM_SIDE_DEFENDER=2 TEAM_SIDE_DEFENDER value
 * @property {number} TEAM_SIDE_NEUTRAL=3 TEAM_SIDE_NEUTRAL value
 */
export const PE_TeamSide = $root.PE_TeamSide = (() => {
    const valuesById = $Object.create(null), values = $Object.create(valuesById);
    values[valuesById[0] = "TEAM_SIDE_NONE"] = 0;
    values[valuesById[1] = "TEAM_SIDE_ATTACKER"] = 1;
    values[valuesById[2] = "TEAM_SIDE_DEFENDER"] = 2;
    values[valuesById[3] = "TEAM_SIDE_NEUTRAL"] = 3;
    return values;
})();

/**
 * PE_VictoryCondition enum.
 * @name PE_VictoryCondition
 * @enum {number}
 * @property {number} VICTORY_COND_NONE=0 VICTORY_COND_NONE value
 * @property {number} VICTORY_COND_DEFENDER_DEATH=1 VICTORY_COND_DEFENDER_DEATH value
 * @property {number} VICTORY_COND_ATTACKER_DEATH=2 VICTORY_COND_ATTACKER_DEATH value
 * @property {number} VICTORY_COND_ELIMINATE_ALL=3 VICTORY_COND_ELIMINATE_ALL value
 * @property {number} VICTORY_COND_SURVIVE_TIME=4 VICTORY_COND_SURVIVE_TIME value
 * @property {number} VICTORY_COND_KILL_TARGET=5 VICTORY_COND_KILL_TARGET value
 * @property {number} VICTORY_COND_SCORE_LIMIT=6 VICTORY_COND_SCORE_LIMIT value
 * @property {number} VICTORY_COND_CUSTOM=99 VICTORY_COND_CUSTOM value
 */
export const PE_VictoryCondition = $root.PE_VictoryCondition = (() => {
    const valuesById = $Object.create(null), values = $Object.create(valuesById);
    values[valuesById[0] = "VICTORY_COND_NONE"] = 0;
    values[valuesById[1] = "VICTORY_COND_DEFENDER_DEATH"] = 1;
    values[valuesById[2] = "VICTORY_COND_ATTACKER_DEATH"] = 2;
    values[valuesById[3] = "VICTORY_COND_ELIMINATE_ALL"] = 3;
    values[valuesById[4] = "VICTORY_COND_SURVIVE_TIME"] = 4;
    values[valuesById[5] = "VICTORY_COND_KILL_TARGET"] = 5;
    values[valuesById[6] = "VICTORY_COND_SCORE_LIMIT"] = 6;
    values[valuesById[99] = "VICTORY_COND_CUSTOM"] = 99;
    return values;
})();

/**
 * PE_BattleResultType enum.
 * @name PE_BattleResultType
 * @enum {number}
 * @property {number} BATTLE_RESULT_NONE=0 BATTLE_RESULT_NONE value
 * @property {number} BATTLE_RESULT_VICTORY=1 BATTLE_RESULT_VICTORY value
 * @property {number} BATTLE_RESULT_DEFEAT=2 BATTLE_RESULT_DEFEAT value
 * @property {number} BATTLE_RESULT_TIME_OUT=3 BATTLE_RESULT_TIME_OUT value
 * @property {number} BATTLE_RESULT_DRAW=4 BATTLE_RESULT_DRAW value
 * @property {number} BATTLE_RESULT_CANCELLED=5 BATTLE_RESULT_CANCELLED value
 */
export const PE_BattleResultType = $root.PE_BattleResultType = (() => {
    const valuesById = $Object.create(null), values = $Object.create(valuesById);
    values[valuesById[0] = "BATTLE_RESULT_NONE"] = 0;
    values[valuesById[1] = "BATTLE_RESULT_VICTORY"] = 1;
    values[valuesById[2] = "BATTLE_RESULT_DEFEAT"] = 2;
    values[valuesById[3] = "BATTLE_RESULT_TIME_OUT"] = 3;
    values[valuesById[4] = "BATTLE_RESULT_DRAW"] = 4;
    values[valuesById[5] = "BATTLE_RESULT_CANCELLED"] = 5;
    return values;
})();

/**
 * PE_AbilityTargetType enum.
 * @name PE_AbilityTargetType
 * @enum {number}
 * @property {number} ABILITY_TARGET_NONE=0 ABILITY_TARGET_NONE value
 * @property {number} ABILITY_TARGET_SELF=1 ABILITY_TARGET_SELF value
 * @property {number} ABILITY_TARGET_ENEMY_SINGLE=2 ABILITY_TARGET_ENEMY_SINGLE value
 * @property {number} ABILITY_TARGET_FRIEND_SINGLE=3 ABILITY_TARGET_FRIEND_SINGLE value
 * @property {number} ABILITY_TARGET_ENEMY_AOE=4 ABILITY_TARGET_ENEMY_AOE value
 * @property {number} ABILITY_TARGET_FRIEND_AOE=5 ABILITY_TARGET_FRIEND_AOE value
 * @property {number} ABILITY_TARGET_ALL=6 ABILITY_TARGET_ALL value
 * @property {number} ABILITY_TARGET_LOCATION_AOE=7 ABILITY_TARGET_LOCATION_AOE value
 */
export const PE_AbilityTargetType = $root.PE_AbilityTargetType = (() => {
    const valuesById = $Object.create(null), values = $Object.create(valuesById);
    values[valuesById[0] = "ABILITY_TARGET_NONE"] = 0;
    values[valuesById[1] = "ABILITY_TARGET_SELF"] = 1;
    values[valuesById[2] = "ABILITY_TARGET_ENEMY_SINGLE"] = 2;
    values[valuesById[3] = "ABILITY_TARGET_FRIEND_SINGLE"] = 3;
    values[valuesById[4] = "ABILITY_TARGET_ENEMY_AOE"] = 4;
    values[valuesById[5] = "ABILITY_TARGET_FRIEND_AOE"] = 5;
    values[valuesById[6] = "ABILITY_TARGET_ALL"] = 6;
    values[valuesById[7] = "ABILITY_TARGET_LOCATION_AOE"] = 7;
    return values;
})();

/**
 * PE_AbilityType enum.
 * @name PE_AbilityType
 * @enum {number}
 * @property {number} ABILITY_TYPE_NONE=0 ABILITY_TYPE_NONE value
 * @property {number} ABILITY_TYPE_PHYSICAL_ATTACK=1 ABILITY_TYPE_PHYSICAL_ATTACK value
 * @property {number} ABILITY_TYPE_MAGIC_ATTACK=2 ABILITY_TYPE_MAGIC_ATTACK value
 * @property {number} ABILITY_TYPE_LIFESTEAL_ATTACK=3 ABILITY_TYPE_LIFESTEAL_ATTACK value
 * @property {number} ABILITY_TYPE_HEAL=4 ABILITY_TYPE_HEAL value
 * @property {number} ABILITY_TYPE_SELF_BUFF=5 ABILITY_TYPE_SELF_BUFF value
 * @property {number} ABILITY_TYPE_TARGET_BUFF=6 ABILITY_TYPE_TARGET_BUFF value
 * @property {number} ABILITY_TYPE_MAGIC_ATTACK_WITH_BUFF=7 ABILITY_TYPE_MAGIC_ATTACK_WITH_BUFF value
 * @property {number} ABILITY_TYPE_CUSTOM=99 ABILITY_TYPE_CUSTOM value
 */
export const PE_AbilityType = $root.PE_AbilityType = (() => {
    const valuesById = $Object.create(null), values = $Object.create(valuesById);
    values[valuesById[0] = "ABILITY_TYPE_NONE"] = 0;
    values[valuesById[1] = "ABILITY_TYPE_PHYSICAL_ATTACK"] = 1;
    values[valuesById[2] = "ABILITY_TYPE_MAGIC_ATTACK"] = 2;
    values[valuesById[3] = "ABILITY_TYPE_LIFESTEAL_ATTACK"] = 3;
    values[valuesById[4] = "ABILITY_TYPE_HEAL"] = 4;
    values[valuesById[5] = "ABILITY_TYPE_SELF_BUFF"] = 5;
    values[valuesById[6] = "ABILITY_TYPE_TARGET_BUFF"] = 6;
    values[valuesById[7] = "ABILITY_TYPE_MAGIC_ATTACK_WITH_BUFF"] = 7;
    values[valuesById[99] = "ABILITY_TYPE_CUSTOM"] = 99;
    return values;
})();

/**
 * PE_DamageType enum.
 * @name PE_DamageType
 * @enum {number}
 * @property {number} DAMAGE_TYPE_NONE=0 DAMAGE_TYPE_NONE value
 * @property {number} DAMAGE_TYPE_ATTACK=1 DAMAGE_TYPE_ATTACK value
 * @property {number} DAMAGE_TYPE_SKILL=2 DAMAGE_TYPE_SKILL value
 * @property {number} DAMAGE_TYPE_BUFF=3 DAMAGE_TYPE_BUFF value
 */
export const PE_DamageType = $root.PE_DamageType = (() => {
    const valuesById = $Object.create(null), values = $Object.create(valuesById);
    values[valuesById[0] = "DAMAGE_TYPE_NONE"] = 0;
    values[valuesById[1] = "DAMAGE_TYPE_ATTACK"] = 1;
    values[valuesById[2] = "DAMAGE_TYPE_SKILL"] = 2;
    values[valuesById[3] = "DAMAGE_TYPE_BUFF"] = 3;
    return values;
})();

/**
 * PE_DurationPolicy enum.
 * @name PE_DurationPolicy
 * @enum {number}
 * @property {number} DURATION_POLICY_NONE=0 DURATION_POLICY_NONE value
 * @property {number} DURATION_POLICY_INSTANT=1 DURATION_POLICY_INSTANT value
 * @property {number} DURATION_POLICY_DURATION=2 DURATION_POLICY_DURATION value
 * @property {number} DURATION_POLICY_INFINITE=3 DURATION_POLICY_INFINITE value
 */
export const PE_DurationPolicy = $root.PE_DurationPolicy = (() => {
    const valuesById = $Object.create(null), values = $Object.create(valuesById);
    values[valuesById[0] = "DURATION_POLICY_NONE"] = 0;
    values[valuesById[1] = "DURATION_POLICY_INSTANT"] = 1;
    values[valuesById[2] = "DURATION_POLICY_DURATION"] = 2;
    values[valuesById[3] = "DURATION_POLICY_INFINITE"] = 3;
    return values;
})();

/**
 * PE_StackingPolicy enum.
 * @name PE_StackingPolicy
 * @enum {number}
 * @property {number} STACKING_POLICY_NONE=0 STACKING_POLICY_NONE value
 * @property {number} STACKING_POLICY_AGGREGATE_BY_SOURCE=1 STACKING_POLICY_AGGREGATE_BY_SOURCE value
 * @property {number} STACKING_POLICY_AGGREGATE_BY_TARGET=2 STACKING_POLICY_AGGREGATE_BY_TARGET value
 */
export const PE_StackingPolicy = $root.PE_StackingPolicy = (() => {
    const valuesById = $Object.create(null), values = $Object.create(valuesById);
    values[valuesById[0] = "STACKING_POLICY_NONE"] = 0;
    values[valuesById[1] = "STACKING_POLICY_AGGREGATE_BY_SOURCE"] = 1;
    values[valuesById[2] = "STACKING_POLICY_AGGREGATE_BY_TARGET"] = 2;
    return values;
})();

/**
 * PE_StackDurationRefreshPolicy enum.
 * @name PE_StackDurationRefreshPolicy
 * @enum {number}
 * @property {number} STACK_DURATION_REFRESH_POLICY_NONE=0 STACK_DURATION_REFRESH_POLICY_NONE value
 * @property {number} STACK_DURATION_REFRESH_POLICY_REFRESH_ON_APPLICATION=1 STACK_DURATION_REFRESH_POLICY_REFRESH_ON_APPLICATION value
 * @property {number} STACK_DURATION_REFRESH_POLICY_NEVER_REFRESH=2 STACK_DURATION_REFRESH_POLICY_NEVER_REFRESH value
 * @property {number} STACK_DURATION_REFRESH_POLICY_REFRESH_ON_MAX_STACK=3 STACK_DURATION_REFRESH_POLICY_REFRESH_ON_MAX_STACK value
 */
export const PE_StackDurationRefreshPolicy = $root.PE_StackDurationRefreshPolicy = (() => {
    const valuesById = $Object.create(null), values = $Object.create(valuesById);
    values[valuesById[0] = "STACK_DURATION_REFRESH_POLICY_NONE"] = 0;
    values[valuesById[1] = "STACK_DURATION_REFRESH_POLICY_REFRESH_ON_APPLICATION"] = 1;
    values[valuesById[2] = "STACK_DURATION_REFRESH_POLICY_NEVER_REFRESH"] = 2;
    values[valuesById[3] = "STACK_DURATION_REFRESH_POLICY_REFRESH_ON_MAX_STACK"] = 3;
    return values;
})();

/**
 * PE_PeriodicPolicy enum.
 * @name PE_PeriodicPolicy
 * @enum {number}
 * @property {number} PERIODIC_POLICY_NONE=0 PERIODIC_POLICY_NONE value
 * @property {number} PERIODIC_POLICY_EXECUTE_ON_APPLICATION=1 PERIODIC_POLICY_EXECUTE_ON_APPLICATION value
 * @property {number} PERIODIC_POLICY_EXECUTE_ON_INTERVAL=2 PERIODIC_POLICY_EXECUTE_ON_INTERVAL value
 */
export const PE_PeriodicPolicy = $root.PE_PeriodicPolicy = (() => {
    const valuesById = $Object.create(null), values = $Object.create(valuesById);
    values[valuesById[0] = "PERIODIC_POLICY_NONE"] = 0;
    values[valuesById[1] = "PERIODIC_POLICY_EXECUTE_ON_APPLICATION"] = 1;
    values[valuesById[2] = "PERIODIC_POLICY_EXECUTE_ON_INTERVAL"] = 2;
    return values;
})();

/**
 * PE_ModifierOperation enum.
 * @name PE_ModifierOperation
 * @enum {number}
 * @property {number} MODIFIER_OPERATION_NONE=0 MODIFIER_OPERATION_NONE value
 * @property {number} MODIFIER_OPERATION_ADD=1 MODIFIER_OPERATION_ADD value
 * @property {number} MODIFIER_OPERATION_MULTIPLY=2 MODIFIER_OPERATION_MULTIPLY value
 * @property {number} MODIFIER_OPERATION_OVERRIDE=3 MODIFIER_OPERATION_OVERRIDE value
 */
export const PE_ModifierOperation = $root.PE_ModifierOperation = (() => {
    const valuesById = $Object.create(null), values = $Object.create(valuesById);
    values[valuesById[0] = "MODIFIER_OPERATION_NONE"] = 0;
    values[valuesById[1] = "MODIFIER_OPERATION_ADD"] = 1;
    values[valuesById[2] = "MODIFIER_OPERATION_MULTIPLY"] = 2;
    values[valuesById[3] = "MODIFIER_OPERATION_OVERRIDE"] = 3;
    return values;
})();

/**
 * PE_AbilityActivationPolicy enum.
 * @name PE_AbilityActivationPolicy
 * @enum {number}
 * @property {number} ABILITY_ACTIVATION_POLICY_NONE=0 ABILITY_ACTIVATION_POLICY_NONE value
 * @property {number} ABILITY_ACTIVATION_POLICY_ON_INPUT_TRIGGERED=1 ABILITY_ACTIVATION_POLICY_ON_INPUT_TRIGGERED value
 * @property {number} ABILITY_ACTIVATION_POLICY_WHILE_INPUT_ACTIVE=2 ABILITY_ACTIVATION_POLICY_WHILE_INPUT_ACTIVE value
 * @property {number} ABILITY_ACTIVATION_POLICY_ON_SPAWN=3 ABILITY_ACTIVATION_POLICY_ON_SPAWN value
 */
export const PE_AbilityActivationPolicy = $root.PE_AbilityActivationPolicy = (() => {
    const valuesById = $Object.create(null), values = $Object.create(valuesById);
    values[valuesById[0] = "ABILITY_ACTIVATION_POLICY_NONE"] = 0;
    values[valuesById[1] = "ABILITY_ACTIVATION_POLICY_ON_INPUT_TRIGGERED"] = 1;
    values[valuesById[2] = "ABILITY_ACTIVATION_POLICY_WHILE_INPUT_ACTIVE"] = 2;
    values[valuesById[3] = "ABILITY_ACTIVATION_POLICY_ON_SPAWN"] = 3;
    return values;
})();

/**
 * PE_AbilityNetPolicy enum.
 * @name PE_AbilityNetPolicy
 * @enum {number}
 * @property {number} ABILITY_NET_POLICY_NONE=0 ABILITY_NET_POLICY_NONE value
 * @property {number} ABILITY_NET_POLICY_LOCAL_PREDICTED=1 ABILITY_NET_POLICY_LOCAL_PREDICTED value
 * @property {number} ABILITY_NET_POLICY_LOCAL_ONLY=2 ABILITY_NET_POLICY_LOCAL_ONLY value
 * @property {number} ABILITY_NET_POLICY_SERVER_INITIATED=3 ABILITY_NET_POLICY_SERVER_INITIATED value
 * @property {number} ABILITY_NET_POLICY_SERVER_ONLY=4 ABILITY_NET_POLICY_SERVER_ONLY value
 */
export const PE_AbilityNetPolicy = $root.PE_AbilityNetPolicy = (() => {
    const valuesById = $Object.create(null), values = $Object.create(valuesById);
    values[valuesById[0] = "ABILITY_NET_POLICY_NONE"] = 0;
    values[valuesById[1] = "ABILITY_NET_POLICY_LOCAL_PREDICTED"] = 1;
    values[valuesById[2] = "ABILITY_NET_POLICY_LOCAL_ONLY"] = 2;
    values[valuesById[3] = "ABILITY_NET_POLICY_SERVER_INITIATED"] = 3;
    values[valuesById[4] = "ABILITY_NET_POLICY_SERVER_ONLY"] = 4;
    return values;
})();

/**
 * PE_CancelAbilityPolicy enum.
 * @name PE_CancelAbilityPolicy
 * @enum {number}
 * @property {number} CANCEL_ABILITY_POLICY_NONE=0 CANCEL_ABILITY_POLICY_NONE value
 * @property {number} CANCEL_ABILITY_POLICY_CANCEL_ABILITY=1 CANCEL_ABILITY_POLICY_CANCEL_ABILITY value
 * @property {number} CANCEL_ABILITY_POLICY_IGNORE_ABILITY=2 CANCEL_ABILITY_POLICY_IGNORE_ABILITY value
 */
export const PE_CancelAbilityPolicy = $root.PE_CancelAbilityPolicy = (() => {
    const valuesById = $Object.create(null), values = $Object.create(valuesById);
    values[valuesById[0] = "CANCEL_ABILITY_POLICY_NONE"] = 0;
    values[valuesById[1] = "CANCEL_ABILITY_POLICY_CANCEL_ABILITY"] = 1;
    values[valuesById[2] = "CANCEL_ABILITY_POLICY_IGNORE_ABILITY"] = 2;
    return values;
})();

export const PB_AbilitySpec = $root.PB_AbilitySpec = (() => {

    /**
     * Properties of a PB_AbilitySpec.
     * @typedef {Object} PB_AbilitySpec.$Properties
     * @property {number|null} [ability_id] PB_AbilitySpec ability_id
     * @property {number|null} [level] PB_AbilitySpec level
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a PB_AbilitySpec.
     * @exports IPB_AbilitySpec
     * @interface IPB_AbilitySpec
     * @augments PB_AbilitySpec.$Properties
     * @deprecated Use PB_AbilitySpec.$Properties instead.
     */

    /**
     * Shape of a PB_AbilitySpec.
     * @typedef {PB_AbilitySpec.$Properties} PB_AbilitySpec.$Shape
     */

    /**
     * Constructs a new PB_AbilitySpec.
     * @exports PB_AbilitySpec
     * @classdesc Represents a PB_AbilitySpec.
     * @constructor
     * @param {PB_AbilitySpec.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const PB_AbilitySpec = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * PB_AbilitySpec ability_id.
     * @member {number|null|undefined} ability_id
     * @memberof PB_AbilitySpec
     * @instance
     */
    PB_AbilitySpec.prototype.ability_id = null;

    /**
     * PB_AbilitySpec level.
     * @member {number|null|undefined} level
     * @memberof PB_AbilitySpec
     * @instance
     */
    PB_AbilitySpec.prototype.level = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_AbilitySpec.prototype, "_ability_id", {
        get: $util.oneOfGetter($oneOfFields = ["ability_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_AbilitySpec.prototype, "_level", {
        get: $util.oneOfGetter($oneOfFields = ["level"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new PB_AbilitySpec instance using the specified properties.
     * @function create
     * @memberof PB_AbilitySpec
     * @static
     * @param {PB_AbilitySpec.$Properties=} [properties] Properties to set
     * @returns {PB_AbilitySpec} PB_AbilitySpec instance
     * @type {{
     *   (properties: PB_AbilitySpec.$Shape): PB_AbilitySpec & PB_AbilitySpec.$Shape;
     *   (properties?: PB_AbilitySpec.$Properties): PB_AbilitySpec;
     * }}
     */
    PB_AbilitySpec.create = function(properties) {
        return new PB_AbilitySpec(properties);
    };

    /**
     * Encodes the specified PB_AbilitySpec message. Does not implicitly {@link PB_AbilitySpec.verify|verify} messages.
     * @function encode
     * @memberof PB_AbilitySpec
     * @static
     * @param {PB_AbilitySpec.$Properties} message PB_AbilitySpec message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    PB_AbilitySpec.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.ability_id != null && $Object.hasOwnProperty.call(message, "ability_id"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.ability_id);
        if (message.level != null && $Object.hasOwnProperty.call(message, "level"))
            writer.uint32(/* id 2, wireType 0 =*/16).int32(message.level);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a PB_AbilitySpec message from the specified reader or buffer.
     * @function decode
     * @memberof PB_AbilitySpec
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {PB_AbilitySpec & PB_AbilitySpec.$Shape} PB_AbilitySpec
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    PB_AbilitySpec.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.PB_AbilitySpec();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.ability_id = reader.int32();
                    message._ability_id = "ability_id";
                    continue;
                }
            case 2: {
                    if (wireType !== 0)
                        break;
                    message.level = reader.int32();
                    message._level = "level";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return PB_AbilitySpec;
})();

export const PB_BattleParticipant = $root.PB_BattleParticipant = (() => {

    /**
     * Properties of a PB_BattleParticipant.
     * @typedef {Object} PB_BattleParticipant.$Properties
     * @property {number|null} [obj_id] PB_BattleParticipant obj_id
     * @property {PE_ObjType|null} [obj_type] PB_BattleParticipant obj_type
     * @property {string|null} [name] PB_BattleParticipant name
     * @property {number|null} [level] PB_BattleParticipant level
     * @property {Array.<PB_AttrPair.$Properties>|null} [attrs] PB_BattleParticipant attrs
     * @property {Array.<PB_AbilitySpec.$Properties>|null} [abilities] PB_BattleParticipant abilities
     * @property {Array.<string>|null} [tags] PB_BattleParticipant tags
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a PB_BattleParticipant.
     * @exports IPB_BattleParticipant
     * @interface IPB_BattleParticipant
     * @augments PB_BattleParticipant.$Properties
     * @deprecated Use PB_BattleParticipant.$Properties instead.
     */

    /**
     * Shape of a PB_BattleParticipant.
     * @typedef {PB_BattleParticipant.$Properties} PB_BattleParticipant.$Shape
     */

    /**
     * Constructs a new PB_BattleParticipant.
     * @exports PB_BattleParticipant
     * @classdesc Represents a PB_BattleParticipant.
     * @constructor
     * @param {PB_BattleParticipant.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const PB_BattleParticipant = function (properties) {
        this.attrs = [];
        this.abilities = [];
        this.tags = [];
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * PB_BattleParticipant obj_id.
     * @member {number|null|undefined} obj_id
     * @memberof PB_BattleParticipant
     * @instance
     */
    PB_BattleParticipant.prototype.obj_id = null;

    /**
     * PB_BattleParticipant obj_type.
     * @member {PE_ObjType|null|undefined} obj_type
     * @memberof PB_BattleParticipant
     * @instance
     */
    PB_BattleParticipant.prototype.obj_type = null;

    /**
     * PB_BattleParticipant name.
     * @member {string|null|undefined} name
     * @memberof PB_BattleParticipant
     * @instance
     */
    PB_BattleParticipant.prototype.name = null;

    /**
     * PB_BattleParticipant level.
     * @member {number|null|undefined} level
     * @memberof PB_BattleParticipant
     * @instance
     */
    PB_BattleParticipant.prototype.level = null;

    /**
     * PB_BattleParticipant attrs.
     * @member {Array.<PB_AttrPair.$Properties>} attrs
     * @memberof PB_BattleParticipant
     * @instance
     */
    PB_BattleParticipant.prototype.attrs = $util.emptyArray;

    /**
     * PB_BattleParticipant abilities.
     * @member {Array.<PB_AbilitySpec.$Properties>} abilities
     * @memberof PB_BattleParticipant
     * @instance
     */
    PB_BattleParticipant.prototype.abilities = $util.emptyArray;

    /**
     * PB_BattleParticipant tags.
     * @member {Array.<string>} tags
     * @memberof PB_BattleParticipant
     * @instance
     */
    PB_BattleParticipant.prototype.tags = $util.emptyArray;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_BattleParticipant.prototype, "_obj_id", {
        get: $util.oneOfGetter($oneOfFields = ["obj_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_BattleParticipant.prototype, "_obj_type", {
        get: $util.oneOfGetter($oneOfFields = ["obj_type"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_BattleParticipant.prototype, "_name", {
        get: $util.oneOfGetter($oneOfFields = ["name"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_BattleParticipant.prototype, "_level", {
        get: $util.oneOfGetter($oneOfFields = ["level"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new PB_BattleParticipant instance using the specified properties.
     * @function create
     * @memberof PB_BattleParticipant
     * @static
     * @param {PB_BattleParticipant.$Properties=} [properties] Properties to set
     * @returns {PB_BattleParticipant} PB_BattleParticipant instance
     * @type {{
     *   (properties: PB_BattleParticipant.$Shape): PB_BattleParticipant & PB_BattleParticipant.$Shape;
     *   (properties?: PB_BattleParticipant.$Properties): PB_BattleParticipant;
     * }}
     */
    PB_BattleParticipant.create = function(properties) {
        return new PB_BattleParticipant(properties);
    };

    /**
     * Encodes the specified PB_BattleParticipant message. Does not implicitly {@link PB_BattleParticipant.verify|verify} messages.
     * @function encode
     * @memberof PB_BattleParticipant
     * @static
     * @param {PB_BattleParticipant.$Properties} message PB_BattleParticipant message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    PB_BattleParticipant.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.obj_id != null && $Object.hasOwnProperty.call(message, "obj_id"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.obj_id);
        if (message.obj_type != null && $Object.hasOwnProperty.call(message, "obj_type"))
            writer.uint32(/* id 2, wireType 0 =*/16).int32(message.obj_type);
        if (message.name != null && $Object.hasOwnProperty.call(message, "name"))
            writer.uint32(/* id 3, wireType 2 =*/26).string(message.name);
        if (message.level != null && $Object.hasOwnProperty.call(message, "level"))
            writer.uint32(/* id 4, wireType 0 =*/32).int32(message.level);
        if (message.attrs != null && message.attrs.length)
            for (let i = 0; i < message.attrs.length; ++i)
                $root.PB_AttrPair.encode(message.attrs[i], writer.uint32(/* id 5, wireType 2 =*/42).fork(), _depth + 1).ldelim();
        if (message.abilities != null && message.abilities.length)
            for (let i = 0; i < message.abilities.length; ++i)
                $root.PB_AbilitySpec.encode(message.abilities[i], writer.uint32(/* id 6, wireType 2 =*/50).fork(), _depth + 1).ldelim();
        if (message.tags != null && message.tags.length)
            for (let i = 0; i < message.tags.length; ++i)
                writer.uint32(/* id 7, wireType 2 =*/58).string(message.tags[i]);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a PB_BattleParticipant message from the specified reader or buffer.
     * @function decode
     * @memberof PB_BattleParticipant
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {PB_BattleParticipant & PB_BattleParticipant.$Shape} PB_BattleParticipant
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    PB_BattleParticipant.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.PB_BattleParticipant(), value;
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.obj_id = reader.int32();
                    message._obj_id = "obj_id";
                    continue;
                }
            case 2: {
                    if (wireType !== 0)
                        break;
                    message.obj_type = reader.int32();
                    message._obj_type = "obj_type";
                    continue;
                }
            case 3: {
                    if (wireType !== 2)
                        break;
                    message.name = reader.stringVerify();
                    message._name = "name";
                    continue;
                }
            case 4: {
                    if (wireType !== 0)
                        break;
                    message.level = reader.int32();
                    message._level = "level";
                    continue;
                }
            case 5: {
                    if (wireType !== 2)
                        break;
                    if (!(message.attrs && message.attrs.length))
                        message.attrs = [];
                    message.attrs.push($root.PB_AttrPair.decode(reader, reader.uint32(), $undefined, _depth + 1));
                    continue;
                }
            case 6: {
                    if (wireType !== 2)
                        break;
                    if (!(message.abilities && message.abilities.length))
                        message.abilities = [];
                    message.abilities.push($root.PB_AbilitySpec.decode(reader, reader.uint32(), $undefined, _depth + 1));
                    continue;
                }
            case 7: {
                    if (wireType !== 2)
                        break;
                    if (!(message.tags && message.tags.length))
                        message.tags = [];
                    message.tags.push(reader.stringVerify());
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return PB_BattleParticipant;
})();

export const PB_BattleTeam = $root.PB_BattleTeam = (() => {

    /**
     * Properties of a PB_BattleTeam.
     * @typedef {Object} PB_BattleTeam.$Properties
     * @property {number|null} [team_id] PB_BattleTeam team_id
     * @property {string|null} [team_name] PB_BattleTeam team_name
     * @property {PE_TeamSide|null} [side] PB_BattleTeam side
     * @property {Array.<PB_BattleParticipant.$Properties>|null} [members] PB_BattleTeam members
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a PB_BattleTeam.
     * @exports IPB_BattleTeam
     * @interface IPB_BattleTeam
     * @augments PB_BattleTeam.$Properties
     * @deprecated Use PB_BattleTeam.$Properties instead.
     */

    /**
     * Shape of a PB_BattleTeam.
     * @typedef {PB_BattleTeam.$Properties} PB_BattleTeam.$Shape
     */

    /**
     * Constructs a new PB_BattleTeam.
     * @exports PB_BattleTeam
     * @classdesc Represents a PB_BattleTeam.
     * @constructor
     * @param {PB_BattleTeam.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const PB_BattleTeam = function (properties) {
        this.members = [];
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * PB_BattleTeam team_id.
     * @member {number|null|undefined} team_id
     * @memberof PB_BattleTeam
     * @instance
     */
    PB_BattleTeam.prototype.team_id = null;

    /**
     * PB_BattleTeam team_name.
     * @member {string|null|undefined} team_name
     * @memberof PB_BattleTeam
     * @instance
     */
    PB_BattleTeam.prototype.team_name = null;

    /**
     * PB_BattleTeam side.
     * @member {PE_TeamSide|null|undefined} side
     * @memberof PB_BattleTeam
     * @instance
     */
    PB_BattleTeam.prototype.side = null;

    /**
     * PB_BattleTeam members.
     * @member {Array.<PB_BattleParticipant.$Properties>} members
     * @memberof PB_BattleTeam
     * @instance
     */
    PB_BattleTeam.prototype.members = $util.emptyArray;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_BattleTeam.prototype, "_team_id", {
        get: $util.oneOfGetter($oneOfFields = ["team_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_BattleTeam.prototype, "_team_name", {
        get: $util.oneOfGetter($oneOfFields = ["team_name"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_BattleTeam.prototype, "_side", {
        get: $util.oneOfGetter($oneOfFields = ["side"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new PB_BattleTeam instance using the specified properties.
     * @function create
     * @memberof PB_BattleTeam
     * @static
     * @param {PB_BattleTeam.$Properties=} [properties] Properties to set
     * @returns {PB_BattleTeam} PB_BattleTeam instance
     * @type {{
     *   (properties: PB_BattleTeam.$Shape): PB_BattleTeam & PB_BattleTeam.$Shape;
     *   (properties?: PB_BattleTeam.$Properties): PB_BattleTeam;
     * }}
     */
    PB_BattleTeam.create = function(properties) {
        return new PB_BattleTeam(properties);
    };

    /**
     * Encodes the specified PB_BattleTeam message. Does not implicitly {@link PB_BattleTeam.verify|verify} messages.
     * @function encode
     * @memberof PB_BattleTeam
     * @static
     * @param {PB_BattleTeam.$Properties} message PB_BattleTeam message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    PB_BattleTeam.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.team_id != null && $Object.hasOwnProperty.call(message, "team_id"))
            writer.uint32(/* id 1, wireType 0 =*/8).int64(message.team_id);
        if (message.team_name != null && $Object.hasOwnProperty.call(message, "team_name"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.team_name);
        if (message.side != null && $Object.hasOwnProperty.call(message, "side"))
            writer.uint32(/* id 3, wireType 0 =*/24).int32(message.side);
        if (message.members != null && message.members.length)
            for (let i = 0; i < message.members.length; ++i)
                $root.PB_BattleParticipant.encode(message.members[i], writer.uint32(/* id 4, wireType 2 =*/34).fork(), _depth + 1).ldelim();
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a PB_BattleTeam message from the specified reader or buffer.
     * @function decode
     * @memberof PB_BattleTeam
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {PB_BattleTeam & PB_BattleTeam.$Shape} PB_BattleTeam
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    PB_BattleTeam.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.PB_BattleTeam(), value;
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.team_id = reader.int64();
                    message._team_id = "team_id";
                    continue;
                }
            case 2: {
                    if (wireType !== 2)
                        break;
                    message.team_name = reader.stringVerify();
                    message._team_name = "team_name";
                    continue;
                }
            case 3: {
                    if (wireType !== 0)
                        break;
                    message.side = reader.int32();
                    message._side = "side";
                    continue;
                }
            case 4: {
                    if (wireType !== 2)
                        break;
                    if (!(message.members && message.members.length))
                        message.members = [];
                    message.members.push($root.PB_BattleParticipant.decode(reader, reader.uint32(), $undefined, _depth + 1));
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return PB_BattleTeam;
})();

export const PB_BattleRules = $root.PB_BattleRules = (() => {

    /**
     * Properties of a PB_BattleRules.
     * @typedef {Object} PB_BattleRules.$Properties
     * @property {PE_VictoryCondition|null} [victory_condition] PB_BattleRules victory_condition
     * @property {number|null} [max_turns] PB_BattleRules max_turns
     * @property {number|null} [max_duration_sec] PB_BattleRules max_duration_sec
     * @property {boolean|null} [allow_flee] PB_BattleRules allow_flee
     * @property {number|null} [score_limit] PB_BattleRules score_limit
     * @property {number|null} [target_member_id] PB_BattleRules target_member_id
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a PB_BattleRules.
     * @exports IPB_BattleRules
     * @interface IPB_BattleRules
     * @augments PB_BattleRules.$Properties
     * @deprecated Use PB_BattleRules.$Properties instead.
     */

    /**
     * Shape of a PB_BattleRules.
     * @typedef {PB_BattleRules.$Properties} PB_BattleRules.$Shape
     */

    /**
     * Constructs a new PB_BattleRules.
     * @exports PB_BattleRules
     * @classdesc Represents a PB_BattleRules.
     * @constructor
     * @param {PB_BattleRules.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const PB_BattleRules = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * PB_BattleRules victory_condition.
     * @member {PE_VictoryCondition|null|undefined} victory_condition
     * @memberof PB_BattleRules
     * @instance
     */
    PB_BattleRules.prototype.victory_condition = null;

    /**
     * PB_BattleRules max_turns.
     * @member {number|null|undefined} max_turns
     * @memberof PB_BattleRules
     * @instance
     */
    PB_BattleRules.prototype.max_turns = null;

    /**
     * PB_BattleRules max_duration_sec.
     * @member {number|null|undefined} max_duration_sec
     * @memberof PB_BattleRules
     * @instance
     */
    PB_BattleRules.prototype.max_duration_sec = null;

    /**
     * PB_BattleRules allow_flee.
     * @member {boolean|null|undefined} allow_flee
     * @memberof PB_BattleRules
     * @instance
     */
    PB_BattleRules.prototype.allow_flee = null;

    /**
     * PB_BattleRules score_limit.
     * @member {number|null|undefined} score_limit
     * @memberof PB_BattleRules
     * @instance
     */
    PB_BattleRules.prototype.score_limit = null;

    /**
     * PB_BattleRules target_member_id.
     * @member {number|null|undefined} target_member_id
     * @memberof PB_BattleRules
     * @instance
     */
    PB_BattleRules.prototype.target_member_id = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_BattleRules.prototype, "_victory_condition", {
        get: $util.oneOfGetter($oneOfFields = ["victory_condition"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_BattleRules.prototype, "_max_turns", {
        get: $util.oneOfGetter($oneOfFields = ["max_turns"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_BattleRules.prototype, "_max_duration_sec", {
        get: $util.oneOfGetter($oneOfFields = ["max_duration_sec"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_BattleRules.prototype, "_allow_flee", {
        get: $util.oneOfGetter($oneOfFields = ["allow_flee"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_BattleRules.prototype, "_score_limit", {
        get: $util.oneOfGetter($oneOfFields = ["score_limit"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_BattleRules.prototype, "_target_member_id", {
        get: $util.oneOfGetter($oneOfFields = ["target_member_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new PB_BattleRules instance using the specified properties.
     * @function create
     * @memberof PB_BattleRules
     * @static
     * @param {PB_BattleRules.$Properties=} [properties] Properties to set
     * @returns {PB_BattleRules} PB_BattleRules instance
     * @type {{
     *   (properties: PB_BattleRules.$Shape): PB_BattleRules & PB_BattleRules.$Shape;
     *   (properties?: PB_BattleRules.$Properties): PB_BattleRules;
     * }}
     */
    PB_BattleRules.create = function(properties) {
        return new PB_BattleRules(properties);
    };

    /**
     * Encodes the specified PB_BattleRules message. Does not implicitly {@link PB_BattleRules.verify|verify} messages.
     * @function encode
     * @memberof PB_BattleRules
     * @static
     * @param {PB_BattleRules.$Properties} message PB_BattleRules message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    PB_BattleRules.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.victory_condition != null && $Object.hasOwnProperty.call(message, "victory_condition"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.victory_condition);
        if (message.max_turns != null && $Object.hasOwnProperty.call(message, "max_turns"))
            writer.uint32(/* id 2, wireType 0 =*/16).int32(message.max_turns);
        if (message.max_duration_sec != null && $Object.hasOwnProperty.call(message, "max_duration_sec"))
            writer.uint32(/* id 3, wireType 0 =*/24).int32(message.max_duration_sec);
        if (message.allow_flee != null && $Object.hasOwnProperty.call(message, "allow_flee"))
            writer.uint32(/* id 4, wireType 0 =*/32).bool(message.allow_flee);
        if (message.score_limit != null && $Object.hasOwnProperty.call(message, "score_limit"))
            writer.uint32(/* id 5, wireType 0 =*/40).int32(message.score_limit);
        if (message.target_member_id != null && $Object.hasOwnProperty.call(message, "target_member_id"))
            writer.uint32(/* id 6, wireType 0 =*/48).int32(message.target_member_id);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a PB_BattleRules message from the specified reader or buffer.
     * @function decode
     * @memberof PB_BattleRules
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {PB_BattleRules & PB_BattleRules.$Shape} PB_BattleRules
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    PB_BattleRules.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.PB_BattleRules(), value;
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.victory_condition = reader.int32();
                    message._victory_condition = "victory_condition";
                    continue;
                }
            case 2: {
                    if (wireType !== 0)
                        break;
                    message.max_turns = reader.int32();
                    message._max_turns = "max_turns";
                    continue;
                }
            case 3: {
                    if (wireType !== 0)
                        break;
                    message.max_duration_sec = reader.int32();
                    message._max_duration_sec = "max_duration_sec";
                    continue;
                }
            case 4: {
                    if (wireType !== 0)
                        break;
                    message.allow_flee = reader.bool();
                    message._allow_flee = "allow_flee";
                    continue;
                }
            case 5: {
                    if (wireType !== 0)
                        break;
                    message.score_limit = reader.int32();
                    message._score_limit = "score_limit";
                    continue;
                }
            case 6: {
                    if (wireType !== 0)
                        break;
                    message.target_member_id = reader.int32();
                    message._target_member_id = "target_member_id";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return PB_BattleRules;
})();

export const PB_BattleReq = $root.PB_BattleReq = (() => {

    /**
     * Properties of a PB_BattleReq.
     * @typedef {Object} PB_BattleReq.$Properties
     * @property {number|null} [battle_id] PB_BattleReq battle_id
     * @property {PE_BattleMode|null} [mode] PB_BattleReq mode
     * @property {number|null} [battle_type] PB_BattleReq battle_type
     * @property {number|null} [target_id] PB_BattleReq target_id
     * @property {number|null} [random_seed] PB_BattleReq random_seed
     * @property {PB_BattleRules.$Properties|null} [rules] PB_BattleReq rules
     * @property {Array.<PB_BattleTeam.$Properties>|null} [teams] PB_BattleReq teams
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a PB_BattleReq.
     * @exports IPB_BattleReq
     * @interface IPB_BattleReq
     * @augments PB_BattleReq.$Properties
     * @deprecated Use PB_BattleReq.$Properties instead.
     */

    /**
     * Shape of a PB_BattleReq.
     * @typedef {PB_BattleReq.$Properties} PB_BattleReq.$Shape
     */

    /**
     * Constructs a new PB_BattleReq.
     * @exports PB_BattleReq
     * @classdesc Represents a PB_BattleReq.
     * @constructor
     * @param {PB_BattleReq.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const PB_BattleReq = function (properties) {
        this.teams = [];
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * PB_BattleReq battle_id.
     * @member {number|null|undefined} battle_id
     * @memberof PB_BattleReq
     * @instance
     */
    PB_BattleReq.prototype.battle_id = null;

    /**
     * PB_BattleReq mode.
     * @member {PE_BattleMode|null|undefined} mode
     * @memberof PB_BattleReq
     * @instance
     */
    PB_BattleReq.prototype.mode = null;

    /**
     * PB_BattleReq battle_type.
     * @member {number|null|undefined} battle_type
     * @memberof PB_BattleReq
     * @instance
     */
    PB_BattleReq.prototype.battle_type = null;

    /**
     * PB_BattleReq target_id.
     * @member {number|null|undefined} target_id
     * @memberof PB_BattleReq
     * @instance
     */
    PB_BattleReq.prototype.target_id = null;

    /**
     * PB_BattleReq random_seed.
     * @member {number|null|undefined} random_seed
     * @memberof PB_BattleReq
     * @instance
     */
    PB_BattleReq.prototype.random_seed = null;

    /**
     * PB_BattleReq rules.
     * @member {PB_BattleRules.$Properties|null|undefined} rules
     * @memberof PB_BattleReq
     * @instance
     */
    PB_BattleReq.prototype.rules = null;

    /**
     * PB_BattleReq teams.
     * @member {Array.<PB_BattleTeam.$Properties>} teams
     * @memberof PB_BattleReq
     * @instance
     */
    PB_BattleReq.prototype.teams = $util.emptyArray;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_BattleReq.prototype, "_battle_id", {
        get: $util.oneOfGetter($oneOfFields = ["battle_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_BattleReq.prototype, "_mode", {
        get: $util.oneOfGetter($oneOfFields = ["mode"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_BattleReq.prototype, "_battle_type", {
        get: $util.oneOfGetter($oneOfFields = ["battle_type"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_BattleReq.prototype, "_target_id", {
        get: $util.oneOfGetter($oneOfFields = ["target_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_BattleReq.prototype, "_random_seed", {
        get: $util.oneOfGetter($oneOfFields = ["random_seed"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_BattleReq.prototype, "_rules", {
        get: $util.oneOfGetter($oneOfFields = ["rules"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new PB_BattleReq instance using the specified properties.
     * @function create
     * @memberof PB_BattleReq
     * @static
     * @param {PB_BattleReq.$Properties=} [properties] Properties to set
     * @returns {PB_BattleReq} PB_BattleReq instance
     * @type {{
     *   (properties: PB_BattleReq.$Shape): PB_BattleReq & PB_BattleReq.$Shape;
     *   (properties?: PB_BattleReq.$Properties): PB_BattleReq;
     * }}
     */
    PB_BattleReq.create = function(properties) {
        return new PB_BattleReq(properties);
    };

    /**
     * Encodes the specified PB_BattleReq message. Does not implicitly {@link PB_BattleReq.verify|verify} messages.
     * @function encode
     * @memberof PB_BattleReq
     * @static
     * @param {PB_BattleReq.$Properties} message PB_BattleReq message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    PB_BattleReq.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.battle_id != null && $Object.hasOwnProperty.call(message, "battle_id"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.battle_id);
        if (message.mode != null && $Object.hasOwnProperty.call(message, "mode"))
            writer.uint32(/* id 2, wireType 0 =*/16).int32(message.mode);
        if (message.battle_type != null && $Object.hasOwnProperty.call(message, "battle_type"))
            writer.uint32(/* id 3, wireType 0 =*/24).int32(message.battle_type);
        if (message.target_id != null && $Object.hasOwnProperty.call(message, "target_id"))
            writer.uint32(/* id 4, wireType 0 =*/32).int64(message.target_id);
        if (message.random_seed != null && $Object.hasOwnProperty.call(message, "random_seed"))
            writer.uint32(/* id 5, wireType 0 =*/40).int32(message.random_seed);
        if (message.rules != null && $Object.hasOwnProperty.call(message, "rules"))
            $root.PB_BattleRules.encode(message.rules, writer.uint32(/* id 6, wireType 2 =*/50).fork(), _depth + 1).ldelim();
        if (message.teams != null && message.teams.length)
            for (let i = 0; i < message.teams.length; ++i)
                $root.PB_BattleTeam.encode(message.teams[i], writer.uint32(/* id 7, wireType 2 =*/58).fork(), _depth + 1).ldelim();
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a PB_BattleReq message from the specified reader or buffer.
     * @function decode
     * @memberof PB_BattleReq
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {PB_BattleReq & PB_BattleReq.$Shape} PB_BattleReq
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    PB_BattleReq.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.PB_BattleReq(), value;
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.battle_id = reader.int32();
                    message._battle_id = "battle_id";
                    continue;
                }
            case 2: {
                    if (wireType !== 0)
                        break;
                    message.mode = reader.int32();
                    message._mode = "mode";
                    continue;
                }
            case 3: {
                    if (wireType !== 0)
                        break;
                    message.battle_type = reader.int32();
                    message._battle_type = "battle_type";
                    continue;
                }
            case 4: {
                    if (wireType !== 0)
                        break;
                    message.target_id = reader.int64();
                    message._target_id = "target_id";
                    continue;
                }
            case 5: {
                    if (wireType !== 0)
                        break;
                    message.random_seed = reader.int32();
                    message._random_seed = "random_seed";
                    continue;
                }
            case 6: {
                    if (wireType !== 2)
                        break;
                    message.rules = $root.PB_BattleRules.decode(reader, reader.uint32(), $undefined, _depth + 1, message.rules);
                    message._rules = "rules";
                    continue;
                }
            case 7: {
                    if (wireType !== 2)
                        break;
                    if (!(message.teams && message.teams.length))
                        message.teams = [];
                    message.teams.push($root.PB_BattleTeam.decode(reader, reader.uint32(), $undefined, _depth + 1));
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return PB_BattleReq;
})();

export const PB_BattleEntityState = $root.PB_BattleEntityState = (() => {

    /**
     * Properties of a PB_BattleEntityState.
     * @typedef {Object} PB_BattleEntityState.$Properties
     * @property {number|null} [pid] PB_BattleEntityState pid
     * @property {number|null} [obj_id] PB_BattleEntityState obj_id
     * @property {PE_ObjType|null} [obj_type] PB_BattleEntityState obj_type
     * @property {string|null} [name] PB_BattleEntityState name
     * @property {number|null} [level] PB_BattleEntityState level
     * @property {number|null} [team_id] PB_BattleEntityState team_id
     * @property {boolean|null} [alive] PB_BattleEntityState alive
     * @property {Array.<PB_AttrPair.$Properties>|null} [attrs] PB_BattleEntityState attrs
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a PB_BattleEntityState.
     * @exports IPB_BattleEntityState
     * @interface IPB_BattleEntityState
     * @augments PB_BattleEntityState.$Properties
     * @deprecated Use PB_BattleEntityState.$Properties instead.
     */

    /**
     * Shape of a PB_BattleEntityState.
     * @typedef {PB_BattleEntityState.$Properties} PB_BattleEntityState.$Shape
     */

    /**
     * Constructs a new PB_BattleEntityState.
     * @exports PB_BattleEntityState
     * @classdesc Represents a PB_BattleEntityState.
     * @constructor
     * @param {PB_BattleEntityState.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const PB_BattleEntityState = function (properties) {
        this.attrs = [];
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * PB_BattleEntityState pid.
     * @member {number|null|undefined} pid
     * @memberof PB_BattleEntityState
     * @instance
     */
    PB_BattleEntityState.prototype.pid = null;

    /**
     * PB_BattleEntityState obj_id.
     * @member {number|null|undefined} obj_id
     * @memberof PB_BattleEntityState
     * @instance
     */
    PB_BattleEntityState.prototype.obj_id = null;

    /**
     * PB_BattleEntityState obj_type.
     * @member {PE_ObjType|null|undefined} obj_type
     * @memberof PB_BattleEntityState
     * @instance
     */
    PB_BattleEntityState.prototype.obj_type = null;

    /**
     * PB_BattleEntityState name.
     * @member {string|null|undefined} name
     * @memberof PB_BattleEntityState
     * @instance
     */
    PB_BattleEntityState.prototype.name = null;

    /**
     * PB_BattleEntityState level.
     * @member {number|null|undefined} level
     * @memberof PB_BattleEntityState
     * @instance
     */
    PB_BattleEntityState.prototype.level = null;

    /**
     * PB_BattleEntityState team_id.
     * @member {number|null|undefined} team_id
     * @memberof PB_BattleEntityState
     * @instance
     */
    PB_BattleEntityState.prototype.team_id = null;

    /**
     * PB_BattleEntityState alive.
     * @member {boolean|null|undefined} alive
     * @memberof PB_BattleEntityState
     * @instance
     */
    PB_BattleEntityState.prototype.alive = null;

    /**
     * PB_BattleEntityState attrs.
     * @member {Array.<PB_AttrPair.$Properties>} attrs
     * @memberof PB_BattleEntityState
     * @instance
     */
    PB_BattleEntityState.prototype.attrs = $util.emptyArray;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_BattleEntityState.prototype, "_pid", {
        get: $util.oneOfGetter($oneOfFields = ["pid"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_BattleEntityState.prototype, "_obj_id", {
        get: $util.oneOfGetter($oneOfFields = ["obj_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_BattleEntityState.prototype, "_obj_type", {
        get: $util.oneOfGetter($oneOfFields = ["obj_type"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_BattleEntityState.prototype, "_name", {
        get: $util.oneOfGetter($oneOfFields = ["name"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_BattleEntityState.prototype, "_level", {
        get: $util.oneOfGetter($oneOfFields = ["level"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_BattleEntityState.prototype, "_team_id", {
        get: $util.oneOfGetter($oneOfFields = ["team_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_BattleEntityState.prototype, "_alive", {
        get: $util.oneOfGetter($oneOfFields = ["alive"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new PB_BattleEntityState instance using the specified properties.
     * @function create
     * @memberof PB_BattleEntityState
     * @static
     * @param {PB_BattleEntityState.$Properties=} [properties] Properties to set
     * @returns {PB_BattleEntityState} PB_BattleEntityState instance
     * @type {{
     *   (properties: PB_BattleEntityState.$Shape): PB_BattleEntityState & PB_BattleEntityState.$Shape;
     *   (properties?: PB_BattleEntityState.$Properties): PB_BattleEntityState;
     * }}
     */
    PB_BattleEntityState.create = function(properties) {
        return new PB_BattleEntityState(properties);
    };

    /**
     * Encodes the specified PB_BattleEntityState message. Does not implicitly {@link PB_BattleEntityState.verify|verify} messages.
     * @function encode
     * @memberof PB_BattleEntityState
     * @static
     * @param {PB_BattleEntityState.$Properties} message PB_BattleEntityState message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    PB_BattleEntityState.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.pid != null && $Object.hasOwnProperty.call(message, "pid"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.pid);
        if (message.obj_id != null && $Object.hasOwnProperty.call(message, "obj_id"))
            writer.uint32(/* id 2, wireType 0 =*/16).int32(message.obj_id);
        if (message.obj_type != null && $Object.hasOwnProperty.call(message, "obj_type"))
            writer.uint32(/* id 3, wireType 0 =*/24).int32(message.obj_type);
        if (message.name != null && $Object.hasOwnProperty.call(message, "name"))
            writer.uint32(/* id 4, wireType 2 =*/34).string(message.name);
        if (message.level != null && $Object.hasOwnProperty.call(message, "level"))
            writer.uint32(/* id 5, wireType 0 =*/40).int32(message.level);
        if (message.team_id != null && $Object.hasOwnProperty.call(message, "team_id"))
            writer.uint32(/* id 6, wireType 0 =*/48).int64(message.team_id);
        if (message.alive != null && $Object.hasOwnProperty.call(message, "alive"))
            writer.uint32(/* id 7, wireType 0 =*/56).bool(message.alive);
        if (message.attrs != null && message.attrs.length)
            for (let i = 0; i < message.attrs.length; ++i)
                $root.PB_AttrPair.encode(message.attrs[i], writer.uint32(/* id 8, wireType 2 =*/66).fork(), _depth + 1).ldelim();
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a PB_BattleEntityState message from the specified reader or buffer.
     * @function decode
     * @memberof PB_BattleEntityState
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {PB_BattleEntityState & PB_BattleEntityState.$Shape} PB_BattleEntityState
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    PB_BattleEntityState.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.PB_BattleEntityState(), value;
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.pid = reader.int32();
                    message._pid = "pid";
                    continue;
                }
            case 2: {
                    if (wireType !== 0)
                        break;
                    message.obj_id = reader.int32();
                    message._obj_id = "obj_id";
                    continue;
                }
            case 3: {
                    if (wireType !== 0)
                        break;
                    message.obj_type = reader.int32();
                    message._obj_type = "obj_type";
                    continue;
                }
            case 4: {
                    if (wireType !== 2)
                        break;
                    message.name = reader.stringVerify();
                    message._name = "name";
                    continue;
                }
            case 5: {
                    if (wireType !== 0)
                        break;
                    message.level = reader.int32();
                    message._level = "level";
                    continue;
                }
            case 6: {
                    if (wireType !== 0)
                        break;
                    message.team_id = reader.int64();
                    message._team_id = "team_id";
                    continue;
                }
            case 7: {
                    if (wireType !== 0)
                        break;
                    message.alive = reader.bool();
                    message._alive = "alive";
                    continue;
                }
            case 8: {
                    if (wireType !== 2)
                        break;
                    if (!(message.attrs && message.attrs.length))
                        message.attrs = [];
                    message.attrs.push($root.PB_AttrPair.decode(reader, reader.uint32(), $undefined, _depth + 1));
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return PB_BattleEntityState;
})();

export const PB_BattleResult = $root.PB_BattleResult = (() => {

    /**
     * Properties of a PB_BattleResult.
     * @typedef {Object} PB_BattleResult.$Properties
     * @property {number|null} [battle_id] PB_BattleResult battle_id
     * @property {PE_BattleResultType|null} [result_type] PB_BattleResult result_type
     * @property {number|null} [winner_team_id] PB_BattleResult winner_team_id
     * @property {number|null} [total_turns] PB_BattleResult total_turns
     * @property {number|null} [duration_ms] PB_BattleResult duration_ms
     * @property {string|null} [replay_text] PB_BattleResult replay_text
     * @property {string|null} [report_key] PB_BattleResult report_key
     * @property {Array.<PB_BattleEntityState.$Properties>|null} [final_states] PB_BattleResult final_states
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a PB_BattleResult.
     * @exports IPB_BattleResult
     * @interface IPB_BattleResult
     * @augments PB_BattleResult.$Properties
     * @deprecated Use PB_BattleResult.$Properties instead.
     */

    /**
     * Shape of a PB_BattleResult.
     * @typedef {PB_BattleResult.$Properties} PB_BattleResult.$Shape
     */

    /**
     * Constructs a new PB_BattleResult.
     * @exports PB_BattleResult
     * @classdesc Represents a PB_BattleResult.
     * @constructor
     * @param {PB_BattleResult.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const PB_BattleResult = function (properties) {
        this.final_states = [];
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * PB_BattleResult battle_id.
     * @member {number|null|undefined} battle_id
     * @memberof PB_BattleResult
     * @instance
     */
    PB_BattleResult.prototype.battle_id = null;

    /**
     * PB_BattleResult result_type.
     * @member {PE_BattleResultType|null|undefined} result_type
     * @memberof PB_BattleResult
     * @instance
     */
    PB_BattleResult.prototype.result_type = null;

    /**
     * PB_BattleResult winner_team_id.
     * @member {number|null|undefined} winner_team_id
     * @memberof PB_BattleResult
     * @instance
     */
    PB_BattleResult.prototype.winner_team_id = null;

    /**
     * PB_BattleResult total_turns.
     * @member {number|null|undefined} total_turns
     * @memberof PB_BattleResult
     * @instance
     */
    PB_BattleResult.prototype.total_turns = null;

    /**
     * PB_BattleResult duration_ms.
     * @member {number|null|undefined} duration_ms
     * @memberof PB_BattleResult
     * @instance
     */
    PB_BattleResult.prototype.duration_ms = null;

    /**
     * PB_BattleResult replay_text.
     * @member {string|null|undefined} replay_text
     * @memberof PB_BattleResult
     * @instance
     */
    PB_BattleResult.prototype.replay_text = null;

    /**
     * PB_BattleResult report_key.
     * @member {string|null|undefined} report_key
     * @memberof PB_BattleResult
     * @instance
     */
    PB_BattleResult.prototype.report_key = null;

    /**
     * PB_BattleResult final_states.
     * @member {Array.<PB_BattleEntityState.$Properties>} final_states
     * @memberof PB_BattleResult
     * @instance
     */
    PB_BattleResult.prototype.final_states = $util.emptyArray;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_BattleResult.prototype, "_battle_id", {
        get: $util.oneOfGetter($oneOfFields = ["battle_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_BattleResult.prototype, "_result_type", {
        get: $util.oneOfGetter($oneOfFields = ["result_type"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_BattleResult.prototype, "_winner_team_id", {
        get: $util.oneOfGetter($oneOfFields = ["winner_team_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_BattleResult.prototype, "_total_turns", {
        get: $util.oneOfGetter($oneOfFields = ["total_turns"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_BattleResult.prototype, "_duration_ms", {
        get: $util.oneOfGetter($oneOfFields = ["duration_ms"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_BattleResult.prototype, "_replay_text", {
        get: $util.oneOfGetter($oneOfFields = ["replay_text"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_BattleResult.prototype, "_report_key", {
        get: $util.oneOfGetter($oneOfFields = ["report_key"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new PB_BattleResult instance using the specified properties.
     * @function create
     * @memberof PB_BattleResult
     * @static
     * @param {PB_BattleResult.$Properties=} [properties] Properties to set
     * @returns {PB_BattleResult} PB_BattleResult instance
     * @type {{
     *   (properties: PB_BattleResult.$Shape): PB_BattleResult & PB_BattleResult.$Shape;
     *   (properties?: PB_BattleResult.$Properties): PB_BattleResult;
     * }}
     */
    PB_BattleResult.create = function(properties) {
        return new PB_BattleResult(properties);
    };

    /**
     * Encodes the specified PB_BattleResult message. Does not implicitly {@link PB_BattleResult.verify|verify} messages.
     * @function encode
     * @memberof PB_BattleResult
     * @static
     * @param {PB_BattleResult.$Properties} message PB_BattleResult message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    PB_BattleResult.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.battle_id != null && $Object.hasOwnProperty.call(message, "battle_id"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.battle_id);
        if (message.result_type != null && $Object.hasOwnProperty.call(message, "result_type"))
            writer.uint32(/* id 2, wireType 0 =*/16).int32(message.result_type);
        if (message.winner_team_id != null && $Object.hasOwnProperty.call(message, "winner_team_id"))
            writer.uint32(/* id 3, wireType 0 =*/24).int64(message.winner_team_id);
        if (message.total_turns != null && $Object.hasOwnProperty.call(message, "total_turns"))
            writer.uint32(/* id 4, wireType 0 =*/32).int32(message.total_turns);
        if (message.duration_ms != null && $Object.hasOwnProperty.call(message, "duration_ms"))
            writer.uint32(/* id 5, wireType 0 =*/40).int32(message.duration_ms);
        if (message.replay_text != null && $Object.hasOwnProperty.call(message, "replay_text"))
            writer.uint32(/* id 6, wireType 2 =*/50).string(message.replay_text);
        if (message.report_key != null && $Object.hasOwnProperty.call(message, "report_key"))
            writer.uint32(/* id 7, wireType 2 =*/58).string(message.report_key);
        if (message.final_states != null && message.final_states.length)
            for (let i = 0; i < message.final_states.length; ++i)
                $root.PB_BattleEntityState.encode(message.final_states[i], writer.uint32(/* id 8, wireType 2 =*/66).fork(), _depth + 1).ldelim();
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a PB_BattleResult message from the specified reader or buffer.
     * @function decode
     * @memberof PB_BattleResult
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {PB_BattleResult & PB_BattleResult.$Shape} PB_BattleResult
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    PB_BattleResult.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.PB_BattleResult(), value;
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.battle_id = reader.int32();
                    message._battle_id = "battle_id";
                    continue;
                }
            case 2: {
                    if (wireType !== 0)
                        break;
                    message.result_type = reader.int32();
                    message._result_type = "result_type";
                    continue;
                }
            case 3: {
                    if (wireType !== 0)
                        break;
                    message.winner_team_id = reader.int64();
                    message._winner_team_id = "winner_team_id";
                    continue;
                }
            case 4: {
                    if (wireType !== 0)
                        break;
                    message.total_turns = reader.int32();
                    message._total_turns = "total_turns";
                    continue;
                }
            case 5: {
                    if (wireType !== 0)
                        break;
                    message.duration_ms = reader.int32();
                    message._duration_ms = "duration_ms";
                    continue;
                }
            case 6: {
                    if (wireType !== 2)
                        break;
                    message.replay_text = reader.stringVerify();
                    message._replay_text = "replay_text";
                    continue;
                }
            case 7: {
                    if (wireType !== 2)
                        break;
                    message.report_key = reader.stringVerify();
                    message._report_key = "report_key";
                    continue;
                }
            case 8: {
                    if (wireType !== 2)
                        break;
                    if (!(message.final_states && message.final_states.length))
                        message.final_states = [];
                    message.final_states.push($root.PB_BattleEntityState.decode(reader, reader.uint32(), $undefined, _depth + 1));
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return PB_BattleResult;
})();

export const PB_BattleMatchResult = $root.PB_BattleMatchResult = (() => {

    /**
     * Properties of a PB_BattleMatchResult.
     * @typedef {Object} PB_BattleMatchResult.$Properties
     * @property {number|null} [match_index] PB_BattleMatchResult match_index
     * @property {PE_BattleResultType|null} [result_type] PB_BattleMatchResult result_type
     * @property {number|null} [battle_type] PB_BattleMatchResult battle_type
     * @property {string|null} [report_key] PB_BattleMatchResult report_key
     * @property {string|null} [replay_text] PB_BattleMatchResult replay_text
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a PB_BattleMatchResult.
     * @exports IPB_BattleMatchResult
     * @interface IPB_BattleMatchResult
     * @augments PB_BattleMatchResult.$Properties
     * @deprecated Use PB_BattleMatchResult.$Properties instead.
     */

    /**
     * Shape of a PB_BattleMatchResult.
     * @typedef {PB_BattleMatchResult.$Properties} PB_BattleMatchResult.$Shape
     */

    /**
     * Constructs a new PB_BattleMatchResult.
     * @exports PB_BattleMatchResult
     * @classdesc Represents a PB_BattleMatchResult.
     * @constructor
     * @param {PB_BattleMatchResult.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const PB_BattleMatchResult = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * PB_BattleMatchResult match_index.
     * @member {number|null|undefined} match_index
     * @memberof PB_BattleMatchResult
     * @instance
     */
    PB_BattleMatchResult.prototype.match_index = null;

    /**
     * PB_BattleMatchResult result_type.
     * @member {PE_BattleResultType|null|undefined} result_type
     * @memberof PB_BattleMatchResult
     * @instance
     */
    PB_BattleMatchResult.prototype.result_type = null;

    /**
     * PB_BattleMatchResult battle_type.
     * @member {number|null|undefined} battle_type
     * @memberof PB_BattleMatchResult
     * @instance
     */
    PB_BattleMatchResult.prototype.battle_type = null;

    /**
     * PB_BattleMatchResult report_key.
     * @member {string|null|undefined} report_key
     * @memberof PB_BattleMatchResult
     * @instance
     */
    PB_BattleMatchResult.prototype.report_key = null;

    /**
     * PB_BattleMatchResult replay_text.
     * @member {string|null|undefined} replay_text
     * @memberof PB_BattleMatchResult
     * @instance
     */
    PB_BattleMatchResult.prototype.replay_text = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_BattleMatchResult.prototype, "_match_index", {
        get: $util.oneOfGetter($oneOfFields = ["match_index"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_BattleMatchResult.prototype, "_result_type", {
        get: $util.oneOfGetter($oneOfFields = ["result_type"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_BattleMatchResult.prototype, "_battle_type", {
        get: $util.oneOfGetter($oneOfFields = ["battle_type"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_BattleMatchResult.prototype, "_report_key", {
        get: $util.oneOfGetter($oneOfFields = ["report_key"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_BattleMatchResult.prototype, "_replay_text", {
        get: $util.oneOfGetter($oneOfFields = ["replay_text"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new PB_BattleMatchResult instance using the specified properties.
     * @function create
     * @memberof PB_BattleMatchResult
     * @static
     * @param {PB_BattleMatchResult.$Properties=} [properties] Properties to set
     * @returns {PB_BattleMatchResult} PB_BattleMatchResult instance
     * @type {{
     *   (properties: PB_BattleMatchResult.$Shape): PB_BattleMatchResult & PB_BattleMatchResult.$Shape;
     *   (properties?: PB_BattleMatchResult.$Properties): PB_BattleMatchResult;
     * }}
     */
    PB_BattleMatchResult.create = function(properties) {
        return new PB_BattleMatchResult(properties);
    };

    /**
     * Encodes the specified PB_BattleMatchResult message. Does not implicitly {@link PB_BattleMatchResult.verify|verify} messages.
     * @function encode
     * @memberof PB_BattleMatchResult
     * @static
     * @param {PB_BattleMatchResult.$Properties} message PB_BattleMatchResult message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    PB_BattleMatchResult.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.match_index != null && $Object.hasOwnProperty.call(message, "match_index"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.match_index);
        if (message.result_type != null && $Object.hasOwnProperty.call(message, "result_type"))
            writer.uint32(/* id 2, wireType 0 =*/16).int32(message.result_type);
        if (message.battle_type != null && $Object.hasOwnProperty.call(message, "battle_type"))
            writer.uint32(/* id 3, wireType 0 =*/24).int32(message.battle_type);
        if (message.report_key != null && $Object.hasOwnProperty.call(message, "report_key"))
            writer.uint32(/* id 4, wireType 2 =*/34).string(message.report_key);
        if (message.replay_text != null && $Object.hasOwnProperty.call(message, "replay_text"))
            writer.uint32(/* id 5, wireType 2 =*/42).string(message.replay_text);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a PB_BattleMatchResult message from the specified reader or buffer.
     * @function decode
     * @memberof PB_BattleMatchResult
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {PB_BattleMatchResult & PB_BattleMatchResult.$Shape} PB_BattleMatchResult
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    PB_BattleMatchResult.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.PB_BattleMatchResult(), value;
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.match_index = reader.int32();
                    message._match_index = "match_index";
                    continue;
                }
            case 2: {
                    if (wireType !== 0)
                        break;
                    message.result_type = reader.int32();
                    message._result_type = "result_type";
                    continue;
                }
            case 3: {
                    if (wireType !== 0)
                        break;
                    message.battle_type = reader.int32();
                    message._battle_type = "battle_type";
                    continue;
                }
            case 4: {
                    if (wireType !== 2)
                        break;
                    message.report_key = reader.stringVerify();
                    message._report_key = "report_key";
                    continue;
                }
            case 5: {
                    if (wireType !== 2)
                        break;
                    message.replay_text = reader.stringVerify();
                    message._replay_text = "replay_text";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return PB_BattleMatchResult;
})();

export const PB_BattleExecuteReq = $root.PB_BattleExecuteReq = (() => {

    /**
     * Properties of a PB_BattleExecuteReq.
     * @typedef {Object} PB_BattleExecuteReq.$Properties
     * @property {PB_BattleReq.$Properties|null} [battle_req] PB_BattleExecuteReq battle_req
     * @property {string|null} [report_key] PB_BattleExecuteReq report_key
     * @property {number|null} [uid] PB_BattleExecuteReq uid
     * @property {number|null} [match_index] PB_BattleExecuteReq match_index
     * @property {number|null} [total_matches] PB_BattleExecuteReq total_matches
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a PB_BattleExecuteReq.
     * @exports IPB_BattleExecuteReq
     * @interface IPB_BattleExecuteReq
     * @augments PB_BattleExecuteReq.$Properties
     * @deprecated Use PB_BattleExecuteReq.$Properties instead.
     */

    /**
     * Shape of a PB_BattleExecuteReq.
     * @typedef {PB_BattleExecuteReq.$Properties} PB_BattleExecuteReq.$Shape
     */

    /**
     * Constructs a new PB_BattleExecuteReq.
     * @exports PB_BattleExecuteReq
     * @classdesc Represents a PB_BattleExecuteReq.
     * @constructor
     * @param {PB_BattleExecuteReq.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const PB_BattleExecuteReq = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * PB_BattleExecuteReq battle_req.
     * @member {PB_BattleReq.$Properties|null|undefined} battle_req
     * @memberof PB_BattleExecuteReq
     * @instance
     */
    PB_BattleExecuteReq.prototype.battle_req = null;

    /**
     * PB_BattleExecuteReq report_key.
     * @member {string|null|undefined} report_key
     * @memberof PB_BattleExecuteReq
     * @instance
     */
    PB_BattleExecuteReq.prototype.report_key = null;

    /**
     * PB_BattleExecuteReq uid.
     * @member {number|null|undefined} uid
     * @memberof PB_BattleExecuteReq
     * @instance
     */
    PB_BattleExecuteReq.prototype.uid = null;

    /**
     * PB_BattleExecuteReq match_index.
     * @member {number|null|undefined} match_index
     * @memberof PB_BattleExecuteReq
     * @instance
     */
    PB_BattleExecuteReq.prototype.match_index = null;

    /**
     * PB_BattleExecuteReq total_matches.
     * @member {number|null|undefined} total_matches
     * @memberof PB_BattleExecuteReq
     * @instance
     */
    PB_BattleExecuteReq.prototype.total_matches = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_BattleExecuteReq.prototype, "_battle_req", {
        get: $util.oneOfGetter($oneOfFields = ["battle_req"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_BattleExecuteReq.prototype, "_report_key", {
        get: $util.oneOfGetter($oneOfFields = ["report_key"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_BattleExecuteReq.prototype, "_uid", {
        get: $util.oneOfGetter($oneOfFields = ["uid"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_BattleExecuteReq.prototype, "_match_index", {
        get: $util.oneOfGetter($oneOfFields = ["match_index"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_BattleExecuteReq.prototype, "_total_matches", {
        get: $util.oneOfGetter($oneOfFields = ["total_matches"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new PB_BattleExecuteReq instance using the specified properties.
     * @function create
     * @memberof PB_BattleExecuteReq
     * @static
     * @param {PB_BattleExecuteReq.$Properties=} [properties] Properties to set
     * @returns {PB_BattleExecuteReq} PB_BattleExecuteReq instance
     * @type {{
     *   (properties: PB_BattleExecuteReq.$Shape): PB_BattleExecuteReq & PB_BattleExecuteReq.$Shape;
     *   (properties?: PB_BattleExecuteReq.$Properties): PB_BattleExecuteReq;
     * }}
     */
    PB_BattleExecuteReq.create = function(properties) {
        return new PB_BattleExecuteReq(properties);
    };

    /**
     * Encodes the specified PB_BattleExecuteReq message. Does not implicitly {@link PB_BattleExecuteReq.verify|verify} messages.
     * @function encode
     * @memberof PB_BattleExecuteReq
     * @static
     * @param {PB_BattleExecuteReq.$Properties} message PB_BattleExecuteReq message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    PB_BattleExecuteReq.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.battle_req != null && $Object.hasOwnProperty.call(message, "battle_req"))
            $root.PB_BattleReq.encode(message.battle_req, writer.uint32(/* id 1, wireType 2 =*/10).fork(), _depth + 1).ldelim();
        if (message.report_key != null && $Object.hasOwnProperty.call(message, "report_key"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.report_key);
        if (message.uid != null && $Object.hasOwnProperty.call(message, "uid"))
            writer.uint32(/* id 3, wireType 0 =*/24).int64(message.uid);
        if (message.match_index != null && $Object.hasOwnProperty.call(message, "match_index"))
            writer.uint32(/* id 4, wireType 0 =*/32).int32(message.match_index);
        if (message.total_matches != null && $Object.hasOwnProperty.call(message, "total_matches"))
            writer.uint32(/* id 5, wireType 0 =*/40).int32(message.total_matches);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a PB_BattleExecuteReq message from the specified reader or buffer.
     * @function decode
     * @memberof PB_BattleExecuteReq
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {PB_BattleExecuteReq & PB_BattleExecuteReq.$Shape} PB_BattleExecuteReq
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    PB_BattleExecuteReq.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.PB_BattleExecuteReq();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 2)
                        break;
                    message.battle_req = $root.PB_BattleReq.decode(reader, reader.uint32(), $undefined, _depth + 1, message.battle_req);
                    message._battle_req = "battle_req";
                    continue;
                }
            case 2: {
                    if (wireType !== 2)
                        break;
                    message.report_key = reader.stringVerify();
                    message._report_key = "report_key";
                    continue;
                }
            case 3: {
                    if (wireType !== 0)
                        break;
                    message.uid = reader.int64();
                    message._uid = "uid";
                    continue;
                }
            case 4: {
                    if (wireType !== 0)
                        break;
                    message.match_index = reader.int32();
                    message._match_index = "match_index";
                    continue;
                }
            case 5: {
                    if (wireType !== 0)
                        break;
                    message.total_matches = reader.int32();
                    message._total_matches = "total_matches";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return PB_BattleExecuteReq;
})();

export const PB_ArenaOpponentInfo = $root.PB_ArenaOpponentInfo = (() => {

    /**
     * Properties of a PB_ArenaOpponentInfo.
     * @typedef {Object} PB_ArenaOpponentInfo.$Properties
     * @property {number|null} [uid] PB_ArenaOpponentInfo uid
     * @property {string|null} [name] PB_ArenaOpponentInfo name
     * @property {string|null} [user_name] PB_ArenaOpponentInfo user_name
     * @property {number|null} [score] PB_ArenaOpponentInfo score
     * @property {Array.<PB_HeroData.$Properties>|null} [heroes] PB_ArenaOpponentInfo heroes
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a PB_ArenaOpponentInfo.
     * @exports IPB_ArenaOpponentInfo
     * @interface IPB_ArenaOpponentInfo
     * @augments PB_ArenaOpponentInfo.$Properties
     * @deprecated Use PB_ArenaOpponentInfo.$Properties instead.
     */

    /**
     * Shape of a PB_ArenaOpponentInfo.
     * @typedef {PB_ArenaOpponentInfo.$Properties} PB_ArenaOpponentInfo.$Shape
     */

    /**
     * Constructs a new PB_ArenaOpponentInfo.
     * @exports PB_ArenaOpponentInfo
     * @classdesc Represents a PB_ArenaOpponentInfo.
     * @constructor
     * @param {PB_ArenaOpponentInfo.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const PB_ArenaOpponentInfo = function (properties) {
        this.heroes = [];
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * PB_ArenaOpponentInfo uid.
     * @member {number|null|undefined} uid
     * @memberof PB_ArenaOpponentInfo
     * @instance
     */
    PB_ArenaOpponentInfo.prototype.uid = null;

    /**
     * PB_ArenaOpponentInfo name.
     * @member {string|null|undefined} name
     * @memberof PB_ArenaOpponentInfo
     * @instance
     */
    PB_ArenaOpponentInfo.prototype.name = null;

    /**
     * PB_ArenaOpponentInfo user_name.
     * @member {string|null|undefined} user_name
     * @memberof PB_ArenaOpponentInfo
     * @instance
     */
    PB_ArenaOpponentInfo.prototype.user_name = null;

    /**
     * PB_ArenaOpponentInfo score.
     * @member {number|null|undefined} score
     * @memberof PB_ArenaOpponentInfo
     * @instance
     */
    PB_ArenaOpponentInfo.prototype.score = null;

    /**
     * PB_ArenaOpponentInfo heroes.
     * @member {Array.<PB_HeroData.$Properties>} heroes
     * @memberof PB_ArenaOpponentInfo
     * @instance
     */
    PB_ArenaOpponentInfo.prototype.heroes = $util.emptyArray;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_ArenaOpponentInfo.prototype, "_uid", {
        get: $util.oneOfGetter($oneOfFields = ["uid"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_ArenaOpponentInfo.prototype, "_name", {
        get: $util.oneOfGetter($oneOfFields = ["name"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_ArenaOpponentInfo.prototype, "_user_name", {
        get: $util.oneOfGetter($oneOfFields = ["user_name"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_ArenaOpponentInfo.prototype, "_score", {
        get: $util.oneOfGetter($oneOfFields = ["score"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new PB_ArenaOpponentInfo instance using the specified properties.
     * @function create
     * @memberof PB_ArenaOpponentInfo
     * @static
     * @param {PB_ArenaOpponentInfo.$Properties=} [properties] Properties to set
     * @returns {PB_ArenaOpponentInfo} PB_ArenaOpponentInfo instance
     * @type {{
     *   (properties: PB_ArenaOpponentInfo.$Shape): PB_ArenaOpponentInfo & PB_ArenaOpponentInfo.$Shape;
     *   (properties?: PB_ArenaOpponentInfo.$Properties): PB_ArenaOpponentInfo;
     * }}
     */
    PB_ArenaOpponentInfo.create = function(properties) {
        return new PB_ArenaOpponentInfo(properties);
    };

    /**
     * Encodes the specified PB_ArenaOpponentInfo message. Does not implicitly {@link PB_ArenaOpponentInfo.verify|verify} messages.
     * @function encode
     * @memberof PB_ArenaOpponentInfo
     * @static
     * @param {PB_ArenaOpponentInfo.$Properties} message PB_ArenaOpponentInfo message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    PB_ArenaOpponentInfo.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.uid != null && $Object.hasOwnProperty.call(message, "uid"))
            writer.uint32(/* id 1, wireType 0 =*/8).int64(message.uid);
        if (message.name != null && $Object.hasOwnProperty.call(message, "name"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.name);
        if (message.user_name != null && $Object.hasOwnProperty.call(message, "user_name"))
            writer.uint32(/* id 3, wireType 2 =*/26).string(message.user_name);
        if (message.score != null && $Object.hasOwnProperty.call(message, "score"))
            writer.uint32(/* id 4, wireType 0 =*/32).int32(message.score);
        if (message.heroes != null && message.heroes.length)
            for (let i = 0; i < message.heroes.length; ++i)
                $root.PB_HeroData.encode(message.heroes[i], writer.uint32(/* id 5, wireType 2 =*/42).fork(), _depth + 1).ldelim();
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a PB_ArenaOpponentInfo message from the specified reader or buffer.
     * @function decode
     * @memberof PB_ArenaOpponentInfo
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {PB_ArenaOpponentInfo & PB_ArenaOpponentInfo.$Shape} PB_ArenaOpponentInfo
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    PB_ArenaOpponentInfo.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.PB_ArenaOpponentInfo();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.uid = reader.int64();
                    message._uid = "uid";
                    continue;
                }
            case 2: {
                    if (wireType !== 2)
                        break;
                    message.name = reader.stringVerify();
                    message._name = "name";
                    continue;
                }
            case 3: {
                    if (wireType !== 2)
                        break;
                    message.user_name = reader.stringVerify();
                    message._user_name = "user_name";
                    continue;
                }
            case 4: {
                    if (wireType !== 0)
                        break;
                    message.score = reader.int32();
                    message._score = "score";
                    continue;
                }
            case 5: {
                    if (wireType !== 2)
                        break;
                    if (!(message.heroes && message.heroes.length))
                        message.heroes = [];
                    message.heroes.push($root.PB_HeroData.decode(reader, reader.uint32(), $undefined, _depth + 1));
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return PB_ArenaOpponentInfo;
})();

export const PB_ArenaBattleLog = $root.PB_ArenaBattleLog = (() => {

    /**
     * Properties of a PB_ArenaBattleLog.
     * @typedef {Object} PB_ArenaBattleLog.$Properties
     * @property {number|null} [time] PB_ArenaBattleLog time
     * @property {string|null} [report_key] PB_ArenaBattleLog report_key
     * @property {Array.<PB_HeroData.$Properties>|null} [my_heroes] PB_ArenaBattleLog my_heroes
     * @property {number|null} [opponent_uid] PB_ArenaBattleLog opponent_uid
     * @property {string|null} [opponent_name] PB_ArenaBattleLog opponent_name
     * @property {Array.<PB_HeroData.$Properties>|null} [opponent_heroes] PB_ArenaBattleLog opponent_heroes
     * @property {boolean|null} [is_win] PB_ArenaBattleLog is_win
     * @property {number|null} [score_change] PB_ArenaBattleLog score_change
     * @property {number|null} [score_after] PB_ArenaBattleLog score_after
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a PB_ArenaBattleLog.
     * @exports IPB_ArenaBattleLog
     * @interface IPB_ArenaBattleLog
     * @augments PB_ArenaBattleLog.$Properties
     * @deprecated Use PB_ArenaBattleLog.$Properties instead.
     */

    /**
     * Shape of a PB_ArenaBattleLog.
     * @typedef {PB_ArenaBattleLog.$Properties} PB_ArenaBattleLog.$Shape
     */

    /**
     * Constructs a new PB_ArenaBattleLog.
     * @exports PB_ArenaBattleLog
     * @classdesc Represents a PB_ArenaBattleLog.
     * @constructor
     * @param {PB_ArenaBattleLog.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const PB_ArenaBattleLog = function (properties) {
        this.my_heroes = [];
        this.opponent_heroes = [];
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * PB_ArenaBattleLog time.
     * @member {number|null|undefined} time
     * @memberof PB_ArenaBattleLog
     * @instance
     */
    PB_ArenaBattleLog.prototype.time = null;

    /**
     * PB_ArenaBattleLog report_key.
     * @member {string|null|undefined} report_key
     * @memberof PB_ArenaBattleLog
     * @instance
     */
    PB_ArenaBattleLog.prototype.report_key = null;

    /**
     * PB_ArenaBattleLog my_heroes.
     * @member {Array.<PB_HeroData.$Properties>} my_heroes
     * @memberof PB_ArenaBattleLog
     * @instance
     */
    PB_ArenaBattleLog.prototype.my_heroes = $util.emptyArray;

    /**
     * PB_ArenaBattleLog opponent_uid.
     * @member {number|null|undefined} opponent_uid
     * @memberof PB_ArenaBattleLog
     * @instance
     */
    PB_ArenaBattleLog.prototype.opponent_uid = null;

    /**
     * PB_ArenaBattleLog opponent_name.
     * @member {string|null|undefined} opponent_name
     * @memberof PB_ArenaBattleLog
     * @instance
     */
    PB_ArenaBattleLog.prototype.opponent_name = null;

    /**
     * PB_ArenaBattleLog opponent_heroes.
     * @member {Array.<PB_HeroData.$Properties>} opponent_heroes
     * @memberof PB_ArenaBattleLog
     * @instance
     */
    PB_ArenaBattleLog.prototype.opponent_heroes = $util.emptyArray;

    /**
     * PB_ArenaBattleLog is_win.
     * @member {boolean|null|undefined} is_win
     * @memberof PB_ArenaBattleLog
     * @instance
     */
    PB_ArenaBattleLog.prototype.is_win = null;

    /**
     * PB_ArenaBattleLog score_change.
     * @member {number|null|undefined} score_change
     * @memberof PB_ArenaBattleLog
     * @instance
     */
    PB_ArenaBattleLog.prototype.score_change = null;

    /**
     * PB_ArenaBattleLog score_after.
     * @member {number|null|undefined} score_after
     * @memberof PB_ArenaBattleLog
     * @instance
     */
    PB_ArenaBattleLog.prototype.score_after = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_ArenaBattleLog.prototype, "_time", {
        get: $util.oneOfGetter($oneOfFields = ["time"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_ArenaBattleLog.prototype, "_report_key", {
        get: $util.oneOfGetter($oneOfFields = ["report_key"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_ArenaBattleLog.prototype, "_opponent_uid", {
        get: $util.oneOfGetter($oneOfFields = ["opponent_uid"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_ArenaBattleLog.prototype, "_opponent_name", {
        get: $util.oneOfGetter($oneOfFields = ["opponent_name"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_ArenaBattleLog.prototype, "_is_win", {
        get: $util.oneOfGetter($oneOfFields = ["is_win"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_ArenaBattleLog.prototype, "_score_change", {
        get: $util.oneOfGetter($oneOfFields = ["score_change"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_ArenaBattleLog.prototype, "_score_after", {
        get: $util.oneOfGetter($oneOfFields = ["score_after"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new PB_ArenaBattleLog instance using the specified properties.
     * @function create
     * @memberof PB_ArenaBattleLog
     * @static
     * @param {PB_ArenaBattleLog.$Properties=} [properties] Properties to set
     * @returns {PB_ArenaBattleLog} PB_ArenaBattleLog instance
     * @type {{
     *   (properties: PB_ArenaBattleLog.$Shape): PB_ArenaBattleLog & PB_ArenaBattleLog.$Shape;
     *   (properties?: PB_ArenaBattleLog.$Properties): PB_ArenaBattleLog;
     * }}
     */
    PB_ArenaBattleLog.create = function(properties) {
        return new PB_ArenaBattleLog(properties);
    };

    /**
     * Encodes the specified PB_ArenaBattleLog message. Does not implicitly {@link PB_ArenaBattleLog.verify|verify} messages.
     * @function encode
     * @memberof PB_ArenaBattleLog
     * @static
     * @param {PB_ArenaBattleLog.$Properties} message PB_ArenaBattleLog message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    PB_ArenaBattleLog.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.time != null && $Object.hasOwnProperty.call(message, "time"))
            writer.uint32(/* id 1, wireType 0 =*/8).int64(message.time);
        if (message.report_key != null && $Object.hasOwnProperty.call(message, "report_key"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.report_key);
        if (message.my_heroes != null && message.my_heroes.length)
            for (let i = 0; i < message.my_heroes.length; ++i)
                $root.PB_HeroData.encode(message.my_heroes[i], writer.uint32(/* id 3, wireType 2 =*/26).fork(), _depth + 1).ldelim();
        if (message.opponent_uid != null && $Object.hasOwnProperty.call(message, "opponent_uid"))
            writer.uint32(/* id 4, wireType 0 =*/32).int64(message.opponent_uid);
        if (message.opponent_name != null && $Object.hasOwnProperty.call(message, "opponent_name"))
            writer.uint32(/* id 5, wireType 2 =*/42).string(message.opponent_name);
        if (message.opponent_heroes != null && message.opponent_heroes.length)
            for (let i = 0; i < message.opponent_heroes.length; ++i)
                $root.PB_HeroData.encode(message.opponent_heroes[i], writer.uint32(/* id 6, wireType 2 =*/50).fork(), _depth + 1).ldelim();
        if (message.is_win != null && $Object.hasOwnProperty.call(message, "is_win"))
            writer.uint32(/* id 7, wireType 0 =*/56).bool(message.is_win);
        if (message.score_change != null && $Object.hasOwnProperty.call(message, "score_change"))
            writer.uint32(/* id 8, wireType 0 =*/64).int32(message.score_change);
        if (message.score_after != null && $Object.hasOwnProperty.call(message, "score_after"))
            writer.uint32(/* id 9, wireType 0 =*/72).int32(message.score_after);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a PB_ArenaBattleLog message from the specified reader or buffer.
     * @function decode
     * @memberof PB_ArenaBattleLog
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {PB_ArenaBattleLog & PB_ArenaBattleLog.$Shape} PB_ArenaBattleLog
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    PB_ArenaBattleLog.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.PB_ArenaBattleLog();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.time = reader.int64();
                    message._time = "time";
                    continue;
                }
            case 2: {
                    if (wireType !== 2)
                        break;
                    message.report_key = reader.stringVerify();
                    message._report_key = "report_key";
                    continue;
                }
            case 3: {
                    if (wireType !== 2)
                        break;
                    if (!(message.my_heroes && message.my_heroes.length))
                        message.my_heroes = [];
                    message.my_heroes.push($root.PB_HeroData.decode(reader, reader.uint32(), $undefined, _depth + 1));
                    continue;
                }
            case 4: {
                    if (wireType !== 0)
                        break;
                    message.opponent_uid = reader.int64();
                    message._opponent_uid = "opponent_uid";
                    continue;
                }
            case 5: {
                    if (wireType !== 2)
                        break;
                    message.opponent_name = reader.stringVerify();
                    message._opponent_name = "opponent_name";
                    continue;
                }
            case 6: {
                    if (wireType !== 2)
                        break;
                    if (!(message.opponent_heroes && message.opponent_heroes.length))
                        message.opponent_heroes = [];
                    message.opponent_heroes.push($root.PB_HeroData.decode(reader, reader.uint32(), $undefined, _depth + 1));
                    continue;
                }
            case 7: {
                    if (wireType !== 0)
                        break;
                    message.is_win = reader.bool();
                    message._is_win = "is_win";
                    continue;
                }
            case 8: {
                    if (wireType !== 0)
                        break;
                    message.score_change = reader.int32();
                    message._score_change = "score_change";
                    continue;
                }
            case 9: {
                    if (wireType !== 0)
                        break;
                    message.score_after = reader.int32();
                    message._score_after = "score_after";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return PB_ArenaBattleLog;
})();

export const PB_ArenaUserData = $root.PB_ArenaUserData = (() => {

    /**
     * Properties of a PB_ArenaUserData.
     * @typedef {Object} PB_ArenaUserData.$Properties
     * @property {number|null} [uid] PB_ArenaUserData uid
     * @property {string|null} [name] PB_ArenaUserData name
     * @property {string|null} [user_name] PB_ArenaUserData user_name
     * @property {number|null} [score] PB_ArenaUserData score
     * @property {number|null} [power] PB_ArenaUserData power
     * @property {PB_RoleData.$Properties|null} [role_snapshot] PB_ArenaUserData role_snapshot
     * @property {number|null} [daily_challenge_count] PB_ArenaUserData daily_challenge_count
     * @property {number|null} [daily_refresh_count] PB_ArenaUserData daily_refresh_count
     * @property {number|null} [last_day_id] PB_ArenaUserData last_day_id
     * @property {number|null} [max_daily_challenge] PB_ArenaUserData max_daily_challenge
     * @property {number|null} [max_daily_free_refresh] PB_ArenaUserData max_daily_free_refresh
     * @property {Array.<number>|null} [opponent_uids] PB_ArenaUserData opponent_uids
     * @property {number|null} [last_match_time] PB_ArenaUserData last_match_time
     * @property {Array.<PB_ArenaBattleLog.$Properties>|null} [battle_logs] PB_ArenaUserData battle_logs
     * @property {boolean|null} [is_registered] PB_ArenaUserData is_registered
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a PB_ArenaUserData.
     * @exports IPB_ArenaUserData
     * @interface IPB_ArenaUserData
     * @augments PB_ArenaUserData.$Properties
     * @deprecated Use PB_ArenaUserData.$Properties instead.
     */

    /**
     * Shape of a PB_ArenaUserData.
     * @typedef {PB_ArenaUserData.$Properties} PB_ArenaUserData.$Shape
     */

    /**
     * Constructs a new PB_ArenaUserData.
     * @exports PB_ArenaUserData
     * @classdesc Represents a PB_ArenaUserData.
     * @constructor
     * @param {PB_ArenaUserData.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const PB_ArenaUserData = function (properties) {
        this.opponent_uids = [];
        this.battle_logs = [];
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * PB_ArenaUserData uid.
     * @member {number|null|undefined} uid
     * @memberof PB_ArenaUserData
     * @instance
     */
    PB_ArenaUserData.prototype.uid = null;

    /**
     * PB_ArenaUserData name.
     * @member {string|null|undefined} name
     * @memberof PB_ArenaUserData
     * @instance
     */
    PB_ArenaUserData.prototype.name = null;

    /**
     * PB_ArenaUserData user_name.
     * @member {string|null|undefined} user_name
     * @memberof PB_ArenaUserData
     * @instance
     */
    PB_ArenaUserData.prototype.user_name = null;

    /**
     * PB_ArenaUserData score.
     * @member {number|null|undefined} score
     * @memberof PB_ArenaUserData
     * @instance
     */
    PB_ArenaUserData.prototype.score = null;

    /**
     * PB_ArenaUserData power.
     * @member {number|null|undefined} power
     * @memberof PB_ArenaUserData
     * @instance
     */
    PB_ArenaUserData.prototype.power = null;

    /**
     * PB_ArenaUserData role_snapshot.
     * @member {PB_RoleData.$Properties|null|undefined} role_snapshot
     * @memberof PB_ArenaUserData
     * @instance
     */
    PB_ArenaUserData.prototype.role_snapshot = null;

    /**
     * PB_ArenaUserData daily_challenge_count.
     * @member {number|null|undefined} daily_challenge_count
     * @memberof PB_ArenaUserData
     * @instance
     */
    PB_ArenaUserData.prototype.daily_challenge_count = null;

    /**
     * PB_ArenaUserData daily_refresh_count.
     * @member {number|null|undefined} daily_refresh_count
     * @memberof PB_ArenaUserData
     * @instance
     */
    PB_ArenaUserData.prototype.daily_refresh_count = null;

    /**
     * PB_ArenaUserData last_day_id.
     * @member {number|null|undefined} last_day_id
     * @memberof PB_ArenaUserData
     * @instance
     */
    PB_ArenaUserData.prototype.last_day_id = null;

    /**
     * PB_ArenaUserData max_daily_challenge.
     * @member {number|null|undefined} max_daily_challenge
     * @memberof PB_ArenaUserData
     * @instance
     */
    PB_ArenaUserData.prototype.max_daily_challenge = null;

    /**
     * PB_ArenaUserData max_daily_free_refresh.
     * @member {number|null|undefined} max_daily_free_refresh
     * @memberof PB_ArenaUserData
     * @instance
     */
    PB_ArenaUserData.prototype.max_daily_free_refresh = null;

    /**
     * PB_ArenaUserData opponent_uids.
     * @member {Array.<number>} opponent_uids
     * @memberof PB_ArenaUserData
     * @instance
     */
    PB_ArenaUserData.prototype.opponent_uids = $util.emptyArray;

    /**
     * PB_ArenaUserData last_match_time.
     * @member {number|null|undefined} last_match_time
     * @memberof PB_ArenaUserData
     * @instance
     */
    PB_ArenaUserData.prototype.last_match_time = null;

    /**
     * PB_ArenaUserData battle_logs.
     * @member {Array.<PB_ArenaBattleLog.$Properties>} battle_logs
     * @memberof PB_ArenaUserData
     * @instance
     */
    PB_ArenaUserData.prototype.battle_logs = $util.emptyArray;

    /**
     * PB_ArenaUserData is_registered.
     * @member {boolean|null|undefined} is_registered
     * @memberof PB_ArenaUserData
     * @instance
     */
    PB_ArenaUserData.prototype.is_registered = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_ArenaUserData.prototype, "_uid", {
        get: $util.oneOfGetter($oneOfFields = ["uid"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_ArenaUserData.prototype, "_name", {
        get: $util.oneOfGetter($oneOfFields = ["name"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_ArenaUserData.prototype, "_user_name", {
        get: $util.oneOfGetter($oneOfFields = ["user_name"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_ArenaUserData.prototype, "_score", {
        get: $util.oneOfGetter($oneOfFields = ["score"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_ArenaUserData.prototype, "_power", {
        get: $util.oneOfGetter($oneOfFields = ["power"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_ArenaUserData.prototype, "_role_snapshot", {
        get: $util.oneOfGetter($oneOfFields = ["role_snapshot"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_ArenaUserData.prototype, "_daily_challenge_count", {
        get: $util.oneOfGetter($oneOfFields = ["daily_challenge_count"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_ArenaUserData.prototype, "_daily_refresh_count", {
        get: $util.oneOfGetter($oneOfFields = ["daily_refresh_count"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_ArenaUserData.prototype, "_last_day_id", {
        get: $util.oneOfGetter($oneOfFields = ["last_day_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_ArenaUserData.prototype, "_max_daily_challenge", {
        get: $util.oneOfGetter($oneOfFields = ["max_daily_challenge"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_ArenaUserData.prototype, "_max_daily_free_refresh", {
        get: $util.oneOfGetter($oneOfFields = ["max_daily_free_refresh"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_ArenaUserData.prototype, "_last_match_time", {
        get: $util.oneOfGetter($oneOfFields = ["last_match_time"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_ArenaUserData.prototype, "_is_registered", {
        get: $util.oneOfGetter($oneOfFields = ["is_registered"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new PB_ArenaUserData instance using the specified properties.
     * @function create
     * @memberof PB_ArenaUserData
     * @static
     * @param {PB_ArenaUserData.$Properties=} [properties] Properties to set
     * @returns {PB_ArenaUserData} PB_ArenaUserData instance
     * @type {{
     *   (properties: PB_ArenaUserData.$Shape): PB_ArenaUserData & PB_ArenaUserData.$Shape;
     *   (properties?: PB_ArenaUserData.$Properties): PB_ArenaUserData;
     * }}
     */
    PB_ArenaUserData.create = function(properties) {
        return new PB_ArenaUserData(properties);
    };

    /**
     * Encodes the specified PB_ArenaUserData message. Does not implicitly {@link PB_ArenaUserData.verify|verify} messages.
     * @function encode
     * @memberof PB_ArenaUserData
     * @static
     * @param {PB_ArenaUserData.$Properties} message PB_ArenaUserData message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    PB_ArenaUserData.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.uid != null && $Object.hasOwnProperty.call(message, "uid"))
            writer.uint32(/* id 1, wireType 0 =*/8).int64(message.uid);
        if (message.name != null && $Object.hasOwnProperty.call(message, "name"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.name);
        if (message.user_name != null && $Object.hasOwnProperty.call(message, "user_name"))
            writer.uint32(/* id 3, wireType 2 =*/26).string(message.user_name);
        if (message.score != null && $Object.hasOwnProperty.call(message, "score"))
            writer.uint32(/* id 4, wireType 0 =*/32).int32(message.score);
        if (message.power != null && $Object.hasOwnProperty.call(message, "power"))
            writer.uint32(/* id 5, wireType 0 =*/40).int64(message.power);
        if (message.role_snapshot != null && $Object.hasOwnProperty.call(message, "role_snapshot"))
            $root.PB_RoleData.encode(message.role_snapshot, writer.uint32(/* id 6, wireType 2 =*/50).fork(), _depth + 1).ldelim();
        if (message.daily_challenge_count != null && $Object.hasOwnProperty.call(message, "daily_challenge_count"))
            writer.uint32(/* id 7, wireType 0 =*/56).int32(message.daily_challenge_count);
        if (message.daily_refresh_count != null && $Object.hasOwnProperty.call(message, "daily_refresh_count"))
            writer.uint32(/* id 8, wireType 0 =*/64).int32(message.daily_refresh_count);
        if (message.last_day_id != null && $Object.hasOwnProperty.call(message, "last_day_id"))
            writer.uint32(/* id 9, wireType 0 =*/72).int32(message.last_day_id);
        if (message.max_daily_challenge != null && $Object.hasOwnProperty.call(message, "max_daily_challenge"))
            writer.uint32(/* id 10, wireType 0 =*/80).int32(message.max_daily_challenge);
        if (message.max_daily_free_refresh != null && $Object.hasOwnProperty.call(message, "max_daily_free_refresh"))
            writer.uint32(/* id 11, wireType 0 =*/88).int32(message.max_daily_free_refresh);
        if (message.opponent_uids != null && message.opponent_uids.length)
            writer.uint32(/* id 12, wireType 2 =*/98).int64s(message.opponent_uids);
        if (message.last_match_time != null && $Object.hasOwnProperty.call(message, "last_match_time"))
            writer.uint32(/* id 13, wireType 0 =*/104).int64(message.last_match_time);
        if (message.battle_logs != null && message.battle_logs.length)
            for (let i = 0; i < message.battle_logs.length; ++i)
                $root.PB_ArenaBattleLog.encode(message.battle_logs[i], writer.uint32(/* id 14, wireType 2 =*/114).fork(), _depth + 1).ldelim();
        if (message.is_registered != null && $Object.hasOwnProperty.call(message, "is_registered"))
            writer.uint32(/* id 15, wireType 0 =*/120).bool(message.is_registered);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a PB_ArenaUserData message from the specified reader or buffer.
     * @function decode
     * @memberof PB_ArenaUserData
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {PB_ArenaUserData & PB_ArenaUserData.$Shape} PB_ArenaUserData
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    PB_ArenaUserData.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.PB_ArenaUserData();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.uid = reader.int64();
                    message._uid = "uid";
                    continue;
                }
            case 2: {
                    if (wireType !== 2)
                        break;
                    message.name = reader.stringVerify();
                    message._name = "name";
                    continue;
                }
            case 3: {
                    if (wireType !== 2)
                        break;
                    message.user_name = reader.stringVerify();
                    message._user_name = "user_name";
                    continue;
                }
            case 4: {
                    if (wireType !== 0)
                        break;
                    message.score = reader.int32();
                    message._score = "score";
                    continue;
                }
            case 5: {
                    if (wireType !== 0)
                        break;
                    message.power = reader.int64();
                    message._power = "power";
                    continue;
                }
            case 6: {
                    if (wireType !== 2)
                        break;
                    message.role_snapshot = $root.PB_RoleData.decode(reader, reader.uint32(), $undefined, _depth + 1, message.role_snapshot);
                    message._role_snapshot = "role_snapshot";
                    continue;
                }
            case 7: {
                    if (wireType !== 0)
                        break;
                    message.daily_challenge_count = reader.int32();
                    message._daily_challenge_count = "daily_challenge_count";
                    continue;
                }
            case 8: {
                    if (wireType !== 0)
                        break;
                    message.daily_refresh_count = reader.int32();
                    message._daily_refresh_count = "daily_refresh_count";
                    continue;
                }
            case 9: {
                    if (wireType !== 0)
                        break;
                    message.last_day_id = reader.int32();
                    message._last_day_id = "last_day_id";
                    continue;
                }
            case 10: {
                    if (wireType !== 0)
                        break;
                    message.max_daily_challenge = reader.int32();
                    message._max_daily_challenge = "max_daily_challenge";
                    continue;
                }
            case 11: {
                    if (wireType !== 0)
                        break;
                    message.max_daily_free_refresh = reader.int32();
                    message._max_daily_free_refresh = "max_daily_free_refresh";
                    continue;
                }
            case 12: {
                    if (wireType === 2) {
                        if (!(message.opponent_uids && message.opponent_uids.length))
                            message.opponent_uids = [];
                        reader.int64s(message.opponent_uids);
                        continue;
                    }
                    if (wireType !== 0)
                        break;
                    if (!(message.opponent_uids && message.opponent_uids.length))
                        message.opponent_uids = [];
                    message.opponent_uids.push(reader.int64());
                    continue;
                }
            case 13: {
                    if (wireType !== 0)
                        break;
                    message.last_match_time = reader.int64();
                    message._last_match_time = "last_match_time";
                    continue;
                }
            case 14: {
                    if (wireType !== 2)
                        break;
                    if (!(message.battle_logs && message.battle_logs.length))
                        message.battle_logs = [];
                    message.battle_logs.push($root.PB_ArenaBattleLog.decode(reader, reader.uint32(), $undefined, _depth + 1));
                    continue;
                }
            case 15: {
                    if (wireType !== 0)
                        break;
                    message.is_registered = reader.bool();
                    message._is_registered = "is_registered";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return PB_ArenaUserData;
})();

/**
 * PE_MAP_TILE_TYPE enum.
 * @name PE_MAP_TILE_TYPE
 * @enum {number}
 * @property {number} MAP_TILE_BLOCK=0 MAP_TILE_BLOCK value
 * @property {number} MAP_TILE_WALK=1 MAP_TILE_WALK value
 * @property {number} MAP_TILE_SAFE=2 MAP_TILE_SAFE value
 * @property {number} MAP_TILE_NPC=3 MAP_TILE_NPC value
 * @property {number} MAP_TILE_WATER=4 MAP_TILE_WATER value
 */
export const PE_MAP_TILE_TYPE = $root.PE_MAP_TILE_TYPE = (() => {
    const valuesById = $Object.create(null), values = $Object.create(valuesById);
    values[valuesById[0] = "MAP_TILE_BLOCK"] = 0;
    values[valuesById[1] = "MAP_TILE_WALK"] = 1;
    values[valuesById[2] = "MAP_TILE_SAFE"] = 2;
    values[valuesById[3] = "MAP_TILE_NPC"] = 3;
    values[valuesById[4] = "MAP_TILE_WATER"] = 4;
    return values;
})();

/**
 * PE_SCENE_TYPE enum.
 * @name PE_SCENE_TYPE
 * @enum {number}
 * @property {number} SCENE_TYPE_LOCAL=0 SCENE_TYPE_LOCAL value
 * @property {number} SCENE_TYPE_CROSS=1 SCENE_TYPE_CROSS value
 */
export const PE_SCENE_TYPE = $root.PE_SCENE_TYPE = (() => {
    const valuesById = $Object.create(null), values = $Object.create(valuesById);
    values[valuesById[0] = "SCENE_TYPE_LOCAL"] = 0;
    values[valuesById[1] = "SCENE_TYPE_CROSS"] = 1;
    return values;
})();

export const PB_MmoRoleInit = $root.PB_MmoRoleInit = (() => {

    /**
     * Properties of a PB_MmoRoleInit.
     * @typedef {Object} PB_MmoRoleInit.$Properties
     * @property {number|null} [role_uid] PB_MmoRoleInit role_uid
     * @property {string|null} [role_name] PB_MmoRoleInit role_name
     * @property {PB_ScenePos.$Properties|null} [place] PB_MmoRoleInit place
     * @property {PB_HeroData.$Properties|null} [hero] PB_MmoRoleInit hero
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a PB_MmoRoleInit.
     * @exports IPB_MmoRoleInit
     * @interface IPB_MmoRoleInit
     * @augments PB_MmoRoleInit.$Properties
     * @deprecated Use PB_MmoRoleInit.$Properties instead.
     */

    /**
     * Shape of a PB_MmoRoleInit.
     * @typedef {PB_MmoRoleInit.$Properties} PB_MmoRoleInit.$Shape
     */

    /**
     * Constructs a new PB_MmoRoleInit.
     * @exports PB_MmoRoleInit
     * @classdesc Represents a PB_MmoRoleInit.
     * @constructor
     * @param {PB_MmoRoleInit.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const PB_MmoRoleInit = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * PB_MmoRoleInit role_uid.
     * @member {number|null|undefined} role_uid
     * @memberof PB_MmoRoleInit
     * @instance
     */
    PB_MmoRoleInit.prototype.role_uid = null;

    /**
     * PB_MmoRoleInit role_name.
     * @member {string|null|undefined} role_name
     * @memberof PB_MmoRoleInit
     * @instance
     */
    PB_MmoRoleInit.prototype.role_name = null;

    /**
     * PB_MmoRoleInit place.
     * @member {PB_ScenePos.$Properties|null|undefined} place
     * @memberof PB_MmoRoleInit
     * @instance
     */
    PB_MmoRoleInit.prototype.place = null;

    /**
     * PB_MmoRoleInit hero.
     * @member {PB_HeroData.$Properties|null|undefined} hero
     * @memberof PB_MmoRoleInit
     * @instance
     */
    PB_MmoRoleInit.prototype.hero = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_MmoRoleInit.prototype, "_role_uid", {
        get: $util.oneOfGetter($oneOfFields = ["role_uid"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_MmoRoleInit.prototype, "_role_name", {
        get: $util.oneOfGetter($oneOfFields = ["role_name"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_MmoRoleInit.prototype, "_place", {
        get: $util.oneOfGetter($oneOfFields = ["place"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_MmoRoleInit.prototype, "_hero", {
        get: $util.oneOfGetter($oneOfFields = ["hero"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new PB_MmoRoleInit instance using the specified properties.
     * @function create
     * @memberof PB_MmoRoleInit
     * @static
     * @param {PB_MmoRoleInit.$Properties=} [properties] Properties to set
     * @returns {PB_MmoRoleInit} PB_MmoRoleInit instance
     * @type {{
     *   (properties: PB_MmoRoleInit.$Shape): PB_MmoRoleInit & PB_MmoRoleInit.$Shape;
     *   (properties?: PB_MmoRoleInit.$Properties): PB_MmoRoleInit;
     * }}
     */
    PB_MmoRoleInit.create = function(properties) {
        return new PB_MmoRoleInit(properties);
    };

    /**
     * Encodes the specified PB_MmoRoleInit message. Does not implicitly {@link PB_MmoRoleInit.verify|verify} messages.
     * @function encode
     * @memberof PB_MmoRoleInit
     * @static
     * @param {PB_MmoRoleInit.$Properties} message PB_MmoRoleInit message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    PB_MmoRoleInit.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.role_uid != null && $Object.hasOwnProperty.call(message, "role_uid"))
            writer.uint32(/* id 1, wireType 0 =*/8).int64(message.role_uid);
        if (message.role_name != null && $Object.hasOwnProperty.call(message, "role_name"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.role_name);
        if (message.place != null && $Object.hasOwnProperty.call(message, "place"))
            $root.PB_ScenePos.encode(message.place, writer.uint32(/* id 3, wireType 2 =*/26).fork(), _depth + 1).ldelim();
        if (message.hero != null && $Object.hasOwnProperty.call(message, "hero"))
            $root.PB_HeroData.encode(message.hero, writer.uint32(/* id 4, wireType 2 =*/34).fork(), _depth + 1).ldelim();
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a PB_MmoRoleInit message from the specified reader or buffer.
     * @function decode
     * @memberof PB_MmoRoleInit
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {PB_MmoRoleInit & PB_MmoRoleInit.$Shape} PB_MmoRoleInit
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    PB_MmoRoleInit.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.PB_MmoRoleInit();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.role_uid = reader.int64();
                    message._role_uid = "role_uid";
                    continue;
                }
            case 2: {
                    if (wireType !== 2)
                        break;
                    message.role_name = reader.stringVerify();
                    message._role_name = "role_name";
                    continue;
                }
            case 3: {
                    if (wireType !== 2)
                        break;
                    message.place = $root.PB_ScenePos.decode(reader, reader.uint32(), $undefined, _depth + 1, message.place);
                    message._place = "place";
                    continue;
                }
            case 4: {
                    if (wireType !== 2)
                        break;
                    message.hero = $root.PB_HeroData.decode(reader, reader.uint32(), $undefined, _depth + 1, message.hero);
                    message._hero = "hero";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return PB_MmoRoleInit;
})();

export const PB_MmoRoleState = $root.PB_MmoRoleState = (() => {

    /**
     * Properties of a PB_MmoRoleState.
     * @typedef {Object} PB_MmoRoleState.$Properties
     * @property {number|null} [role_uid] PB_MmoRoleState role_uid
     * @property {number|null} [obj_id] PB_MmoRoleState obj_id
     * @property {number|null} [scene_id] PB_MmoRoleState scene_id
     * @property {string|null} [role_name] PB_MmoRoleState role_name
     * @property {number|null} [hero_id] PB_MmoRoleState hero_id
     * @property {number|null} [level] PB_MmoRoleState level
     * @property {number|null} [hp] PB_MmoRoleState hp
     * @property {number|null} [max_hp] PB_MmoRoleState max_hp
     * @property {boolean|null} [dead] PB_MmoRoleState dead
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a PB_MmoRoleState.
     * @exports IPB_MmoRoleState
     * @interface IPB_MmoRoleState
     * @augments PB_MmoRoleState.$Properties
     * @deprecated Use PB_MmoRoleState.$Properties instead.
     */

    /**
     * Shape of a PB_MmoRoleState.
     * @typedef {PB_MmoRoleState.$Properties} PB_MmoRoleState.$Shape
     */

    /**
     * Constructs a new PB_MmoRoleState.
     * @exports PB_MmoRoleState
     * @classdesc Represents a PB_MmoRoleState.
     * @constructor
     * @param {PB_MmoRoleState.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const PB_MmoRoleState = function (properties) {
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * PB_MmoRoleState role_uid.
     * @member {number|null|undefined} role_uid
     * @memberof PB_MmoRoleState
     * @instance
     */
    PB_MmoRoleState.prototype.role_uid = null;

    /**
     * PB_MmoRoleState obj_id.
     * @member {number|null|undefined} obj_id
     * @memberof PB_MmoRoleState
     * @instance
     */
    PB_MmoRoleState.prototype.obj_id = null;

    /**
     * PB_MmoRoleState scene_id.
     * @member {number|null|undefined} scene_id
     * @memberof PB_MmoRoleState
     * @instance
     */
    PB_MmoRoleState.prototype.scene_id = null;

    /**
     * PB_MmoRoleState role_name.
     * @member {string|null|undefined} role_name
     * @memberof PB_MmoRoleState
     * @instance
     */
    PB_MmoRoleState.prototype.role_name = null;

    /**
     * PB_MmoRoleState hero_id.
     * @member {number|null|undefined} hero_id
     * @memberof PB_MmoRoleState
     * @instance
     */
    PB_MmoRoleState.prototype.hero_id = null;

    /**
     * PB_MmoRoleState level.
     * @member {number|null|undefined} level
     * @memberof PB_MmoRoleState
     * @instance
     */
    PB_MmoRoleState.prototype.level = null;

    /**
     * PB_MmoRoleState hp.
     * @member {number|null|undefined} hp
     * @memberof PB_MmoRoleState
     * @instance
     */
    PB_MmoRoleState.prototype.hp = null;

    /**
     * PB_MmoRoleState max_hp.
     * @member {number|null|undefined} max_hp
     * @memberof PB_MmoRoleState
     * @instance
     */
    PB_MmoRoleState.prototype.max_hp = null;

    /**
     * PB_MmoRoleState dead.
     * @member {boolean|null|undefined} dead
     * @memberof PB_MmoRoleState
     * @instance
     */
    PB_MmoRoleState.prototype.dead = null;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_MmoRoleState.prototype, "_role_uid", {
        get: $util.oneOfGetter($oneOfFields = ["role_uid"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_MmoRoleState.prototype, "_obj_id", {
        get: $util.oneOfGetter($oneOfFields = ["obj_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_MmoRoleState.prototype, "_scene_id", {
        get: $util.oneOfGetter($oneOfFields = ["scene_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_MmoRoleState.prototype, "_role_name", {
        get: $util.oneOfGetter($oneOfFields = ["role_name"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_MmoRoleState.prototype, "_hero_id", {
        get: $util.oneOfGetter($oneOfFields = ["hero_id"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_MmoRoleState.prototype, "_level", {
        get: $util.oneOfGetter($oneOfFields = ["level"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_MmoRoleState.prototype, "_hp", {
        get: $util.oneOfGetter($oneOfFields = ["hp"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_MmoRoleState.prototype, "_max_hp", {
        get: $util.oneOfGetter($oneOfFields = ["max_hp"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_MmoRoleState.prototype, "_dead", {
        get: $util.oneOfGetter($oneOfFields = ["dead"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new PB_MmoRoleState instance using the specified properties.
     * @function create
     * @memberof PB_MmoRoleState
     * @static
     * @param {PB_MmoRoleState.$Properties=} [properties] Properties to set
     * @returns {PB_MmoRoleState} PB_MmoRoleState instance
     * @type {{
     *   (properties: PB_MmoRoleState.$Shape): PB_MmoRoleState & PB_MmoRoleState.$Shape;
     *   (properties?: PB_MmoRoleState.$Properties): PB_MmoRoleState;
     * }}
     */
    PB_MmoRoleState.create = function(properties) {
        return new PB_MmoRoleState(properties);
    };

    /**
     * Encodes the specified PB_MmoRoleState message. Does not implicitly {@link PB_MmoRoleState.verify|verify} messages.
     * @function encode
     * @memberof PB_MmoRoleState
     * @static
     * @param {PB_MmoRoleState.$Properties} message PB_MmoRoleState message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    PB_MmoRoleState.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.role_uid != null && $Object.hasOwnProperty.call(message, "role_uid"))
            writer.uint32(/* id 1, wireType 0 =*/8).int64(message.role_uid);
        if (message.obj_id != null && $Object.hasOwnProperty.call(message, "obj_id"))
            writer.uint32(/* id 2, wireType 0 =*/16).uint64(message.obj_id);
        if (message.scene_id != null && $Object.hasOwnProperty.call(message, "scene_id"))
            writer.uint32(/* id 3, wireType 0 =*/24).uint64(message.scene_id);
        if (message.role_name != null && $Object.hasOwnProperty.call(message, "role_name"))
            writer.uint32(/* id 4, wireType 2 =*/34).string(message.role_name);
        if (message.hero_id != null && $Object.hasOwnProperty.call(message, "hero_id"))
            writer.uint32(/* id 5, wireType 0 =*/40).int32(message.hero_id);
        if (message.level != null && $Object.hasOwnProperty.call(message, "level"))
            writer.uint32(/* id 6, wireType 0 =*/48).int32(message.level);
        if (message.hp != null && $Object.hasOwnProperty.call(message, "hp"))
            writer.uint32(/* id 7, wireType 0 =*/56).int32(message.hp);
        if (message.max_hp != null && $Object.hasOwnProperty.call(message, "max_hp"))
            writer.uint32(/* id 8, wireType 0 =*/64).int32(message.max_hp);
        if (message.dead != null && $Object.hasOwnProperty.call(message, "dead"))
            writer.uint32(/* id 9, wireType 0 =*/72).bool(message.dead);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a PB_MmoRoleState message from the specified reader or buffer.
     * @function decode
     * @memberof PB_MmoRoleState
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {PB_MmoRoleState & PB_MmoRoleState.$Shape} PB_MmoRoleState
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    PB_MmoRoleState.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.PB_MmoRoleState();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.role_uid = reader.int64();
                    message._role_uid = "role_uid";
                    continue;
                }
            case 2: {
                    if (wireType !== 0)
                        break;
                    message.obj_id = reader.uint64();
                    message._obj_id = "obj_id";
                    continue;
                }
            case 3: {
                    if (wireType !== 0)
                        break;
                    message.scene_id = reader.uint64();
                    message._scene_id = "scene_id";
                    continue;
                }
            case 4: {
                    if (wireType !== 2)
                        break;
                    message.role_name = reader.stringVerify();
                    message._role_name = "role_name";
                    continue;
                }
            case 5: {
                    if (wireType !== 0)
                        break;
                    message.hero_id = reader.int32();
                    message._hero_id = "hero_id";
                    continue;
                }
            case 6: {
                    if (wireType !== 0)
                        break;
                    message.level = reader.int32();
                    message._level = "level";
                    continue;
                }
            case 7: {
                    if (wireType !== 0)
                        break;
                    message.hp = reader.int32();
                    message._hp = "hp";
                    continue;
                }
            case 8: {
                    if (wireType !== 0)
                        break;
                    message.max_hp = reader.int32();
                    message._max_hp = "max_hp";
                    continue;
                }
            case 9: {
                    if (wireType !== 0)
                        break;
                    message.dead = reader.bool();
                    message._dead = "dead";
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return PB_MmoRoleState;
})();

export const PB_MmoEvent = $root.PB_MmoEvent = (() => {

    /**
     * Properties of a PB_MmoEvent.
     * @typedef {Object} PB_MmoEvent.$Properties
     * @property {number|null} [type] PB_MmoEvent type
     * @property {PB_MmoRoleState.$Properties|null} [state] PB_MmoEvent state
     * @property {number|null} [target_uid] PB_MmoEvent target_uid
     * @property {PB_Vector3.$Properties|null} [pos] PB_MmoEvent pos
     * @property {number|null} [value] PB_MmoEvent value
     * @property {Array.<number>|null} [viewers] PB_MmoEvent viewers
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */

    /**
     * Properties of a PB_MmoEvent.
     * @exports IPB_MmoEvent
     * @interface IPB_MmoEvent
     * @augments PB_MmoEvent.$Properties
     * @deprecated Use PB_MmoEvent.$Properties instead.
     */

    /**
     * Shape of a PB_MmoEvent.
     * @typedef {PB_MmoEvent.$Properties} PB_MmoEvent.$Shape
     */

    /**
     * Constructs a new PB_MmoEvent.
     * @exports PB_MmoEvent
     * @classdesc Represents a PB_MmoEvent.
     * @constructor
     * @param {PB_MmoEvent.$Properties=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
     */
    const PB_MmoEvent = function (properties) {
        this.viewers = [];
        if (properties)
            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    };

    /**
     * PB_MmoEvent type.
     * @member {number|null|undefined} type
     * @memberof PB_MmoEvent
     * @instance
     */
    PB_MmoEvent.prototype.type = null;

    /**
     * PB_MmoEvent state.
     * @member {PB_MmoRoleState.$Properties|null|undefined} state
     * @memberof PB_MmoEvent
     * @instance
     */
    PB_MmoEvent.prototype.state = null;

    /**
     * PB_MmoEvent target_uid.
     * @member {number|null|undefined} target_uid
     * @memberof PB_MmoEvent
     * @instance
     */
    PB_MmoEvent.prototype.target_uid = null;

    /**
     * PB_MmoEvent pos.
     * @member {PB_Vector3.$Properties|null|undefined} pos
     * @memberof PB_MmoEvent
     * @instance
     */
    PB_MmoEvent.prototype.pos = null;

    /**
     * PB_MmoEvent value.
     * @member {number|null|undefined} value
     * @memberof PB_MmoEvent
     * @instance
     */
    PB_MmoEvent.prototype.value = null;

    /**
     * PB_MmoEvent viewers.
     * @member {Array.<number>} viewers
     * @memberof PB_MmoEvent
     * @instance
     */
    PB_MmoEvent.prototype.viewers = $util.emptyArray;

    // OneOf field names bound to virtual getters and setters
    let $oneOfFields;

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_MmoEvent.prototype, "_type", {
        get: $util.oneOfGetter($oneOfFields = ["type"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_MmoEvent.prototype, "_state", {
        get: $util.oneOfGetter($oneOfFields = ["state"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_MmoEvent.prototype, "_target_uid", {
        get: $util.oneOfGetter($oneOfFields = ["target_uid"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_MmoEvent.prototype, "_pos", {
        get: $util.oneOfGetter($oneOfFields = ["pos"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    // Virtual OneOf for proto3 optional field
    $Object.defineProperty(PB_MmoEvent.prototype, "_value", {
        get: $util.oneOfGetter($oneOfFields = ["value"]),
        set: $util.oneOfSetter($oneOfFields)
    });

    /**
     * Creates a new PB_MmoEvent instance using the specified properties.
     * @function create
     * @memberof PB_MmoEvent
     * @static
     * @param {PB_MmoEvent.$Properties=} [properties] Properties to set
     * @returns {PB_MmoEvent} PB_MmoEvent instance
     * @type {{
     *   (properties: PB_MmoEvent.$Shape): PB_MmoEvent & PB_MmoEvent.$Shape;
     *   (properties?: PB_MmoEvent.$Properties): PB_MmoEvent;
     * }}
     */
    PB_MmoEvent.create = function(properties) {
        return new PB_MmoEvent(properties);
    };

    /**
     * Encodes the specified PB_MmoEvent message. Does not implicitly {@link PB_MmoEvent.verify|verify} messages.
     * @function encode
     * @memberof PB_MmoEvent
     * @static
     * @param {PB_MmoEvent.$Properties} message PB_MmoEvent message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    PB_MmoEvent.encode = function (message, writer, _depth) {
        if (!writer)
            writer = $Writer.create();
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw $Error("max depth exceeded");
        if (message.type != null && $Object.hasOwnProperty.call(message, "type"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.type);
        if (message.state != null && $Object.hasOwnProperty.call(message, "state"))
            $root.PB_MmoRoleState.encode(message.state, writer.uint32(/* id 2, wireType 2 =*/18).fork(), _depth + 1).ldelim();
        if (message.target_uid != null && $Object.hasOwnProperty.call(message, "target_uid"))
            writer.uint32(/* id 3, wireType 0 =*/24).int64(message.target_uid);
        if (message.pos != null && $Object.hasOwnProperty.call(message, "pos"))
            $root.PB_Vector3.encode(message.pos, writer.uint32(/* id 4, wireType 2 =*/34).fork(), _depth + 1).ldelim();
        if (message.value != null && $Object.hasOwnProperty.call(message, "value"))
            writer.uint32(/* id 5, wireType 0 =*/40).int32(message.value);
        if (message.viewers != null && message.viewers.length)
            writer.uint32(/* id 6, wireType 2 =*/50).uint64s(message.viewers);
        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
            for (let i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Decodes a PB_MmoEvent message from the specified reader or buffer.
     * @function decode
     * @memberof PB_MmoEvent
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {PB_MmoEvent & PB_MmoEvent.$Shape} PB_MmoEvent
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    PB_MmoEvent.decode = function (reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === $undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.PB_MmoEvent();
        while (reader.pos < end) {
            let start = reader.pos;
            let tag = reader.tag();
            if (tag === _end) {
                _end = $undefined;
                break;
            }
            let wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 0)
                        break;
                    message.type = reader.int32();
                    message._type = "type";
                    continue;
                }
            case 2: {
                    if (wireType !== 2)
                        break;
                    message.state = $root.PB_MmoRoleState.decode(reader, reader.uint32(), $undefined, _depth + 1, message.state);
                    message._state = "state";
                    continue;
                }
            case 3: {
                    if (wireType !== 0)
                        break;
                    message.target_uid = reader.int64();
                    message._target_uid = "target_uid";
                    continue;
                }
            case 4: {
                    if (wireType !== 2)
                        break;
                    message.pos = $root.PB_Vector3.decode(reader, reader.uint32(), $undefined, _depth + 1, message.pos);
                    message._pos = "pos";
                    continue;
                }
            case 5: {
                    if (wireType !== 0)
                        break;
                    message.value = reader.int32();
                    message._value = "value";
                    continue;
                }
            case 6: {
                    if (wireType === 2) {
                        if (!(message.viewers && message.viewers.length))
                            message.viewers = [];
                        reader.uint64s(message.viewers);
                        continue;
                    }
                    if (wireType !== 0)
                        break;
                    if (!(message.viewers && message.viewers.length))
                        message.viewers = [];
                    message.viewers.push(reader.uint64());
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            if (!reader.discardUnknown) {
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
        }
        if (_end !== $undefined)
            throw $Error("missing end group");
        return message;
    };

    return PB_MmoEvent;
})();

export {
  $root as default
};
