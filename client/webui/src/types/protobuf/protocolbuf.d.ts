import * as $protobuf from "protobufjs";

/**
 * Properties of a P_ServerConnectResult.
 * @deprecated Use P_ServerConnectResult.$Properties instead.
 */
export interface IP_ServerConnectResult extends P_ServerConnectResult.$Properties {
}

/** Represents a P_ServerConnectResult. */
export class P_ServerConnectResult {

    /**
     * Constructs a new P_ServerConnectResult.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_ServerConnectResult.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_ServerConnectResult success. */
    success?: (boolean|null);

    /** P_ServerConnectResult error. */
    error?: (string|null);

    /** P_ServerConnectResult disconnect. */
    disconnect?: (boolean|null);

    /**
     * Creates a new P_ServerConnectResult instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_ServerConnectResult instance
     */
    static create(properties: P_ServerConnectResult.$Shape): P_ServerConnectResult & P_ServerConnectResult.$Shape;
    static create(properties?: P_ServerConnectResult.$Properties): P_ServerConnectResult;

    /**
     * Encodes the specified P_ServerConnectResult message. Does not implicitly {@link P_ServerConnectResult.verify|verify} messages.
     * @param message P_ServerConnectResult message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_ServerConnectResult.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_ServerConnectResult message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_ServerConnectResult & P_ServerConnectResult.$Shape} P_ServerConnectResult
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_ServerConnectResult & P_ServerConnectResult.$Shape;
}

export namespace P_ServerConnectResult {

    /** Properties of a P_ServerConnectResult. */
    interface $Properties {

        /** P_ServerConnectResult success */
        success?: (boolean|null);

        /** P_ServerConnectResult error */
        error?: (string|null);

        /** P_ServerConnectResult disconnect */
        disconnect?: (boolean|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_ServerConnectResult. */
    type $Shape = P_ServerConnectResult.$Properties;
}

/**
 * Properties of a P_DBHeartbeat.
 * @deprecated Use P_DBHeartbeat.$Properties instead.
 */
export interface IP_DBHeartbeat extends P_DBHeartbeat.$Properties {
}

/** Represents a P_DBHeartbeat. */
export class P_DBHeartbeat {

    /**
     * Constructs a new P_DBHeartbeat.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_DBHeartbeat.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_DBHeartbeat server_id. */
    server_id?: (number|null);

    /** P_DBHeartbeat time. */
    time?: (number|null);

    /**
     * Creates a new P_DBHeartbeat instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_DBHeartbeat instance
     */
    static create(properties: P_DBHeartbeat.$Shape): P_DBHeartbeat & P_DBHeartbeat.$Shape;
    static create(properties?: P_DBHeartbeat.$Properties): P_DBHeartbeat;

    /**
     * Encodes the specified P_DBHeartbeat message. Does not implicitly {@link P_DBHeartbeat.verify|verify} messages.
     * @param message P_DBHeartbeat message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_DBHeartbeat.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_DBHeartbeat message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_DBHeartbeat & P_DBHeartbeat.$Shape} P_DBHeartbeat
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_DBHeartbeat & P_DBHeartbeat.$Shape;
}

export namespace P_DBHeartbeat {

    /** Properties of a P_DBHeartbeat. */
    interface $Properties {

        /** P_DBHeartbeat server_id */
        server_id?: (number|null);

        /** P_DBHeartbeat time */
        time?: (number|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_DBHeartbeat. */
    type $Shape = P_DBHeartbeat.$Properties;
}

/**
 * Properties of a P_ServerlDataDb_C.
 * @deprecated Use P_ServerlDataDb_C.$Properties instead.
 */
export interface IP_ServerlDataDb_C extends P_ServerlDataDb_C.$Properties {
}

/** Represents a P_ServerlDataDb_C. */
export class P_ServerlDataDb_C {

    /**
     * Constructs a new P_ServerlDataDb_C.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_ServerlDataDb_C.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_ServerlDataDb_C req_type. */
    req_type?: (number|null);

    /** P_ServerlDataDb_C server_global_data. */
    server_global_data?: (PB_ServerGlobalData.$Properties|null);

    /**
     * Creates a new P_ServerlDataDb_C instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_ServerlDataDb_C instance
     */
    static create(properties: P_ServerlDataDb_C.$Shape): P_ServerlDataDb_C & P_ServerlDataDb_C.$Shape;
    static create(properties?: P_ServerlDataDb_C.$Properties): P_ServerlDataDb_C;

    /**
     * Encodes the specified P_ServerlDataDb_C message. Does not implicitly {@link P_ServerlDataDb_C.verify|verify} messages.
     * @param message P_ServerlDataDb_C message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_ServerlDataDb_C.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_ServerlDataDb_C message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_ServerlDataDb_C & P_ServerlDataDb_C.$Shape} P_ServerlDataDb_C
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_ServerlDataDb_C & P_ServerlDataDb_C.$Shape;
}

export namespace P_ServerlDataDb_C {

    /** Properties of a P_ServerlDataDb_C. */
    interface $Properties {

        /** P_ServerlDataDb_C req_type */
        req_type?: (number|null);

        /** P_ServerlDataDb_C server_global_data */
        server_global_data?: (PB_ServerGlobalData.$Properties|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_ServerlDataDb_C. */
    type $Shape = P_ServerlDataDb_C.$Properties;
}

/**
 * Properties of a P_ServerlDataDb_S.
 * @deprecated Use P_ServerlDataDb_S.$Properties instead.
 */
export interface IP_ServerlDataDb_S extends P_ServerlDataDb_S.$Properties {
}

/** Represents a P_ServerlDataDb_S. */
export class P_ServerlDataDb_S {

    /**
     * Constructs a new P_ServerlDataDb_S.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_ServerlDataDb_S.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_ServerlDataDb_S req_type. */
    req_type?: (number|null);

    /** P_ServerlDataDb_S save_ret. */
    save_ret?: (number|null);

    /** P_ServerlDataDb_S server_global_data. */
    server_global_data?: (PB_ServerGlobalData.$Properties|null);

    /**
     * Creates a new P_ServerlDataDb_S instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_ServerlDataDb_S instance
     */
    static create(properties: P_ServerlDataDb_S.$Shape): P_ServerlDataDb_S & P_ServerlDataDb_S.$Shape;
    static create(properties?: P_ServerlDataDb_S.$Properties): P_ServerlDataDb_S;

    /**
     * Encodes the specified P_ServerlDataDb_S message. Does not implicitly {@link P_ServerlDataDb_S.verify|verify} messages.
     * @param message P_ServerlDataDb_S message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_ServerlDataDb_S.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_ServerlDataDb_S message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_ServerlDataDb_S & P_ServerlDataDb_S.$Shape} P_ServerlDataDb_S
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_ServerlDataDb_S & P_ServerlDataDb_S.$Shape;
}

export namespace P_ServerlDataDb_S {

    /** Properties of a P_ServerlDataDb_S. */
    interface $Properties {

        /** P_ServerlDataDb_S req_type */
        req_type?: (number|null);

        /** P_ServerlDataDb_S save_ret */
        save_ret?: (number|null);

        /** P_ServerlDataDb_S server_global_data */
        server_global_data?: (PB_ServerGlobalData.$Properties|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_ServerlDataDb_S. */
    type $Shape = P_ServerlDataDb_S.$Properties;
}

/**
 * Properties of a P_GlobalDataDb_C.
 * @deprecated Use P_GlobalDataDb_C.$Properties instead.
 */
export interface IP_GlobalDataDb_C extends P_GlobalDataDb_C.$Properties {
}

/** Represents a P_GlobalDataDb_C. */
export class P_GlobalDataDb_C {

    /**
     * Constructs a new P_GlobalDataDb_C.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_GlobalDataDb_C.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_GlobalDataDb_C req_type. */
    req_type?: (number|null);

    /** P_GlobalDataDb_C datas. */
    datas: PB_GlobalDataDbNode.$Properties[];

    /**
     * Creates a new P_GlobalDataDb_C instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_GlobalDataDb_C instance
     */
    static create(properties: P_GlobalDataDb_C.$Shape): P_GlobalDataDb_C & P_GlobalDataDb_C.$Shape;
    static create(properties?: P_GlobalDataDb_C.$Properties): P_GlobalDataDb_C;

    /**
     * Encodes the specified P_GlobalDataDb_C message. Does not implicitly {@link P_GlobalDataDb_C.verify|verify} messages.
     * @param message P_GlobalDataDb_C message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_GlobalDataDb_C.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_GlobalDataDb_C message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_GlobalDataDb_C & P_GlobalDataDb_C.$Shape} P_GlobalDataDb_C
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_GlobalDataDb_C & P_GlobalDataDb_C.$Shape;
}

export namespace P_GlobalDataDb_C {

    /** Properties of a P_GlobalDataDb_C. */
    interface $Properties {

        /** P_GlobalDataDb_C req_type */
        req_type?: (number|null);

        /** P_GlobalDataDb_C datas */
        datas?: (PB_GlobalDataDbNode.$Properties[]|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_GlobalDataDb_C. */
    type $Shape = P_GlobalDataDb_C.$Properties;
}

/**
 * Properties of a P_GlobalDataDb_S.
 * @deprecated Use P_GlobalDataDb_S.$Properties instead.
 */
export interface IP_GlobalDataDb_S extends P_GlobalDataDb_S.$Properties {
}

/** Represents a P_GlobalDataDb_S. */
export class P_GlobalDataDb_S {

    /**
     * Constructs a new P_GlobalDataDb_S.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_GlobalDataDb_S.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_GlobalDataDb_S req_type. */
    req_type?: (number|null);

    /** P_GlobalDataDb_S datas. */
    datas: PB_GlobalDataDbNode.$Properties[];

    /**
     * Creates a new P_GlobalDataDb_S instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_GlobalDataDb_S instance
     */
    static create(properties: P_GlobalDataDb_S.$Shape): P_GlobalDataDb_S & P_GlobalDataDb_S.$Shape;
    static create(properties?: P_GlobalDataDb_S.$Properties): P_GlobalDataDb_S;

    /**
     * Encodes the specified P_GlobalDataDb_S message. Does not implicitly {@link P_GlobalDataDb_S.verify|verify} messages.
     * @param message P_GlobalDataDb_S message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_GlobalDataDb_S.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_GlobalDataDb_S message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_GlobalDataDb_S & P_GlobalDataDb_S.$Shape} P_GlobalDataDb_S
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_GlobalDataDb_S & P_GlobalDataDb_S.$Shape;
}

export namespace P_GlobalDataDb_S {

    /** Properties of a P_GlobalDataDb_S. */
    interface $Properties {

        /** P_GlobalDataDb_S req_type */
        req_type?: (number|null);

        /** P_GlobalDataDb_S datas */
        datas?: (PB_GlobalDataDbNode.$Properties[]|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_GlobalDataDb_S. */
    type $Shape = P_GlobalDataDb_S.$Properties;
}

/**
 * Properties of a P_ArenaDb_C.
 * @deprecated Use P_ArenaDb_C.$Properties instead.
 */
export interface IP_ArenaDb_C extends P_ArenaDb_C.$Properties {
}

/** Represents a P_ArenaDb_C. */
export class P_ArenaDb_C {

    /**
     * Constructs a new P_ArenaDb_C.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_ArenaDb_C.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_ArenaDb_C req_type. */
    req_type?: (number|null);

    /** P_ArenaDb_C datas. */
    datas: PB_ArenaUserData.$Properties[];

    /**
     * Creates a new P_ArenaDb_C instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_ArenaDb_C instance
     */
    static create(properties: P_ArenaDb_C.$Shape): P_ArenaDb_C & P_ArenaDb_C.$Shape;
    static create(properties?: P_ArenaDb_C.$Properties): P_ArenaDb_C;

    /**
     * Encodes the specified P_ArenaDb_C message. Does not implicitly {@link P_ArenaDb_C.verify|verify} messages.
     * @param message P_ArenaDb_C message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_ArenaDb_C.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_ArenaDb_C message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_ArenaDb_C & P_ArenaDb_C.$Shape} P_ArenaDb_C
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_ArenaDb_C & P_ArenaDb_C.$Shape;
}

export namespace P_ArenaDb_C {

    /** Properties of a P_ArenaDb_C. */
    interface $Properties {

        /** P_ArenaDb_C req_type */
        req_type?: (number|null);

        /** P_ArenaDb_C datas */
        datas?: (PB_ArenaUserData.$Properties[]|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_ArenaDb_C. */
    type $Shape = P_ArenaDb_C.$Properties;
}

/**
 * Properties of a P_ArenaDb_S.
 * @deprecated Use P_ArenaDb_S.$Properties instead.
 */
export interface IP_ArenaDb_S extends P_ArenaDb_S.$Properties {
}

/** Represents a P_ArenaDb_S. */
export class P_ArenaDb_S {

    /**
     * Constructs a new P_ArenaDb_S.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_ArenaDb_S.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_ArenaDb_S req_type. */
    req_type?: (number|null);

    /** P_ArenaDb_S save_ret. */
    save_ret?: (number|null);

    /** P_ArenaDb_S datas. */
    datas: PB_ArenaUserData.$Properties[];

    /**
     * Creates a new P_ArenaDb_S instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_ArenaDb_S instance
     */
    static create(properties: P_ArenaDb_S.$Shape): P_ArenaDb_S & P_ArenaDb_S.$Shape;
    static create(properties?: P_ArenaDb_S.$Properties): P_ArenaDb_S;

    /**
     * Encodes the specified P_ArenaDb_S message. Does not implicitly {@link P_ArenaDb_S.verify|verify} messages.
     * @param message P_ArenaDb_S message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_ArenaDb_S.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_ArenaDb_S message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_ArenaDb_S & P_ArenaDb_S.$Shape} P_ArenaDb_S
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_ArenaDb_S & P_ArenaDb_S.$Shape;
}

export namespace P_ArenaDb_S {

    /** Properties of a P_ArenaDb_S. */
    interface $Properties {

        /** P_ArenaDb_S req_type */
        req_type?: (number|null);

        /** P_ArenaDb_S save_ret */
        save_ret?: (number|null);

        /** P_ArenaDb_S datas */
        datas?: (PB_ArenaUserData.$Properties[]|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_ArenaDb_S. */
    type $Shape = P_ArenaDb_S.$Properties;
}

/**
 * Properties of a P_RankDb_C.
 * @deprecated Use P_RankDb_C.$Properties instead.
 */
export interface IP_RankDb_C extends P_RankDb_C.$Properties {
}

/** Represents a P_RankDb_C. */
export class P_RankDb_C {

    /**
     * Constructs a new P_RankDb_C.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_RankDb_C.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_RankDb_C req_type. */
    req_type?: (number|null);

    /** P_RankDb_C rank_type. */
    rank_type?: (number|null);

    /** P_RankDb_C datas. */
    datas: PB_RankNode.$Properties[];

    /**
     * Creates a new P_RankDb_C instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_RankDb_C instance
     */
    static create(properties: P_RankDb_C.$Shape): P_RankDb_C & P_RankDb_C.$Shape;
    static create(properties?: P_RankDb_C.$Properties): P_RankDb_C;

    /**
     * Encodes the specified P_RankDb_C message. Does not implicitly {@link P_RankDb_C.verify|verify} messages.
     * @param message P_RankDb_C message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_RankDb_C.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_RankDb_C message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_RankDb_C & P_RankDb_C.$Shape} P_RankDb_C
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_RankDb_C & P_RankDb_C.$Shape;
}

export namespace P_RankDb_C {

    /** Properties of a P_RankDb_C. */
    interface $Properties {

        /** P_RankDb_C req_type */
        req_type?: (number|null);

        /** P_RankDb_C rank_type */
        rank_type?: (number|null);

        /** P_RankDb_C datas */
        datas?: (PB_RankNode.$Properties[]|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_RankDb_C. */
    type $Shape = P_RankDb_C.$Properties;
}

/**
 * Properties of a P_RankDb_S.
 * @deprecated Use P_RankDb_S.$Properties instead.
 */
export interface IP_RankDb_S extends P_RankDb_S.$Properties {
}

/** Represents a P_RankDb_S. */
export class P_RankDb_S {

    /**
     * Constructs a new P_RankDb_S.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_RankDb_S.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_RankDb_S req_type. */
    req_type?: (number|null);

    /** P_RankDb_S save_ret. */
    save_ret?: (number|null);

    /** P_RankDb_S rank_type. */
    rank_type?: (number|null);

    /** P_RankDb_S datas. */
    datas: PB_RankNode.$Properties[];

    /**
     * Creates a new P_RankDb_S instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_RankDb_S instance
     */
    static create(properties: P_RankDb_S.$Shape): P_RankDb_S & P_RankDb_S.$Shape;
    static create(properties?: P_RankDb_S.$Properties): P_RankDb_S;

    /**
     * Encodes the specified P_RankDb_S message. Does not implicitly {@link P_RankDb_S.verify|verify} messages.
     * @param message P_RankDb_S message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_RankDb_S.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_RankDb_S message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_RankDb_S & P_RankDb_S.$Shape} P_RankDb_S
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_RankDb_S & P_RankDb_S.$Shape;
}

export namespace P_RankDb_S {

    /** Properties of a P_RankDb_S. */
    interface $Properties {

        /** P_RankDb_S req_type */
        req_type?: (number|null);

        /** P_RankDb_S save_ret */
        save_ret?: (number|null);

        /** P_RankDb_S rank_type */
        rank_type?: (number|null);

        /** P_RankDb_S datas */
        datas?: (PB_RankNode.$Properties[]|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_RankDb_S. */
    type $Shape = P_RankDb_S.$Properties;
}

/** PE_ACTIVITY_STATE_DB_REQ_TYPE enum. */
export enum PE_ACTIVITY_STATE_DB_REQ_TYPE {

    /** PE_ACTIVITY_STATE_DB_REQ_LOAD value */
    PE_ACTIVITY_STATE_DB_REQ_LOAD = 0,

    /** PE_ACTIVITY_STATE_DB_REQ_SAVE value */
    PE_ACTIVITY_STATE_DB_REQ_SAVE = 1
}

/**
 * Properties of a P_ActivityStateDb_C.
 * @deprecated Use P_ActivityStateDb_C.$Properties instead.
 */
export interface IP_ActivityStateDb_C extends P_ActivityStateDb_C.$Properties {
}

/** Represents a P_ActivityStateDb_C. */
export class P_ActivityStateDb_C {

    /**
     * Constructs a new P_ActivityStateDb_C.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_ActivityStateDb_C.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_ActivityStateDb_C req_type. */
    req_type?: (number|null);

    /** P_ActivityStateDb_C server_id. */
    server_id?: (number|null);

    /** P_ActivityStateDb_C states. */
    states: PB_ActivityState.$Properties[];

    /**
     * Creates a new P_ActivityStateDb_C instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_ActivityStateDb_C instance
     */
    static create(properties: P_ActivityStateDb_C.$Shape): P_ActivityStateDb_C & P_ActivityStateDb_C.$Shape;
    static create(properties?: P_ActivityStateDb_C.$Properties): P_ActivityStateDb_C;

    /**
     * Encodes the specified P_ActivityStateDb_C message. Does not implicitly {@link P_ActivityStateDb_C.verify|verify} messages.
     * @param message P_ActivityStateDb_C message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_ActivityStateDb_C.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_ActivityStateDb_C message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_ActivityStateDb_C & P_ActivityStateDb_C.$Shape} P_ActivityStateDb_C
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_ActivityStateDb_C & P_ActivityStateDb_C.$Shape;
}

export namespace P_ActivityStateDb_C {

    /** Properties of a P_ActivityStateDb_C. */
    interface $Properties {

        /** P_ActivityStateDb_C req_type */
        req_type?: (number|null);

        /** P_ActivityStateDb_C server_id */
        server_id?: (number|null);

        /** P_ActivityStateDb_C states */
        states?: (PB_ActivityState.$Properties[]|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_ActivityStateDb_C. */
    type $Shape = P_ActivityStateDb_C.$Properties;
}

/**
 * Properties of a P_ActivityStateDb_S.
 * @deprecated Use P_ActivityStateDb_S.$Properties instead.
 */
export interface IP_ActivityStateDb_S extends P_ActivityStateDb_S.$Properties {
}

/** Represents a P_ActivityStateDb_S. */
export class P_ActivityStateDb_S {

    /**
     * Constructs a new P_ActivityStateDb_S.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_ActivityStateDb_S.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_ActivityStateDb_S req_type. */
    req_type?: (number|null);

    /** P_ActivityStateDb_S ret. */
    ret?: (number|null);

    /** P_ActivityStateDb_S server_id. */
    server_id?: (number|null);

    /** P_ActivityStateDb_S states. */
    states: PB_ActivityState.$Properties[];

    /**
     * Creates a new P_ActivityStateDb_S instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_ActivityStateDb_S instance
     */
    static create(properties: P_ActivityStateDb_S.$Shape): P_ActivityStateDb_S & P_ActivityStateDb_S.$Shape;
    static create(properties?: P_ActivityStateDb_S.$Properties): P_ActivityStateDb_S;

    /**
     * Encodes the specified P_ActivityStateDb_S message. Does not implicitly {@link P_ActivityStateDb_S.verify|verify} messages.
     * @param message P_ActivityStateDb_S message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_ActivityStateDb_S.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_ActivityStateDb_S message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_ActivityStateDb_S & P_ActivityStateDb_S.$Shape} P_ActivityStateDb_S
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_ActivityStateDb_S & P_ActivityStateDb_S.$Shape;
}

export namespace P_ActivityStateDb_S {

    /** Properties of a P_ActivityStateDb_S. */
    interface $Properties {

        /** P_ActivityStateDb_S req_type */
        req_type?: (number|null);

        /** P_ActivityStateDb_S ret */
        ret?: (number|null);

        /** P_ActivityStateDb_S server_id */
        server_id?: (number|null);

        /** P_ActivityStateDb_S states */
        states?: (PB_ActivityState.$Properties[]|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_ActivityStateDb_S. */
    type $Shape = P_ActivityStateDb_S.$Properties;
}

/** PE_SaveRoleData_C enum. */
export enum PE_SaveRoleData_C {

    /** PE_SAVE_TYPE_CREATE value */
    PE_SAVE_TYPE_CREATE = 0,

    /** PE_SAVE_TYPE_UPDATE value */
    PE_SAVE_TYPE_UPDATE = 1,

    /** PE_SAVE_TYPE_UPDATE_CACHE value */
    PE_SAVE_TYPE_UPDATE_CACHE = 2
}

/**
 * Properties of a P_SaveRoleData_C.
 * @deprecated Use P_SaveRoleData_C.$Properties instead.
 */
export interface IP_SaveRoleData_C extends P_SaveRoleData_C.$Properties {
}

/** Represents a P_SaveRoleData_C. */
export class P_SaveRoleData_C {

    /**
     * Constructs a new P_SaveRoleData_C.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_SaveRoleData_C.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_SaveRoleData_C req_type. */
    req_type?: (number|null);

    /** P_SaveRoleData_C netid. */
    netid?: (number|null);

    /** P_SaveRoleData_C role_data. */
    role_data?: (PB_RoleData.$Properties|null);

    /** P_SaveRoleData_C server_id. */
    server_id?: (number|null);

    /**
     * Creates a new P_SaveRoleData_C instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_SaveRoleData_C instance
     */
    static create(properties: P_SaveRoleData_C.$Shape): P_SaveRoleData_C & P_SaveRoleData_C.$Shape;
    static create(properties?: P_SaveRoleData_C.$Properties): P_SaveRoleData_C;

    /**
     * Encodes the specified P_SaveRoleData_C message. Does not implicitly {@link P_SaveRoleData_C.verify|verify} messages.
     * @param message P_SaveRoleData_C message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_SaveRoleData_C.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_SaveRoleData_C message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_SaveRoleData_C & P_SaveRoleData_C.$Shape} P_SaveRoleData_C
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_SaveRoleData_C & P_SaveRoleData_C.$Shape;
}

export namespace P_SaveRoleData_C {

    /** Properties of a P_SaveRoleData_C. */
    interface $Properties {

        /** P_SaveRoleData_C req_type */
        req_type?: (number|null);

        /** P_SaveRoleData_C netid */
        netid?: (number|null);

        /** P_SaveRoleData_C role_data */
        role_data?: (PB_RoleData.$Properties|null);

        /** P_SaveRoleData_C server_id */
        server_id?: (number|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_SaveRoleData_C. */
    type $Shape = P_SaveRoleData_C.$Properties;
}

/**
 * Properties of a P_SaveRoleData_S.
 * @deprecated Use P_SaveRoleData_S.$Properties instead.
 */
export interface IP_SaveRoleData_S extends P_SaveRoleData_S.$Properties {
}

/** Represents a P_SaveRoleData_S. */
export class P_SaveRoleData_S {

    /**
     * Constructs a new P_SaveRoleData_S.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_SaveRoleData_S.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_SaveRoleData_S req_type. */
    req_type?: (number|null);

    /** P_SaveRoleData_S netid. */
    netid?: (number|null);

    /** P_SaveRoleData_S ret. */
    ret?: (number|null);

    /** P_SaveRoleData_S create_role_data. */
    create_role_data?: (PB_RoleData.$Properties|null);

    /**
     * Creates a new P_SaveRoleData_S instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_SaveRoleData_S instance
     */
    static create(properties: P_SaveRoleData_S.$Shape): P_SaveRoleData_S & P_SaveRoleData_S.$Shape;
    static create(properties?: P_SaveRoleData_S.$Properties): P_SaveRoleData_S;

    /**
     * Encodes the specified P_SaveRoleData_S message. Does not implicitly {@link P_SaveRoleData_S.verify|verify} messages.
     * @param message P_SaveRoleData_S message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_SaveRoleData_S.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_SaveRoleData_S message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_SaveRoleData_S & P_SaveRoleData_S.$Shape} P_SaveRoleData_S
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_SaveRoleData_S & P_SaveRoleData_S.$Shape;
}

export namespace P_SaveRoleData_S {

    /** Properties of a P_SaveRoleData_S. */
    interface $Properties {

        /** P_SaveRoleData_S req_type */
        req_type?: (number|null);

        /** P_SaveRoleData_S netid */
        netid?: (number|null);

        /** P_SaveRoleData_S ret */
        ret?: (number|null);

        /** P_SaveRoleData_S create_role_data */
        create_role_data?: (PB_RoleData.$Properties|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_SaveRoleData_S. */
    type $Shape = P_SaveRoleData_S.$Properties;
}

/** PE_InitRoleData_C enum. */
export enum PE_InitRoleData_C {

    /** PE_INIT_TYPE_INIT value */
    PE_INIT_TYPE_INIT = 0,

    /** PE_INIT_TYPE_LOGIN value */
    PE_INIT_TYPE_LOGIN = 1,

    /** PE_INIT_TYPE_FIND value */
    PE_INIT_TYPE_FIND = 2
}

/**
 * Properties of a P_InitRoleData_C.
 * @deprecated Use P_InitRoleData_C.$Properties instead.
 */
export interface IP_InitRoleData_C extends P_InitRoleData_C.$Properties {
}

/** Represents a P_InitRoleData_C. */
export class P_InitRoleData_C {

    /**
     * Constructs a new P_InitRoleData_C.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_InitRoleData_C.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_InitRoleData_C req_type. */
    req_type?: (number|null);

    /** P_InitRoleData_C uid. */
    uid?: (number|null);

    /** P_InitRoleData_C user_name. */
    user_name?: (string|null);

    /** P_InitRoleData_C netid. */
    netid?: (number|null);

    /**
     * Creates a new P_InitRoleData_C instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_InitRoleData_C instance
     */
    static create(properties: P_InitRoleData_C.$Shape): P_InitRoleData_C & P_InitRoleData_C.$Shape;
    static create(properties?: P_InitRoleData_C.$Properties): P_InitRoleData_C;

    /**
     * Encodes the specified P_InitRoleData_C message. Does not implicitly {@link P_InitRoleData_C.verify|verify} messages.
     * @param message P_InitRoleData_C message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_InitRoleData_C.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_InitRoleData_C message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_InitRoleData_C & P_InitRoleData_C.$Shape} P_InitRoleData_C
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_InitRoleData_C & P_InitRoleData_C.$Shape;
}

export namespace P_InitRoleData_C {

    /** Properties of a P_InitRoleData_C. */
    interface $Properties {

        /** P_InitRoleData_C req_type */
        req_type?: (number|null);

        /** P_InitRoleData_C uid */
        uid?: (number|null);

        /** P_InitRoleData_C user_name */
        user_name?: (string|null);

        /** P_InitRoleData_C netid */
        netid?: (number|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_InitRoleData_C. */
    type $Shape = P_InitRoleData_C.$Properties;
}

/**
 * Properties of a P_InitRoleData_S.
 * @deprecated Use P_InitRoleData_S.$Properties instead.
 */
export interface IP_InitRoleData_S extends P_InitRoleData_S.$Properties {
}

/** Represents a P_InitRoleData_S. */
export class P_InitRoleData_S {

    /**
     * Constructs a new P_InitRoleData_S.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_InitRoleData_S.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_InitRoleData_S req_type. */
    req_type?: (number|null);

    /** P_InitRoleData_S role_data. */
    role_data?: (PB_RoleData.$Properties|null);

    /** P_InitRoleData_S user_name. */
    user_name?: (string|null);

    /** P_InitRoleData_S netid. */
    netid?: (number|null);

    /** P_InitRoleData_S ret. */
    ret?: (number|null);

    /** P_InitRoleData_S uid. */
    uid?: (number|null);

    /**
     * Creates a new P_InitRoleData_S instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_InitRoleData_S instance
     */
    static create(properties: P_InitRoleData_S.$Shape): P_InitRoleData_S & P_InitRoleData_S.$Shape;
    static create(properties?: P_InitRoleData_S.$Properties): P_InitRoleData_S;

    /**
     * Encodes the specified P_InitRoleData_S message. Does not implicitly {@link P_InitRoleData_S.verify|verify} messages.
     * @param message P_InitRoleData_S message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_InitRoleData_S.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_InitRoleData_S message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_InitRoleData_S & P_InitRoleData_S.$Shape} P_InitRoleData_S
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_InitRoleData_S & P_InitRoleData_S.$Shape;
}

export namespace P_InitRoleData_S {

    /** Properties of a P_InitRoleData_S. */
    interface $Properties {

        /** P_InitRoleData_S req_type */
        req_type?: (number|null);

        /** P_InitRoleData_S role_data */
        role_data?: (PB_RoleData.$Properties|null);

        /** P_InitRoleData_S user_name */
        user_name?: (string|null);

        /** P_InitRoleData_S netid */
        netid?: (number|null);

        /** P_InitRoleData_S ret */
        ret?: (number|null);

        /** P_InitRoleData_S uid */
        uid?: (number|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_InitRoleData_S. */
    type $Shape = P_InitRoleData_S.$Properties;
}

/**
 * Properties of a P_SaveMultipleRoleData_C.
 * @deprecated Use P_SaveMultipleRoleData_C.$Properties instead.
 */
export interface IP_SaveMultipleRoleData_C extends P_SaveMultipleRoleData_C.$Properties {
}

/** Represents a P_SaveMultipleRoleData_C. */
export class P_SaveMultipleRoleData_C {

    /**
     * Constructs a new P_SaveMultipleRoleData_C.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_SaveMultipleRoleData_C.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_SaveMultipleRoleData_C req_type. */
    req_type?: (number|null);

    /** P_SaveMultipleRoleData_C datas. */
    datas: P_SaveRoleData_C.$Properties[];

    /**
     * Creates a new P_SaveMultipleRoleData_C instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_SaveMultipleRoleData_C instance
     */
    static create(properties: P_SaveMultipleRoleData_C.$Shape): P_SaveMultipleRoleData_C & P_SaveMultipleRoleData_C.$Shape;
    static create(properties?: P_SaveMultipleRoleData_C.$Properties): P_SaveMultipleRoleData_C;

    /**
     * Encodes the specified P_SaveMultipleRoleData_C message. Does not implicitly {@link P_SaveMultipleRoleData_C.verify|verify} messages.
     * @param message P_SaveMultipleRoleData_C message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_SaveMultipleRoleData_C.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_SaveMultipleRoleData_C message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_SaveMultipleRoleData_C & P_SaveMultipleRoleData_C.$Shape} P_SaveMultipleRoleData_C
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_SaveMultipleRoleData_C & P_SaveMultipleRoleData_C.$Shape;
}

export namespace P_SaveMultipleRoleData_C {

    /** Properties of a P_SaveMultipleRoleData_C. */
    interface $Properties {

        /** P_SaveMultipleRoleData_C req_type */
        req_type?: (number|null);

        /** P_SaveMultipleRoleData_C datas */
        datas?: (P_SaveRoleData_C.$Properties[]|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_SaveMultipleRoleData_C. */
    type $Shape = P_SaveMultipleRoleData_C.$Properties;
}

/**
 * Properties of a P_SaveMultipleRoleData_S.
 * @deprecated Use P_SaveMultipleRoleData_S.$Properties instead.
 */
export interface IP_SaveMultipleRoleData_S extends P_SaveMultipleRoleData_S.$Properties {
}

/** Represents a P_SaveMultipleRoleData_S. */
export class P_SaveMultipleRoleData_S {

    /**
     * Constructs a new P_SaveMultipleRoleData_S.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_SaveMultipleRoleData_S.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_SaveMultipleRoleData_S req_type. */
    req_type?: (number|null);

    /** P_SaveMultipleRoleData_S datas. */
    datas: P_SaveRoleData_S.$Properties[];

    /**
     * Creates a new P_SaveMultipleRoleData_S instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_SaveMultipleRoleData_S instance
     */
    static create(properties: P_SaveMultipleRoleData_S.$Shape): P_SaveMultipleRoleData_S & P_SaveMultipleRoleData_S.$Shape;
    static create(properties?: P_SaveMultipleRoleData_S.$Properties): P_SaveMultipleRoleData_S;

    /**
     * Encodes the specified P_SaveMultipleRoleData_S message. Does not implicitly {@link P_SaveMultipleRoleData_S.verify|verify} messages.
     * @param message P_SaveMultipleRoleData_S message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_SaveMultipleRoleData_S.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_SaveMultipleRoleData_S message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_SaveMultipleRoleData_S & P_SaveMultipleRoleData_S.$Shape} P_SaveMultipleRoleData_S
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_SaveMultipleRoleData_S & P_SaveMultipleRoleData_S.$Shape;
}

export namespace P_SaveMultipleRoleData_S {

    /** Properties of a P_SaveMultipleRoleData_S. */
    interface $Properties {

        /** P_SaveMultipleRoleData_S req_type */
        req_type?: (number|null);

        /** P_SaveMultipleRoleData_S datas */
        datas?: (P_SaveRoleData_S.$Properties[]|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_SaveMultipleRoleData_S. */
    type $Shape = P_SaveMultipleRoleData_S.$Properties;
}

/**
 * Properties of a P_InitMultipleRoleData_C.
 * @deprecated Use P_InitMultipleRoleData_C.$Properties instead.
 */
export interface IP_InitMultipleRoleData_C extends P_InitMultipleRoleData_C.$Properties {
}

/** Represents a P_InitMultipleRoleData_C. */
export class P_InitMultipleRoleData_C {

    /**
     * Constructs a new P_InitMultipleRoleData_C.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_InitMultipleRoleData_C.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_InitMultipleRoleData_C req_type. */
    req_type?: (number|null);

    /** P_InitMultipleRoleData_C datas. */
    datas: P_InitRoleData_C.$Properties[];

    /**
     * Creates a new P_InitMultipleRoleData_C instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_InitMultipleRoleData_C instance
     */
    static create(properties: P_InitMultipleRoleData_C.$Shape): P_InitMultipleRoleData_C & P_InitMultipleRoleData_C.$Shape;
    static create(properties?: P_InitMultipleRoleData_C.$Properties): P_InitMultipleRoleData_C;

    /**
     * Encodes the specified P_InitMultipleRoleData_C message. Does not implicitly {@link P_InitMultipleRoleData_C.verify|verify} messages.
     * @param message P_InitMultipleRoleData_C message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_InitMultipleRoleData_C.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_InitMultipleRoleData_C message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_InitMultipleRoleData_C & P_InitMultipleRoleData_C.$Shape} P_InitMultipleRoleData_C
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_InitMultipleRoleData_C & P_InitMultipleRoleData_C.$Shape;
}

export namespace P_InitMultipleRoleData_C {

    /** Properties of a P_InitMultipleRoleData_C. */
    interface $Properties {

        /** P_InitMultipleRoleData_C req_type */
        req_type?: (number|null);

        /** P_InitMultipleRoleData_C datas */
        datas?: (P_InitRoleData_C.$Properties[]|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_InitMultipleRoleData_C. */
    type $Shape = P_InitMultipleRoleData_C.$Properties;
}

/**
 * Properties of a P_InitMultipleRoleData_S.
 * @deprecated Use P_InitMultipleRoleData_S.$Properties instead.
 */
export interface IP_InitMultipleRoleData_S extends P_InitMultipleRoleData_S.$Properties {
}

/** Represents a P_InitMultipleRoleData_S. */
export class P_InitMultipleRoleData_S {

    /**
     * Constructs a new P_InitMultipleRoleData_S.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_InitMultipleRoleData_S.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_InitMultipleRoleData_S req_type. */
    req_type?: (number|null);

    /** P_InitMultipleRoleData_S datas. */
    datas: P_InitRoleData_S.$Properties[];

    /**
     * Creates a new P_InitMultipleRoleData_S instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_InitMultipleRoleData_S instance
     */
    static create(properties: P_InitMultipleRoleData_S.$Shape): P_InitMultipleRoleData_S & P_InitMultipleRoleData_S.$Shape;
    static create(properties?: P_InitMultipleRoleData_S.$Properties): P_InitMultipleRoleData_S;

    /**
     * Encodes the specified P_InitMultipleRoleData_S message. Does not implicitly {@link P_InitMultipleRoleData_S.verify|verify} messages.
     * @param message P_InitMultipleRoleData_S message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_InitMultipleRoleData_S.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_InitMultipleRoleData_S message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_InitMultipleRoleData_S & P_InitMultipleRoleData_S.$Shape} P_InitMultipleRoleData_S
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_InitMultipleRoleData_S & P_InitMultipleRoleData_S.$Shape;
}

export namespace P_InitMultipleRoleData_S {

    /** Properties of a P_InitMultipleRoleData_S. */
    interface $Properties {

        /** P_InitMultipleRoleData_S req_type */
        req_type?: (number|null);

        /** P_InitMultipleRoleData_S datas */
        datas?: (P_InitRoleData_S.$Properties[]|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_InitMultipleRoleData_S. */
    type $Shape = P_InitMultipleRoleData_S.$Properties;
}

/**
 * Properties of a P_ChatDb_C.
 * @deprecated Use P_ChatDb_C.$Properties instead.
 */
export interface IP_ChatDb_C extends P_ChatDb_C.$Properties {
}

/** Represents a P_ChatDb_C. */
export class P_ChatDb_C {

    /**
     * Constructs a new P_ChatDb_C.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_ChatDb_C.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_ChatDb_C req_type. */
    req_type?: (number|null);

    /** P_ChatDb_C types. */
    types: { [k: string]: PB_InnerChatMap.$Properties };

    /**
     * Creates a new P_ChatDb_C instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_ChatDb_C instance
     */
    static create(properties: P_ChatDb_C.$Shape): P_ChatDb_C & P_ChatDb_C.$Shape;
    static create(properties?: P_ChatDb_C.$Properties): P_ChatDb_C;

    /**
     * Encodes the specified P_ChatDb_C message. Does not implicitly {@link P_ChatDb_C.verify|verify} messages.
     * @param message P_ChatDb_C message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_ChatDb_C.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_ChatDb_C message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_ChatDb_C & P_ChatDb_C.$Shape} P_ChatDb_C
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_ChatDb_C & P_ChatDb_C.$Shape;
}

export namespace P_ChatDb_C {

    /** Properties of a P_ChatDb_C. */
    interface $Properties {

        /** P_ChatDb_C req_type */
        req_type?: (number|null);

        /** P_ChatDb_C types */
        types?: ({ [k: string]: PB_InnerChatMap.$Properties }|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_ChatDb_C. */
    type $Shape = P_ChatDb_C.$Properties;
}

/**
 * Properties of a P_ChatDb_S.
 * @deprecated Use P_ChatDb_S.$Properties instead.
 */
export interface IP_ChatDb_S extends P_ChatDb_S.$Properties {
}

/** Represents a P_ChatDb_S. */
export class P_ChatDb_S {

    /**
     * Constructs a new P_ChatDb_S.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_ChatDb_S.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_ChatDb_S req_type. */
    req_type?: (number|null);

    /** P_ChatDb_S types. */
    types: { [k: string]: PB_InnerChatMap.$Properties };

    /** P_ChatDb_S save_ret. */
    save_ret?: (number|null);

    /**
     * Creates a new P_ChatDb_S instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_ChatDb_S instance
     */
    static create(properties: P_ChatDb_S.$Shape): P_ChatDb_S & P_ChatDb_S.$Shape;
    static create(properties?: P_ChatDb_S.$Properties): P_ChatDb_S;

    /**
     * Encodes the specified P_ChatDb_S message. Does not implicitly {@link P_ChatDb_S.verify|verify} messages.
     * @param message P_ChatDb_S message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_ChatDb_S.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_ChatDb_S message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_ChatDb_S & P_ChatDb_S.$Shape} P_ChatDb_S
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_ChatDb_S & P_ChatDb_S.$Shape;
}

export namespace P_ChatDb_S {

    /** Properties of a P_ChatDb_S. */
    interface $Properties {

        /** P_ChatDb_S req_type */
        req_type?: (number|null);

        /** P_ChatDb_S types */
        types?: ({ [k: string]: PB_InnerChatMap.$Properties }|null);

        /** P_ChatDb_S save_ret */
        save_ret?: (number|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_ChatDb_S. */
    type $Shape = P_ChatDb_S.$Properties;
}

/**
 * Properties of a P_SessionBind_S.
 * @deprecated Use P_SessionBind_S.$Properties instead.
 */
export interface IP_SessionBind_S extends P_SessionBind_S.$Properties {
}

/** Represents a P_SessionBind_S. */
export class P_SessionBind_S {

    /**
     * Constructs a new P_SessionBind_S.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_SessionBind_S.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_SessionBind_S role_uid. */
    role_uid?: (number|null);

    /**
     * Creates a new P_SessionBind_S instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_SessionBind_S instance
     */
    static create(properties: P_SessionBind_S.$Shape): P_SessionBind_S & P_SessionBind_S.$Shape;
    static create(properties?: P_SessionBind_S.$Properties): P_SessionBind_S;

    /**
     * Encodes the specified P_SessionBind_S message. Does not implicitly {@link P_SessionBind_S.verify|verify} messages.
     * @param message P_SessionBind_S message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_SessionBind_S.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_SessionBind_S message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_SessionBind_S & P_SessionBind_S.$Shape} P_SessionBind_S
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_SessionBind_S & P_SessionBind_S.$Shape;
}

export namespace P_SessionBind_S {

    /** Properties of a P_SessionBind_S. */
    interface $Properties {

        /** P_SessionBind_S role_uid */
        role_uid?: (number|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_SessionBind_S. */
    type $Shape = P_SessionBind_S.$Properties;
}

/**
 * Properties of a P_SessionMigrate_S.
 * @deprecated Use P_SessionMigrate_S.$Properties instead.
 */
export interface IP_SessionMigrate_S extends P_SessionMigrate_S.$Properties {
}

/** Represents a P_SessionMigrate_S. */
export class P_SessionMigrate_S {

    /**
     * Constructs a new P_SessionMigrate_S.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_SessionMigrate_S.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_SessionMigrate_S role_uid. */
    role_uid?: (number|null);

    /** P_SessionMigrate_S server_id. */
    server_id?: (number|null);

    /** P_SessionMigrate_S connect_ip. */
    connect_ip?: (string|null);

    /** P_SessionMigrate_S connect_port. */
    connect_port?: (number|null);

    /** P_SessionMigrate_S token. */
    token?: (string|null);

    /** P_SessionMigrate_S expire_time. */
    expire_time?: (number|null);

    /** P_SessionMigrate_S scene_id. */
    scene_id?: (number|null);

    /**
     * Creates a new P_SessionMigrate_S instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_SessionMigrate_S instance
     */
    static create(properties: P_SessionMigrate_S.$Shape): P_SessionMigrate_S & P_SessionMigrate_S.$Shape;
    static create(properties?: P_SessionMigrate_S.$Properties): P_SessionMigrate_S;

    /**
     * Encodes the specified P_SessionMigrate_S message. Does not implicitly {@link P_SessionMigrate_S.verify|verify} messages.
     * @param message P_SessionMigrate_S message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_SessionMigrate_S.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_SessionMigrate_S message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_SessionMigrate_S & P_SessionMigrate_S.$Shape} P_SessionMigrate_S
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_SessionMigrate_S & P_SessionMigrate_S.$Shape;
}

export namespace P_SessionMigrate_S {

    /** Properties of a P_SessionMigrate_S. */
    interface $Properties {

        /** P_SessionMigrate_S role_uid */
        role_uid?: (number|null);

        /** P_SessionMigrate_S server_id */
        server_id?: (number|null);

        /** P_SessionMigrate_S connect_ip */
        connect_ip?: (string|null);

        /** P_SessionMigrate_S connect_port */
        connect_port?: (number|null);

        /** P_SessionMigrate_S token */
        token?: (string|null);

        /** P_SessionMigrate_S expire_time */
        expire_time?: (number|null);

        /** P_SessionMigrate_S scene_id */
        scene_id?: (number|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_SessionMigrate_S. */
    type $Shape = P_SessionMigrate_S.$Properties;
}

/**
 * Properties of a P_SessionAuth_CS.
 * @deprecated Use P_SessionAuth_CS.$Properties instead.
 */
export interface IP_SessionAuth_CS extends P_SessionAuth_CS.$Properties {
}

/** Represents a P_SessionAuth_CS. */
export class P_SessionAuth_CS {

    /**
     * Constructs a new P_SessionAuth_CS.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_SessionAuth_CS.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_SessionAuth_CS role_uid. */
    role_uid?: (number|null);

    /** P_SessionAuth_CS token. */
    token?: (string|null);

    /**
     * Creates a new P_SessionAuth_CS instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_SessionAuth_CS instance
     */
    static create(properties: P_SessionAuth_CS.$Shape): P_SessionAuth_CS & P_SessionAuth_CS.$Shape;
    static create(properties?: P_SessionAuth_CS.$Properties): P_SessionAuth_CS;

    /**
     * Encodes the specified P_SessionAuth_CS message. Does not implicitly {@link P_SessionAuth_CS.verify|verify} messages.
     * @param message P_SessionAuth_CS message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_SessionAuth_CS.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_SessionAuth_CS message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_SessionAuth_CS & P_SessionAuth_CS.$Shape} P_SessionAuth_CS
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_SessionAuth_CS & P_SessionAuth_CS.$Shape;
}

export namespace P_SessionAuth_CS {

    /** Properties of a P_SessionAuth_CS. */
    interface $Properties {

        /** P_SessionAuth_CS role_uid */
        role_uid?: (number|null);

        /** P_SessionAuth_CS token */
        token?: (string|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_SessionAuth_CS. */
    type $Shape = P_SessionAuth_CS.$Properties;
}

/**
 * Properties of a P_SessionAuth_SC.
 * @deprecated Use P_SessionAuth_SC.$Properties instead.
 */
export interface IP_SessionAuth_SC extends P_SessionAuth_SC.$Properties {
}

/** Represents a P_SessionAuth_SC. */
export class P_SessionAuth_SC {

    /**
     * Constructs a new P_SessionAuth_SC.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_SessionAuth_SC.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_SessionAuth_SC success. */
    success?: (boolean|null);

    /** P_SessionAuth_SC error. */
    error?: (string|null);

    /** P_SessionAuth_SC role_uid. */
    role_uid?: (number|null);

    /**
     * Creates a new P_SessionAuth_SC instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_SessionAuth_SC instance
     */
    static create(properties: P_SessionAuth_SC.$Shape): P_SessionAuth_SC & P_SessionAuth_SC.$Shape;
    static create(properties?: P_SessionAuth_SC.$Properties): P_SessionAuth_SC;

    /**
     * Encodes the specified P_SessionAuth_SC message. Does not implicitly {@link P_SessionAuth_SC.verify|verify} messages.
     * @param message P_SessionAuth_SC message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_SessionAuth_SC.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_SessionAuth_SC message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_SessionAuth_SC & P_SessionAuth_SC.$Shape} P_SessionAuth_SC
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_SessionAuth_SC & P_SessionAuth_SC.$Shape;
}

export namespace P_SessionAuth_SC {

    /** Properties of a P_SessionAuth_SC. */
    interface $Properties {

        /** P_SessionAuth_SC success */
        success?: (boolean|null);

        /** P_SessionAuth_SC error */
        error?: (string|null);

        /** P_SessionAuth_SC role_uid */
        role_uid?: (number|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_SessionAuth_SC. */
    type $Shape = P_SessionAuth_SC.$Properties;
}

/**
 * Properties of a P_SessionMigrateFail_S.
 * @deprecated Use P_SessionMigrateFail_S.$Properties instead.
 */
export interface IP_SessionMigrateFail_S extends P_SessionMigrateFail_S.$Properties {
}

/** Represents a P_SessionMigrateFail_S. */
export class P_SessionMigrateFail_S {

    /**
     * Constructs a new P_SessionMigrateFail_S.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_SessionMigrateFail_S.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_SessionMigrateFail_S role_uid. */
    role_uid?: (number|null);

    /** P_SessionMigrateFail_S reason. */
    reason?: (string|null);

    /**
     * Creates a new P_SessionMigrateFail_S instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_SessionMigrateFail_S instance
     */
    static create(properties: P_SessionMigrateFail_S.$Shape): P_SessionMigrateFail_S & P_SessionMigrateFail_S.$Shape;
    static create(properties?: P_SessionMigrateFail_S.$Properties): P_SessionMigrateFail_S;

    /**
     * Encodes the specified P_SessionMigrateFail_S message. Does not implicitly {@link P_SessionMigrateFail_S.verify|verify} messages.
     * @param message P_SessionMigrateFail_S message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_SessionMigrateFail_S.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_SessionMigrateFail_S message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_SessionMigrateFail_S & P_SessionMigrateFail_S.$Shape} P_SessionMigrateFail_S
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_SessionMigrateFail_S & P_SessionMigrateFail_S.$Shape;
}

export namespace P_SessionMigrateFail_S {

    /** Properties of a P_SessionMigrateFail_S. */
    interface $Properties {

        /** P_SessionMigrateFail_S role_uid */
        role_uid?: (number|null);

        /** P_SessionMigrateFail_S reason */
        reason?: (string|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_SessionMigrateFail_S. */
    type $Shape = P_SessionMigrateFail_S.$Properties;
}

/**
 * Properties of a P_UeServerRegister.
 * @deprecated Use P_UeServerRegister.$Properties instead.
 */
export interface IP_UeServerRegister extends P_UeServerRegister.$Properties {
}

/** Represents a P_UeServerRegister. */
export class P_UeServerRegister {

    /**
     * Constructs a new P_UeServerRegister.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_UeServerRegister.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_UeServerRegister ue_id. */
    ue_id?: (number|null);

    /** P_UeServerRegister ip. */
    ip?: (string|null);

    /** P_UeServerRegister port. */
    port?: (number|null);

    /** P_UeServerRegister weight. */
    weight?: (number|null);

    /**
     * Creates a new P_UeServerRegister instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_UeServerRegister instance
     */
    static create(properties: P_UeServerRegister.$Shape): P_UeServerRegister & P_UeServerRegister.$Shape;
    static create(properties?: P_UeServerRegister.$Properties): P_UeServerRegister;

    /**
     * Encodes the specified P_UeServerRegister message. Does not implicitly {@link P_UeServerRegister.verify|verify} messages.
     * @param message P_UeServerRegister message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_UeServerRegister.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_UeServerRegister message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_UeServerRegister & P_UeServerRegister.$Shape} P_UeServerRegister
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_UeServerRegister & P_UeServerRegister.$Shape;
}

export namespace P_UeServerRegister {

    /** Properties of a P_UeServerRegister. */
    interface $Properties {

        /** P_UeServerRegister ue_id */
        ue_id?: (number|null);

        /** P_UeServerRegister ip */
        ip?: (string|null);

        /** P_UeServerRegister port */
        port?: (number|null);

        /** P_UeServerRegister weight */
        weight?: (number|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_UeServerRegister. */
    type $Shape = P_UeServerRegister.$Properties;
}

/**
 * Properties of a P_UeServerHeartbeat.
 * @deprecated Use P_UeServerHeartbeat.$Properties instead.
 */
export interface IP_UeServerHeartbeat extends P_UeServerHeartbeat.$Properties {
}

/** Represents a P_UeServerHeartbeat. */
export class P_UeServerHeartbeat {

    /**
     * Constructs a new P_UeServerHeartbeat.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_UeServerHeartbeat.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_UeServerHeartbeat ue_id. */
    ue_id?: (number|null);

    /** P_UeServerHeartbeat player_count. */
    player_count?: (number|null);

    /** P_UeServerHeartbeat cpu_usage. */
    cpu_usage?: (number|null);

    /**
     * Creates a new P_UeServerHeartbeat instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_UeServerHeartbeat instance
     */
    static create(properties: P_UeServerHeartbeat.$Shape): P_UeServerHeartbeat & P_UeServerHeartbeat.$Shape;
    static create(properties?: P_UeServerHeartbeat.$Properties): P_UeServerHeartbeat;

    /**
     * Encodes the specified P_UeServerHeartbeat message. Does not implicitly {@link P_UeServerHeartbeat.verify|verify} messages.
     * @param message P_UeServerHeartbeat message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_UeServerHeartbeat.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_UeServerHeartbeat message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_UeServerHeartbeat & P_UeServerHeartbeat.$Shape} P_UeServerHeartbeat
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_UeServerHeartbeat & P_UeServerHeartbeat.$Shape;
}

export namespace P_UeServerHeartbeat {

    /** Properties of a P_UeServerHeartbeat. */
    interface $Properties {

        /** P_UeServerHeartbeat ue_id */
        ue_id?: (number|null);

        /** P_UeServerHeartbeat player_count */
        player_count?: (number|null);

        /** P_UeServerHeartbeat cpu_usage */
        cpu_usage?: (number|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_UeServerHeartbeat. */
    type $Shape = P_UeServerHeartbeat.$Properties;
}

/**
 * Properties of a P_UeServerCommand.
 * @deprecated Use P_UeServerCommand.$Properties instead.
 */
export interface IP_UeServerCommand extends P_UeServerCommand.$Properties {
}

/** Represents a P_UeServerCommand. */
export class P_UeServerCommand {

    /**
     * Constructs a new P_UeServerCommand.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_UeServerCommand.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_UeServerCommand ue_id. */
    ue_id?: (number|null);

    /** P_UeServerCommand command. */
    command?: (string|null);

    /**
     * Creates a new P_UeServerCommand instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_UeServerCommand instance
     */
    static create(properties: P_UeServerCommand.$Shape): P_UeServerCommand & P_UeServerCommand.$Shape;
    static create(properties?: P_UeServerCommand.$Properties): P_UeServerCommand;

    /**
     * Encodes the specified P_UeServerCommand message. Does not implicitly {@link P_UeServerCommand.verify|verify} messages.
     * @param message P_UeServerCommand message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_UeServerCommand.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_UeServerCommand message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_UeServerCommand & P_UeServerCommand.$Shape} P_UeServerCommand
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_UeServerCommand & P_UeServerCommand.$Shape;
}

export namespace P_UeServerCommand {

    /** Properties of a P_UeServerCommand. */
    interface $Properties {

        /** P_UeServerCommand ue_id */
        ue_id?: (number|null);

        /** P_UeServerCommand command */
        command?: (string|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_UeServerCommand. */
    type $Shape = P_UeServerCommand.$Properties;
}

/**
 * Properties of a P_UeServerStatus.
 * @deprecated Use P_UeServerStatus.$Properties instead.
 */
export interface IP_UeServerStatus extends P_UeServerStatus.$Properties {
}

/** Represents a P_UeServerStatus. */
export class P_UeServerStatus {

    /**
     * Constructs a new P_UeServerStatus.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_UeServerStatus.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_UeServerStatus ue_id. */
    ue_id?: (number|null);

    /** P_UeServerStatus alive. */
    alive?: (boolean|null);

    /** P_UeServerStatus player_count. */
    player_count?: (number|null);

    /** P_UeServerStatus cpu_usage. */
    cpu_usage?: (number|null);

    /**
     * Creates a new P_UeServerStatus instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_UeServerStatus instance
     */
    static create(properties: P_UeServerStatus.$Shape): P_UeServerStatus & P_UeServerStatus.$Shape;
    static create(properties?: P_UeServerStatus.$Properties): P_UeServerStatus;

    /**
     * Encodes the specified P_UeServerStatus message. Does not implicitly {@link P_UeServerStatus.verify|verify} messages.
     * @param message P_UeServerStatus message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_UeServerStatus.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_UeServerStatus message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_UeServerStatus & P_UeServerStatus.$Shape} P_UeServerStatus
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_UeServerStatus & P_UeServerStatus.$Shape;
}

export namespace P_UeServerStatus {

    /** Properties of a P_UeServerStatus. */
    interface $Properties {

        /** P_UeServerStatus ue_id */
        ue_id?: (number|null);

        /** P_UeServerStatus alive */
        alive?: (boolean|null);

        /** P_UeServerStatus player_count */
        player_count?: (number|null);

        /** P_UeServerStatus cpu_usage */
        cpu_usage?: (number|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_UeServerStatus. */
    type $Shape = P_UeServerStatus.$Properties;
}

/**
 * Properties of a P_UeServerRegisterTokenAndRoleData.
 * @deprecated Use P_UeServerRegisterTokenAndRoleData.$Properties instead.
 */
export interface IP_UeServerRegisterTokenAndRoleData extends P_UeServerRegisterTokenAndRoleData.$Properties {
}

/** Represents a P_UeServerRegisterTokenAndRoleData. */
export class P_UeServerRegisterTokenAndRoleData {

    /**
     * Constructs a new P_UeServerRegisterTokenAndRoleData.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_UeServerRegisterTokenAndRoleData.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_UeServerRegisterTokenAndRoleData ue_id. */
    ue_id?: (number|null);

    /** P_UeServerRegisterTokenAndRoleData role_data. */
    role_data?: (PB_RoleData.$Properties|null);

    /** P_UeServerRegisterTokenAndRoleData token. */
    token?: (string|null);

    /**
     * Creates a new P_UeServerRegisterTokenAndRoleData instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_UeServerRegisterTokenAndRoleData instance
     */
    static create(properties: P_UeServerRegisterTokenAndRoleData.$Shape): P_UeServerRegisterTokenAndRoleData & P_UeServerRegisterTokenAndRoleData.$Shape;
    static create(properties?: P_UeServerRegisterTokenAndRoleData.$Properties): P_UeServerRegisterTokenAndRoleData;

    /**
     * Encodes the specified P_UeServerRegisterTokenAndRoleData message. Does not implicitly {@link P_UeServerRegisterTokenAndRoleData.verify|verify} messages.
     * @param message P_UeServerRegisterTokenAndRoleData message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_UeServerRegisterTokenAndRoleData.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_UeServerRegisterTokenAndRoleData message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_UeServerRegisterTokenAndRoleData & P_UeServerRegisterTokenAndRoleData.$Shape} P_UeServerRegisterTokenAndRoleData
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_UeServerRegisterTokenAndRoleData & P_UeServerRegisterTokenAndRoleData.$Shape;
}

export namespace P_UeServerRegisterTokenAndRoleData {

    /** Properties of a P_UeServerRegisterTokenAndRoleData. */
    interface $Properties {

        /** P_UeServerRegisterTokenAndRoleData ue_id */
        ue_id?: (number|null);

        /** P_UeServerRegisterTokenAndRoleData role_data */
        role_data?: (PB_RoleData.$Properties|null);

        /** P_UeServerRegisterTokenAndRoleData token */
        token?: (string|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_UeServerRegisterTokenAndRoleData. */
    type $Shape = P_UeServerRegisterTokenAndRoleData.$Properties;
}

/**
 * Properties of a P_UeServerSaveRoleData.
 * @deprecated Use P_UeServerSaveRoleData.$Properties instead.
 */
export interface IP_UeServerSaveRoleData extends P_UeServerSaveRoleData.$Properties {
}

/** Represents a P_UeServerSaveRoleData. */
export class P_UeServerSaveRoleData {

    /**
     * Constructs a new P_UeServerSaveRoleData.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_UeServerSaveRoleData.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_UeServerSaveRoleData role_data. */
    role_data?: (PB_RoleData.$Properties|null);

    /** P_UeServerSaveRoleData token. */
    token?: (string|null);

    /**
     * Creates a new P_UeServerSaveRoleData instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_UeServerSaveRoleData instance
     */
    static create(properties: P_UeServerSaveRoleData.$Shape): P_UeServerSaveRoleData & P_UeServerSaveRoleData.$Shape;
    static create(properties?: P_UeServerSaveRoleData.$Properties): P_UeServerSaveRoleData;

    /**
     * Encodes the specified P_UeServerSaveRoleData message. Does not implicitly {@link P_UeServerSaveRoleData.verify|verify} messages.
     * @param message P_UeServerSaveRoleData message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_UeServerSaveRoleData.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_UeServerSaveRoleData message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_UeServerSaveRoleData & P_UeServerSaveRoleData.$Shape} P_UeServerSaveRoleData
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_UeServerSaveRoleData & P_UeServerSaveRoleData.$Shape;
}

export namespace P_UeServerSaveRoleData {

    /** Properties of a P_UeServerSaveRoleData. */
    interface $Properties {

        /** P_UeServerSaveRoleData role_data */
        role_data?: (PB_RoleData.$Properties|null);

        /** P_UeServerSaveRoleData token */
        token?: (string|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_UeServerSaveRoleData. */
    type $Shape = P_UeServerSaveRoleData.$Properties;
}

/**
 * Properties of a P_UeServerKickOutRole.
 * @deprecated Use P_UeServerKickOutRole.$Properties instead.
 */
export interface IP_UeServerKickOutRole extends P_UeServerKickOutRole.$Properties {
}

/** Represents a P_UeServerKickOutRole. */
export class P_UeServerKickOutRole {

    /**
     * Constructs a new P_UeServerKickOutRole.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_UeServerKickOutRole.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_UeServerKickOutRole uid. */
    uid?: (number|null);

    /** P_UeServerKickOutRole token. */
    token?: (string|null);

    /**
     * Creates a new P_UeServerKickOutRole instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_UeServerKickOutRole instance
     */
    static create(properties: P_UeServerKickOutRole.$Shape): P_UeServerKickOutRole & P_UeServerKickOutRole.$Shape;
    static create(properties?: P_UeServerKickOutRole.$Properties): P_UeServerKickOutRole;

    /**
     * Encodes the specified P_UeServerKickOutRole message. Does not implicitly {@link P_UeServerKickOutRole.verify|verify} messages.
     * @param message P_UeServerKickOutRole message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_UeServerKickOutRole.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_UeServerKickOutRole message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_UeServerKickOutRole & P_UeServerKickOutRole.$Shape} P_UeServerKickOutRole
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_UeServerKickOutRole & P_UeServerKickOutRole.$Shape;
}

export namespace P_UeServerKickOutRole {

    /** Properties of a P_UeServerKickOutRole. */
    interface $Properties {

        /** P_UeServerKickOutRole uid */
        uid?: (number|null);

        /** P_UeServerKickOutRole token */
        token?: (string|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_UeServerKickOutRole. */
    type $Shape = P_UeServerKickOutRole.$Properties;
}

/**
 * Properties of a P_LoginReq_CS.
 * @deprecated Use P_LoginReq_CS.$Properties instead.
 */
export interface IP_LoginReq_CS extends P_LoginReq_CS.$Properties {
}

/** Represents a P_LoginReq_CS. */
export class P_LoginReq_CS {

    /**
     * Constructs a new P_LoginReq_CS.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_LoginReq_CS.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_LoginReq_CS login_user_name. */
    login_user_name?: (string|null);

    /** P_LoginReq_CS token. */
    token?: (string|null);

    /**
     * Creates a new P_LoginReq_CS instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_LoginReq_CS instance
     */
    static create(properties: P_LoginReq_CS.$Shape): P_LoginReq_CS & P_LoginReq_CS.$Shape;
    static create(properties?: P_LoginReq_CS.$Properties): P_LoginReq_CS;

    /**
     * Encodes the specified P_LoginReq_CS message. Does not implicitly {@link P_LoginReq_CS.verify|verify} messages.
     * @param message P_LoginReq_CS message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_LoginReq_CS.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_LoginReq_CS message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_LoginReq_CS & P_LoginReq_CS.$Shape} P_LoginReq_CS
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_LoginReq_CS & P_LoginReq_CS.$Shape;
}

export namespace P_LoginReq_CS {

    /** Properties of a P_LoginReq_CS. */
    interface $Properties {

        /** P_LoginReq_CS login_user_name */
        login_user_name?: (string|null);

        /** P_LoginReq_CS token */
        token?: (string|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_LoginReq_CS. */
    type $Shape = P_LoginReq_CS.$Properties;
}

/**
 * Properties of a P_LoginReq_SC.
 * @deprecated Use P_LoginReq_SC.$Properties instead.
 */
export interface IP_LoginReq_SC extends P_LoginReq_SC.$Properties {
}

/** Represents a P_LoginReq_SC. */
export class P_LoginReq_SC {

    /**
     * Constructs a new P_LoginReq_SC.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_LoginReq_SC.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_LoginReq_SC error_message. */
    error_message?: (string|null);

    /** P_LoginReq_SC token. */
    token?: (string|null);

    /**
     * Creates a new P_LoginReq_SC instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_LoginReq_SC instance
     */
    static create(properties: P_LoginReq_SC.$Shape): P_LoginReq_SC & P_LoginReq_SC.$Shape;
    static create(properties?: P_LoginReq_SC.$Properties): P_LoginReq_SC;

    /**
     * Encodes the specified P_LoginReq_SC message. Does not implicitly {@link P_LoginReq_SC.verify|verify} messages.
     * @param message P_LoginReq_SC message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_LoginReq_SC.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_LoginReq_SC message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_LoginReq_SC & P_LoginReq_SC.$Shape} P_LoginReq_SC
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_LoginReq_SC & P_LoginReq_SC.$Shape;
}

export namespace P_LoginReq_SC {

    /** Properties of a P_LoginReq_SC. */
    interface $Properties {

        /** P_LoginReq_SC error_message */
        error_message?: (string|null);

        /** P_LoginReq_SC token */
        token?: (string|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_LoginReq_SC. */
    type $Shape = P_LoginReq_SC.$Properties;
}

/**
 * Properties of a P_UserHeartbeat.
 * @deprecated Use P_UserHeartbeat.$Properties instead.
 */
export interface IP_UserHeartbeat extends P_UserHeartbeat.$Properties {
}

/** Represents a P_UserHeartbeat. */
export class P_UserHeartbeat {

    /**
     * Constructs a new P_UserHeartbeat.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_UserHeartbeat.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_UserHeartbeat time. */
    time?: (number|null);

    /**
     * Creates a new P_UserHeartbeat instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_UserHeartbeat instance
     */
    static create(properties: P_UserHeartbeat.$Shape): P_UserHeartbeat & P_UserHeartbeat.$Shape;
    static create(properties?: P_UserHeartbeat.$Properties): P_UserHeartbeat;

    /**
     * Encodes the specified P_UserHeartbeat message. Does not implicitly {@link P_UserHeartbeat.verify|verify} messages.
     * @param message P_UserHeartbeat message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_UserHeartbeat.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_UserHeartbeat message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_UserHeartbeat & P_UserHeartbeat.$Shape} P_UserHeartbeat
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_UserHeartbeat & P_UserHeartbeat.$Shape;
}

export namespace P_UserHeartbeat {

    /** Properties of a P_UserHeartbeat. */
    interface $Properties {

        /** P_UserHeartbeat time */
        time?: (number|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_UserHeartbeat. */
    type $Shape = P_UserHeartbeat.$Properties;
}

/**
 * Properties of a P_Chat_CS.
 * @deprecated Use P_Chat_CS.$Properties instead.
 */
export interface IP_Chat_CS extends P_Chat_CS.$Properties {
}

/** Represents a P_Chat_CS. */
export class P_Chat_CS {

    /**
     * Constructs a new P_Chat_CS.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_Chat_CS.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_Chat_CS req_type. */
    req_type?: (number|null);

    /** P_Chat_CS type. */
    type?: (number|null);

    /** P_Chat_CS chat_msg. */
    chat_msg?: (string|null);

    /** P_Chat_CS begin_id. */
    begin_id?: (number|null);

    /** P_Chat_CS get_count. */
    get_count?: (number|null);

    /**
     * Creates a new P_Chat_CS instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_Chat_CS instance
     */
    static create(properties: P_Chat_CS.$Shape): P_Chat_CS & P_Chat_CS.$Shape;
    static create(properties?: P_Chat_CS.$Properties): P_Chat_CS;

    /**
     * Encodes the specified P_Chat_CS message. Does not implicitly {@link P_Chat_CS.verify|verify} messages.
     * @param message P_Chat_CS message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_Chat_CS.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_Chat_CS message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_Chat_CS & P_Chat_CS.$Shape} P_Chat_CS
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_Chat_CS & P_Chat_CS.$Shape;
}

export namespace P_Chat_CS {

    /** Properties of a P_Chat_CS. */
    interface $Properties {

        /** P_Chat_CS req_type */
        req_type?: (number|null);

        /** P_Chat_CS type */
        type?: (number|null);

        /** P_Chat_CS chat_msg */
        chat_msg?: (string|null);

        /** P_Chat_CS begin_id */
        begin_id?: (number|null);

        /** P_Chat_CS get_count */
        get_count?: (number|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_Chat_CS. */
    type $Shape = P_Chat_CS.$Properties;
}

/**
 * Properties of a P_Chat_SC.
 * @deprecated Use P_Chat_SC.$Properties instead.
 */
export interface IP_Chat_SC extends P_Chat_SC.$Properties {
}

/** Represents a P_Chat_SC. */
export class P_Chat_SC {

    /**
     * Constructs a new P_Chat_SC.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_Chat_SC.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_Chat_SC type. */
    type?: (number|null);

    /** P_Chat_SC begin_id. */
    begin_id?: (number|null);

    /** P_Chat_SC end_id. */
    end_id?: (number|null);

    /** P_Chat_SC chat_msgs. */
    chat_msgs: PB_ChatData.$Properties[];

    /**
     * Creates a new P_Chat_SC instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_Chat_SC instance
     */
    static create(properties: P_Chat_SC.$Shape): P_Chat_SC & P_Chat_SC.$Shape;
    static create(properties?: P_Chat_SC.$Properties): P_Chat_SC;

    /**
     * Encodes the specified P_Chat_SC message. Does not implicitly {@link P_Chat_SC.verify|verify} messages.
     * @param message P_Chat_SC message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_Chat_SC.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_Chat_SC message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_Chat_SC & P_Chat_SC.$Shape} P_Chat_SC
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_Chat_SC & P_Chat_SC.$Shape;
}

export namespace P_Chat_SC {

    /** Properties of a P_Chat_SC. */
    interface $Properties {

        /** P_Chat_SC type */
        type?: (number|null);

        /** P_Chat_SC begin_id */
        begin_id?: (number|null);

        /** P_Chat_SC end_id */
        end_id?: (number|null);

        /** P_Chat_SC chat_msgs */
        chat_msgs?: (PB_ChatData.$Properties[]|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_Chat_SC. */
    type $Shape = P_Chat_SC.$Properties;
}

/**
 * Properties of a P_Rank_CS.
 * @deprecated Use P_Rank_CS.$Properties instead.
 */
export interface IP_Rank_CS extends P_Rank_CS.$Properties {
}

/** Represents a P_Rank_CS. */
export class P_Rank_CS {

    /**
     * Constructs a new P_Rank_CS.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_Rank_CS.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_Rank_CS rank_type. */
    rank_type?: (number|null);

    /** P_Rank_CS rank_offset. */
    rank_offset?: (number|null);

    /**
     * Creates a new P_Rank_CS instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_Rank_CS instance
     */
    static create(properties: P_Rank_CS.$Shape): P_Rank_CS & P_Rank_CS.$Shape;
    static create(properties?: P_Rank_CS.$Properties): P_Rank_CS;

    /**
     * Encodes the specified P_Rank_CS message. Does not implicitly {@link P_Rank_CS.verify|verify} messages.
     * @param message P_Rank_CS message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_Rank_CS.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_Rank_CS message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_Rank_CS & P_Rank_CS.$Shape} P_Rank_CS
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_Rank_CS & P_Rank_CS.$Shape;
}

export namespace P_Rank_CS {

    /** Properties of a P_Rank_CS. */
    interface $Properties {

        /** P_Rank_CS rank_type */
        rank_type?: (number|null);

        /** P_Rank_CS rank_offset */
        rank_offset?: (number|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_Rank_CS. */
    type $Shape = P_Rank_CS.$Properties;
}

/**
 * Properties of a P_Rank_SC.
 * @deprecated Use P_Rank_SC.$Properties instead.
 */
export interface IP_Rank_SC extends P_Rank_SC.$Properties {
}

/** Represents a P_Rank_SC. */
export class P_Rank_SC {

    /**
     * Constructs a new P_Rank_SC.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_Rank_SC.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_Rank_SC rank_type. */
    rank_type?: (number|null);

    /** P_Rank_SC ret. */
    ret?: (number|null);

    /** P_Rank_SC rank_list. */
    rank_list: PB_RankNode.$Properties[];

    /** P_Rank_SC has_more. */
    has_more?: (boolean|null);

    /** P_Rank_SC total. */
    total?: (number|null);

    /**
     * Creates a new P_Rank_SC instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_Rank_SC instance
     */
    static create(properties: P_Rank_SC.$Shape): P_Rank_SC & P_Rank_SC.$Shape;
    static create(properties?: P_Rank_SC.$Properties): P_Rank_SC;

    /**
     * Encodes the specified P_Rank_SC message. Does not implicitly {@link P_Rank_SC.verify|verify} messages.
     * @param message P_Rank_SC message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_Rank_SC.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_Rank_SC message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_Rank_SC & P_Rank_SC.$Shape} P_Rank_SC
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_Rank_SC & P_Rank_SC.$Shape;
}

export namespace P_Rank_SC {

    /** Properties of a P_Rank_SC. */
    interface $Properties {

        /** P_Rank_SC rank_type */
        rank_type?: (number|null);

        /** P_Rank_SC ret */
        ret?: (number|null);

        /** P_Rank_SC rank_list */
        rank_list?: (PB_RankNode.$Properties[]|null);

        /** P_Rank_SC has_more */
        has_more?: (boolean|null);

        /** P_Rank_SC total */
        total?: (number|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_Rank_SC. */
    type $Shape = P_Rank_SC.$Properties;
}

/**
 * Properties of a P_Arena_CS.
 * @deprecated Use P_Arena_CS.$Properties instead.
 */
export interface IP_Arena_CS extends P_Arena_CS.$Properties {
}

/** Represents a P_Arena_CS. */
export class P_Arena_CS {

    /**
     * Constructs a new P_Arena_CS.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_Arena_CS.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_Arena_CS req_type. */
    req_type?: (number|null);

    /**
     * Creates a new P_Arena_CS instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_Arena_CS instance
     */
    static create(properties: P_Arena_CS.$Shape): P_Arena_CS & P_Arena_CS.$Shape;
    static create(properties?: P_Arena_CS.$Properties): P_Arena_CS;

    /**
     * Encodes the specified P_Arena_CS message. Does not implicitly {@link P_Arena_CS.verify|verify} messages.
     * @param message P_Arena_CS message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_Arena_CS.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_Arena_CS message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_Arena_CS & P_Arena_CS.$Shape} P_Arena_CS
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_Arena_CS & P_Arena_CS.$Shape;
}

export namespace P_Arena_CS {

    /** Properties of a P_Arena_CS. */
    interface $Properties {

        /** P_Arena_CS req_type */
        req_type?: (number|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_Arena_CS. */
    type $Shape = P_Arena_CS.$Properties;
}

/**
 * Properties of a P_Arena_SC.
 * @deprecated Use P_Arena_SC.$Properties instead.
 */
export interface IP_Arena_SC extends P_Arena_SC.$Properties {
}

/** Represents a P_Arena_SC. */
export class P_Arena_SC {

    /**
     * Constructs a new P_Arena_SC.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_Arena_SC.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_Arena_SC req_type. */
    req_type?: (number|null);

    /** P_Arena_SC ret. */
    ret?: (number|null);

    /** P_Arena_SC score. */
    score?: (number|null);

    /** P_Arena_SC remain_daily_challenge. */
    remain_daily_challenge?: (number|null);

    /** P_Arena_SC remain_daily_free_refresh. */
    remain_daily_free_refresh?: (number|null);

    /** P_Arena_SC opponents. */
    opponents: PB_ArenaOpponentInfo.$Properties[];

    /**
     * Creates a new P_Arena_SC instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_Arena_SC instance
     */
    static create(properties: P_Arena_SC.$Shape): P_Arena_SC & P_Arena_SC.$Shape;
    static create(properties?: P_Arena_SC.$Properties): P_Arena_SC;

    /**
     * Encodes the specified P_Arena_SC message. Does not implicitly {@link P_Arena_SC.verify|verify} messages.
     * @param message P_Arena_SC message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_Arena_SC.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_Arena_SC message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_Arena_SC & P_Arena_SC.$Shape} P_Arena_SC
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_Arena_SC & P_Arena_SC.$Shape;
}

export namespace P_Arena_SC {

    /** Properties of a P_Arena_SC. */
    interface $Properties {

        /** P_Arena_SC req_type */
        req_type?: (number|null);

        /** P_Arena_SC ret */
        ret?: (number|null);

        /** P_Arena_SC score */
        score?: (number|null);

        /** P_Arena_SC remain_daily_challenge */
        remain_daily_challenge?: (number|null);

        /** P_Arena_SC remain_daily_free_refresh */
        remain_daily_free_refresh?: (number|null);

        /** P_Arena_SC opponents */
        opponents?: (PB_ArenaOpponentInfo.$Properties[]|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_Arena_SC. */
    type $Shape = P_Arena_SC.$Properties;
}

/**
 * Properties of a P_ArenaBattleLog_SC.
 * @deprecated Use P_ArenaBattleLog_SC.$Properties instead.
 */
export interface IP_ArenaBattleLog_SC extends P_ArenaBattleLog_SC.$Properties {
}

/** Represents a P_ArenaBattleLog_SC. */
export class P_ArenaBattleLog_SC {

    /**
     * Constructs a new P_ArenaBattleLog_SC.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_ArenaBattleLog_SC.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_ArenaBattleLog_SC ret. */
    ret?: (number|null);

    /** P_ArenaBattleLog_SC battle_logs. */
    battle_logs: PB_ArenaBattleLog.$Properties[];

    /**
     * Creates a new P_ArenaBattleLog_SC instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_ArenaBattleLog_SC instance
     */
    static create(properties: P_ArenaBattleLog_SC.$Shape): P_ArenaBattleLog_SC & P_ArenaBattleLog_SC.$Shape;
    static create(properties?: P_ArenaBattleLog_SC.$Properties): P_ArenaBattleLog_SC;

    /**
     * Encodes the specified P_ArenaBattleLog_SC message. Does not implicitly {@link P_ArenaBattleLog_SC.verify|verify} messages.
     * @param message P_ArenaBattleLog_SC message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_ArenaBattleLog_SC.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_ArenaBattleLog_SC message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_ArenaBattleLog_SC & P_ArenaBattleLog_SC.$Shape} P_ArenaBattleLog_SC
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_ArenaBattleLog_SC & P_ArenaBattleLog_SC.$Shape;
}

export namespace P_ArenaBattleLog_SC {

    /** Properties of a P_ArenaBattleLog_SC. */
    interface $Properties {

        /** P_ArenaBattleLog_SC ret */
        ret?: (number|null);

        /** P_ArenaBattleLog_SC battle_logs */
        battle_logs?: (PB_ArenaBattleLog.$Properties[]|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_ArenaBattleLog_SC. */
    type $Shape = P_ArenaBattleLog_SC.$Properties;
}

/**
 * Properties of a P_UeServer_CS.
 * @deprecated Use P_UeServer_CS.$Properties instead.
 */
export interface IP_UeServer_CS extends P_UeServer_CS.$Properties {
}

/** Represents a P_UeServer_CS. */
export class P_UeServer_CS {

    /**
     * Constructs a new P_UeServer_CS.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_UeServer_CS.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_UeServer_CS param. */
    param: number[];

    /**
     * Creates a new P_UeServer_CS instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_UeServer_CS instance
     */
    static create(properties: P_UeServer_CS.$Shape): P_UeServer_CS & P_UeServer_CS.$Shape;
    static create(properties?: P_UeServer_CS.$Properties): P_UeServer_CS;

    /**
     * Encodes the specified P_UeServer_CS message. Does not implicitly {@link P_UeServer_CS.verify|verify} messages.
     * @param message P_UeServer_CS message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_UeServer_CS.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_UeServer_CS message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_UeServer_CS & P_UeServer_CS.$Shape} P_UeServer_CS
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_UeServer_CS & P_UeServer_CS.$Shape;
}

export namespace P_UeServer_CS {

    /** Properties of a P_UeServer_CS. */
    interface $Properties {

        /** P_UeServer_CS param */
        param?: (number[]|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_UeServer_CS. */
    type $Shape = P_UeServer_CS.$Properties;
}

/**
 * Properties of a P_UeServer_SC.
 * @deprecated Use P_UeServer_SC.$Properties instead.
 */
export interface IP_UeServer_SC extends P_UeServer_SC.$Properties {
}

/** Represents a P_UeServer_SC. */
export class P_UeServer_SC {

    /**
     * Constructs a new P_UeServer_SC.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_UeServer_SC.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_UeServer_SC ret. */
    ret?: (number|null);

    /** P_UeServer_SC server_ip. */
    server_ip?: (string|null);

    /** P_UeServer_SC server_port. */
    server_port?: (number|null);

    /**
     * Creates a new P_UeServer_SC instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_UeServer_SC instance
     */
    static create(properties: P_UeServer_SC.$Shape): P_UeServer_SC & P_UeServer_SC.$Shape;
    static create(properties?: P_UeServer_SC.$Properties): P_UeServer_SC;

    /**
     * Encodes the specified P_UeServer_SC message. Does not implicitly {@link P_UeServer_SC.verify|verify} messages.
     * @param message P_UeServer_SC message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_UeServer_SC.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_UeServer_SC message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_UeServer_SC & P_UeServer_SC.$Shape} P_UeServer_SC
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_UeServer_SC & P_UeServer_SC.$Shape;
}

export namespace P_UeServer_SC {

    /** Properties of a P_UeServer_SC. */
    interface $Properties {

        /** P_UeServer_SC ret */
        ret?: (number|null);

        /** P_UeServer_SC server_ip */
        server_ip?: (string|null);

        /** P_UeServer_SC server_port */
        server_port?: (number|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_UeServer_SC. */
    type $Shape = P_UeServer_SC.$Properties;
}

/**
 * Properties of a P_GasBattle_CS.
 * @deprecated Use P_GasBattle_CS.$Properties instead.
 */
export interface IP_GasBattle_CS extends P_GasBattle_CS.$Properties {
}

/** Represents a P_GasBattle_CS. */
export class P_GasBattle_CS {

    /**
     * Constructs a new P_GasBattle_CS.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_GasBattle_CS.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_GasBattle_CS req_type. */
    req_type?: (number|null);

    /** P_GasBattle_CS battle_type. */
    battle_type?: (number|null);

    /** P_GasBattle_CS target_id. */
    target_id?: (number|null);

    /** P_GasBattle_CS report_key. */
    report_key?: (string|null);

    /**
     * Creates a new P_GasBattle_CS instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_GasBattle_CS instance
     */
    static create(properties: P_GasBattle_CS.$Shape): P_GasBattle_CS & P_GasBattle_CS.$Shape;
    static create(properties?: P_GasBattle_CS.$Properties): P_GasBattle_CS;

    /**
     * Encodes the specified P_GasBattle_CS message. Does not implicitly {@link P_GasBattle_CS.verify|verify} messages.
     * @param message P_GasBattle_CS message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_GasBattle_CS.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_GasBattle_CS message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_GasBattle_CS & P_GasBattle_CS.$Shape} P_GasBattle_CS
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_GasBattle_CS & P_GasBattle_CS.$Shape;
}

export namespace P_GasBattle_CS {

    /** Properties of a P_GasBattle_CS. */
    interface $Properties {

        /** P_GasBattle_CS req_type */
        req_type?: (number|null);

        /** P_GasBattle_CS battle_type */
        battle_type?: (number|null);

        /** P_GasBattle_CS target_id */
        target_id?: (number|null);

        /** P_GasBattle_CS report_key */
        report_key?: (string|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_GasBattle_CS. */
    type $Shape = P_GasBattle_CS.$Properties;
}

/**
 * Properties of a P_GasBattle_SC.
 * @deprecated Use P_GasBattle_SC.$Properties instead.
 */
export interface IP_GasBattle_SC extends P_GasBattle_SC.$Properties {
}

/** Represents a P_GasBattle_SC. */
export class P_GasBattle_SC {

    /**
     * Constructs a new P_GasBattle_SC.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_GasBattle_SC.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_GasBattle_SC ret_type. */
    ret_type?: (number|null);

    /** P_GasBattle_SC battle_type. */
    battle_type?: (number|null);

    /** P_GasBattle_SC target_id. */
    target_id?: (number|null);

    /** P_GasBattle_SC total_matches. */
    total_matches?: (number|null);

    /** P_GasBattle_SC series_result. */
    series_result?: (number|null);

    /** P_GasBattle_SC win_matches. */
    win_matches?: (number|null);

    /** P_GasBattle_SC matches. */
    matches: PB_BattleMatchResult.$Properties[];

    /** P_GasBattle_SC score_change. */
    score_change?: (number|null);

    /** P_GasBattle_SC score_after. */
    score_after?: (number|null);

    /**
     * Creates a new P_GasBattle_SC instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_GasBattle_SC instance
     */
    static create(properties: P_GasBattle_SC.$Shape): P_GasBattle_SC & P_GasBattle_SC.$Shape;
    static create(properties?: P_GasBattle_SC.$Properties): P_GasBattle_SC;

    /**
     * Encodes the specified P_GasBattle_SC message. Does not implicitly {@link P_GasBattle_SC.verify|verify} messages.
     * @param message P_GasBattle_SC message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_GasBattle_SC.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_GasBattle_SC message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_GasBattle_SC & P_GasBattle_SC.$Shape} P_GasBattle_SC
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_GasBattle_SC & P_GasBattle_SC.$Shape;
}

export namespace P_GasBattle_SC {

    /** Properties of a P_GasBattle_SC. */
    interface $Properties {

        /** P_GasBattle_SC ret_type */
        ret_type?: (number|null);

        /** P_GasBattle_SC battle_type */
        battle_type?: (number|null);

        /** P_GasBattle_SC target_id */
        target_id?: (number|null);

        /** P_GasBattle_SC total_matches */
        total_matches?: (number|null);

        /** P_GasBattle_SC series_result */
        series_result?: (number|null);

        /** P_GasBattle_SC win_matches */
        win_matches?: (number|null);

        /** P_GasBattle_SC matches */
        matches?: (PB_BattleMatchResult.$Properties[]|null);

        /** P_GasBattle_SC score_change */
        score_change?: (number|null);

        /** P_GasBattle_SC score_after */
        score_after?: (number|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_GasBattle_SC. */
    type $Shape = P_GasBattle_SC.$Properties;
}

/**
 * Properties of a P_MmoEnterScene_CS.
 * @deprecated Use P_MmoEnterScene_CS.$Properties instead.
 */
export interface IP_MmoEnterScene_CS extends P_MmoEnterScene_CS.$Properties {
}

/** Represents a P_MmoEnterScene_CS. */
export class P_MmoEnterScene_CS {

    /**
     * Constructs a new P_MmoEnterScene_CS.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_MmoEnterScene_CS.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_MmoEnterScene_CS place. */
    place?: (PB_ScenePos.$Properties|null);

    /**
     * Creates a new P_MmoEnterScene_CS instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_MmoEnterScene_CS instance
     */
    static create(properties: P_MmoEnterScene_CS.$Shape): P_MmoEnterScene_CS & P_MmoEnterScene_CS.$Shape;
    static create(properties?: P_MmoEnterScene_CS.$Properties): P_MmoEnterScene_CS;

    /**
     * Encodes the specified P_MmoEnterScene_CS message. Does not implicitly {@link P_MmoEnterScene_CS.verify|verify} messages.
     * @param message P_MmoEnterScene_CS message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_MmoEnterScene_CS.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_MmoEnterScene_CS message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_MmoEnterScene_CS & P_MmoEnterScene_CS.$Shape} P_MmoEnterScene_CS
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_MmoEnterScene_CS & P_MmoEnterScene_CS.$Shape;
}

export namespace P_MmoEnterScene_CS {

    /** Properties of a P_MmoEnterScene_CS. */
    interface $Properties {

        /** P_MmoEnterScene_CS place */
        place?: (PB_ScenePos.$Properties|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_MmoEnterScene_CS. */
    type $Shape = P_MmoEnterScene_CS.$Properties;
}

/**
 * Properties of a P_MmoLeaveScene_CS.
 * @deprecated Use P_MmoLeaveScene_CS.$Properties instead.
 */
export interface IP_MmoLeaveScene_CS extends P_MmoLeaveScene_CS.$Properties {
}

/** Represents a P_MmoLeaveScene_CS. */
export class P_MmoLeaveScene_CS {

    /**
     * Constructs a new P_MmoLeaveScene_CS.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_MmoLeaveScene_CS.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_MmoLeaveScene_CS scene_id. */
    scene_id?: (number|null);

    /**
     * Creates a new P_MmoLeaveScene_CS instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_MmoLeaveScene_CS instance
     */
    static create(properties: P_MmoLeaveScene_CS.$Shape): P_MmoLeaveScene_CS & P_MmoLeaveScene_CS.$Shape;
    static create(properties?: P_MmoLeaveScene_CS.$Properties): P_MmoLeaveScene_CS;

    /**
     * Encodes the specified P_MmoLeaveScene_CS message. Does not implicitly {@link P_MmoLeaveScene_CS.verify|verify} messages.
     * @param message P_MmoLeaveScene_CS message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_MmoLeaveScene_CS.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_MmoLeaveScene_CS message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_MmoLeaveScene_CS & P_MmoLeaveScene_CS.$Shape} P_MmoLeaveScene_CS
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_MmoLeaveScene_CS & P_MmoLeaveScene_CS.$Shape;
}

export namespace P_MmoLeaveScene_CS {

    /** Properties of a P_MmoLeaveScene_CS. */
    interface $Properties {

        /** P_MmoLeaveScene_CS scene_id */
        scene_id?: (number|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_MmoLeaveScene_CS. */
    type $Shape = P_MmoLeaveScene_CS.$Properties;
}

/**
 * Properties of a P_MmoMove_CS.
 * @deprecated Use P_MmoMove_CS.$Properties instead.
 */
export interface IP_MmoMove_CS extends P_MmoMove_CS.$Properties {
}

/** Represents a P_MmoMove_CS. */
export class P_MmoMove_CS {

    /**
     * Constructs a new P_MmoMove_CS.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_MmoMove_CS.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_MmoMove_CS pos. */
    pos?: (PB_Vector3.$Properties|null);

    /** P_MmoMove_CS speed. */
    speed?: (number|null);

    /**
     * Creates a new P_MmoMove_CS instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_MmoMove_CS instance
     */
    static create(properties: P_MmoMove_CS.$Shape): P_MmoMove_CS & P_MmoMove_CS.$Shape;
    static create(properties?: P_MmoMove_CS.$Properties): P_MmoMove_CS;

    /**
     * Encodes the specified P_MmoMove_CS message. Does not implicitly {@link P_MmoMove_CS.verify|verify} messages.
     * @param message P_MmoMove_CS message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_MmoMove_CS.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_MmoMove_CS message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_MmoMove_CS & P_MmoMove_CS.$Shape} P_MmoMove_CS
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_MmoMove_CS & P_MmoMove_CS.$Shape;
}

export namespace P_MmoMove_CS {

    /** Properties of a P_MmoMove_CS. */
    interface $Properties {

        /** P_MmoMove_CS pos */
        pos?: (PB_Vector3.$Properties|null);

        /** P_MmoMove_CS speed */
        speed?: (number|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_MmoMove_CS. */
    type $Shape = P_MmoMove_CS.$Properties;
}

/**
 * Properties of a P_MmoStopMove_CS.
 * @deprecated Use P_MmoStopMove_CS.$Properties instead.
 */
export interface IP_MmoStopMove_CS extends P_MmoStopMove_CS.$Properties {
}

/** Represents a P_MmoStopMove_CS. */
export class P_MmoStopMove_CS {

    /**
     * Constructs a new P_MmoStopMove_CS.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_MmoStopMove_CS.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_MmoStopMove_CS pos. */
    pos?: (PB_Vector3.$Properties|null);

    /**
     * Creates a new P_MmoStopMove_CS instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_MmoStopMove_CS instance
     */
    static create(properties: P_MmoStopMove_CS.$Shape): P_MmoStopMove_CS & P_MmoStopMove_CS.$Shape;
    static create(properties?: P_MmoStopMove_CS.$Properties): P_MmoStopMove_CS;

    /**
     * Encodes the specified P_MmoStopMove_CS message. Does not implicitly {@link P_MmoStopMove_CS.verify|verify} messages.
     * @param message P_MmoStopMove_CS message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_MmoStopMove_CS.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_MmoStopMove_CS message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_MmoStopMove_CS & P_MmoStopMove_CS.$Shape} P_MmoStopMove_CS
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_MmoStopMove_CS & P_MmoStopMove_CS.$Shape;
}

export namespace P_MmoStopMove_CS {

    /** Properties of a P_MmoStopMove_CS. */
    interface $Properties {

        /** P_MmoStopMove_CS pos */
        pos?: (PB_Vector3.$Properties|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_MmoStopMove_CS. */
    type $Shape = P_MmoStopMove_CS.$Properties;
}

/**
 * Properties of a P_MmoSyncEntity_SC.
 * @deprecated Use P_MmoSyncEntity_SC.$Properties instead.
 */
export interface IP_MmoSyncEntity_SC extends P_MmoSyncEntity_SC.$Properties {
}

/** Represents a P_MmoSyncEntity_SC. */
export class P_MmoSyncEntity_SC {

    /**
     * Constructs a new P_MmoSyncEntity_SC.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_MmoSyncEntity_SC.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_MmoSyncEntity_SC obj_id. */
    obj_id?: (number|null);

    /** P_MmoSyncEntity_SC owner_uid. */
    owner_uid?: (number|null);

    /** P_MmoSyncEntity_SC obj_type. */
    obj_type?: (number|null);

    /** P_MmoSyncEntity_SC pos. */
    pos?: (PB_Vector3.$Properties|null);

    /** P_MmoSyncEntity_SC role_name. */
    role_name?: (string|null);

    /** P_MmoSyncEntity_SC level. */
    level?: (number|null);

    /** P_MmoSyncEntity_SC hp. */
    hp?: (number|null);

    /** P_MmoSyncEntity_SC max_hp. */
    max_hp?: (number|null);

    /** P_MmoSyncEntity_SC dead. */
    dead?: (boolean|null);

    /**
     * Creates a new P_MmoSyncEntity_SC instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_MmoSyncEntity_SC instance
     */
    static create(properties: P_MmoSyncEntity_SC.$Shape): P_MmoSyncEntity_SC & P_MmoSyncEntity_SC.$Shape;
    static create(properties?: P_MmoSyncEntity_SC.$Properties): P_MmoSyncEntity_SC;

    /**
     * Encodes the specified P_MmoSyncEntity_SC message. Does not implicitly {@link P_MmoSyncEntity_SC.verify|verify} messages.
     * @param message P_MmoSyncEntity_SC message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_MmoSyncEntity_SC.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_MmoSyncEntity_SC message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_MmoSyncEntity_SC & P_MmoSyncEntity_SC.$Shape} P_MmoSyncEntity_SC
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_MmoSyncEntity_SC & P_MmoSyncEntity_SC.$Shape;
}

export namespace P_MmoSyncEntity_SC {

    /** Properties of a P_MmoSyncEntity_SC. */
    interface $Properties {

        /** P_MmoSyncEntity_SC obj_id */
        obj_id?: (number|null);

        /** P_MmoSyncEntity_SC owner_uid */
        owner_uid?: (number|null);

        /** P_MmoSyncEntity_SC obj_type */
        obj_type?: (number|null);

        /** P_MmoSyncEntity_SC pos */
        pos?: (PB_Vector3.$Properties|null);

        /** P_MmoSyncEntity_SC role_name */
        role_name?: (string|null);

        /** P_MmoSyncEntity_SC level */
        level?: (number|null);

        /** P_MmoSyncEntity_SC hp */
        hp?: (number|null);

        /** P_MmoSyncEntity_SC max_hp */
        max_hp?: (number|null);

        /** P_MmoSyncEntity_SC dead */
        dead?: (boolean|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_MmoSyncEntity_SC. */
    type $Shape = P_MmoSyncEntity_SC.$Properties;
}

/**
 * Properties of a P_MmoSyncLeaveEntity_SC.
 * @deprecated Use P_MmoSyncLeaveEntity_SC.$Properties instead.
 */
export interface IP_MmoSyncLeaveEntity_SC extends P_MmoSyncLeaveEntity_SC.$Properties {
}

/** Represents a P_MmoSyncLeaveEntity_SC. */
export class P_MmoSyncLeaveEntity_SC {

    /**
     * Constructs a new P_MmoSyncLeaveEntity_SC.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_MmoSyncLeaveEntity_SC.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_MmoSyncLeaveEntity_SC obj_id. */
    obj_id?: (number|null);

    /**
     * Creates a new P_MmoSyncLeaveEntity_SC instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_MmoSyncLeaveEntity_SC instance
     */
    static create(properties: P_MmoSyncLeaveEntity_SC.$Shape): P_MmoSyncLeaveEntity_SC & P_MmoSyncLeaveEntity_SC.$Shape;
    static create(properties?: P_MmoSyncLeaveEntity_SC.$Properties): P_MmoSyncLeaveEntity_SC;

    /**
     * Encodes the specified P_MmoSyncLeaveEntity_SC message. Does not implicitly {@link P_MmoSyncLeaveEntity_SC.verify|verify} messages.
     * @param message P_MmoSyncLeaveEntity_SC message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_MmoSyncLeaveEntity_SC.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_MmoSyncLeaveEntity_SC message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_MmoSyncLeaveEntity_SC & P_MmoSyncLeaveEntity_SC.$Shape} P_MmoSyncLeaveEntity_SC
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_MmoSyncLeaveEntity_SC & P_MmoSyncLeaveEntity_SC.$Shape;
}

export namespace P_MmoSyncLeaveEntity_SC {

    /** Properties of a P_MmoSyncLeaveEntity_SC. */
    interface $Properties {

        /** P_MmoSyncLeaveEntity_SC obj_id */
        obj_id?: (number|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_MmoSyncLeaveEntity_SC. */
    type $Shape = P_MmoSyncLeaveEntity_SC.$Properties;
}

/**
 * Properties of a P_MmoSyncMove_SC.
 * @deprecated Use P_MmoSyncMove_SC.$Properties instead.
 */
export interface IP_MmoSyncMove_SC extends P_MmoSyncMove_SC.$Properties {
}

/** Represents a P_MmoSyncMove_SC. */
export class P_MmoSyncMove_SC {

    /**
     * Constructs a new P_MmoSyncMove_SC.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_MmoSyncMove_SC.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_MmoSyncMove_SC obj_id. */
    obj_id?: (number|null);

    /** P_MmoSyncMove_SC pos. */
    pos?: (PB_Vector3.$Properties|null);

    /**
     * Creates a new P_MmoSyncMove_SC instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_MmoSyncMove_SC instance
     */
    static create(properties: P_MmoSyncMove_SC.$Shape): P_MmoSyncMove_SC & P_MmoSyncMove_SC.$Shape;
    static create(properties?: P_MmoSyncMove_SC.$Properties): P_MmoSyncMove_SC;

    /**
     * Encodes the specified P_MmoSyncMove_SC message. Does not implicitly {@link P_MmoSyncMove_SC.verify|verify} messages.
     * @param message P_MmoSyncMove_SC message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_MmoSyncMove_SC.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_MmoSyncMove_SC message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_MmoSyncMove_SC & P_MmoSyncMove_SC.$Shape} P_MmoSyncMove_SC
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_MmoSyncMove_SC & P_MmoSyncMove_SC.$Shape;
}

export namespace P_MmoSyncMove_SC {

    /** Properties of a P_MmoSyncMove_SC. */
    interface $Properties {

        /** P_MmoSyncMove_SC obj_id */
        obj_id?: (number|null);

        /** P_MmoSyncMove_SC pos */
        pos?: (PB_Vector3.$Properties|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_MmoSyncMove_SC. */
    type $Shape = P_MmoSyncMove_SC.$Properties;
}

/**
 * Properties of a P_MmoAttack_CS.
 * @deprecated Use P_MmoAttack_CS.$Properties instead.
 */
export interface IP_MmoAttack_CS extends P_MmoAttack_CS.$Properties {
}

/** Represents a P_MmoAttack_CS. */
export class P_MmoAttack_CS {

    /**
     * Constructs a new P_MmoAttack_CS.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_MmoAttack_CS.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_MmoAttack_CS target_obj_id. */
    target_obj_id?: (number|null);

    /**
     * Creates a new P_MmoAttack_CS instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_MmoAttack_CS instance
     */
    static create(properties: P_MmoAttack_CS.$Shape): P_MmoAttack_CS & P_MmoAttack_CS.$Shape;
    static create(properties?: P_MmoAttack_CS.$Properties): P_MmoAttack_CS;

    /**
     * Encodes the specified P_MmoAttack_CS message. Does not implicitly {@link P_MmoAttack_CS.verify|verify} messages.
     * @param message P_MmoAttack_CS message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_MmoAttack_CS.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_MmoAttack_CS message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_MmoAttack_CS & P_MmoAttack_CS.$Shape} P_MmoAttack_CS
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_MmoAttack_CS & P_MmoAttack_CS.$Shape;
}

export namespace P_MmoAttack_CS {

    /** Properties of a P_MmoAttack_CS. */
    interface $Properties {

        /** P_MmoAttack_CS target_obj_id */
        target_obj_id?: (number|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_MmoAttack_CS. */
    type $Shape = P_MmoAttack_CS.$Properties;
}

/**
 * Properties of a P_MmoSkill_CS.
 * @deprecated Use P_MmoSkill_CS.$Properties instead.
 */
export interface IP_MmoSkill_CS extends P_MmoSkill_CS.$Properties {
}

/** Represents a P_MmoSkill_CS. */
export class P_MmoSkill_CS {

    /**
     * Constructs a new P_MmoSkill_CS.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_MmoSkill_CS.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_MmoSkill_CS skill_id. */
    skill_id?: (number|null);

    /** P_MmoSkill_CS target_obj_id. */
    target_obj_id?: (number|null);

    /**
     * Creates a new P_MmoSkill_CS instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_MmoSkill_CS instance
     */
    static create(properties: P_MmoSkill_CS.$Shape): P_MmoSkill_CS & P_MmoSkill_CS.$Shape;
    static create(properties?: P_MmoSkill_CS.$Properties): P_MmoSkill_CS;

    /**
     * Encodes the specified P_MmoSkill_CS message. Does not implicitly {@link P_MmoSkill_CS.verify|verify} messages.
     * @param message P_MmoSkill_CS message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_MmoSkill_CS.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_MmoSkill_CS message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_MmoSkill_CS & P_MmoSkill_CS.$Shape} P_MmoSkill_CS
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_MmoSkill_CS & P_MmoSkill_CS.$Shape;
}

export namespace P_MmoSkill_CS {

    /** Properties of a P_MmoSkill_CS. */
    interface $Properties {

        /** P_MmoSkill_CS skill_id */
        skill_id?: (number|null);

        /** P_MmoSkill_CS target_obj_id */
        target_obj_id?: (number|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_MmoSkill_CS. */
    type $Shape = P_MmoSkill_CS.$Properties;
}

/**
 * Properties of a P_MmoDamage_SC.
 * @deprecated Use P_MmoDamage_SC.$Properties instead.
 */
export interface IP_MmoDamage_SC extends P_MmoDamage_SC.$Properties {
}

/** Represents a P_MmoDamage_SC. */
export class P_MmoDamage_SC {

    /**
     * Constructs a new P_MmoDamage_SC.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_MmoDamage_SC.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_MmoDamage_SC obj_id. */
    obj_id?: (number|null);

    /** P_MmoDamage_SC attacker_uid. */
    attacker_uid?: (number|null);

    /** P_MmoDamage_SC damage. */
    damage?: (number|null);

    /** P_MmoDamage_SC hp. */
    hp?: (number|null);

    /** P_MmoDamage_SC dead. */
    dead?: (boolean|null);

    /**
     * Creates a new P_MmoDamage_SC instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_MmoDamage_SC instance
     */
    static create(properties: P_MmoDamage_SC.$Shape): P_MmoDamage_SC & P_MmoDamage_SC.$Shape;
    static create(properties?: P_MmoDamage_SC.$Properties): P_MmoDamage_SC;

    /**
     * Encodes the specified P_MmoDamage_SC message. Does not implicitly {@link P_MmoDamage_SC.verify|verify} messages.
     * @param message P_MmoDamage_SC message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_MmoDamage_SC.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_MmoDamage_SC message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_MmoDamage_SC & P_MmoDamage_SC.$Shape} P_MmoDamage_SC
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_MmoDamage_SC & P_MmoDamage_SC.$Shape;
}

export namespace P_MmoDamage_SC {

    /** Properties of a P_MmoDamage_SC. */
    interface $Properties {

        /** P_MmoDamage_SC obj_id */
        obj_id?: (number|null);

        /** P_MmoDamage_SC attacker_uid */
        attacker_uid?: (number|null);

        /** P_MmoDamage_SC damage */
        damage?: (number|null);

        /** P_MmoDamage_SC hp */
        hp?: (number|null);

        /** P_MmoDamage_SC dead */
        dead?: (boolean|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_MmoDamage_SC. */
    type $Shape = P_MmoDamage_SC.$Properties;
}

/**
 * Properties of a P_MmoRoleState_SC.
 * @deprecated Use P_MmoRoleState_SC.$Properties instead.
 */
export interface IP_MmoRoleState_SC extends P_MmoRoleState_SC.$Properties {
}

/** Represents a P_MmoRoleState_SC. */
export class P_MmoRoleState_SC {

    /**
     * Constructs a new P_MmoRoleState_SC.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_MmoRoleState_SC.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_MmoRoleState_SC obj_id. */
    obj_id?: (number|null);

    /** P_MmoRoleState_SC owner_uid. */
    owner_uid?: (number|null);

    /** P_MmoRoleState_SC hp. */
    hp?: (number|null);

    /** P_MmoRoleState_SC max_hp. */
    max_hp?: (number|null);

    /** P_MmoRoleState_SC dead. */
    dead?: (boolean|null);

    /** P_MmoRoleState_SC value. */
    value?: (number|null);

    /** P_MmoRoleState_SC pos. */
    pos?: (PB_Vector3.$Properties|null);

    /**
     * Creates a new P_MmoRoleState_SC instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_MmoRoleState_SC instance
     */
    static create(properties: P_MmoRoleState_SC.$Shape): P_MmoRoleState_SC & P_MmoRoleState_SC.$Shape;
    static create(properties?: P_MmoRoleState_SC.$Properties): P_MmoRoleState_SC;

    /**
     * Encodes the specified P_MmoRoleState_SC message. Does not implicitly {@link P_MmoRoleState_SC.verify|verify} messages.
     * @param message P_MmoRoleState_SC message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_MmoRoleState_SC.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_MmoRoleState_SC message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_MmoRoleState_SC & P_MmoRoleState_SC.$Shape} P_MmoRoleState_SC
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_MmoRoleState_SC & P_MmoRoleState_SC.$Shape;
}

export namespace P_MmoRoleState_SC {

    /** Properties of a P_MmoRoleState_SC. */
    interface $Properties {

        /** P_MmoRoleState_SC obj_id */
        obj_id?: (number|null);

        /** P_MmoRoleState_SC owner_uid */
        owner_uid?: (number|null);

        /** P_MmoRoleState_SC hp */
        hp?: (number|null);

        /** P_MmoRoleState_SC max_hp */
        max_hp?: (number|null);

        /** P_MmoRoleState_SC dead */
        dead?: (boolean|null);

        /** P_MmoRoleState_SC value */
        value?: (number|null);

        /** P_MmoRoleState_SC pos */
        pos?: (PB_Vector3.$Properties|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_MmoRoleState_SC. */
    type $Shape = P_MmoRoleState_SC.$Properties;
}

/**
 * Properties of a P_SceneEnter_CS.
 * @deprecated Use P_SceneEnter_CS.$Properties instead.
 */
export interface IP_SceneEnter_CS extends P_SceneEnter_CS.$Properties {
}

/** Represents a P_SceneEnter_CS. */
export class P_SceneEnter_CS {

    /**
     * Constructs a new P_SceneEnter_CS.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_SceneEnter_CS.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_SceneEnter_CS scene_id. */
    scene_id?: (number|null);

    /** P_SceneEnter_CS activity_id. */
    activity_id?: (number|null);

    /** P_SceneEnter_CS line_id. */
    line_id?: (number|null);

    /**
     * Creates a new P_SceneEnter_CS instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_SceneEnter_CS instance
     */
    static create(properties: P_SceneEnter_CS.$Shape): P_SceneEnter_CS & P_SceneEnter_CS.$Shape;
    static create(properties?: P_SceneEnter_CS.$Properties): P_SceneEnter_CS;

    /**
     * Encodes the specified P_SceneEnter_CS message. Does not implicitly {@link P_SceneEnter_CS.verify|verify} messages.
     * @param message P_SceneEnter_CS message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_SceneEnter_CS.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_SceneEnter_CS message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_SceneEnter_CS & P_SceneEnter_CS.$Shape} P_SceneEnter_CS
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_SceneEnter_CS & P_SceneEnter_CS.$Shape;
}

export namespace P_SceneEnter_CS {

    /** Properties of a P_SceneEnter_CS. */
    interface $Properties {

        /** P_SceneEnter_CS scene_id */
        scene_id?: (number|null);

        /** P_SceneEnter_CS activity_id */
        activity_id?: (number|null);

        /** P_SceneEnter_CS line_id */
        line_id?: (number|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_SceneEnter_CS. */
    type $Shape = P_SceneEnter_CS.$Properties;
}

/**
 * Properties of a P_SceneEnter_SC.
 * @deprecated Use P_SceneEnter_SC.$Properties instead.
 */
export interface IP_SceneEnter_SC extends P_SceneEnter_SC.$Properties {
}

/** Represents a P_SceneEnter_SC. */
export class P_SceneEnter_SC {

    /**
     * Constructs a new P_SceneEnter_SC.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_SceneEnter_SC.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_SceneEnter_SC success. */
    success?: (boolean|null);

    /** P_SceneEnter_SC error. */
    error?: (string|null);

    /** P_SceneEnter_SC scene_id. */
    scene_id?: (number|null);

    /** P_SceneEnter_SC remote_scene. */
    remote_scene?: (boolean|null);

    /** P_SceneEnter_SC line_id. */
    line_id?: (number|null);

    /**
     * Creates a new P_SceneEnter_SC instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_SceneEnter_SC instance
     */
    static create(properties: P_SceneEnter_SC.$Shape): P_SceneEnter_SC & P_SceneEnter_SC.$Shape;
    static create(properties?: P_SceneEnter_SC.$Properties): P_SceneEnter_SC;

    /**
     * Encodes the specified P_SceneEnter_SC message. Does not implicitly {@link P_SceneEnter_SC.verify|verify} messages.
     * @param message P_SceneEnter_SC message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_SceneEnter_SC.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_SceneEnter_SC message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_SceneEnter_SC & P_SceneEnter_SC.$Shape} P_SceneEnter_SC
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_SceneEnter_SC & P_SceneEnter_SC.$Shape;
}

export namespace P_SceneEnter_SC {

    /** Properties of a P_SceneEnter_SC. */
    interface $Properties {

        /** P_SceneEnter_SC success */
        success?: (boolean|null);

        /** P_SceneEnter_SC error */
        error?: (string|null);

        /** P_SceneEnter_SC scene_id */
        scene_id?: (number|null);

        /** P_SceneEnter_SC remote_scene */
        remote_scene?: (boolean|null);

        /** P_SceneEnter_SC line_id */
        line_id?: (number|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_SceneEnter_SC. */
    type $Shape = P_SceneEnter_SC.$Properties;
}

/**
 * Properties of a P_SceneLeave_CS.
 * @deprecated Use P_SceneLeave_CS.$Properties instead.
 */
export interface IP_SceneLeave_CS extends P_SceneLeave_CS.$Properties {
}

/** Represents a P_SceneLeave_CS. */
export class P_SceneLeave_CS {

    /**
     * Constructs a new P_SceneLeave_CS.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_SceneLeave_CS.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_SceneLeave_CS scene_id. */
    scene_id?: (number|null);

    /**
     * Creates a new P_SceneLeave_CS instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_SceneLeave_CS instance
     */
    static create(properties: P_SceneLeave_CS.$Shape): P_SceneLeave_CS & P_SceneLeave_CS.$Shape;
    static create(properties?: P_SceneLeave_CS.$Properties): P_SceneLeave_CS;

    /**
     * Encodes the specified P_SceneLeave_CS message. Does not implicitly {@link P_SceneLeave_CS.verify|verify} messages.
     * @param message P_SceneLeave_CS message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_SceneLeave_CS.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_SceneLeave_CS message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_SceneLeave_CS & P_SceneLeave_CS.$Shape} P_SceneLeave_CS
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_SceneLeave_CS & P_SceneLeave_CS.$Shape;
}

export namespace P_SceneLeave_CS {

    /** Properties of a P_SceneLeave_CS. */
    interface $Properties {

        /** P_SceneLeave_CS scene_id */
        scene_id?: (number|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_SceneLeave_CS. */
    type $Shape = P_SceneLeave_CS.$Properties;
}

/**
 * Properties of a P_SceneLeave_SC.
 * @deprecated Use P_SceneLeave_SC.$Properties instead.
 */
export interface IP_SceneLeave_SC extends P_SceneLeave_SC.$Properties {
}

/** Represents a P_SceneLeave_SC. */
export class P_SceneLeave_SC {

    /**
     * Constructs a new P_SceneLeave_SC.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_SceneLeave_SC.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_SceneLeave_SC success. */
    success?: (boolean|null);

    /** P_SceneLeave_SC error. */
    error?: (string|null);

    /** P_SceneLeave_SC scene_id. */
    scene_id?: (number|null);

    /**
     * Creates a new P_SceneLeave_SC instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_SceneLeave_SC instance
     */
    static create(properties: P_SceneLeave_SC.$Shape): P_SceneLeave_SC & P_SceneLeave_SC.$Shape;
    static create(properties?: P_SceneLeave_SC.$Properties): P_SceneLeave_SC;

    /**
     * Encodes the specified P_SceneLeave_SC message. Does not implicitly {@link P_SceneLeave_SC.verify|verify} messages.
     * @param message P_SceneLeave_SC message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_SceneLeave_SC.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_SceneLeave_SC message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_SceneLeave_SC & P_SceneLeave_SC.$Shape} P_SceneLeave_SC
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_SceneLeave_SC & P_SceneLeave_SC.$Shape;
}

export namespace P_SceneLeave_SC {

    /** Properties of a P_SceneLeave_SC. */
    interface $Properties {

        /** P_SceneLeave_SC success */
        success?: (boolean|null);

        /** P_SceneLeave_SC error */
        error?: (string|null);

        /** P_SceneLeave_SC scene_id */
        scene_id?: (number|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_SceneLeave_SC. */
    type $Shape = P_SceneLeave_SC.$Properties;
}

/**
 * Properties of a P_SceneKick_SC.
 * @deprecated Use P_SceneKick_SC.$Properties instead.
 */
export interface IP_SceneKick_SC extends P_SceneKick_SC.$Properties {
}

/** Represents a P_SceneKick_SC. */
export class P_SceneKick_SC {

    /**
     * Constructs a new P_SceneKick_SC.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_SceneKick_SC.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_SceneKick_SC scene_id. */
    scene_id?: (number|null);

    /** P_SceneKick_SC line_id. */
    line_id?: (number|null);

    /** P_SceneKick_SC reason. */
    reason?: (string|null);

    /**
     * Creates a new P_SceneKick_SC instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_SceneKick_SC instance
     */
    static create(properties: P_SceneKick_SC.$Shape): P_SceneKick_SC & P_SceneKick_SC.$Shape;
    static create(properties?: P_SceneKick_SC.$Properties): P_SceneKick_SC;

    /**
     * Encodes the specified P_SceneKick_SC message. Does not implicitly {@link P_SceneKick_SC.verify|verify} messages.
     * @param message P_SceneKick_SC message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_SceneKick_SC.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_SceneKick_SC message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_SceneKick_SC & P_SceneKick_SC.$Shape} P_SceneKick_SC
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_SceneKick_SC & P_SceneKick_SC.$Shape;
}

export namespace P_SceneKick_SC {

    /** Properties of a P_SceneKick_SC. */
    interface $Properties {

        /** P_SceneKick_SC scene_id */
        scene_id?: (number|null);

        /** P_SceneKick_SC line_id */
        line_id?: (number|null);

        /** P_SceneKick_SC reason */
        reason?: (string|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_SceneKick_SC. */
    type $Shape = P_SceneKick_SC.$Properties;
}

/**
 * Properties of a P_SyncRoleInfoReq_CS.
 * @deprecated Use P_SyncRoleInfoReq_CS.$Properties instead.
 */
export interface IP_SyncRoleInfoReq_CS extends P_SyncRoleInfoReq_CS.$Properties {
}

/** Represents a P_SyncRoleInfoReq_CS. */
export class P_SyncRoleInfoReq_CS {

    /**
     * Constructs a new P_SyncRoleInfoReq_CS.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_SyncRoleInfoReq_CS.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_SyncRoleInfoReq_CS req_type. */
    req_type?: (number|null);

    /** P_SyncRoleInfoReq_CS token. */
    token?: (number|null);

    /** P_SyncRoleInfoReq_CS user_name. */
    user_name?: (string|null);

    /**
     * Creates a new P_SyncRoleInfoReq_CS instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_SyncRoleInfoReq_CS instance
     */
    static create(properties: P_SyncRoleInfoReq_CS.$Shape): P_SyncRoleInfoReq_CS & P_SyncRoleInfoReq_CS.$Shape;
    static create(properties?: P_SyncRoleInfoReq_CS.$Properties): P_SyncRoleInfoReq_CS;

    /**
     * Encodes the specified P_SyncRoleInfoReq_CS message. Does not implicitly {@link P_SyncRoleInfoReq_CS.verify|verify} messages.
     * @param message P_SyncRoleInfoReq_CS message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_SyncRoleInfoReq_CS.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_SyncRoleInfoReq_CS message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_SyncRoleInfoReq_CS & P_SyncRoleInfoReq_CS.$Shape} P_SyncRoleInfoReq_CS
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_SyncRoleInfoReq_CS & P_SyncRoleInfoReq_CS.$Shape;
}

export namespace P_SyncRoleInfoReq_CS {

    /** Properties of a P_SyncRoleInfoReq_CS. */
    interface $Properties {

        /** P_SyncRoleInfoReq_CS req_type */
        req_type?: (number|null);

        /** P_SyncRoleInfoReq_CS token */
        token?: (number|null);

        /** P_SyncRoleInfoReq_CS user_name */
        user_name?: (string|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_SyncRoleInfoReq_CS. */
    type $Shape = P_SyncRoleInfoReq_CS.$Properties;
}

/**
 * Properties of a P_SyncRoleInfoRet_SC.
 * @deprecated Use P_SyncRoleInfoRet_SC.$Properties instead.
 */
export interface IP_SyncRoleInfoRet_SC extends P_SyncRoleInfoRet_SC.$Properties {
}

/** Represents a P_SyncRoleInfoRet_SC. */
export class P_SyncRoleInfoRet_SC {

    /**
     * Constructs a new P_SyncRoleInfoRet_SC.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_SyncRoleInfoRet_SC.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_SyncRoleInfoRet_SC role_base_info. */
    role_base_info?: (PB_RoleBaseInfo.$Properties|null);

    /** P_SyncRoleInfoRet_SC server_id. */
    server_id?: (number|null);

    /**
     * Creates a new P_SyncRoleInfoRet_SC instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_SyncRoleInfoRet_SC instance
     */
    static create(properties: P_SyncRoleInfoRet_SC.$Shape): P_SyncRoleInfoRet_SC & P_SyncRoleInfoRet_SC.$Shape;
    static create(properties?: P_SyncRoleInfoRet_SC.$Properties): P_SyncRoleInfoRet_SC;

    /**
     * Encodes the specified P_SyncRoleInfoRet_SC message. Does not implicitly {@link P_SyncRoleInfoRet_SC.verify|verify} messages.
     * @param message P_SyncRoleInfoRet_SC message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_SyncRoleInfoRet_SC.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_SyncRoleInfoRet_SC message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_SyncRoleInfoRet_SC & P_SyncRoleInfoRet_SC.$Shape} P_SyncRoleInfoRet_SC
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_SyncRoleInfoRet_SC & P_SyncRoleInfoRet_SC.$Shape;
}

export namespace P_SyncRoleInfoRet_SC {

    /** Properties of a P_SyncRoleInfoRet_SC. */
    interface $Properties {

        /** P_SyncRoleInfoRet_SC role_base_info */
        role_base_info?: (PB_RoleBaseInfo.$Properties|null);

        /** P_SyncRoleInfoRet_SC server_id */
        server_id?: (number|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_SyncRoleInfoRet_SC. */
    type $Shape = P_SyncRoleInfoRet_SC.$Properties;
}

/**
 * Properties of a P_SyncKnapsackData_SC.
 * @deprecated Use P_SyncKnapsackData_SC.$Properties instead.
 */
export interface IP_SyncKnapsackData_SC extends P_SyncKnapsackData_SC.$Properties {
}

/** Represents a P_SyncKnapsackData_SC. */
export class P_SyncKnapsackData_SC {

    /**
     * Constructs a new P_SyncKnapsackData_SC.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_SyncKnapsackData_SC.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_SyncKnapsackData_SC knapsack_data. */
    knapsack_data?: (PB_KnapsackData.$Properties|null);

    /**
     * Creates a new P_SyncKnapsackData_SC instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_SyncKnapsackData_SC instance
     */
    static create(properties: P_SyncKnapsackData_SC.$Shape): P_SyncKnapsackData_SC & P_SyncKnapsackData_SC.$Shape;
    static create(properties?: P_SyncKnapsackData_SC.$Properties): P_SyncKnapsackData_SC;

    /**
     * Encodes the specified P_SyncKnapsackData_SC message. Does not implicitly {@link P_SyncKnapsackData_SC.verify|verify} messages.
     * @param message P_SyncKnapsackData_SC message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_SyncKnapsackData_SC.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_SyncKnapsackData_SC message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_SyncKnapsackData_SC & P_SyncKnapsackData_SC.$Shape} P_SyncKnapsackData_SC
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_SyncKnapsackData_SC & P_SyncKnapsackData_SC.$Shape;
}

export namespace P_SyncKnapsackData_SC {

    /** Properties of a P_SyncKnapsackData_SC. */
    interface $Properties {

        /** P_SyncKnapsackData_SC knapsack_data */
        knapsack_data?: (PB_KnapsackData.$Properties|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_SyncKnapsackData_SC. */
    type $Shape = P_SyncKnapsackData_SC.$Properties;
}

/**
 * Properties of a P_SyncRoleExtraData_SC.
 * @deprecated Use P_SyncRoleExtraData_SC.$Properties instead.
 */
export interface IP_SyncRoleExtraData_SC extends P_SyncRoleExtraData_SC.$Properties {
}

/** Represents a P_SyncRoleExtraData_SC. */
export class P_SyncRoleExtraData_SC {

    /**
     * Constructs a new P_SyncRoleExtraData_SC.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_SyncRoleExtraData_SC.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /**
     * Creates a new P_SyncRoleExtraData_SC instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_SyncRoleExtraData_SC instance
     */
    static create(properties: P_SyncRoleExtraData_SC.$Shape): P_SyncRoleExtraData_SC & P_SyncRoleExtraData_SC.$Shape;
    static create(properties?: P_SyncRoleExtraData_SC.$Properties): P_SyncRoleExtraData_SC;

    /**
     * Encodes the specified P_SyncRoleExtraData_SC message. Does not implicitly {@link P_SyncRoleExtraData_SC.verify|verify} messages.
     * @param message P_SyncRoleExtraData_SC message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_SyncRoleExtraData_SC.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_SyncRoleExtraData_SC message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_SyncRoleExtraData_SC & P_SyncRoleExtraData_SC.$Shape} P_SyncRoleExtraData_SC
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_SyncRoleExtraData_SC & P_SyncRoleExtraData_SC.$Shape;
}

export namespace P_SyncRoleExtraData_SC {

    /** Properties of a P_SyncRoleExtraData_SC. */
    interface $Properties {

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_SyncRoleExtraData_SC. */
    type $Shape = P_SyncRoleExtraData_SC.$Properties;
}

/**
 * Properties of a P_SyncTaskData_SC.
 * @deprecated Use P_SyncTaskData_SC.$Properties instead.
 */
export interface IP_SyncTaskData_SC extends P_SyncTaskData_SC.$Properties {
}

/** Represents a P_SyncTaskData_SC. */
export class P_SyncTaskData_SC {

    /**
     * Constructs a new P_SyncTaskData_SC.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_SyncTaskData_SC.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_SyncTaskData_SC task_data. */
    task_data?: (PB_TaskData.$Properties|null);

    /**
     * Creates a new P_SyncTaskData_SC instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_SyncTaskData_SC instance
     */
    static create(properties: P_SyncTaskData_SC.$Shape): P_SyncTaskData_SC & P_SyncTaskData_SC.$Shape;
    static create(properties?: P_SyncTaskData_SC.$Properties): P_SyncTaskData_SC;

    /**
     * Encodes the specified P_SyncTaskData_SC message. Does not implicitly {@link P_SyncTaskData_SC.verify|verify} messages.
     * @param message P_SyncTaskData_SC message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_SyncTaskData_SC.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_SyncTaskData_SC message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_SyncTaskData_SC & P_SyncTaskData_SC.$Shape} P_SyncTaskData_SC
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_SyncTaskData_SC & P_SyncTaskData_SC.$Shape;
}

export namespace P_SyncTaskData_SC {

    /** Properties of a P_SyncTaskData_SC. */
    interface $Properties {

        /** P_SyncTaskData_SC task_data */
        task_data?: (PB_TaskData.$Properties|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_SyncTaskData_SC. */
    type $Shape = P_SyncTaskData_SC.$Properties;
}

/**
 * Properties of a P_SyncHeroData_SC.
 * @deprecated Use P_SyncHeroData_SC.$Properties instead.
 */
export interface IP_SyncHeroData_SC extends P_SyncHeroData_SC.$Properties {
}

/** Represents a P_SyncHeroData_SC. */
export class P_SyncHeroData_SC {

    /**
     * Constructs a new P_SyncHeroData_SC.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_SyncHeroData_SC.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_SyncHeroData_SC hero_data. */
    hero_data?: (PB_HeroListData.$Properties|null);

    /**
     * Creates a new P_SyncHeroData_SC instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_SyncHeroData_SC instance
     */
    static create(properties: P_SyncHeroData_SC.$Shape): P_SyncHeroData_SC & P_SyncHeroData_SC.$Shape;
    static create(properties?: P_SyncHeroData_SC.$Properties): P_SyncHeroData_SC;

    /**
     * Encodes the specified P_SyncHeroData_SC message. Does not implicitly {@link P_SyncHeroData_SC.verify|verify} messages.
     * @param message P_SyncHeroData_SC message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_SyncHeroData_SC.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_SyncHeroData_SC message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_SyncHeroData_SC & P_SyncHeroData_SC.$Shape} P_SyncHeroData_SC
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_SyncHeroData_SC & P_SyncHeroData_SC.$Shape;
}

export namespace P_SyncHeroData_SC {

    /** Properties of a P_SyncHeroData_SC. */
    interface $Properties {

        /** P_SyncHeroData_SC hero_data */
        hero_data?: (PB_HeroListData.$Properties|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_SyncHeroData_SC. */
    type $Shape = P_SyncHeroData_SC.$Properties;
}

/**
 * Properties of a P_SyncLineupData_SC.
 * @deprecated Use P_SyncLineupData_SC.$Properties instead.
 */
export interface IP_SyncLineupData_SC extends P_SyncLineupData_SC.$Properties {
}

/** Represents a P_SyncLineupData_SC. */
export class P_SyncLineupData_SC {

    /**
     * Constructs a new P_SyncLineupData_SC.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_SyncLineupData_SC.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_SyncLineupData_SC lineup_data. */
    lineup_data?: (PB_LineupListData.$Properties|null);

    /**
     * Creates a new P_SyncLineupData_SC instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_SyncLineupData_SC instance
     */
    static create(properties: P_SyncLineupData_SC.$Shape): P_SyncLineupData_SC & P_SyncLineupData_SC.$Shape;
    static create(properties?: P_SyncLineupData_SC.$Properties): P_SyncLineupData_SC;

    /**
     * Encodes the specified P_SyncLineupData_SC message. Does not implicitly {@link P_SyncLineupData_SC.verify|verify} messages.
     * @param message P_SyncLineupData_SC message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_SyncLineupData_SC.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_SyncLineupData_SC message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_SyncLineupData_SC & P_SyncLineupData_SC.$Shape} P_SyncLineupData_SC
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_SyncLineupData_SC & P_SyncLineupData_SC.$Shape;
}

export namespace P_SyncLineupData_SC {

    /** Properties of a P_SyncLineupData_SC. */
    interface $Properties {

        /** P_SyncLineupData_SC lineup_data */
        lineup_data?: (PB_LineupListData.$Properties|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_SyncLineupData_SC. */
    type $Shape = P_SyncLineupData_SC.$Properties;
}

/**
 * Properties of a P_SyncLineupUpdate_CS.
 * @deprecated Use P_SyncLineupUpdate_CS.$Properties instead.
 */
export interface IP_SyncLineupUpdate_CS extends P_SyncLineupUpdate_CS.$Properties {
}

/** Represents a P_SyncLineupUpdate_CS. */
export class P_SyncLineupUpdate_CS {

    /**
     * Constructs a new P_SyncLineupUpdate_CS.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_SyncLineupUpdate_CS.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_SyncLineupUpdate_CS battle_type. */
    battle_type?: (number|null);

    /** P_SyncLineupUpdate_CS hero_ids. */
    hero_ids: number[];

    /** P_SyncLineupUpdate_CS slot. */
    slot?: (number|null);

    /**
     * Creates a new P_SyncLineupUpdate_CS instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_SyncLineupUpdate_CS instance
     */
    static create(properties: P_SyncLineupUpdate_CS.$Shape): P_SyncLineupUpdate_CS & P_SyncLineupUpdate_CS.$Shape;
    static create(properties?: P_SyncLineupUpdate_CS.$Properties): P_SyncLineupUpdate_CS;

    /**
     * Encodes the specified P_SyncLineupUpdate_CS message. Does not implicitly {@link P_SyncLineupUpdate_CS.verify|verify} messages.
     * @param message P_SyncLineupUpdate_CS message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_SyncLineupUpdate_CS.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_SyncLineupUpdate_CS message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_SyncLineupUpdate_CS & P_SyncLineupUpdate_CS.$Shape} P_SyncLineupUpdate_CS
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_SyncLineupUpdate_CS & P_SyncLineupUpdate_CS.$Shape;
}

export namespace P_SyncLineupUpdate_CS {

    /** Properties of a P_SyncLineupUpdate_CS. */
    interface $Properties {

        /** P_SyncLineupUpdate_CS battle_type */
        battle_type?: (number|null);

        /** P_SyncLineupUpdate_CS hero_ids */
        hero_ids?: (number[]|null);

        /** P_SyncLineupUpdate_CS slot */
        slot?: (number|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_SyncLineupUpdate_CS. */
    type $Shape = P_SyncLineupUpdate_CS.$Properties;
}

/**
 * Properties of a P_UseItem_CS.
 * @deprecated Use P_UseItem_CS.$Properties instead.
 */
export interface IP_UseItem_CS extends P_UseItem_CS.$Properties {
}

/** Represents a P_UseItem_CS. */
export class P_UseItem_CS {

    /**
     * Constructs a new P_UseItem_CS.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_UseItem_CS.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_UseItem_CS slot_index. */
    slot_index?: (number|null);

    /** P_UseItem_CS num. */
    num?: (number|null);

    /**
     * Creates a new P_UseItem_CS instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_UseItem_CS instance
     */
    static create(properties: P_UseItem_CS.$Shape): P_UseItem_CS & P_UseItem_CS.$Shape;
    static create(properties?: P_UseItem_CS.$Properties): P_UseItem_CS;

    /**
     * Encodes the specified P_UseItem_CS message. Does not implicitly {@link P_UseItem_CS.verify|verify} messages.
     * @param message P_UseItem_CS message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_UseItem_CS.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_UseItem_CS message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_UseItem_CS & P_UseItem_CS.$Shape} P_UseItem_CS
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_UseItem_CS & P_UseItem_CS.$Shape;
}

export namespace P_UseItem_CS {

    /** Properties of a P_UseItem_CS. */
    interface $Properties {

        /** P_UseItem_CS slot_index */
        slot_index?: (number|null);

        /** P_UseItem_CS num */
        num?: (number|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_UseItem_CS. */
    type $Shape = P_UseItem_CS.$Properties;
}

/**
 * Properties of a P_UseItem_SC.
 * @deprecated Use P_UseItem_SC.$Properties instead.
 */
export interface IP_UseItem_SC extends P_UseItem_SC.$Properties {
}

/** Represents a P_UseItem_SC. */
export class P_UseItem_SC {

    /**
     * Constructs a new P_UseItem_SC.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_UseItem_SC.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_UseItem_SC success. */
    success?: (boolean|null);

    /** P_UseItem_SC error. */
    error?: (string|null);

    /** P_UseItem_SC slot_index. */
    slot_index?: (number|null);

    /**
     * Creates a new P_UseItem_SC instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_UseItem_SC instance
     */
    static create(properties: P_UseItem_SC.$Shape): P_UseItem_SC & P_UseItem_SC.$Shape;
    static create(properties?: P_UseItem_SC.$Properties): P_UseItem_SC;

    /**
     * Encodes the specified P_UseItem_SC message. Does not implicitly {@link P_UseItem_SC.verify|verify} messages.
     * @param message P_UseItem_SC message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_UseItem_SC.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_UseItem_SC message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_UseItem_SC & P_UseItem_SC.$Shape} P_UseItem_SC
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_UseItem_SC & P_UseItem_SC.$Shape;
}

export namespace P_UseItem_SC {

    /** Properties of a P_UseItem_SC. */
    interface $Properties {

        /** P_UseItem_SC success */
        success?: (boolean|null);

        /** P_UseItem_SC error */
        error?: (string|null);

        /** P_UseItem_SC slot_index */
        slot_index?: (number|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_UseItem_SC. */
    type $Shape = P_UseItem_SC.$Properties;
}

/**
 * Properties of a P_GM_CS.
 * @deprecated Use P_GM_CS.$Properties instead.
 */
export interface IP_GM_CS extends P_GM_CS.$Properties {
}

/** Represents a P_GM_CS. */
export class P_GM_CS {

    /**
     * Constructs a new P_GM_CS.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_GM_CS.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_GM_CS params. */
    params?: (string|null);

    /**
     * Creates a new P_GM_CS instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_GM_CS instance
     */
    static create(properties: P_GM_CS.$Shape): P_GM_CS & P_GM_CS.$Shape;
    static create(properties?: P_GM_CS.$Properties): P_GM_CS;

    /**
     * Encodes the specified P_GM_CS message. Does not implicitly {@link P_GM_CS.verify|verify} messages.
     * @param message P_GM_CS message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_GM_CS.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_GM_CS message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_GM_CS & P_GM_CS.$Shape} P_GM_CS
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_GM_CS & P_GM_CS.$Shape;
}

export namespace P_GM_CS {

    /** Properties of a P_GM_CS. */
    interface $Properties {

        /** P_GM_CS params */
        params?: (string|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_GM_CS. */
    type $Shape = P_GM_CS.$Properties;
}

/**
 * Properties of a P_GM_SC.
 * @deprecated Use P_GM_SC.$Properties instead.
 */
export interface IP_GM_SC extends P_GM_SC.$Properties {
}

/** Represents a P_GM_SC. */
export class P_GM_SC {

    /**
     * Constructs a new P_GM_SC.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_GM_SC.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_GM_SC params. */
    params?: (string|null);

    /** P_GM_SC ret. */
    ret?: (number|null);

    /**
     * Creates a new P_GM_SC instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_GM_SC instance
     */
    static create(properties: P_GM_SC.$Shape): P_GM_SC & P_GM_SC.$Shape;
    static create(properties?: P_GM_SC.$Properties): P_GM_SC;

    /**
     * Encodes the specified P_GM_SC message. Does not implicitly {@link P_GM_SC.verify|verify} messages.
     * @param message P_GM_SC message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_GM_SC.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_GM_SC message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_GM_SC & P_GM_SC.$Shape} P_GM_SC
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_GM_SC & P_GM_SC.$Shape;
}

export namespace P_GM_SC {

    /** Properties of a P_GM_SC. */
    interface $Properties {

        /** P_GM_SC params */
        params?: (string|null);

        /** P_GM_SC ret */
        ret?: (number|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_GM_SC. */
    type $Shape = P_GM_SC.$Properties;
}

/**
 * Properties of a P_Error_SC.
 * @deprecated Use P_Error_SC.$Properties instead.
 */
export interface IP_Error_SC extends P_Error_SC.$Properties {
}

/** Represents a P_Error_SC. */
export class P_Error_SC {

    /**
     * Constructs a new P_Error_SC.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_Error_SC.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_Error_SC err_code. */
    err_code?: (number|null);

    /** P_Error_SC err_msg. */
    err_msg?: (string|null);

    /**
     * Creates a new P_Error_SC instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_Error_SC instance
     */
    static create(properties: P_Error_SC.$Shape): P_Error_SC & P_Error_SC.$Shape;
    static create(properties?: P_Error_SC.$Properties): P_Error_SC;

    /**
     * Encodes the specified P_Error_SC message. Does not implicitly {@link P_Error_SC.verify|verify} messages.
     * @param message P_Error_SC message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_Error_SC.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_Error_SC message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_Error_SC & P_Error_SC.$Shape} P_Error_SC
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_Error_SC & P_Error_SC.$Shape;
}

export namespace P_Error_SC {

    /** Properties of a P_Error_SC. */
    interface $Properties {

        /** P_Error_SC err_code */
        err_code?: (number|null);

        /** P_Error_SC err_msg */
        err_msg?: (string|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_Error_SC. */
    type $Shape = P_Error_SC.$Properties;
}

/**
 * Properties of a P_KickOut_SC.
 * @deprecated Use P_KickOut_SC.$Properties instead.
 */
export interface IP_KickOut_SC extends P_KickOut_SC.$Properties {
}

/** Represents a P_KickOut_SC. */
export class P_KickOut_SC {

    /**
     * Constructs a new P_KickOut_SC.
     * @param [properties] Properties to set
     */
    constructor(properties?: P_KickOut_SC.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** P_KickOut_SC reason. */
    reason?: (string|null);

    /**
     * Creates a new P_KickOut_SC instance using the specified properties.
     * @param [properties] Properties to set
     * @returns P_KickOut_SC instance
     */
    static create(properties: P_KickOut_SC.$Shape): P_KickOut_SC & P_KickOut_SC.$Shape;
    static create(properties?: P_KickOut_SC.$Properties): P_KickOut_SC;

    /**
     * Encodes the specified P_KickOut_SC message. Does not implicitly {@link P_KickOut_SC.verify|verify} messages.
     * @param message P_KickOut_SC message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: P_KickOut_SC.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a P_KickOut_SC message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {P_KickOut_SC & P_KickOut_SC.$Shape} P_KickOut_SC
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): P_KickOut_SC & P_KickOut_SC.$Shape;
}

export namespace P_KickOut_SC {

    /** Properties of a P_KickOut_SC. */
    interface $Properties {

        /** P_KickOut_SC reason */
        reason?: (string|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a P_KickOut_SC. */
    type $Shape = P_KickOut_SC.$Properties;
}

/**
 * Properties of a PB_MessageHead.
 * @deprecated Use PB_MessageHead.$Properties instead.
 */
export interface IPB_MessageHead extends PB_MessageHead.$Properties {
}

/** Represents a PB_MessageHead. */
export class PB_MessageHead {

    /**
     * Constructs a new PB_MessageHead.
     * @param [properties] Properties to set
     */
    constructor(properties?: PB_MessageHead.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** PB_MessageHead msg_type. */
    msg_type?: (number|null);

    /** PB_MessageHead param. */
    param: number[];

    /** PB_MessageHead token. */
    token?: (string|null);

    /**
     * Creates a new PB_MessageHead instance using the specified properties.
     * @param [properties] Properties to set
     * @returns PB_MessageHead instance
     */
    static create(properties: PB_MessageHead.$Shape): PB_MessageHead & PB_MessageHead.$Shape;
    static create(properties?: PB_MessageHead.$Properties): PB_MessageHead;

    /**
     * Encodes the specified PB_MessageHead message. Does not implicitly {@link PB_MessageHead.verify|verify} messages.
     * @param message PB_MessageHead message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: PB_MessageHead.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a PB_MessageHead message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {PB_MessageHead & PB_MessageHead.$Shape} PB_MessageHead
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): PB_MessageHead & PB_MessageHead.$Shape;
}

export namespace PB_MessageHead {

    /** Properties of a PB_MessageHead. */
    interface $Properties {

        /** PB_MessageHead msg_type */
        msg_type?: (number|null);

        /** PB_MessageHead param */
        param?: (number[]|null);

        /** PB_MessageHead token */
        token?: (string|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a PB_MessageHead. */
    type $Shape = PB_MessageHead.$Properties;
}

/**
 * Properties of a PB_Vector3.
 * @deprecated Use PB_Vector3.$Properties instead.
 */
export interface IPB_Vector3 extends PB_Vector3.$Properties {
}

/** Represents a PB_Vector3. */
export class PB_Vector3 {

    /**
     * Constructs a new PB_Vector3.
     * @param [properties] Properties to set
     */
    constructor(properties?: PB_Vector3.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** PB_Vector3 x. */
    x?: (number|null);

    /** PB_Vector3 y. */
    y?: (number|null);

    /** PB_Vector3 z. */
    z?: (number|null);

    /**
     * Creates a new PB_Vector3 instance using the specified properties.
     * @param [properties] Properties to set
     * @returns PB_Vector3 instance
     */
    static create(properties: PB_Vector3.$Shape): PB_Vector3 & PB_Vector3.$Shape;
    static create(properties?: PB_Vector3.$Properties): PB_Vector3;

    /**
     * Encodes the specified PB_Vector3 message. Does not implicitly {@link PB_Vector3.verify|verify} messages.
     * @param message PB_Vector3 message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: PB_Vector3.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a PB_Vector3 message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {PB_Vector3 & PB_Vector3.$Shape} PB_Vector3
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): PB_Vector3 & PB_Vector3.$Shape;
}

export namespace PB_Vector3 {

    /** Properties of a PB_Vector3. */
    interface $Properties {

        /** PB_Vector3 x */
        x?: (number|null);

        /** PB_Vector3 y */
        y?: (number|null);

        /** PB_Vector3 z */
        z?: (number|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a PB_Vector3. */
    type $Shape = PB_Vector3.$Properties;
}

/**
 * Properties of a PB_ScenePos.
 * @deprecated Use PB_ScenePos.$Properties instead.
 */
export interface IPB_ScenePos extends PB_ScenePos.$Properties {
}

/** Represents a PB_ScenePos. */
export class PB_ScenePos {

    /**
     * Constructs a new PB_ScenePos.
     * @param [properties] Properties to set
     */
    constructor(properties?: PB_ScenePos.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** PB_ScenePos scene_id. */
    scene_id?: (number|null);

    /** PB_ScenePos pos. */
    pos?: (PB_Vector3.$Properties|null);

    /** PB_ScenePos line_id. */
    line_id?: (number|null);

    /**
     * Creates a new PB_ScenePos instance using the specified properties.
     * @param [properties] Properties to set
     * @returns PB_ScenePos instance
     */
    static create(properties: PB_ScenePos.$Shape): PB_ScenePos & PB_ScenePos.$Shape;
    static create(properties?: PB_ScenePos.$Properties): PB_ScenePos;

    /**
     * Encodes the specified PB_ScenePos message. Does not implicitly {@link PB_ScenePos.verify|verify} messages.
     * @param message PB_ScenePos message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: PB_ScenePos.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a PB_ScenePos message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {PB_ScenePos & PB_ScenePos.$Shape} PB_ScenePos
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): PB_ScenePos & PB_ScenePos.$Shape;
}

export namespace PB_ScenePos {

    /** Properties of a PB_ScenePos. */
    interface $Properties {

        /** PB_ScenePos scene_id */
        scene_id?: (number|null);

        /** PB_ScenePos pos */
        pos?: (PB_Vector3.$Properties|null);

        /** PB_ScenePos line_id */
        line_id?: (number|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a PB_ScenePos. */
    type $Shape = PB_ScenePos.$Properties;
}

/**
 * Properties of a PB_ActivityState.
 * @deprecated Use PB_ActivityState.$Properties instead.
 */
export interface IPB_ActivityState extends PB_ActivityState.$Properties {
}

/** Represents a PB_ActivityState. */
export class PB_ActivityState {

    /**
     * Constructs a new PB_ActivityState.
     * @param [properties] Properties to set
     */
    constructor(properties?: PB_ActivityState.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** PB_ActivityState server_id. */
    server_id?: (number|null);

    /** PB_ActivityState config_id. */
    config_id?: (number|null);

    /** PB_ActivityState activity_id. */
    activity_id?: (number|null);

    /** PB_ActivityState state. */
    state?: (number|null);

    /** PB_ActivityState state_begin_time. */
    state_begin_time?: (number|null);

    /** PB_ActivityState start_time. */
    start_time?: (number|null);

    /** PB_ActivityState end_time. */
    end_time?: (number|null);

    /** PB_ActivityState round. */
    round?: (number|null);

    /** PB_ActivityState last_window_end. */
    last_window_end?: (number|null);

    /** PB_ActivityState update_time. */
    update_time?: (number|null);

    /**
     * Creates a new PB_ActivityState instance using the specified properties.
     * @param [properties] Properties to set
     * @returns PB_ActivityState instance
     */
    static create(properties: PB_ActivityState.$Shape): PB_ActivityState & PB_ActivityState.$Shape;
    static create(properties?: PB_ActivityState.$Properties): PB_ActivityState;

    /**
     * Encodes the specified PB_ActivityState message. Does not implicitly {@link PB_ActivityState.verify|verify} messages.
     * @param message PB_ActivityState message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: PB_ActivityState.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a PB_ActivityState message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {PB_ActivityState & PB_ActivityState.$Shape} PB_ActivityState
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): PB_ActivityState & PB_ActivityState.$Shape;
}

export namespace PB_ActivityState {

    /** Properties of a PB_ActivityState. */
    interface $Properties {

        /** PB_ActivityState server_id */
        server_id?: (number|null);

        /** PB_ActivityState config_id */
        config_id?: (number|null);

        /** PB_ActivityState activity_id */
        activity_id?: (number|null);

        /** PB_ActivityState state */
        state?: (number|null);

        /** PB_ActivityState state_begin_time */
        state_begin_time?: (number|null);

        /** PB_ActivityState start_time */
        start_time?: (number|null);

        /** PB_ActivityState end_time */
        end_time?: (number|null);

        /** PB_ActivityState round */
        round?: (number|null);

        /** PB_ActivityState last_window_end */
        last_window_end?: (number|null);

        /** PB_ActivityState update_time */
        update_time?: (number|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a PB_ActivityState. */
    type $Shape = PB_ActivityState.$Properties;
}

/**
 * Properties of a PB_ServerGlobalData.
 * @deprecated Use PB_ServerGlobalData.$Properties instead.
 */
export interface IPB_ServerGlobalData extends PB_ServerGlobalData.$Properties {
}

/** Represents a PB_ServerGlobalData. */
export class PB_ServerGlobalData {

    /**
     * Constructs a new PB_ServerGlobalData.
     * @param [properties] Properties to set
     */
    constructor(properties?: PB_ServerGlobalData.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** PB_ServerGlobalData server_begin_timestamp. */
    server_begin_timestamp?: (number|null);

    /** PB_ServerGlobalData next_month_timestamp. */
    next_month_timestamp?: (number|null);

    /** PB_ServerGlobalData next_week_timestamp. */
    next_week_timestamp?: (number|null);

    /** PB_ServerGlobalData last_update_dayid. */
    last_update_dayid?: (number|null);

    /**
     * Creates a new PB_ServerGlobalData instance using the specified properties.
     * @param [properties] Properties to set
     * @returns PB_ServerGlobalData instance
     */
    static create(properties: PB_ServerGlobalData.$Shape): PB_ServerGlobalData & PB_ServerGlobalData.$Shape;
    static create(properties?: PB_ServerGlobalData.$Properties): PB_ServerGlobalData;

    /**
     * Encodes the specified PB_ServerGlobalData message. Does not implicitly {@link PB_ServerGlobalData.verify|verify} messages.
     * @param message PB_ServerGlobalData message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: PB_ServerGlobalData.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a PB_ServerGlobalData message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {PB_ServerGlobalData & PB_ServerGlobalData.$Shape} PB_ServerGlobalData
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): PB_ServerGlobalData & PB_ServerGlobalData.$Shape;
}

export namespace PB_ServerGlobalData {

    /** Properties of a PB_ServerGlobalData. */
    interface $Properties {

        /** PB_ServerGlobalData server_begin_timestamp */
        server_begin_timestamp?: (number|null);

        /** PB_ServerGlobalData next_month_timestamp */
        next_month_timestamp?: (number|null);

        /** PB_ServerGlobalData next_week_timestamp */
        next_week_timestamp?: (number|null);

        /** PB_ServerGlobalData last_update_dayid */
        last_update_dayid?: (number|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a PB_ServerGlobalData. */
    type $Shape = PB_ServerGlobalData.$Properties;
}

/**
 * Properties of a PB_ChatData.
 * @deprecated Use PB_ChatData.$Properties instead.
 */
export interface IPB_ChatData extends PB_ChatData.$Properties {
}

/** Represents a PB_ChatData. */
export class PB_ChatData {

    /**
     * Constructs a new PB_ChatData.
     * @param [properties] Properties to set
     */
    constructor(properties?: PB_ChatData.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** PB_ChatData chat_id. */
    chat_id?: (number|null);

    /** PB_ChatData chat_msg. */
    chat_msg?: (string|null);

    /** PB_ChatData user_name. */
    user_name?: (string|null);

    /** PB_ChatData name. */
    name?: (string|null);

    /** PB_ChatData uid. */
    uid?: (number|null);

    /** PB_ChatData time. */
    time?: (number|null);

    /**
     * Creates a new PB_ChatData instance using the specified properties.
     * @param [properties] Properties to set
     * @returns PB_ChatData instance
     */
    static create(properties: PB_ChatData.$Shape): PB_ChatData & PB_ChatData.$Shape;
    static create(properties?: PB_ChatData.$Properties): PB_ChatData;

    /**
     * Encodes the specified PB_ChatData message. Does not implicitly {@link PB_ChatData.verify|verify} messages.
     * @param message PB_ChatData message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: PB_ChatData.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a PB_ChatData message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {PB_ChatData & PB_ChatData.$Shape} PB_ChatData
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): PB_ChatData & PB_ChatData.$Shape;
}

export namespace PB_ChatData {

    /** Properties of a PB_ChatData. */
    interface $Properties {

        /** PB_ChatData chat_id */
        chat_id?: (number|null);

        /** PB_ChatData chat_msg */
        chat_msg?: (string|null);

        /** PB_ChatData user_name */
        user_name?: (string|null);

        /** PB_ChatData name */
        name?: (string|null);

        /** PB_ChatData uid */
        uid?: (number|null);

        /** PB_ChatData time */
        time?: (number|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a PB_ChatData. */
    type $Shape = PB_ChatData.$Properties;
}

/**
 * Properties of a PB_Item.
 * @deprecated Use PB_Item.$Properties instead.
 */
export interface IPB_Item extends PB_Item.$Properties {
}

/** Represents a PB_Item. */
export class PB_Item {

    /**
     * Constructs a new PB_Item.
     * @param [properties] Properties to set
     */
    constructor(properties?: PB_Item.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** PB_Item slot_index. */
    slot_index?: (number|null);

    /** PB_Item item_id. */
    item_id?: (number|null);

    /** PB_Item num. */
    num?: (number|null);

    /** PB_Item stat_tags. */
    stat_tags: { [k: string]: number };

    /**
     * Creates a new PB_Item instance using the specified properties.
     * @param [properties] Properties to set
     * @returns PB_Item instance
     */
    static create(properties: PB_Item.$Shape): PB_Item & PB_Item.$Shape;
    static create(properties?: PB_Item.$Properties): PB_Item;

    /**
     * Encodes the specified PB_Item message. Does not implicitly {@link PB_Item.verify|verify} messages.
     * @param message PB_Item message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: PB_Item.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a PB_Item message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {PB_Item & PB_Item.$Shape} PB_Item
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): PB_Item & PB_Item.$Shape;
}

export namespace PB_Item {

    /** Properties of a PB_Item. */
    interface $Properties {

        /** PB_Item slot_index */
        slot_index?: (number|null);

        /** PB_Item item_id */
        item_id?: (number|null);

        /** PB_Item num */
        num?: (number|null);

        /** PB_Item stat_tags */
        stat_tags?: ({ [k: string]: number }|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a PB_Item. */
    type $Shape = PB_Item.$Properties;
}

/**
 * Properties of a PB_KnapsackData.
 * @deprecated Use PB_KnapsackData.$Properties instead.
 */
export interface IPB_KnapsackData extends PB_KnapsackData.$Properties {
}

/** Represents a PB_KnapsackData. */
export class PB_KnapsackData {

    /**
     * Constructs a new PB_KnapsackData.
     * @param [properties] Properties to set
     */
    constructor(properties?: PB_KnapsackData.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** PB_KnapsackData slots. */
    slots: PB_Item.$Properties[];

    /**
     * Creates a new PB_KnapsackData instance using the specified properties.
     * @param [properties] Properties to set
     * @returns PB_KnapsackData instance
     */
    static create(properties: PB_KnapsackData.$Shape): PB_KnapsackData & PB_KnapsackData.$Shape;
    static create(properties?: PB_KnapsackData.$Properties): PB_KnapsackData;

    /**
     * Encodes the specified PB_KnapsackData message. Does not implicitly {@link PB_KnapsackData.verify|verify} messages.
     * @param message PB_KnapsackData message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: PB_KnapsackData.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a PB_KnapsackData message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {PB_KnapsackData & PB_KnapsackData.$Shape} PB_KnapsackData
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): PB_KnapsackData & PB_KnapsackData.$Shape;
}

export namespace PB_KnapsackData {

    /** Properties of a PB_KnapsackData. */
    interface $Properties {

        /** PB_KnapsackData slots */
        slots?: (PB_Item.$Properties[]|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a PB_KnapsackData. */
    type $Shape = PB_KnapsackData.$Properties;
}

/**
 * Properties of a PB_AttrPair.
 * @deprecated Use PB_AttrPair.$Properties instead.
 */
export interface IPB_AttrPair extends PB_AttrPair.$Properties {
}

/** Represents a PB_AttrPair. */
export class PB_AttrPair {

    /**
     * Constructs a new PB_AttrPair.
     * @param [properties] Properties to set
     */
    constructor(properties?: PB_AttrPair.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** PB_AttrPair attr_id. */
    attr_id?: (number|null);

    /** PB_AttrPair value. */
    value?: (number|null);

    /**
     * Creates a new PB_AttrPair instance using the specified properties.
     * @param [properties] Properties to set
     * @returns PB_AttrPair instance
     */
    static create(properties: PB_AttrPair.$Shape): PB_AttrPair & PB_AttrPair.$Shape;
    static create(properties?: PB_AttrPair.$Properties): PB_AttrPair;

    /**
     * Encodes the specified PB_AttrPair message. Does not implicitly {@link PB_AttrPair.verify|verify} messages.
     * @param message PB_AttrPair message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: PB_AttrPair.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a PB_AttrPair message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {PB_AttrPair & PB_AttrPair.$Shape} PB_AttrPair
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): PB_AttrPair & PB_AttrPair.$Shape;
}

export namespace PB_AttrPair {

    /** Properties of a PB_AttrPair. */
    interface $Properties {

        /** PB_AttrPair attr_id */
        attr_id?: (number|null);

        /** PB_AttrPair value */
        value?: (number|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a PB_AttrPair. */
    type $Shape = PB_AttrPair.$Properties;
}

/**
 * Properties of a PB_AttrData.
 * @deprecated Use PB_AttrData.$Properties instead.
 */
export interface IPB_AttrData extends PB_AttrData.$Properties {
}

/** Represents a PB_AttrData. */
export class PB_AttrData {

    /**
     * Constructs a new PB_AttrData.
     * @param [properties] Properties to set
     */
    constructor(properties?: PB_AttrData.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** PB_AttrData attrs. */
    attrs: PB_AttrPair.$Properties[];

    /**
     * Creates a new PB_AttrData instance using the specified properties.
     * @param [properties] Properties to set
     * @returns PB_AttrData instance
     */
    static create(properties: PB_AttrData.$Shape): PB_AttrData & PB_AttrData.$Shape;
    static create(properties?: PB_AttrData.$Properties): PB_AttrData;

    /**
     * Encodes the specified PB_AttrData message. Does not implicitly {@link PB_AttrData.verify|verify} messages.
     * @param message PB_AttrData message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: PB_AttrData.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a PB_AttrData message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {PB_AttrData & PB_AttrData.$Shape} PB_AttrData
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): PB_AttrData & PB_AttrData.$Shape;
}

export namespace PB_AttrData {

    /** Properties of a PB_AttrData. */
    interface $Properties {

        /** PB_AttrData attrs */
        attrs?: (PB_AttrPair.$Properties[]|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a PB_AttrData. */
    type $Shape = PB_AttrData.$Properties;
}

/**
 * Properties of a PB_AbilitiesData.
 * @deprecated Use PB_AbilitiesData.$Properties instead.
 */
export interface IPB_AbilitiesData extends PB_AbilitiesData.$Properties {
}

/** Represents a PB_AbilitiesData. */
export class PB_AbilitiesData {

    /**
     * Constructs a new PB_AbilitiesData.
     * @param [properties] Properties to set
     */
    constructor(properties?: PB_AbilitiesData.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** PB_AbilitiesData ability_ids. */
    ability_ids: number[];

    /**
     * Creates a new PB_AbilitiesData instance using the specified properties.
     * @param [properties] Properties to set
     * @returns PB_AbilitiesData instance
     */
    static create(properties: PB_AbilitiesData.$Shape): PB_AbilitiesData & PB_AbilitiesData.$Shape;
    static create(properties?: PB_AbilitiesData.$Properties): PB_AbilitiesData;

    /**
     * Encodes the specified PB_AbilitiesData message. Does not implicitly {@link PB_AbilitiesData.verify|verify} messages.
     * @param message PB_AbilitiesData message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: PB_AbilitiesData.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a PB_AbilitiesData message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {PB_AbilitiesData & PB_AbilitiesData.$Shape} PB_AbilitiesData
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): PB_AbilitiesData & PB_AbilitiesData.$Shape;
}

export namespace PB_AbilitiesData {

    /** Properties of a PB_AbilitiesData. */
    interface $Properties {

        /** PB_AbilitiesData ability_ids */
        ability_ids?: (number[]|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a PB_AbilitiesData. */
    type $Shape = PB_AbilitiesData.$Properties;
}

/**
 * Properties of a PB_TaskObjectiveData.
 * @deprecated Use PB_TaskObjectiveData.$Properties instead.
 */
export interface IPB_TaskObjectiveData extends PB_TaskObjectiveData.$Properties {
}

/** Represents a PB_TaskObjectiveData. */
export class PB_TaskObjectiveData {

    /**
     * Constructs a new PB_TaskObjectiveData.
     * @param [properties] Properties to set
     */
    constructor(properties?: PB_TaskObjectiveData.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** PB_TaskObjectiveData current_count. */
    current_count?: (number|null);

    /** PB_TaskObjectiveData completed. */
    completed?: (boolean|null);

    /**
     * Creates a new PB_TaskObjectiveData instance using the specified properties.
     * @param [properties] Properties to set
     * @returns PB_TaskObjectiveData instance
     */
    static create(properties: PB_TaskObjectiveData.$Shape): PB_TaskObjectiveData & PB_TaskObjectiveData.$Shape;
    static create(properties?: PB_TaskObjectiveData.$Properties): PB_TaskObjectiveData;

    /**
     * Encodes the specified PB_TaskObjectiveData message. Does not implicitly {@link PB_TaskObjectiveData.verify|verify} messages.
     * @param message PB_TaskObjectiveData message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: PB_TaskObjectiveData.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a PB_TaskObjectiveData message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {PB_TaskObjectiveData & PB_TaskObjectiveData.$Shape} PB_TaskObjectiveData
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): PB_TaskObjectiveData & PB_TaskObjectiveData.$Shape;
}

export namespace PB_TaskObjectiveData {

    /** Properties of a PB_TaskObjectiveData. */
    interface $Properties {

        /** PB_TaskObjectiveData current_count */
        current_count?: (number|null);

        /** PB_TaskObjectiveData completed */
        completed?: (boolean|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a PB_TaskObjectiveData. */
    type $Shape = PB_TaskObjectiveData.$Properties;
}

/**
 * Properties of a PB_TaskSaveData.
 * @deprecated Use PB_TaskSaveData.$Properties instead.
 */
export interface IPB_TaskSaveData extends PB_TaskSaveData.$Properties {
}

/** Represents a PB_TaskSaveData. */
export class PB_TaskSaveData {

    /**
     * Constructs a new PB_TaskSaveData.
     * @param [properties] Properties to set
     */
    constructor(properties?: PB_TaskSaveData.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** PB_TaskSaveData status. */
    status?: (number|null);

    /** PB_TaskSaveData start_time. */
    start_time?: (number|null);

    /** PB_TaskSaveData complete_time. */
    complete_time?: (number|null);

    /** PB_TaskSaveData objectives. */
    objectives: PB_TaskObjectiveData.$Properties[];

    /**
     * Creates a new PB_TaskSaveData instance using the specified properties.
     * @param [properties] Properties to set
     * @returns PB_TaskSaveData instance
     */
    static create(properties: PB_TaskSaveData.$Shape): PB_TaskSaveData & PB_TaskSaveData.$Shape;
    static create(properties?: PB_TaskSaveData.$Properties): PB_TaskSaveData;

    /**
     * Encodes the specified PB_TaskSaveData message. Does not implicitly {@link PB_TaskSaveData.verify|verify} messages.
     * @param message PB_TaskSaveData message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: PB_TaskSaveData.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a PB_TaskSaveData message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {PB_TaskSaveData & PB_TaskSaveData.$Shape} PB_TaskSaveData
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): PB_TaskSaveData & PB_TaskSaveData.$Shape;
}

export namespace PB_TaskSaveData {

    /** Properties of a PB_TaskSaveData. */
    interface $Properties {

        /** PB_TaskSaveData status */
        status?: (number|null);

        /** PB_TaskSaveData start_time */
        start_time?: (number|null);

        /** PB_TaskSaveData complete_time */
        complete_time?: (number|null);

        /** PB_TaskSaveData objectives */
        objectives?: (PB_TaskObjectiveData.$Properties[]|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a PB_TaskSaveData. */
    type $Shape = PB_TaskSaveData.$Properties;
}

/**
 * Properties of a PB_TaskData.
 * @deprecated Use PB_TaskData.$Properties instead.
 */
export interface IPB_TaskData extends PB_TaskData.$Properties {
}

/** Represents a PB_TaskData. */
export class PB_TaskData {

    /**
     * Constructs a new PB_TaskData.
     * @param [properties] Properties to set
     */
    constructor(properties?: PB_TaskData.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** PB_TaskData max_active. */
    max_active?: (number|null);

    /** PB_TaskData active_tasks. */
    active_tasks: { [k: string]: PB_TaskSaveData.$Properties };

    /** PB_TaskData completed_tasks. */
    completed_tasks: number[];

    /**
     * Creates a new PB_TaskData instance using the specified properties.
     * @param [properties] Properties to set
     * @returns PB_TaskData instance
     */
    static create(properties: PB_TaskData.$Shape): PB_TaskData & PB_TaskData.$Shape;
    static create(properties?: PB_TaskData.$Properties): PB_TaskData;

    /**
     * Encodes the specified PB_TaskData message. Does not implicitly {@link PB_TaskData.verify|verify} messages.
     * @param message PB_TaskData message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: PB_TaskData.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a PB_TaskData message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {PB_TaskData & PB_TaskData.$Shape} PB_TaskData
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): PB_TaskData & PB_TaskData.$Shape;
}

export namespace PB_TaskData {

    /** Properties of a PB_TaskData. */
    interface $Properties {

        /** PB_TaskData max_active */
        max_active?: (number|null);

        /** PB_TaskData active_tasks */
        active_tasks?: ({ [k: string]: PB_TaskSaveData.$Properties }|null);

        /** PB_TaskData completed_tasks */
        completed_tasks?: (number[]|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a PB_TaskData. */
    type $Shape = PB_TaskData.$Properties;
}

/**
 * Properties of a PB_HeroData.
 * @deprecated Use PB_HeroData.$Properties instead.
 */
export interface IPB_HeroData extends PB_HeroData.$Properties {
}

/** Represents a PB_HeroData. */
export class PB_HeroData {

    /**
     * Constructs a new PB_HeroData.
     * @param [properties] Properties to set
     */
    constructor(properties?: PB_HeroData.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** PB_HeroData hero_id. */
    hero_id?: (number|null);

    /** PB_HeroData level. */
    level?: (number|null);

    /** PB_HeroData exp. */
    exp?: (number|null);

    /** PB_HeroData abilities. */
    abilities?: (PB_AbilitiesData.$Properties|null);

    /** PB_HeroData attrs. */
    attrs?: (PB_AttrData.$Properties|null);

    /** PB_HeroData combat_power. */
    combat_power?: (number|null);

    /**
     * Creates a new PB_HeroData instance using the specified properties.
     * @param [properties] Properties to set
     * @returns PB_HeroData instance
     */
    static create(properties: PB_HeroData.$Shape): PB_HeroData & PB_HeroData.$Shape;
    static create(properties?: PB_HeroData.$Properties): PB_HeroData;

    /**
     * Encodes the specified PB_HeroData message. Does not implicitly {@link PB_HeroData.verify|verify} messages.
     * @param message PB_HeroData message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: PB_HeroData.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a PB_HeroData message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {PB_HeroData & PB_HeroData.$Shape} PB_HeroData
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): PB_HeroData & PB_HeroData.$Shape;
}

export namespace PB_HeroData {

    /** Properties of a PB_HeroData. */
    interface $Properties {

        /** PB_HeroData hero_id */
        hero_id?: (number|null);

        /** PB_HeroData level */
        level?: (number|null);

        /** PB_HeroData exp */
        exp?: (number|null);

        /** PB_HeroData abilities */
        abilities?: (PB_AbilitiesData.$Properties|null);

        /** PB_HeroData attrs */
        attrs?: (PB_AttrData.$Properties|null);

        /** PB_HeroData combat_power */
        combat_power?: (number|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a PB_HeroData. */
    type $Shape = PB_HeroData.$Properties;
}

/**
 * Properties of a PB_HeroListData.
 * @deprecated Use PB_HeroListData.$Properties instead.
 */
export interface IPB_HeroListData extends PB_HeroListData.$Properties {
}

/** Represents a PB_HeroListData. */
export class PB_HeroListData {

    /**
     * Constructs a new PB_HeroListData.
     * @param [properties] Properties to set
     */
    constructor(properties?: PB_HeroListData.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** PB_HeroListData heroes. */
    heroes: PB_HeroData.$Properties[];

    /**
     * Creates a new PB_HeroListData instance using the specified properties.
     * @param [properties] Properties to set
     * @returns PB_HeroListData instance
     */
    static create(properties: PB_HeroListData.$Shape): PB_HeroListData & PB_HeroListData.$Shape;
    static create(properties?: PB_HeroListData.$Properties): PB_HeroListData;

    /**
     * Encodes the specified PB_HeroListData message. Does not implicitly {@link PB_HeroListData.verify|verify} messages.
     * @param message PB_HeroListData message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: PB_HeroListData.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a PB_HeroListData message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {PB_HeroListData & PB_HeroListData.$Shape} PB_HeroListData
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): PB_HeroListData & PB_HeroListData.$Shape;
}

export namespace PB_HeroListData {

    /** Properties of a PB_HeroListData. */
    interface $Properties {

        /** PB_HeroListData heroes */
        heroes?: (PB_HeroData.$Properties[]|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a PB_HeroListData. */
    type $Shape = PB_HeroListData.$Properties;
}

/**
 * Properties of a PB_LineupData.
 * @deprecated Use PB_LineupData.$Properties instead.
 */
export interface IPB_LineupData extends PB_LineupData.$Properties {
}

/** Represents a PB_LineupData. */
export class PB_LineupData {

    /**
     * Constructs a new PB_LineupData.
     * @param [properties] Properties to set
     */
    constructor(properties?: PB_LineupData.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** PB_LineupData battle_type. */
    battle_type?: (number|null);

    /** PB_LineupData hero_ids. */
    hero_ids: number[];

    /** PB_LineupData combat_power. */
    combat_power?: (number|null);

    /** PB_LineupData slot. */
    slot?: (number|null);

    /**
     * Creates a new PB_LineupData instance using the specified properties.
     * @param [properties] Properties to set
     * @returns PB_LineupData instance
     */
    static create(properties: PB_LineupData.$Shape): PB_LineupData & PB_LineupData.$Shape;
    static create(properties?: PB_LineupData.$Properties): PB_LineupData;

    /**
     * Encodes the specified PB_LineupData message. Does not implicitly {@link PB_LineupData.verify|verify} messages.
     * @param message PB_LineupData message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: PB_LineupData.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a PB_LineupData message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {PB_LineupData & PB_LineupData.$Shape} PB_LineupData
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): PB_LineupData & PB_LineupData.$Shape;
}

export namespace PB_LineupData {

    /** Properties of a PB_LineupData. */
    interface $Properties {

        /** PB_LineupData battle_type */
        battle_type?: (number|null);

        /** PB_LineupData hero_ids */
        hero_ids?: (number[]|null);

        /** PB_LineupData combat_power */
        combat_power?: (number|null);

        /** PB_LineupData slot */
        slot?: (number|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a PB_LineupData. */
    type $Shape = PB_LineupData.$Properties;
}

/**
 * Properties of a PB_LineupListData.
 * @deprecated Use PB_LineupListData.$Properties instead.
 */
export interface IPB_LineupListData extends PB_LineupListData.$Properties {
}

/** Represents a PB_LineupListData. */
export class PB_LineupListData {

    /**
     * Constructs a new PB_LineupListData.
     * @param [properties] Properties to set
     */
    constructor(properties?: PB_LineupListData.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** PB_LineupListData lineups. */
    lineups: PB_LineupData.$Properties[];

    /**
     * Creates a new PB_LineupListData instance using the specified properties.
     * @param [properties] Properties to set
     * @returns PB_LineupListData instance
     */
    static create(properties: PB_LineupListData.$Shape): PB_LineupListData & PB_LineupListData.$Shape;
    static create(properties?: PB_LineupListData.$Properties): PB_LineupListData;

    /**
     * Encodes the specified PB_LineupListData message. Does not implicitly {@link PB_LineupListData.verify|verify} messages.
     * @param message PB_LineupListData message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: PB_LineupListData.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a PB_LineupListData message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {PB_LineupListData & PB_LineupListData.$Shape} PB_LineupListData
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): PB_LineupListData & PB_LineupListData.$Shape;
}

export namespace PB_LineupListData {

    /** Properties of a PB_LineupListData. */
    interface $Properties {

        /** PB_LineupListData lineups */
        lineups?: (PB_LineupData.$Properties[]|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a PB_LineupListData. */
    type $Shape = PB_LineupListData.$Properties;
}

/**
 * Properties of a PB_RankNode.
 * @deprecated Use PB_RankNode.$Properties instead.
 */
export interface IPB_RankNode extends PB_RankNode.$Properties {
}

/** Represents a PB_RankNode. */
export class PB_RankNode {

    /**
     * Constructs a new PB_RankNode.
     * @param [properties] Properties to set
     */
    constructor(properties?: PB_RankNode.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** PB_RankNode rank. */
    rank?: (number|null);

    /** PB_RankNode uid. */
    uid?: (number|null);

    /** PB_RankNode name. */
    name?: (string|null);

    /** PB_RankNode value. */
    value?: (number|null);

    /** PB_RankNode param1. */
    param1?: (number|null);

    /** PB_RankNode param2. */
    param2?: (number|null);

    /** PB_RankNode param3. */
    param3?: (number|null);

    /** PB_RankNode update_time. */
    update_time?: (number|null);

    /** PB_RankNode power. */
    power?: (number|null);

    /** PB_RankNode heroes. */
    heroes: PB_HeroData.$Properties[];

    /**
     * Creates a new PB_RankNode instance using the specified properties.
     * @param [properties] Properties to set
     * @returns PB_RankNode instance
     */
    static create(properties: PB_RankNode.$Shape): PB_RankNode & PB_RankNode.$Shape;
    static create(properties?: PB_RankNode.$Properties): PB_RankNode;

    /**
     * Encodes the specified PB_RankNode message. Does not implicitly {@link PB_RankNode.verify|verify} messages.
     * @param message PB_RankNode message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: PB_RankNode.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a PB_RankNode message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {PB_RankNode & PB_RankNode.$Shape} PB_RankNode
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): PB_RankNode & PB_RankNode.$Shape;
}

export namespace PB_RankNode {

    /** Properties of a PB_RankNode. */
    interface $Properties {

        /** PB_RankNode rank */
        rank?: (number|null);

        /** PB_RankNode uid */
        uid?: (number|null);

        /** PB_RankNode name */
        name?: (string|null);

        /** PB_RankNode value */
        value?: (number|null);

        /** PB_RankNode param1 */
        param1?: (number|null);

        /** PB_RankNode param2 */
        param2?: (number|null);

        /** PB_RankNode param3 */
        param3?: (number|null);

        /** PB_RankNode update_time */
        update_time?: (number|null);

        /** PB_RankNode power */
        power?: (number|null);

        /** PB_RankNode heroes */
        heroes?: (PB_HeroData.$Properties[]|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a PB_RankNode. */
    type $Shape = PB_RankNode.$Properties;
}

/**
 * Properties of a PB_GlobalDataDbNode.
 * @deprecated Use PB_GlobalDataDbNode.$Properties instead.
 */
export interface IPB_GlobalDataDbNode extends PB_GlobalDataDbNode.$Properties {
}

/** Represents a PB_GlobalDataDbNode. */
export class PB_GlobalDataDbNode {

    /**
     * Constructs a new PB_GlobalDataDbNode.
     * @param [properties] Properties to set
     */
    constructor(properties?: PB_GlobalDataDbNode.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** PB_GlobalDataDbNode key. */
    key?: (string|null);

    /** PB_GlobalDataDbNode data. */
    data?: (string|null);

    /**
     * Creates a new PB_GlobalDataDbNode instance using the specified properties.
     * @param [properties] Properties to set
     * @returns PB_GlobalDataDbNode instance
     */
    static create(properties: PB_GlobalDataDbNode.$Shape): PB_GlobalDataDbNode & PB_GlobalDataDbNode.$Shape;
    static create(properties?: PB_GlobalDataDbNode.$Properties): PB_GlobalDataDbNode;

    /**
     * Encodes the specified PB_GlobalDataDbNode message. Does not implicitly {@link PB_GlobalDataDbNode.verify|verify} messages.
     * @param message PB_GlobalDataDbNode message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: PB_GlobalDataDbNode.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a PB_GlobalDataDbNode message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {PB_GlobalDataDbNode & PB_GlobalDataDbNode.$Shape} PB_GlobalDataDbNode
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): PB_GlobalDataDbNode & PB_GlobalDataDbNode.$Shape;
}

export namespace PB_GlobalDataDbNode {

    /** Properties of a PB_GlobalDataDbNode. */
    interface $Properties {

        /** PB_GlobalDataDbNode key */
        key?: (string|null);

        /** PB_GlobalDataDbNode data */
        data?: (string|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a PB_GlobalDataDbNode. */
    type $Shape = PB_GlobalDataDbNode.$Properties;
}

/**
 * Properties of a PB_InnerChatMap.
 * @deprecated Use PB_InnerChatMap.$Properties instead.
 */
export interface IPB_InnerChatMap extends PB_InnerChatMap.$Properties {
}

/** Represents a PB_InnerChatMap. */
export class PB_InnerChatMap {

    /**
     * Constructs a new PB_InnerChatMap.
     * @param [properties] Properties to set
     */
    constructor(properties?: PB_InnerChatMap.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** PB_InnerChatMap chats. */
    chats: { [k: string]: PB_ChatData.$Properties };

    /**
     * Creates a new PB_InnerChatMap instance using the specified properties.
     * @param [properties] Properties to set
     * @returns PB_InnerChatMap instance
     */
    static create(properties: PB_InnerChatMap.$Shape): PB_InnerChatMap & PB_InnerChatMap.$Shape;
    static create(properties?: PB_InnerChatMap.$Properties): PB_InnerChatMap;

    /**
     * Encodes the specified PB_InnerChatMap message. Does not implicitly {@link PB_InnerChatMap.verify|verify} messages.
     * @param message PB_InnerChatMap message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: PB_InnerChatMap.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a PB_InnerChatMap message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {PB_InnerChatMap & PB_InnerChatMap.$Shape} PB_InnerChatMap
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): PB_InnerChatMap & PB_InnerChatMap.$Shape;
}

export namespace PB_InnerChatMap {

    /** Properties of a PB_InnerChatMap. */
    interface $Properties {

        /** PB_InnerChatMap chats */
        chats?: ({ [k: string]: PB_ChatData.$Properties }|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a PB_InnerChatMap. */
    type $Shape = PB_InnerChatMap.$Properties;
}

/**
 * Properties of a PB_RoleBaseInfo.
 * @deprecated Use PB_RoleBaseInfo.$Properties instead.
 */
export interface IPB_RoleBaseInfo extends PB_RoleBaseInfo.$Properties {
}

/** Represents a PB_RoleBaseInfo. */
export class PB_RoleBaseInfo {

    /**
     * Constructs a new PB_RoleBaseInfo.
     * @param [properties] Properties to set
     */
    constructor(properties?: PB_RoleBaseInfo.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** PB_RoleBaseInfo uid. */
    uid?: (number|null);

    /** PB_RoleBaseInfo name. */
    name?: (string|null);

    /** PB_RoleBaseInfo user_name. */
    user_name?: (string|null);

    /** PB_RoleBaseInfo level. */
    level?: (number|null);

    /** PB_RoleBaseInfo exp. */
    exp?: (number|null);

    /** PB_RoleBaseInfo last_login_time. */
    last_login_time?: (number|null);

    /** PB_RoleBaseInfo knapsack_max_slots. */
    knapsack_max_slots?: (number|null);

    /** PB_RoleBaseInfo create_time. */
    create_time?: (number|null);

    /** PB_RoleBaseInfo hero_id. */
    hero_id?: (number|null);

    /**
     * Creates a new PB_RoleBaseInfo instance using the specified properties.
     * @param [properties] Properties to set
     * @returns PB_RoleBaseInfo instance
     */
    static create(properties: PB_RoleBaseInfo.$Shape): PB_RoleBaseInfo & PB_RoleBaseInfo.$Shape;
    static create(properties?: PB_RoleBaseInfo.$Properties): PB_RoleBaseInfo;

    /**
     * Encodes the specified PB_RoleBaseInfo message. Does not implicitly {@link PB_RoleBaseInfo.verify|verify} messages.
     * @param message PB_RoleBaseInfo message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: PB_RoleBaseInfo.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a PB_RoleBaseInfo message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {PB_RoleBaseInfo & PB_RoleBaseInfo.$Shape} PB_RoleBaseInfo
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): PB_RoleBaseInfo & PB_RoleBaseInfo.$Shape;
}

export namespace PB_RoleBaseInfo {

    /** Properties of a PB_RoleBaseInfo. */
    interface $Properties {

        /** PB_RoleBaseInfo uid */
        uid?: (number|null);

        /** PB_RoleBaseInfo name */
        name?: (string|null);

        /** PB_RoleBaseInfo user_name */
        user_name?: (string|null);

        /** PB_RoleBaseInfo level */
        level?: (number|null);

        /** PB_RoleBaseInfo exp */
        exp?: (number|null);

        /** PB_RoleBaseInfo last_login_time */
        last_login_time?: (number|null);

        /** PB_RoleBaseInfo knapsack_max_slots */
        knapsack_max_slots?: (number|null);

        /** PB_RoleBaseInfo create_time */
        create_time?: (number|null);

        /** PB_RoleBaseInfo hero_id */
        hero_id?: (number|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a PB_RoleBaseInfo. */
    type $Shape = PB_RoleBaseInfo.$Properties;
}

/**
 * Properties of a PB_ActivityRoleNode.
 * @deprecated Use PB_ActivityRoleNode.$Properties instead.
 */
export interface IPB_ActivityRoleNode extends PB_ActivityRoleNode.$Properties {
}

/** Represents a PB_ActivityRoleNode. */
export class PB_ActivityRoleNode {

    /**
     * Constructs a new PB_ActivityRoleNode.
     * @param [properties] Properties to set
     */
    constructor(properties?: PB_ActivityRoleNode.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** PB_ActivityRoleNode activity_id. */
    activity_id?: (number|null);

    /** PB_ActivityRoleNode round. */
    round?: (number|null);

    /** PB_ActivityRoleNode count. */
    count?: (number|null);

    /** PB_ActivityRoleNode score. */
    score?: (number|null);

    /** PB_ActivityRoleNode last_time. */
    last_time?: (number|null);

    /** PB_ActivityRoleNode rewarded. */
    rewarded?: (boolean|null);

    /** PB_ActivityRoleNode extra. */
    extra?: (string|null);

    /**
     * Creates a new PB_ActivityRoleNode instance using the specified properties.
     * @param [properties] Properties to set
     * @returns PB_ActivityRoleNode instance
     */
    static create(properties: PB_ActivityRoleNode.$Shape): PB_ActivityRoleNode & PB_ActivityRoleNode.$Shape;
    static create(properties?: PB_ActivityRoleNode.$Properties): PB_ActivityRoleNode;

    /**
     * Encodes the specified PB_ActivityRoleNode message. Does not implicitly {@link PB_ActivityRoleNode.verify|verify} messages.
     * @param message PB_ActivityRoleNode message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: PB_ActivityRoleNode.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a PB_ActivityRoleNode message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {PB_ActivityRoleNode & PB_ActivityRoleNode.$Shape} PB_ActivityRoleNode
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): PB_ActivityRoleNode & PB_ActivityRoleNode.$Shape;
}

export namespace PB_ActivityRoleNode {

    /** Properties of a PB_ActivityRoleNode. */
    interface $Properties {

        /** PB_ActivityRoleNode activity_id */
        activity_id?: (number|null);

        /** PB_ActivityRoleNode round */
        round?: (number|null);

        /** PB_ActivityRoleNode count */
        count?: (number|null);

        /** PB_ActivityRoleNode score */
        score?: (number|null);

        /** PB_ActivityRoleNode last_time */
        last_time?: (number|null);

        /** PB_ActivityRoleNode rewarded */
        rewarded?: (boolean|null);

        /** PB_ActivityRoleNode extra */
        extra?: (string|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a PB_ActivityRoleNode. */
    type $Shape = PB_ActivityRoleNode.$Properties;
}

/**
 * Properties of a PB_ActivityRoleData.
 * @deprecated Use PB_ActivityRoleData.$Properties instead.
 */
export interface IPB_ActivityRoleData extends PB_ActivityRoleData.$Properties {
}

/** Represents a PB_ActivityRoleData. */
export class PB_ActivityRoleData {

    /**
     * Constructs a new PB_ActivityRoleData.
     * @param [properties] Properties to set
     */
    constructor(properties?: PB_ActivityRoleData.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** PB_ActivityRoleData nodes. */
    nodes: PB_ActivityRoleNode.$Properties[];

    /**
     * Creates a new PB_ActivityRoleData instance using the specified properties.
     * @param [properties] Properties to set
     * @returns PB_ActivityRoleData instance
     */
    static create(properties: PB_ActivityRoleData.$Shape): PB_ActivityRoleData & PB_ActivityRoleData.$Shape;
    static create(properties?: PB_ActivityRoleData.$Properties): PB_ActivityRoleData;

    /**
     * Encodes the specified PB_ActivityRoleData message. Does not implicitly {@link PB_ActivityRoleData.verify|verify} messages.
     * @param message PB_ActivityRoleData message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: PB_ActivityRoleData.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a PB_ActivityRoleData message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {PB_ActivityRoleData & PB_ActivityRoleData.$Shape} PB_ActivityRoleData
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): PB_ActivityRoleData & PB_ActivityRoleData.$Shape;
}

export namespace PB_ActivityRoleData {

    /** Properties of a PB_ActivityRoleData. */
    interface $Properties {

        /** PB_ActivityRoleData nodes */
        nodes?: (PB_ActivityRoleNode.$Properties[]|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a PB_ActivityRoleData. */
    type $Shape = PB_ActivityRoleData.$Properties;
}

/**
 * Properties of a PB_RoleGrowthData.
 * @deprecated Use PB_RoleGrowthData.$Properties instead.
 */
export interface IPB_RoleGrowthData extends PB_RoleGrowthData.$Properties {
}

/** Represents a PB_RoleGrowthData. */
export class PB_RoleGrowthData {

    /**
     * Constructs a new PB_RoleGrowthData.
     * @param [properties] Properties to set
     */
    constructor(properties?: PB_RoleGrowthData.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** PB_RoleGrowthData hero. */
    hero?: (PB_HeroListData.$Properties|null);

    /** PB_RoleGrowthData lineup. */
    lineup?: (PB_LineupListData.$Properties|null);

    /** PB_RoleGrowthData task. */
    task?: (PB_TaskData.$Properties|null);

    /** PB_RoleGrowthData activity. */
    activity?: (PB_ActivityRoleData.$Properties|null);

    /**
     * Creates a new PB_RoleGrowthData instance using the specified properties.
     * @param [properties] Properties to set
     * @returns PB_RoleGrowthData instance
     */
    static create(properties: PB_RoleGrowthData.$Shape): PB_RoleGrowthData & PB_RoleGrowthData.$Shape;
    static create(properties?: PB_RoleGrowthData.$Properties): PB_RoleGrowthData;

    /**
     * Encodes the specified PB_RoleGrowthData message. Does not implicitly {@link PB_RoleGrowthData.verify|verify} messages.
     * @param message PB_RoleGrowthData message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: PB_RoleGrowthData.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a PB_RoleGrowthData message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {PB_RoleGrowthData & PB_RoleGrowthData.$Shape} PB_RoleGrowthData
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): PB_RoleGrowthData & PB_RoleGrowthData.$Shape;
}

export namespace PB_RoleGrowthData {

    /** Properties of a PB_RoleGrowthData. */
    interface $Properties {

        /** PB_RoleGrowthData hero */
        hero?: (PB_HeroListData.$Properties|null);

        /** PB_RoleGrowthData lineup */
        lineup?: (PB_LineupListData.$Properties|null);

        /** PB_RoleGrowthData task */
        task?: (PB_TaskData.$Properties|null);

        /** PB_RoleGrowthData activity */
        activity?: (PB_ActivityRoleData.$Properties|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a PB_RoleGrowthData. */
    type $Shape = PB_RoleGrowthData.$Properties;
}

/**
 * Properties of a PB_MmoSceneExtra.
 * @deprecated Use PB_MmoSceneExtra.$Properties instead.
 */
export interface IPB_MmoSceneExtra extends PB_MmoSceneExtra.$Properties {
}

/** Represents a PB_MmoSceneExtra. */
export class PB_MmoSceneExtra {

    /**
     * Constructs a new PB_MmoSceneExtra.
     * @param [properties] Properties to set
     */
    constructor(properties?: PB_MmoSceneExtra.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /**
     * Creates a new PB_MmoSceneExtra instance using the specified properties.
     * @param [properties] Properties to set
     * @returns PB_MmoSceneExtra instance
     */
    static create(properties: PB_MmoSceneExtra.$Shape): PB_MmoSceneExtra & PB_MmoSceneExtra.$Shape;
    static create(properties?: PB_MmoSceneExtra.$Properties): PB_MmoSceneExtra;

    /**
     * Encodes the specified PB_MmoSceneExtra message. Does not implicitly {@link PB_MmoSceneExtra.verify|verify} messages.
     * @param message PB_MmoSceneExtra message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: PB_MmoSceneExtra.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a PB_MmoSceneExtra message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {PB_MmoSceneExtra & PB_MmoSceneExtra.$Shape} PB_MmoSceneExtra
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): PB_MmoSceneExtra & PB_MmoSceneExtra.$Shape;
}

export namespace PB_MmoSceneExtra {

    /** Properties of a PB_MmoSceneExtra. */
    interface $Properties {

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a PB_MmoSceneExtra. */
    type $Shape = PB_MmoSceneExtra.$Properties;
}

/**
 * Properties of a PB_MmoSceneSave.
 * @deprecated Use PB_MmoSceneSave.$Properties instead.
 */
export interface IPB_MmoSceneSave extends PB_MmoSceneSave.$Properties {
}

/** Represents a PB_MmoSceneSave. */
export class PB_MmoSceneSave {

    /**
     * Constructs a new PB_MmoSceneSave.
     * @param [properties] Properties to set
     */
    constructor(properties?: PB_MmoSceneSave.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** PB_MmoSceneSave place. */
    place?: (PB_ScenePos.$Properties|null);

    /** PB_MmoSceneSave last_time. */
    last_time?: (number|null);

    /** PB_MmoSceneSave extra. */
    extra?: (PB_MmoSceneExtra.$Properties|null);

    /**
     * Creates a new PB_MmoSceneSave instance using the specified properties.
     * @param [properties] Properties to set
     * @returns PB_MmoSceneSave instance
     */
    static create(properties: PB_MmoSceneSave.$Shape): PB_MmoSceneSave & PB_MmoSceneSave.$Shape;
    static create(properties?: PB_MmoSceneSave.$Properties): PB_MmoSceneSave;

    /**
     * Encodes the specified PB_MmoSceneSave message. Does not implicitly {@link PB_MmoSceneSave.verify|verify} messages.
     * @param message PB_MmoSceneSave message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: PB_MmoSceneSave.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a PB_MmoSceneSave message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {PB_MmoSceneSave & PB_MmoSceneSave.$Shape} PB_MmoSceneSave
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): PB_MmoSceneSave & PB_MmoSceneSave.$Shape;
}

export namespace PB_MmoSceneSave {

    /** Properties of a PB_MmoSceneSave. */
    interface $Properties {

        /** PB_MmoSceneSave place */
        place?: (PB_ScenePos.$Properties|null);

        /** PB_MmoSceneSave last_time */
        last_time?: (number|null);

        /** PB_MmoSceneSave extra */
        extra?: (PB_MmoSceneExtra.$Properties|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a PB_MmoSceneSave. */
    type $Shape = PB_MmoSceneSave.$Properties;
}

/**
 * Properties of a PB_MmoSceneData.
 * @deprecated Use PB_MmoSceneData.$Properties instead.
 */
export interface IPB_MmoSceneData extends PB_MmoSceneData.$Properties {
}

/** Represents a PB_MmoSceneData. */
export class PB_MmoSceneData {

    /**
     * Constructs a new PB_MmoSceneData.
     * @param [properties] Properties to set
     */
    constructor(properties?: PB_MmoSceneData.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** PB_MmoSceneData scenes. */
    scenes: PB_MmoSceneSave.$Properties[];

    /**
     * Creates a new PB_MmoSceneData instance using the specified properties.
     * @param [properties] Properties to set
     * @returns PB_MmoSceneData instance
     */
    static create(properties: PB_MmoSceneData.$Shape): PB_MmoSceneData & PB_MmoSceneData.$Shape;
    static create(properties?: PB_MmoSceneData.$Properties): PB_MmoSceneData;

    /**
     * Encodes the specified PB_MmoSceneData message. Does not implicitly {@link PB_MmoSceneData.verify|verify} messages.
     * @param message PB_MmoSceneData message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: PB_MmoSceneData.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a PB_MmoSceneData message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {PB_MmoSceneData & PB_MmoSceneData.$Shape} PB_MmoSceneData
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): PB_MmoSceneData & PB_MmoSceneData.$Shape;
}

export namespace PB_MmoSceneData {

    /** Properties of a PB_MmoSceneData. */
    interface $Properties {

        /** PB_MmoSceneData scenes */
        scenes?: (PB_MmoSceneSave.$Properties[]|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a PB_MmoSceneData. */
    type $Shape = PB_MmoSceneData.$Properties;
}

/**
 * Properties of a PB_RoleData.
 * @deprecated Use PB_RoleData.$Properties instead.
 */
export interface IPB_RoleData extends PB_RoleData.$Properties {
}

/** Represents a PB_RoleData. */
export class PB_RoleData {

    /**
     * Constructs a new PB_RoleData.
     * @param [properties] Properties to set
     */
    constructor(properties?: PB_RoleData.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** PB_RoleData base_info. */
    base_info?: (PB_RoleBaseInfo.$Properties|null);

    /** PB_RoleData knapsack. */
    knapsack?: (PB_KnapsackData.$Properties|null);

    /** PB_RoleData growth. */
    growth?: (PB_RoleGrowthData.$Properties|null);

    /** PB_RoleData mmo. */
    mmo?: (PB_MmoSceneData.$Properties|null);

    /**
     * Creates a new PB_RoleData instance using the specified properties.
     * @param [properties] Properties to set
     * @returns PB_RoleData instance
     */
    static create(properties: PB_RoleData.$Shape): PB_RoleData & PB_RoleData.$Shape;
    static create(properties?: PB_RoleData.$Properties): PB_RoleData;

    /**
     * Encodes the specified PB_RoleData message. Does not implicitly {@link PB_RoleData.verify|verify} messages.
     * @param message PB_RoleData message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: PB_RoleData.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a PB_RoleData message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {PB_RoleData & PB_RoleData.$Shape} PB_RoleData
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): PB_RoleData & PB_RoleData.$Shape;
}

export namespace PB_RoleData {

    /** Properties of a PB_RoleData. */
    interface $Properties {

        /** PB_RoleData base_info */
        base_info?: (PB_RoleBaseInfo.$Properties|null);

        /** PB_RoleData knapsack */
        knapsack?: (PB_KnapsackData.$Properties|null);

        /** PB_RoleData growth */
        growth?: (PB_RoleGrowthData.$Properties|null);

        /** PB_RoleData mmo */
        mmo?: (PB_MmoSceneData.$Properties|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a PB_RoleData. */
    type $Shape = PB_RoleData.$Properties;
}

/** PE_Attr enum. */
export enum PE_Attr {

    /** ATTR_HEALTH value */
    ATTR_HEALTH = 0,

    /** ATTR_MAX_HEALTH value */
    ATTR_MAX_HEALTH = 1,

    /** ATTR_MANA value */
    ATTR_MANA = 2,

    /** ATTR_MAX_MANA value */
    ATTR_MAX_MANA = 3,

    /** ATTR_STRENGTH value */
    ATTR_STRENGTH = 4,

    /** ATTR_AGILITY value */
    ATTR_AGILITY = 5,

    /** ATTR_INTELLIGENCE value */
    ATTR_INTELLIGENCE = 6,

    /** ATTR_VITALITY value */
    ATTR_VITALITY = 7,

    /** ATTR_LUCK value */
    ATTR_LUCK = 8,

    /** ATTR_ARMOR value */
    ATTR_ARMOR = 9,

    /** ATTR_CRIT_CHANCE value */
    ATTR_CRIT_CHANCE = 10,

    /** ATTR_CRIT_DAMAGE value */
    ATTR_CRIT_DAMAGE = 11,

    /** ATTR_ATTACK_SPEED value */
    ATTR_ATTACK_SPEED = 12,

    /** ATTR_DODGE_CHANCE value */
    ATTR_DODGE_CHANCE = 13,

    /** ATTR_BLOCK_CHANCE value */
    ATTR_BLOCK_CHANCE = 14,

    /** ATTR_DAMAGE_MULTIPLIER value */
    ATTR_DAMAGE_MULTIPLIER = 15,

    /** ATTR_MAX value */
    ATTR_MAX = 16
}

/** PE_BattleEventType enum. */
export enum PE_BattleEventType {

    /** BATTLE_EVENT_TYPE_NONE value */
    BATTLE_EVENT_TYPE_NONE = 0,

    /** BATTLE_EVENT_TYPE_BATTLE value */
    BATTLE_EVENT_TYPE_BATTLE = 1,

    /** BATTLE_EVENT_TYPE_TURN value */
    BATTLE_EVENT_TYPE_TURN = 10,

    /** BATTLE_EVENT_TYPE_ABILITY_ACTIVATE value */
    BATTLE_EVENT_TYPE_ABILITY_ACTIVATE = 20,

    /** BATTLE_EVENT_TYPE_DAMAGE value */
    BATTLE_EVENT_TYPE_DAMAGE = 30,

    /** BATTLE_EVENT_TYPE_HEAL value */
    BATTLE_EVENT_TYPE_HEAL = 31,

    /** BATTLE_EVENT_TYPE_EFFECT_APPLIED value */
    BATTLE_EVENT_TYPE_EFFECT_APPLIED = 40,

    /** BATTLE_EVENT_TYPE_EFFECT_REMOVED value */
    BATTLE_EVENT_TYPE_EFFECT_REMOVED = 41,

    /** BATTLE_EVENT_TYPE_EFFECT_TICK value */
    BATTLE_EVENT_TYPE_EFFECT_TICK = 42,

    /** BATTLE_EVENT_TYPE_DEATH value */
    BATTLE_EVENT_TYPE_DEATH = 50,

    /** BATTLE_EVENT_TYPE_STATUS_CHANGE value */
    BATTLE_EVENT_TYPE_STATUS_CHANGE = 60,

    /** BATTLE_EVENT_TYPE_ATTR_CHANGE value */
    BATTLE_EVENT_TYPE_ATTR_CHANGE = 61,

    /** BATTLE_EVENT_TYPE_CUSTOM value */
    BATTLE_EVENT_TYPE_CUSTOM = 100
}

/** PE_BattleMode enum. */
export enum PE_BattleMode {

    /** BATTLE_MODE_NONE value */
    BATTLE_MODE_NONE = 0,

    /** BATTLE_MODE_TURN_BASED value */
    BATTLE_MODE_TURN_BASED = 1,

    /** BATTLE_MODE_REALTIME value */
    BATTLE_MODE_REALTIME = 2
}

/** PE_ObjType enum. */
export enum PE_ObjType {

    /** OBJ_TYPE_NONE value */
    OBJ_TYPE_NONE = 0,

    /** OBJ_TYPE_HERO value */
    OBJ_TYPE_HERO = 1,

    /** OBJ_TYPE_MONSTER value */
    OBJ_TYPE_MONSTER = 2
}

/** PE_BattlePhase enum. */
export enum PE_BattlePhase {

    /** BATTLE_PHASE_NONE value */
    BATTLE_PHASE_NONE = 0,

    /** BATTLE_PHASE_PREPARING value */
    BATTLE_PHASE_PREPARING = 1,

    /** BATTLE_PHASE_STARTED value */
    BATTLE_PHASE_STARTED = 2,

    /** BATTLE_PHASE_ENDING value */
    BATTLE_PHASE_ENDING = 3,

    /** BATTLE_PHASE_FINISHED value */
    BATTLE_PHASE_FINISHED = 4
}

/** PE_TeamSide enum. */
export enum PE_TeamSide {

    /** TEAM_SIDE_NONE value */
    TEAM_SIDE_NONE = 0,

    /** TEAM_SIDE_ATTACKER value */
    TEAM_SIDE_ATTACKER = 1,

    /** TEAM_SIDE_DEFENDER value */
    TEAM_SIDE_DEFENDER = 2,

    /** TEAM_SIDE_NEUTRAL value */
    TEAM_SIDE_NEUTRAL = 3
}

/** PE_VictoryCondition enum. */
export enum PE_VictoryCondition {

    /** VICTORY_COND_NONE value */
    VICTORY_COND_NONE = 0,

    /** VICTORY_COND_DEFENDER_DEATH value */
    VICTORY_COND_DEFENDER_DEATH = 1,

    /** VICTORY_COND_ATTACKER_DEATH value */
    VICTORY_COND_ATTACKER_DEATH = 2,

    /** VICTORY_COND_ELIMINATE_ALL value */
    VICTORY_COND_ELIMINATE_ALL = 3,

    /** VICTORY_COND_SURVIVE_TIME value */
    VICTORY_COND_SURVIVE_TIME = 4,

    /** VICTORY_COND_KILL_TARGET value */
    VICTORY_COND_KILL_TARGET = 5,

    /** VICTORY_COND_SCORE_LIMIT value */
    VICTORY_COND_SCORE_LIMIT = 6,

    /** VICTORY_COND_CUSTOM value */
    VICTORY_COND_CUSTOM = 99
}

/** PE_BattleResultType enum. */
export enum PE_BattleResultType {

    /** BATTLE_RESULT_NONE value */
    BATTLE_RESULT_NONE = 0,

    /** BATTLE_RESULT_VICTORY value */
    BATTLE_RESULT_VICTORY = 1,

    /** BATTLE_RESULT_DEFEAT value */
    BATTLE_RESULT_DEFEAT = 2,

    /** BATTLE_RESULT_TIME_OUT value */
    BATTLE_RESULT_TIME_OUT = 3,

    /** BATTLE_RESULT_DRAW value */
    BATTLE_RESULT_DRAW = 4,

    /** BATTLE_RESULT_CANCELLED value */
    BATTLE_RESULT_CANCELLED = 5
}

/** PE_AbilityTargetType enum. */
export enum PE_AbilityTargetType {

    /** ABILITY_TARGET_NONE value */
    ABILITY_TARGET_NONE = 0,

    /** ABILITY_TARGET_SELF value */
    ABILITY_TARGET_SELF = 1,

    /** ABILITY_TARGET_ENEMY_SINGLE value */
    ABILITY_TARGET_ENEMY_SINGLE = 2,

    /** ABILITY_TARGET_FRIEND_SINGLE value */
    ABILITY_TARGET_FRIEND_SINGLE = 3,

    /** ABILITY_TARGET_ENEMY_AOE value */
    ABILITY_TARGET_ENEMY_AOE = 4,

    /** ABILITY_TARGET_FRIEND_AOE value */
    ABILITY_TARGET_FRIEND_AOE = 5,

    /** ABILITY_TARGET_ALL value */
    ABILITY_TARGET_ALL = 6,

    /** ABILITY_TARGET_LOCATION_AOE value */
    ABILITY_TARGET_LOCATION_AOE = 7
}

/** PE_AbilityType enum. */
export enum PE_AbilityType {

    /** ABILITY_TYPE_NONE value */
    ABILITY_TYPE_NONE = 0,

    /** ABILITY_TYPE_PHYSICAL_ATTACK value */
    ABILITY_TYPE_PHYSICAL_ATTACK = 1,

    /** ABILITY_TYPE_MAGIC_ATTACK value */
    ABILITY_TYPE_MAGIC_ATTACK = 2,

    /** ABILITY_TYPE_LIFESTEAL_ATTACK value */
    ABILITY_TYPE_LIFESTEAL_ATTACK = 3,

    /** ABILITY_TYPE_HEAL value */
    ABILITY_TYPE_HEAL = 4,

    /** ABILITY_TYPE_SELF_BUFF value */
    ABILITY_TYPE_SELF_BUFF = 5,

    /** ABILITY_TYPE_TARGET_BUFF value */
    ABILITY_TYPE_TARGET_BUFF = 6,

    /** ABILITY_TYPE_MAGIC_ATTACK_WITH_BUFF value */
    ABILITY_TYPE_MAGIC_ATTACK_WITH_BUFF = 7,

    /** ABILITY_TYPE_CUSTOM value */
    ABILITY_TYPE_CUSTOM = 99
}

/** PE_DamageType enum. */
export enum PE_DamageType {

    /** DAMAGE_TYPE_NONE value */
    DAMAGE_TYPE_NONE = 0,

    /** DAMAGE_TYPE_ATTACK value */
    DAMAGE_TYPE_ATTACK = 1,

    /** DAMAGE_TYPE_SKILL value */
    DAMAGE_TYPE_SKILL = 2,

    /** DAMAGE_TYPE_BUFF value */
    DAMAGE_TYPE_BUFF = 3
}

/** PE_DurationPolicy enum. */
export enum PE_DurationPolicy {

    /** DURATION_POLICY_NONE value */
    DURATION_POLICY_NONE = 0,

    /** DURATION_POLICY_INSTANT value */
    DURATION_POLICY_INSTANT = 1,

    /** DURATION_POLICY_DURATION value */
    DURATION_POLICY_DURATION = 2,

    /** DURATION_POLICY_INFINITE value */
    DURATION_POLICY_INFINITE = 3
}

/** PE_StackingPolicy enum. */
export enum PE_StackingPolicy {

    /** STACKING_POLICY_NONE value */
    STACKING_POLICY_NONE = 0,

    /** STACKING_POLICY_AGGREGATE_BY_SOURCE value */
    STACKING_POLICY_AGGREGATE_BY_SOURCE = 1,

    /** STACKING_POLICY_AGGREGATE_BY_TARGET value */
    STACKING_POLICY_AGGREGATE_BY_TARGET = 2
}

/** PE_StackDurationRefreshPolicy enum. */
export enum PE_StackDurationRefreshPolicy {

    /** STACK_DURATION_REFRESH_POLICY_NONE value */
    STACK_DURATION_REFRESH_POLICY_NONE = 0,

    /** STACK_DURATION_REFRESH_POLICY_REFRESH_ON_APPLICATION value */
    STACK_DURATION_REFRESH_POLICY_REFRESH_ON_APPLICATION = 1,

    /** STACK_DURATION_REFRESH_POLICY_NEVER_REFRESH value */
    STACK_DURATION_REFRESH_POLICY_NEVER_REFRESH = 2,

    /** STACK_DURATION_REFRESH_POLICY_REFRESH_ON_MAX_STACK value */
    STACK_DURATION_REFRESH_POLICY_REFRESH_ON_MAX_STACK = 3
}

/** PE_PeriodicPolicy enum. */
export enum PE_PeriodicPolicy {

    /** PERIODIC_POLICY_NONE value */
    PERIODIC_POLICY_NONE = 0,

    /** PERIODIC_POLICY_EXECUTE_ON_APPLICATION value */
    PERIODIC_POLICY_EXECUTE_ON_APPLICATION = 1,

    /** PERIODIC_POLICY_EXECUTE_ON_INTERVAL value */
    PERIODIC_POLICY_EXECUTE_ON_INTERVAL = 2
}

/** PE_ModifierOperation enum. */
export enum PE_ModifierOperation {

    /** MODIFIER_OPERATION_NONE value */
    MODIFIER_OPERATION_NONE = 0,

    /** MODIFIER_OPERATION_ADD value */
    MODIFIER_OPERATION_ADD = 1,

    /** MODIFIER_OPERATION_MULTIPLY value */
    MODIFIER_OPERATION_MULTIPLY = 2,

    /** MODIFIER_OPERATION_OVERRIDE value */
    MODIFIER_OPERATION_OVERRIDE = 3
}

/** PE_AbilityActivationPolicy enum. */
export enum PE_AbilityActivationPolicy {

    /** ABILITY_ACTIVATION_POLICY_NONE value */
    ABILITY_ACTIVATION_POLICY_NONE = 0,

    /** ABILITY_ACTIVATION_POLICY_ON_INPUT_TRIGGERED value */
    ABILITY_ACTIVATION_POLICY_ON_INPUT_TRIGGERED = 1,

    /** ABILITY_ACTIVATION_POLICY_WHILE_INPUT_ACTIVE value */
    ABILITY_ACTIVATION_POLICY_WHILE_INPUT_ACTIVE = 2,

    /** ABILITY_ACTIVATION_POLICY_ON_SPAWN value */
    ABILITY_ACTIVATION_POLICY_ON_SPAWN = 3
}

/** PE_AbilityNetPolicy enum. */
export enum PE_AbilityNetPolicy {

    /** ABILITY_NET_POLICY_NONE value */
    ABILITY_NET_POLICY_NONE = 0,

    /** ABILITY_NET_POLICY_LOCAL_PREDICTED value */
    ABILITY_NET_POLICY_LOCAL_PREDICTED = 1,

    /** ABILITY_NET_POLICY_LOCAL_ONLY value */
    ABILITY_NET_POLICY_LOCAL_ONLY = 2,

    /** ABILITY_NET_POLICY_SERVER_INITIATED value */
    ABILITY_NET_POLICY_SERVER_INITIATED = 3,

    /** ABILITY_NET_POLICY_SERVER_ONLY value */
    ABILITY_NET_POLICY_SERVER_ONLY = 4
}

/** PE_CancelAbilityPolicy enum. */
export enum PE_CancelAbilityPolicy {

    /** CANCEL_ABILITY_POLICY_NONE value */
    CANCEL_ABILITY_POLICY_NONE = 0,

    /** CANCEL_ABILITY_POLICY_CANCEL_ABILITY value */
    CANCEL_ABILITY_POLICY_CANCEL_ABILITY = 1,

    /** CANCEL_ABILITY_POLICY_IGNORE_ABILITY value */
    CANCEL_ABILITY_POLICY_IGNORE_ABILITY = 2
}

/**
 * Properties of a PB_AbilitySpec.
 * @deprecated Use PB_AbilitySpec.$Properties instead.
 */
export interface IPB_AbilitySpec extends PB_AbilitySpec.$Properties {
}

/** Represents a PB_AbilitySpec. */
export class PB_AbilitySpec {

    /**
     * Constructs a new PB_AbilitySpec.
     * @param [properties] Properties to set
     */
    constructor(properties?: PB_AbilitySpec.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** PB_AbilitySpec ability_id. */
    ability_id?: (number|null);

    /** PB_AbilitySpec level. */
    level?: (number|null);

    /**
     * Creates a new PB_AbilitySpec instance using the specified properties.
     * @param [properties] Properties to set
     * @returns PB_AbilitySpec instance
     */
    static create(properties: PB_AbilitySpec.$Shape): PB_AbilitySpec & PB_AbilitySpec.$Shape;
    static create(properties?: PB_AbilitySpec.$Properties): PB_AbilitySpec;

    /**
     * Encodes the specified PB_AbilitySpec message. Does not implicitly {@link PB_AbilitySpec.verify|verify} messages.
     * @param message PB_AbilitySpec message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: PB_AbilitySpec.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a PB_AbilitySpec message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {PB_AbilitySpec & PB_AbilitySpec.$Shape} PB_AbilitySpec
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): PB_AbilitySpec & PB_AbilitySpec.$Shape;
}

export namespace PB_AbilitySpec {

    /** Properties of a PB_AbilitySpec. */
    interface $Properties {

        /** PB_AbilitySpec ability_id */
        ability_id?: (number|null);

        /** PB_AbilitySpec level */
        level?: (number|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a PB_AbilitySpec. */
    type $Shape = PB_AbilitySpec.$Properties;
}

/**
 * Properties of a PB_BattleParticipant.
 * @deprecated Use PB_BattleParticipant.$Properties instead.
 */
export interface IPB_BattleParticipant extends PB_BattleParticipant.$Properties {
}

/** Represents a PB_BattleParticipant. */
export class PB_BattleParticipant {

    /**
     * Constructs a new PB_BattleParticipant.
     * @param [properties] Properties to set
     */
    constructor(properties?: PB_BattleParticipant.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** PB_BattleParticipant obj_id. */
    obj_id?: (number|null);

    /** PB_BattleParticipant obj_type. */
    obj_type?: (PE_ObjType|null);

    /** PB_BattleParticipant name. */
    name?: (string|null);

    /** PB_BattleParticipant level. */
    level?: (number|null);

    /** PB_BattleParticipant attrs. */
    attrs: PB_AttrPair.$Properties[];

    /** PB_BattleParticipant abilities. */
    abilities: PB_AbilitySpec.$Properties[];

    /** PB_BattleParticipant tags. */
    tags: string[];

    /**
     * Creates a new PB_BattleParticipant instance using the specified properties.
     * @param [properties] Properties to set
     * @returns PB_BattleParticipant instance
     */
    static create(properties: PB_BattleParticipant.$Shape): PB_BattleParticipant & PB_BattleParticipant.$Shape;
    static create(properties?: PB_BattleParticipant.$Properties): PB_BattleParticipant;

    /**
     * Encodes the specified PB_BattleParticipant message. Does not implicitly {@link PB_BattleParticipant.verify|verify} messages.
     * @param message PB_BattleParticipant message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: PB_BattleParticipant.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a PB_BattleParticipant message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {PB_BattleParticipant & PB_BattleParticipant.$Shape} PB_BattleParticipant
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): PB_BattleParticipant & PB_BattleParticipant.$Shape;
}

export namespace PB_BattleParticipant {

    /** Properties of a PB_BattleParticipant. */
    interface $Properties {

        /** PB_BattleParticipant obj_id */
        obj_id?: (number|null);

        /** PB_BattleParticipant obj_type */
        obj_type?: (PE_ObjType|null);

        /** PB_BattleParticipant name */
        name?: (string|null);

        /** PB_BattleParticipant level */
        level?: (number|null);

        /** PB_BattleParticipant attrs */
        attrs?: (PB_AttrPair.$Properties[]|null);

        /** PB_BattleParticipant abilities */
        abilities?: (PB_AbilitySpec.$Properties[]|null);

        /** PB_BattleParticipant tags */
        tags?: (string[]|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a PB_BattleParticipant. */
    type $Shape = PB_BattleParticipant.$Properties;
}

/**
 * Properties of a PB_BattleTeam.
 * @deprecated Use PB_BattleTeam.$Properties instead.
 */
export interface IPB_BattleTeam extends PB_BattleTeam.$Properties {
}

/** Represents a PB_BattleTeam. */
export class PB_BattleTeam {

    /**
     * Constructs a new PB_BattleTeam.
     * @param [properties] Properties to set
     */
    constructor(properties?: PB_BattleTeam.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** PB_BattleTeam team_id. */
    team_id?: (number|null);

    /** PB_BattleTeam team_name. */
    team_name?: (string|null);

    /** PB_BattleTeam side. */
    side?: (PE_TeamSide|null);

    /** PB_BattleTeam members. */
    members: PB_BattleParticipant.$Properties[];

    /**
     * Creates a new PB_BattleTeam instance using the specified properties.
     * @param [properties] Properties to set
     * @returns PB_BattleTeam instance
     */
    static create(properties: PB_BattleTeam.$Shape): PB_BattleTeam & PB_BattleTeam.$Shape;
    static create(properties?: PB_BattleTeam.$Properties): PB_BattleTeam;

    /**
     * Encodes the specified PB_BattleTeam message. Does not implicitly {@link PB_BattleTeam.verify|verify} messages.
     * @param message PB_BattleTeam message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: PB_BattleTeam.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a PB_BattleTeam message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {PB_BattleTeam & PB_BattleTeam.$Shape} PB_BattleTeam
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): PB_BattleTeam & PB_BattleTeam.$Shape;
}

export namespace PB_BattleTeam {

    /** Properties of a PB_BattleTeam. */
    interface $Properties {

        /** PB_BattleTeam team_id */
        team_id?: (number|null);

        /** PB_BattleTeam team_name */
        team_name?: (string|null);

        /** PB_BattleTeam side */
        side?: (PE_TeamSide|null);

        /** PB_BattleTeam members */
        members?: (PB_BattleParticipant.$Properties[]|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a PB_BattleTeam. */
    type $Shape = PB_BattleTeam.$Properties;
}

/**
 * Properties of a PB_BattleRules.
 * @deprecated Use PB_BattleRules.$Properties instead.
 */
export interface IPB_BattleRules extends PB_BattleRules.$Properties {
}

/** Represents a PB_BattleRules. */
export class PB_BattleRules {

    /**
     * Constructs a new PB_BattleRules.
     * @param [properties] Properties to set
     */
    constructor(properties?: PB_BattleRules.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** PB_BattleRules victory_condition. */
    victory_condition?: (PE_VictoryCondition|null);

    /** PB_BattleRules max_turns. */
    max_turns?: (number|null);

    /** PB_BattleRules max_duration_sec. */
    max_duration_sec?: (number|null);

    /** PB_BattleRules allow_flee. */
    allow_flee?: (boolean|null);

    /** PB_BattleRules score_limit. */
    score_limit?: (number|null);

    /** PB_BattleRules target_member_id. */
    target_member_id?: (number|null);

    /**
     * Creates a new PB_BattleRules instance using the specified properties.
     * @param [properties] Properties to set
     * @returns PB_BattleRules instance
     */
    static create(properties: PB_BattleRules.$Shape): PB_BattleRules & PB_BattleRules.$Shape;
    static create(properties?: PB_BattleRules.$Properties): PB_BattleRules;

    /**
     * Encodes the specified PB_BattleRules message. Does not implicitly {@link PB_BattleRules.verify|verify} messages.
     * @param message PB_BattleRules message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: PB_BattleRules.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a PB_BattleRules message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {PB_BattleRules & PB_BattleRules.$Shape} PB_BattleRules
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): PB_BattleRules & PB_BattleRules.$Shape;
}

export namespace PB_BattleRules {

    /** Properties of a PB_BattleRules. */
    interface $Properties {

        /** PB_BattleRules victory_condition */
        victory_condition?: (PE_VictoryCondition|null);

        /** PB_BattleRules max_turns */
        max_turns?: (number|null);

        /** PB_BattleRules max_duration_sec */
        max_duration_sec?: (number|null);

        /** PB_BattleRules allow_flee */
        allow_flee?: (boolean|null);

        /** PB_BattleRules score_limit */
        score_limit?: (number|null);

        /** PB_BattleRules target_member_id */
        target_member_id?: (number|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a PB_BattleRules. */
    type $Shape = PB_BattleRules.$Properties;
}

/**
 * Properties of a PB_BattleReq.
 * @deprecated Use PB_BattleReq.$Properties instead.
 */
export interface IPB_BattleReq extends PB_BattleReq.$Properties {
}

/** Represents a PB_BattleReq. */
export class PB_BattleReq {

    /**
     * Constructs a new PB_BattleReq.
     * @param [properties] Properties to set
     */
    constructor(properties?: PB_BattleReq.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** PB_BattleReq battle_id. */
    battle_id?: (number|null);

    /** PB_BattleReq mode. */
    mode?: (PE_BattleMode|null);

    /** PB_BattleReq battle_type. */
    battle_type?: (number|null);

    /** PB_BattleReq target_id. */
    target_id?: (number|null);

    /** PB_BattleReq random_seed. */
    random_seed?: (number|null);

    /** PB_BattleReq rules. */
    rules?: (PB_BattleRules.$Properties|null);

    /** PB_BattleReq teams. */
    teams: PB_BattleTeam.$Properties[];

    /**
     * Creates a new PB_BattleReq instance using the specified properties.
     * @param [properties] Properties to set
     * @returns PB_BattleReq instance
     */
    static create(properties: PB_BattleReq.$Shape): PB_BattleReq & PB_BattleReq.$Shape;
    static create(properties?: PB_BattleReq.$Properties): PB_BattleReq;

    /**
     * Encodes the specified PB_BattleReq message. Does not implicitly {@link PB_BattleReq.verify|verify} messages.
     * @param message PB_BattleReq message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: PB_BattleReq.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a PB_BattleReq message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {PB_BattleReq & PB_BattleReq.$Shape} PB_BattleReq
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): PB_BattleReq & PB_BattleReq.$Shape;
}

export namespace PB_BattleReq {

    /** Properties of a PB_BattleReq. */
    interface $Properties {

        /** PB_BattleReq battle_id */
        battle_id?: (number|null);

        /** PB_BattleReq mode */
        mode?: (PE_BattleMode|null);

        /** PB_BattleReq battle_type */
        battle_type?: (number|null);

        /** PB_BattleReq target_id */
        target_id?: (number|null);

        /** PB_BattleReq random_seed */
        random_seed?: (number|null);

        /** PB_BattleReq rules */
        rules?: (PB_BattleRules.$Properties|null);

        /** PB_BattleReq teams */
        teams?: (PB_BattleTeam.$Properties[]|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a PB_BattleReq. */
    type $Shape = PB_BattleReq.$Properties;
}

/**
 * Properties of a PB_BattleEntityState.
 * @deprecated Use PB_BattleEntityState.$Properties instead.
 */
export interface IPB_BattleEntityState extends PB_BattleEntityState.$Properties {
}

/** Represents a PB_BattleEntityState. */
export class PB_BattleEntityState {

    /**
     * Constructs a new PB_BattleEntityState.
     * @param [properties] Properties to set
     */
    constructor(properties?: PB_BattleEntityState.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** PB_BattleEntityState pid. */
    pid?: (number|null);

    /** PB_BattleEntityState obj_id. */
    obj_id?: (number|null);

    /** PB_BattleEntityState obj_type. */
    obj_type?: (PE_ObjType|null);

    /** PB_BattleEntityState name. */
    name?: (string|null);

    /** PB_BattleEntityState level. */
    level?: (number|null);

    /** PB_BattleEntityState team_id. */
    team_id?: (number|null);

    /** PB_BattleEntityState alive. */
    alive?: (boolean|null);

    /** PB_BattleEntityState attrs. */
    attrs: PB_AttrPair.$Properties[];

    /**
     * Creates a new PB_BattleEntityState instance using the specified properties.
     * @param [properties] Properties to set
     * @returns PB_BattleEntityState instance
     */
    static create(properties: PB_BattleEntityState.$Shape): PB_BattleEntityState & PB_BattleEntityState.$Shape;
    static create(properties?: PB_BattleEntityState.$Properties): PB_BattleEntityState;

    /**
     * Encodes the specified PB_BattleEntityState message. Does not implicitly {@link PB_BattleEntityState.verify|verify} messages.
     * @param message PB_BattleEntityState message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: PB_BattleEntityState.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a PB_BattleEntityState message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {PB_BattleEntityState & PB_BattleEntityState.$Shape} PB_BattleEntityState
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): PB_BattleEntityState & PB_BattleEntityState.$Shape;
}

export namespace PB_BattleEntityState {

    /** Properties of a PB_BattleEntityState. */
    interface $Properties {

        /** PB_BattleEntityState pid */
        pid?: (number|null);

        /** PB_BattleEntityState obj_id */
        obj_id?: (number|null);

        /** PB_BattleEntityState obj_type */
        obj_type?: (PE_ObjType|null);

        /** PB_BattleEntityState name */
        name?: (string|null);

        /** PB_BattleEntityState level */
        level?: (number|null);

        /** PB_BattleEntityState team_id */
        team_id?: (number|null);

        /** PB_BattleEntityState alive */
        alive?: (boolean|null);

        /** PB_BattleEntityState attrs */
        attrs?: (PB_AttrPair.$Properties[]|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a PB_BattleEntityState. */
    type $Shape = PB_BattleEntityState.$Properties;
}

/**
 * Properties of a PB_BattleResult.
 * @deprecated Use PB_BattleResult.$Properties instead.
 */
export interface IPB_BattleResult extends PB_BattleResult.$Properties {
}

/** Represents a PB_BattleResult. */
export class PB_BattleResult {

    /**
     * Constructs a new PB_BattleResult.
     * @param [properties] Properties to set
     */
    constructor(properties?: PB_BattleResult.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** PB_BattleResult battle_id. */
    battle_id?: (number|null);

    /** PB_BattleResult result_type. */
    result_type?: (PE_BattleResultType|null);

    /** PB_BattleResult winner_team_id. */
    winner_team_id?: (number|null);

    /** PB_BattleResult total_turns. */
    total_turns?: (number|null);

    /** PB_BattleResult duration_ms. */
    duration_ms?: (number|null);

    /** PB_BattleResult replay_text. */
    replay_text?: (string|null);

    /** PB_BattleResult report_key. */
    report_key?: (string|null);

    /** PB_BattleResult final_states. */
    final_states: PB_BattleEntityState.$Properties[];

    /**
     * Creates a new PB_BattleResult instance using the specified properties.
     * @param [properties] Properties to set
     * @returns PB_BattleResult instance
     */
    static create(properties: PB_BattleResult.$Shape): PB_BattleResult & PB_BattleResult.$Shape;
    static create(properties?: PB_BattleResult.$Properties): PB_BattleResult;

    /**
     * Encodes the specified PB_BattleResult message. Does not implicitly {@link PB_BattleResult.verify|verify} messages.
     * @param message PB_BattleResult message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: PB_BattleResult.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a PB_BattleResult message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {PB_BattleResult & PB_BattleResult.$Shape} PB_BattleResult
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): PB_BattleResult & PB_BattleResult.$Shape;
}

export namespace PB_BattleResult {

    /** Properties of a PB_BattleResult. */
    interface $Properties {

        /** PB_BattleResult battle_id */
        battle_id?: (number|null);

        /** PB_BattleResult result_type */
        result_type?: (PE_BattleResultType|null);

        /** PB_BattleResult winner_team_id */
        winner_team_id?: (number|null);

        /** PB_BattleResult total_turns */
        total_turns?: (number|null);

        /** PB_BattleResult duration_ms */
        duration_ms?: (number|null);

        /** PB_BattleResult replay_text */
        replay_text?: (string|null);

        /** PB_BattleResult report_key */
        report_key?: (string|null);

        /** PB_BattleResult final_states */
        final_states?: (PB_BattleEntityState.$Properties[]|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a PB_BattleResult. */
    type $Shape = PB_BattleResult.$Properties;
}

/**
 * Properties of a PB_BattleMatchResult.
 * @deprecated Use PB_BattleMatchResult.$Properties instead.
 */
export interface IPB_BattleMatchResult extends PB_BattleMatchResult.$Properties {
}

/** Represents a PB_BattleMatchResult. */
export class PB_BattleMatchResult {

    /**
     * Constructs a new PB_BattleMatchResult.
     * @param [properties] Properties to set
     */
    constructor(properties?: PB_BattleMatchResult.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** PB_BattleMatchResult match_index. */
    match_index?: (number|null);

    /** PB_BattleMatchResult result_type. */
    result_type?: (PE_BattleResultType|null);

    /** PB_BattleMatchResult battle_type. */
    battle_type?: (number|null);

    /** PB_BattleMatchResult report_key. */
    report_key?: (string|null);

    /** PB_BattleMatchResult replay_text. */
    replay_text?: (string|null);

    /**
     * Creates a new PB_BattleMatchResult instance using the specified properties.
     * @param [properties] Properties to set
     * @returns PB_BattleMatchResult instance
     */
    static create(properties: PB_BattleMatchResult.$Shape): PB_BattleMatchResult & PB_BattleMatchResult.$Shape;
    static create(properties?: PB_BattleMatchResult.$Properties): PB_BattleMatchResult;

    /**
     * Encodes the specified PB_BattleMatchResult message. Does not implicitly {@link PB_BattleMatchResult.verify|verify} messages.
     * @param message PB_BattleMatchResult message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: PB_BattleMatchResult.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a PB_BattleMatchResult message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {PB_BattleMatchResult & PB_BattleMatchResult.$Shape} PB_BattleMatchResult
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): PB_BattleMatchResult & PB_BattleMatchResult.$Shape;
}

export namespace PB_BattleMatchResult {

    /** Properties of a PB_BattleMatchResult. */
    interface $Properties {

        /** PB_BattleMatchResult match_index */
        match_index?: (number|null);

        /** PB_BattleMatchResult result_type */
        result_type?: (PE_BattleResultType|null);

        /** PB_BattleMatchResult battle_type */
        battle_type?: (number|null);

        /** PB_BattleMatchResult report_key */
        report_key?: (string|null);

        /** PB_BattleMatchResult replay_text */
        replay_text?: (string|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a PB_BattleMatchResult. */
    type $Shape = PB_BattleMatchResult.$Properties;
}

/**
 * Properties of a PB_BattleExecuteReq.
 * @deprecated Use PB_BattleExecuteReq.$Properties instead.
 */
export interface IPB_BattleExecuteReq extends PB_BattleExecuteReq.$Properties {
}

/** Represents a PB_BattleExecuteReq. */
export class PB_BattleExecuteReq {

    /**
     * Constructs a new PB_BattleExecuteReq.
     * @param [properties] Properties to set
     */
    constructor(properties?: PB_BattleExecuteReq.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** PB_BattleExecuteReq battle_req. */
    battle_req?: (PB_BattleReq.$Properties|null);

    /** PB_BattleExecuteReq report_key. */
    report_key?: (string|null);

    /** PB_BattleExecuteReq uid. */
    uid?: (number|null);

    /** PB_BattleExecuteReq match_index. */
    match_index?: (number|null);

    /** PB_BattleExecuteReq total_matches. */
    total_matches?: (number|null);

    /**
     * Creates a new PB_BattleExecuteReq instance using the specified properties.
     * @param [properties] Properties to set
     * @returns PB_BattleExecuteReq instance
     */
    static create(properties: PB_BattleExecuteReq.$Shape): PB_BattleExecuteReq & PB_BattleExecuteReq.$Shape;
    static create(properties?: PB_BattleExecuteReq.$Properties): PB_BattleExecuteReq;

    /**
     * Encodes the specified PB_BattleExecuteReq message. Does not implicitly {@link PB_BattleExecuteReq.verify|verify} messages.
     * @param message PB_BattleExecuteReq message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: PB_BattleExecuteReq.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a PB_BattleExecuteReq message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {PB_BattleExecuteReq & PB_BattleExecuteReq.$Shape} PB_BattleExecuteReq
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): PB_BattleExecuteReq & PB_BattleExecuteReq.$Shape;
}

export namespace PB_BattleExecuteReq {

    /** Properties of a PB_BattleExecuteReq. */
    interface $Properties {

        /** PB_BattleExecuteReq battle_req */
        battle_req?: (PB_BattleReq.$Properties|null);

        /** PB_BattleExecuteReq report_key */
        report_key?: (string|null);

        /** PB_BattleExecuteReq uid */
        uid?: (number|null);

        /** PB_BattleExecuteReq match_index */
        match_index?: (number|null);

        /** PB_BattleExecuteReq total_matches */
        total_matches?: (number|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a PB_BattleExecuteReq. */
    type $Shape = PB_BattleExecuteReq.$Properties;
}

/**
 * Properties of a PB_ArenaOpponentInfo.
 * @deprecated Use PB_ArenaOpponentInfo.$Properties instead.
 */
export interface IPB_ArenaOpponentInfo extends PB_ArenaOpponentInfo.$Properties {
}

/** Represents a PB_ArenaOpponentInfo. */
export class PB_ArenaOpponentInfo {

    /**
     * Constructs a new PB_ArenaOpponentInfo.
     * @param [properties] Properties to set
     */
    constructor(properties?: PB_ArenaOpponentInfo.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** PB_ArenaOpponentInfo uid. */
    uid?: (number|null);

    /** PB_ArenaOpponentInfo name. */
    name?: (string|null);

    /** PB_ArenaOpponentInfo user_name. */
    user_name?: (string|null);

    /** PB_ArenaOpponentInfo score. */
    score?: (number|null);

    /** PB_ArenaOpponentInfo heroes. */
    heroes: PB_HeroData.$Properties[];

    /**
     * Creates a new PB_ArenaOpponentInfo instance using the specified properties.
     * @param [properties] Properties to set
     * @returns PB_ArenaOpponentInfo instance
     */
    static create(properties: PB_ArenaOpponentInfo.$Shape): PB_ArenaOpponentInfo & PB_ArenaOpponentInfo.$Shape;
    static create(properties?: PB_ArenaOpponentInfo.$Properties): PB_ArenaOpponentInfo;

    /**
     * Encodes the specified PB_ArenaOpponentInfo message. Does not implicitly {@link PB_ArenaOpponentInfo.verify|verify} messages.
     * @param message PB_ArenaOpponentInfo message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: PB_ArenaOpponentInfo.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a PB_ArenaOpponentInfo message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {PB_ArenaOpponentInfo & PB_ArenaOpponentInfo.$Shape} PB_ArenaOpponentInfo
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): PB_ArenaOpponentInfo & PB_ArenaOpponentInfo.$Shape;
}

export namespace PB_ArenaOpponentInfo {

    /** Properties of a PB_ArenaOpponentInfo. */
    interface $Properties {

        /** PB_ArenaOpponentInfo uid */
        uid?: (number|null);

        /** PB_ArenaOpponentInfo name */
        name?: (string|null);

        /** PB_ArenaOpponentInfo user_name */
        user_name?: (string|null);

        /** PB_ArenaOpponentInfo score */
        score?: (number|null);

        /** PB_ArenaOpponentInfo heroes */
        heroes?: (PB_HeroData.$Properties[]|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a PB_ArenaOpponentInfo. */
    type $Shape = PB_ArenaOpponentInfo.$Properties;
}

/**
 * Properties of a PB_ArenaBattleLog.
 * @deprecated Use PB_ArenaBattleLog.$Properties instead.
 */
export interface IPB_ArenaBattleLog extends PB_ArenaBattleLog.$Properties {
}

/** Represents a PB_ArenaBattleLog. */
export class PB_ArenaBattleLog {

    /**
     * Constructs a new PB_ArenaBattleLog.
     * @param [properties] Properties to set
     */
    constructor(properties?: PB_ArenaBattleLog.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** PB_ArenaBattleLog time. */
    time?: (number|null);

    /** PB_ArenaBattleLog report_key. */
    report_key?: (string|null);

    /** PB_ArenaBattleLog my_heroes. */
    my_heroes: PB_HeroData.$Properties[];

    /** PB_ArenaBattleLog opponent_uid. */
    opponent_uid?: (number|null);

    /** PB_ArenaBattleLog opponent_name. */
    opponent_name?: (string|null);

    /** PB_ArenaBattleLog opponent_heroes. */
    opponent_heroes: PB_HeroData.$Properties[];

    /** PB_ArenaBattleLog is_win. */
    is_win?: (boolean|null);

    /** PB_ArenaBattleLog score_change. */
    score_change?: (number|null);

    /** PB_ArenaBattleLog score_after. */
    score_after?: (number|null);

    /**
     * Creates a new PB_ArenaBattleLog instance using the specified properties.
     * @param [properties] Properties to set
     * @returns PB_ArenaBattleLog instance
     */
    static create(properties: PB_ArenaBattleLog.$Shape): PB_ArenaBattleLog & PB_ArenaBattleLog.$Shape;
    static create(properties?: PB_ArenaBattleLog.$Properties): PB_ArenaBattleLog;

    /**
     * Encodes the specified PB_ArenaBattleLog message. Does not implicitly {@link PB_ArenaBattleLog.verify|verify} messages.
     * @param message PB_ArenaBattleLog message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: PB_ArenaBattleLog.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a PB_ArenaBattleLog message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {PB_ArenaBattleLog & PB_ArenaBattleLog.$Shape} PB_ArenaBattleLog
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): PB_ArenaBattleLog & PB_ArenaBattleLog.$Shape;
}

export namespace PB_ArenaBattleLog {

    /** Properties of a PB_ArenaBattleLog. */
    interface $Properties {

        /** PB_ArenaBattleLog time */
        time?: (number|null);

        /** PB_ArenaBattleLog report_key */
        report_key?: (string|null);

        /** PB_ArenaBattleLog my_heroes */
        my_heroes?: (PB_HeroData.$Properties[]|null);

        /** PB_ArenaBattleLog opponent_uid */
        opponent_uid?: (number|null);

        /** PB_ArenaBattleLog opponent_name */
        opponent_name?: (string|null);

        /** PB_ArenaBattleLog opponent_heroes */
        opponent_heroes?: (PB_HeroData.$Properties[]|null);

        /** PB_ArenaBattleLog is_win */
        is_win?: (boolean|null);

        /** PB_ArenaBattleLog score_change */
        score_change?: (number|null);

        /** PB_ArenaBattleLog score_after */
        score_after?: (number|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a PB_ArenaBattleLog. */
    type $Shape = PB_ArenaBattleLog.$Properties;
}

/**
 * Properties of a PB_ArenaUserData.
 * @deprecated Use PB_ArenaUserData.$Properties instead.
 */
export interface IPB_ArenaUserData extends PB_ArenaUserData.$Properties {
}

/** Represents a PB_ArenaUserData. */
export class PB_ArenaUserData {

    /**
     * Constructs a new PB_ArenaUserData.
     * @param [properties] Properties to set
     */
    constructor(properties?: PB_ArenaUserData.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** PB_ArenaUserData uid. */
    uid?: (number|null);

    /** PB_ArenaUserData name. */
    name?: (string|null);

    /** PB_ArenaUserData user_name. */
    user_name?: (string|null);

    /** PB_ArenaUserData score. */
    score?: (number|null);

    /** PB_ArenaUserData power. */
    power?: (number|null);

    /** PB_ArenaUserData role_snapshot. */
    role_snapshot?: (PB_RoleData.$Properties|null);

    /** PB_ArenaUserData daily_challenge_count. */
    daily_challenge_count?: (number|null);

    /** PB_ArenaUserData daily_refresh_count. */
    daily_refresh_count?: (number|null);

    /** PB_ArenaUserData last_day_id. */
    last_day_id?: (number|null);

    /** PB_ArenaUserData max_daily_challenge. */
    max_daily_challenge?: (number|null);

    /** PB_ArenaUserData max_daily_free_refresh. */
    max_daily_free_refresh?: (number|null);

    /** PB_ArenaUserData opponent_uids. */
    opponent_uids: number[];

    /** PB_ArenaUserData last_match_time. */
    last_match_time?: (number|null);

    /** PB_ArenaUserData battle_logs. */
    battle_logs: PB_ArenaBattleLog.$Properties[];

    /** PB_ArenaUserData is_registered. */
    is_registered?: (boolean|null);

    /**
     * Creates a new PB_ArenaUserData instance using the specified properties.
     * @param [properties] Properties to set
     * @returns PB_ArenaUserData instance
     */
    static create(properties: PB_ArenaUserData.$Shape): PB_ArenaUserData & PB_ArenaUserData.$Shape;
    static create(properties?: PB_ArenaUserData.$Properties): PB_ArenaUserData;

    /**
     * Encodes the specified PB_ArenaUserData message. Does not implicitly {@link PB_ArenaUserData.verify|verify} messages.
     * @param message PB_ArenaUserData message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: PB_ArenaUserData.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a PB_ArenaUserData message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {PB_ArenaUserData & PB_ArenaUserData.$Shape} PB_ArenaUserData
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): PB_ArenaUserData & PB_ArenaUserData.$Shape;
}

export namespace PB_ArenaUserData {

    /** Properties of a PB_ArenaUserData. */
    interface $Properties {

        /** PB_ArenaUserData uid */
        uid?: (number|null);

        /** PB_ArenaUserData name */
        name?: (string|null);

        /** PB_ArenaUserData user_name */
        user_name?: (string|null);

        /** PB_ArenaUserData score */
        score?: (number|null);

        /** PB_ArenaUserData power */
        power?: (number|null);

        /** PB_ArenaUserData role_snapshot */
        role_snapshot?: (PB_RoleData.$Properties|null);

        /** PB_ArenaUserData daily_challenge_count */
        daily_challenge_count?: (number|null);

        /** PB_ArenaUserData daily_refresh_count */
        daily_refresh_count?: (number|null);

        /** PB_ArenaUserData last_day_id */
        last_day_id?: (number|null);

        /** PB_ArenaUserData max_daily_challenge */
        max_daily_challenge?: (number|null);

        /** PB_ArenaUserData max_daily_free_refresh */
        max_daily_free_refresh?: (number|null);

        /** PB_ArenaUserData opponent_uids */
        opponent_uids?: (number[]|null);

        /** PB_ArenaUserData last_match_time */
        last_match_time?: (number|null);

        /** PB_ArenaUserData battle_logs */
        battle_logs?: (PB_ArenaBattleLog.$Properties[]|null);

        /** PB_ArenaUserData is_registered */
        is_registered?: (boolean|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a PB_ArenaUserData. */
    type $Shape = PB_ArenaUserData.$Properties;
}

/** PE_MAP_TILE_TYPE enum. */
export enum PE_MAP_TILE_TYPE {

    /** MAP_TILE_BLOCK value */
    MAP_TILE_BLOCK = 0,

    /** MAP_TILE_WALK value */
    MAP_TILE_WALK = 1,

    /** MAP_TILE_SAFE value */
    MAP_TILE_SAFE = 2,

    /** MAP_TILE_NPC value */
    MAP_TILE_NPC = 3,

    /** MAP_TILE_WATER value */
    MAP_TILE_WATER = 4
}

/** PE_SCENE_TYPE enum. */
export enum PE_SCENE_TYPE {

    /** SCENE_TYPE_LOCAL value */
    SCENE_TYPE_LOCAL = 0,

    /** SCENE_TYPE_CROSS value */
    SCENE_TYPE_CROSS = 1
}

/**
 * Properties of a PB_MmoRoleInit.
 * @deprecated Use PB_MmoRoleInit.$Properties instead.
 */
export interface IPB_MmoRoleInit extends PB_MmoRoleInit.$Properties {
}

/** Represents a PB_MmoRoleInit. */
export class PB_MmoRoleInit {

    /**
     * Constructs a new PB_MmoRoleInit.
     * @param [properties] Properties to set
     */
    constructor(properties?: PB_MmoRoleInit.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** PB_MmoRoleInit role_uid. */
    role_uid?: (number|null);

    /** PB_MmoRoleInit role_name. */
    role_name?: (string|null);

    /** PB_MmoRoleInit place. */
    place?: (PB_ScenePos.$Properties|null);

    /** PB_MmoRoleInit hero. */
    hero?: (PB_HeroData.$Properties|null);

    /**
     * Creates a new PB_MmoRoleInit instance using the specified properties.
     * @param [properties] Properties to set
     * @returns PB_MmoRoleInit instance
     */
    static create(properties: PB_MmoRoleInit.$Shape): PB_MmoRoleInit & PB_MmoRoleInit.$Shape;
    static create(properties?: PB_MmoRoleInit.$Properties): PB_MmoRoleInit;

    /**
     * Encodes the specified PB_MmoRoleInit message. Does not implicitly {@link PB_MmoRoleInit.verify|verify} messages.
     * @param message PB_MmoRoleInit message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: PB_MmoRoleInit.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a PB_MmoRoleInit message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {PB_MmoRoleInit & PB_MmoRoleInit.$Shape} PB_MmoRoleInit
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): PB_MmoRoleInit & PB_MmoRoleInit.$Shape;
}

export namespace PB_MmoRoleInit {

    /** Properties of a PB_MmoRoleInit. */
    interface $Properties {

        /** PB_MmoRoleInit role_uid */
        role_uid?: (number|null);

        /** PB_MmoRoleInit role_name */
        role_name?: (string|null);

        /** PB_MmoRoleInit place */
        place?: (PB_ScenePos.$Properties|null);

        /** PB_MmoRoleInit hero */
        hero?: (PB_HeroData.$Properties|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a PB_MmoRoleInit. */
    type $Shape = PB_MmoRoleInit.$Properties;
}

/**
 * Properties of a PB_MmoRoleState.
 * @deprecated Use PB_MmoRoleState.$Properties instead.
 */
export interface IPB_MmoRoleState extends PB_MmoRoleState.$Properties {
}

/** Represents a PB_MmoRoleState. */
export class PB_MmoRoleState {

    /**
     * Constructs a new PB_MmoRoleState.
     * @param [properties] Properties to set
     */
    constructor(properties?: PB_MmoRoleState.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** PB_MmoRoleState role_uid. */
    role_uid?: (number|null);

    /** PB_MmoRoleState obj_id. */
    obj_id?: (number|null);

    /** PB_MmoRoleState scene_id. */
    scene_id?: (number|null);

    /** PB_MmoRoleState role_name. */
    role_name?: (string|null);

    /** PB_MmoRoleState hero_id. */
    hero_id?: (number|null);

    /** PB_MmoRoleState level. */
    level?: (number|null);

    /** PB_MmoRoleState hp. */
    hp?: (number|null);

    /** PB_MmoRoleState max_hp. */
    max_hp?: (number|null);

    /** PB_MmoRoleState dead. */
    dead?: (boolean|null);

    /**
     * Creates a new PB_MmoRoleState instance using the specified properties.
     * @param [properties] Properties to set
     * @returns PB_MmoRoleState instance
     */
    static create(properties: PB_MmoRoleState.$Shape): PB_MmoRoleState & PB_MmoRoleState.$Shape;
    static create(properties?: PB_MmoRoleState.$Properties): PB_MmoRoleState;

    /**
     * Encodes the specified PB_MmoRoleState message. Does not implicitly {@link PB_MmoRoleState.verify|verify} messages.
     * @param message PB_MmoRoleState message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: PB_MmoRoleState.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a PB_MmoRoleState message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {PB_MmoRoleState & PB_MmoRoleState.$Shape} PB_MmoRoleState
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): PB_MmoRoleState & PB_MmoRoleState.$Shape;
}

export namespace PB_MmoRoleState {

    /** Properties of a PB_MmoRoleState. */
    interface $Properties {

        /** PB_MmoRoleState role_uid */
        role_uid?: (number|null);

        /** PB_MmoRoleState obj_id */
        obj_id?: (number|null);

        /** PB_MmoRoleState scene_id */
        scene_id?: (number|null);

        /** PB_MmoRoleState role_name */
        role_name?: (string|null);

        /** PB_MmoRoleState hero_id */
        hero_id?: (number|null);

        /** PB_MmoRoleState level */
        level?: (number|null);

        /** PB_MmoRoleState hp */
        hp?: (number|null);

        /** PB_MmoRoleState max_hp */
        max_hp?: (number|null);

        /** PB_MmoRoleState dead */
        dead?: (boolean|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a PB_MmoRoleState. */
    type $Shape = PB_MmoRoleState.$Properties;
}

/**
 * Properties of a PB_MmoEvent.
 * @deprecated Use PB_MmoEvent.$Properties instead.
 */
export interface IPB_MmoEvent extends PB_MmoEvent.$Properties {
}

/** Represents a PB_MmoEvent. */
export class PB_MmoEvent {

    /**
     * Constructs a new PB_MmoEvent.
     * @param [properties] Properties to set
     */
    constructor(properties?: PB_MmoEvent.$Properties);

    /** Unknown fields preserved while decoding when enabled */
    $unknowns?: Uint8Array[];

    /** PB_MmoEvent type. */
    type?: (number|null);

    /** PB_MmoEvent state. */
    state?: (PB_MmoRoleState.$Properties|null);

    /** PB_MmoEvent target_uid. */
    target_uid?: (number|null);

    /** PB_MmoEvent pos. */
    pos?: (PB_Vector3.$Properties|null);

    /** PB_MmoEvent value. */
    value?: (number|null);

    /** PB_MmoEvent viewers. */
    viewers: number[];

    /**
     * Creates a new PB_MmoEvent instance using the specified properties.
     * @param [properties] Properties to set
     * @returns PB_MmoEvent instance
     */
    static create(properties: PB_MmoEvent.$Shape): PB_MmoEvent & PB_MmoEvent.$Shape;
    static create(properties?: PB_MmoEvent.$Properties): PB_MmoEvent;

    /**
     * Encodes the specified PB_MmoEvent message. Does not implicitly {@link PB_MmoEvent.verify|verify} messages.
     * @param message PB_MmoEvent message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    static encode(message: PB_MmoEvent.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a PB_MmoEvent message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns {PB_MmoEvent & PB_MmoEvent.$Shape} PB_MmoEvent
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): PB_MmoEvent & PB_MmoEvent.$Shape;
}

export namespace PB_MmoEvent {

    /** Properties of a PB_MmoEvent. */
    interface $Properties {

        /** PB_MmoEvent type */
        type?: (number|null);

        /** PB_MmoEvent state */
        state?: (PB_MmoRoleState.$Properties|null);

        /** PB_MmoEvent target_uid */
        target_uid?: (number|null);

        /** PB_MmoEvent pos */
        pos?: (PB_Vector3.$Properties|null);

        /** PB_MmoEvent value */
        value?: (number|null);

        /** PB_MmoEvent viewers */
        viewers?: (number[]|null);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];
    }

    /** Shape of a PB_MmoEvent. */
    type $Shape = PB_MmoEvent.$Properties;
}
