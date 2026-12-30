import { createRequire } from "node:module";
import { existsSync, readFileSync } from "node:fs";
import { createServer } from "node:http";
import { networkInterfaces } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
// \0rolldown/runtime.js
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __esmMin = (fn, res, err) => () => {
	if (err) throw err[0];
	try {
		return fn && (res = fn(fn = 0)), res;
	} catch (e) {
		throw err = [e], e;
	}
};
var __commonJSMin = (cb, mod) => () => (mod || (cb((mod = { exports: {} }).exports, mod, mod.exports), cb = null), mod.exports);
var __exportAll = (all, flags) => {
	let target = Object.setPrototypeOf({}, null);
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!(flags & 1)) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return flags & 2 ? target : Object.preventExtensions(target);
};
var __copyProps = (to, from, except, desc) => {
	if (from && typeof from === "object" || typeof from === "function") {
		for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) {
			desc = __getOwnPropDesc(from, key);
			__defProp(to, key, {
				get: desc && desc.get && !desc.configurable ? desc.get : () => from[key],
				enumerable: !desc || desc.enumerable
			});
		}
	}
	return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default") ? __defProp(target, "default", {
	value: mod,
	enumerable: true
}) : target, mod));
var __toCommonJS = (mod) => __hasOwnProp.call(mod, "module.exports") ? mod["module.exports"] : __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var __requireESM = /* @__PURE__ */ (() => {
	var cache = /* @__PURE__ */ new WeakMap();
	return (mod) => {
		var value = cache.get(mod);
		if (value) return value;
		value = __toCommonJS(mod);
		cache.set(mod, value);
		return value;
	};
})();
var __require = /* #__PURE__ */ (() => createRequire(import.meta.url))();
// node_modules/ws/lib/constants.js
var require_constants = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BINARY_TYPES = [
		"nodebuffer",
		"arraybuffer",
		"fragments"
	];
	var hasBlob = typeof Blob !== "undefined";
	if (hasBlob) BINARY_TYPES.push("blob");
	module.exports = {
		BINARY_TYPES,
		CLOSE_TIMEOUT: 3e4,
		EMPTY_BUFFER: Buffer.alloc(0),
		GUID: "258EAFA5-E914-47DA-95CA-C5AB0DC85B11",
		hasBlob,
		kForOnEventAttribute: Symbol("kIsForOnEventAttribute"),
		kListener: Symbol("kListener"),
		kStatusCode: Symbol("status-code"),
		kWebSocket: Symbol("websocket"),
		NOOP: () => {}
	};
}));
// __vite-optional-peer-dep:bufferutil:ws
var __vite_optional_peer_dep_bufferutil_ws_exports = /* @__PURE__ */ __exportAll({ default: () => __vite_optional_peer_dep_bufferutil_ws_default });
var __vite_optional_peer_dep_bufferutil_ws_default;
var init___vite_optional_peer_dep_bufferutil_ws = __esmMin((() => {
	__vite_optional_peer_dep_bufferutil_ws_default = {};
	throw new Error(`Could not resolve "bufferutil" imported by "ws". Is it installed?`);
}));
// node_modules/ws/lib/buffer-util.js
var require_buffer_util = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var { websocketMask, websocketUnmask } = __require("http");
	var { types: { isAnyArrayBuffer } } = __require("util");
	var { EMPTY_BUFFER } = require_constants();
	var FastBuffer = Buffer[Symbol.species];
	/**
	* Merges an array of buffers into a new buffer.
	*
	* @param {Buffer[]} list The array of buffers to concat
	* @param {Number} totalLength The total length of buffers in the list
	* @return {Buffer} The resulting buffer
	* @public
	*/
	function concat(list, totalLength) {
		if (list.length === 0) return EMPTY_BUFFER;
		if (list.length === 1) return list[0];
		const target = Buffer.allocUnsafe(totalLength);
		let offset = 0;
		for (let i = 0; i < list.length; i++) {
			const buf = list[i];
			target.set(buf, offset);
			offset += buf.length;
		}
		if (offset < totalLength) return new FastBuffer(target.buffer, target.byteOffset, offset);
		return target;
	}
	/**
	* Merges an array of buffers into a new unpooled buffer.
	*
	* @param {Buffer[]} list The array of buffers to concat
	* @param {Number} totalLength The total length of buffers in the list
	* @return {Buffer} The resulting buffer
	* @public
	*/
	function concatSlow(list, totalLength) {
		if (list.length === 0) return EMPTY_BUFFER;
		if (list.length === 1) {
			const buf = list[0];
			if (buf.length === buf.buffer.byteLength) return buf;
			const target = Buffer.allocUnsafeSlow(buf.length);
			target.set(buf);
			return target;
		}
		const target = Buffer.allocUnsafeSlow(totalLength);
		let offset = 0;
		for (let i = 0; i < list.length; i++) {
			const buf = list[i];
			target.set(buf, offset);
			offset += buf.length;
		}
		if (offset < totalLength) return new FastBuffer(target.buffer, target.byteOffset, offset);
		return target;
	}
	/**
	* Masks a buffer using the given mask.
	*
	* @param {Buffer} source The buffer to mask
	* @param {Buffer} mask The mask to use
	* @param {Buffer} output The buffer where to store the result
	* @param {Number} offset The offset at which to start writing
	* @param {Number} length The number of bytes to mask.
	* @public
	*/
	function _mask(source, mask, output, offset, length) {
		for (let i = 0; i < length; i++) output[offset + i] = source[i] ^ mask[i & 3];
	}
	/**
	* Unmasks a buffer using the given mask.
	*
	* @param {Buffer} buffer The buffer to unmask
	* @param {Buffer} mask The mask to use
	* @public
	*/
	function _unmask(buffer, mask) {
		for (let i = 0; i < buffer.length; i++) buffer[i] ^= mask[i & 3];
	}
	/**
	* Converts a buffer to an `ArrayBuffer`.
	*
	* @param {Buffer} buf The buffer to convert
	* @return {ArrayBuffer} Converted buffer
	* @public
	*/
	function toArrayBuffer(buf) {
		if (buf.length === buf.buffer.byteLength) return buf.buffer;
		return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.length);
	}
	/**
	* Converts `data` to a `Buffer`.
	*
	* @param {*} data The data to convert
	* @return {Buffer} The buffer
	* @throws {TypeError}
	* @public
	*/
	function toBuffer(data) {
		toBuffer.readOnly = true;
		if (Buffer.isBuffer(data)) return data;
		let buf;
		if (isAnyArrayBuffer(data)) buf = new FastBuffer(data);
		else if (ArrayBuffer.isView(data)) buf = new FastBuffer(data.buffer, data.byteOffset, data.byteLength);
		else {
			buf = Buffer.from(data);
			toBuffer.readOnly = false;
		}
		return buf;
	}
	module.exports = {
		concat,
		concatSlow,
		mask: _mask,
		toArrayBuffer,
		toBuffer,
		unmask: _unmask
	};
	/* istanbul ignore else */
	if (websocketMask) {
		module.exports.mask = function(source, mask, output, offset, length) {
			if (length < 24) _mask(source, mask, output, offset, length);
			else websocketMask(source, mask, output, offset, length);
		};
		module.exports.unmask = function(buffer, mask) {
			if (buffer.length < 24) _unmask(buffer, mask);
			else websocketUnmask(buffer, mask);
		};
	} else if (!process.env.WS_NO_BUFFER_UTIL) try {
		const bufferUtil = (init___vite_optional_peer_dep_bufferutil_ws(), __requireESM(__vite_optional_peer_dep_bufferutil_ws_exports));
		module.exports.mask = function(source, mask, output, offset, length) {
			if (length < 48) _mask(source, mask, output, offset, length);
			else bufferUtil.mask(source, mask, output, offset, length);
		};
		module.exports.unmask = function(buffer, mask) {
			if (buffer.length < 32) _unmask(buffer, mask);
			else bufferUtil.unmask(buffer, mask);
		};
	} catch (e) {}
}));
// node_modules/ws/lib/limiter.js
var require_limiter = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var kDone = Symbol("kDone");
	var kRun = Symbol("kRun");
	/**
	* A very simple job queue with adjustable concurrency. Adapted from
	* https://github.com/STRML/async-limiter
	*/
	var Limiter = class {
		/**
		* Creates a new `Limiter`.
		*
		* @param {Number} [concurrency=Infinity] The maximum number of jobs allowed
		*     to run concurrently
		*/
		constructor(concurrency) {
			this[kDone] = () => {
				this.pending--;
				this[kRun]();
			};
			this.concurrency = concurrency || 1e400;
			this.jobs = [];
			this.pending = 0;
		}
		/**
		* Adds a job to the queue.
		*
		* @param {Function} job The job to run
		* @public
		*/
		add(job) {
			this.jobs.push(job);
			this[kRun]();
		}
		/**
		* Removes a job from the queue and runs it if possible.
		*
		* @private
		*/
		[kRun]() {
			if (this.pending === this.concurrency) return;
			if (this.jobs.length) {
				const job = this.jobs.shift();
				this.pending++;
				job(this[kDone]);
			}
		}
	};
	module.exports = Limiter;
}));
// node_modules/ws/lib/permessage-deflate.js
var require_permessage_deflate = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var zlib = __require("zlib");
	var bufferUtil = require_buffer_util();
	var Limiter = require_limiter();
	var { kStatusCode, NOOP } = require_constants();
	var FastBuffer = Buffer[Symbol.species];
	var TRAILER = Buffer.from([
		0,
		0,
		255,
		255
	]);
	var kPerMessageDeflate = Symbol("permessage-deflate");
	var kTotalLength = Symbol("total-length");
	var kCallback = Symbol("callback");
	var kBuffers = Symbol("buffers");
	var windowBitsRegex = /^(?:[89]|1[0-5])$/;
	var zlibLimiter;
	/**
	* permessage-deflate implementation.
	*/
	var PerMessageDeflate = class {
		/**
		* Creates a PerMessageDeflate instance.
		*
		* @param {Object} [options] Configuration options
		* @param {(Boolean|Number)} [options.clientMaxWindowBits] Advertise support
		*     for, or request, a custom client window size
		* @param {Boolean} [options.clientNoContextTakeover=false] Advertise/
		*     acknowledge disabling of client context takeover
		* @param {Number} [options.concurrencyLimit=10] The number of concurrent
		*     calls to zlib
		* @param {Boolean} [options.isServer=false] Create the instance in either
		*     server or client mode
		* @param {Number} [options.maxPayload=0] The maximum allowed message length
		* @param {(Boolean|Number)} [options.serverMaxWindowBits] Request/confirm the
		*     use of a custom server window size
		* @param {Boolean} [options.serverNoContextTakeover=false] Request/accept
		*     disabling of server context takeover
		* @param {Number} [options.threshold=1024] Size (in bytes) below which
		*     messages should not be compressed if context takeover is disabled
		* @param {Object} [options.zlibDeflateOptions] Options to pass to zlib on
		*     deflate
		* @param {Object} [options.zlibInflateOptions] Options to pass to zlib on
		*     inflate
		*/
		constructor(options) {
			this._options = options || {};
			this._threshold = this._options.threshold !== void 0 ? this._options.threshold : 1024;
			this._maxPayload = this._options.maxPayload | 0;
			this._isServer = !!this._options.isServer;
			this._deflate = null;
			this._inflate = null;
			this.params = null;
			if (!zlibLimiter) zlibLimiter = new Limiter(this._options.concurrencyLimit !== void 0 ? this._options.concurrencyLimit : 10);
		}
		/**
		* @type {String}
		*/
		static get extensionName() {
			return "permessage-deflate";
		}
		/**
		* Create an extension negotiation offer.
		*
		* @return {Object} Extension parameters
		* @public
		*/
		offer() {
			const params = {};
			if (this._options.serverNoContextTakeover) params.server_no_context_takeover = true;
			if (this._options.clientNoContextTakeover) params.client_no_context_takeover = true;
			if (this._options.serverMaxWindowBits) params.server_max_window_bits = this._options.serverMaxWindowBits;
			if (this._options.clientMaxWindowBits) params.client_max_window_bits = this._options.clientMaxWindowBits;
			else if (this._options.clientMaxWindowBits == null) params.client_max_window_bits = true;
			return params;
		}
		/**
		* Accept an extension negotiation offer/response.
		*
		* @param {Array} configurations The extension negotiation offers/response
		* @return {Object} Accepted configuration
		* @public
		*/
		accept(configurations) {
			configurations = this.normalizeParams(configurations);
			this.params = this._isServer ? this.acceptAsServer(configurations) : this.acceptAsClient(configurations);
			return this.params;
		}
		/**
		* Releases all resources used by the extension.
		*
		* @public
		*/
		cleanup() {
			if (this._inflate) {
				this._inflate.close();
				this._inflate = null;
			}
			if (this._deflate) {
				const callback = this._deflate[kCallback];
				this._deflate.close();
				this._deflate = null;
				if (callback) callback(/* @__PURE__ */ new Error("The deflate stream was closed while data was being processed"));
			}
		}
		/**
		*  Accept an extension negotiation offer.
		*
		* @param {Array} offers The extension negotiation offers
		* @return {Object} Accepted configuration
		* @private
		*/
		acceptAsServer(offers) {
			const opts = this._options;
			const accepted = offers.find((params) => {
				if (opts.serverNoContextTakeover === false && params.server_no_context_takeover || params.server_max_window_bits && (opts.serverMaxWindowBits === false || typeof opts.serverMaxWindowBits === "number" && opts.serverMaxWindowBits > params.server_max_window_bits) || typeof opts.clientMaxWindowBits === "number" && (typeof params.client_max_window_bits === "number" ? opts.clientMaxWindowBits > params.client_max_window_bits : !params.client_max_window_bits)) return false;
				return true;
			});
			if (!accepted) throw new Error("None of the extension offers can be accepted");
			if (opts.serverNoContextTakeover) accepted.server_no_context_takeover = true;
			if (opts.clientNoContextTakeover) accepted.client_no_context_takeover = true;
			if (typeof opts.serverMaxWindowBits === "number") accepted.server_max_window_bits = opts.serverMaxWindowBits;
			if (typeof opts.clientMaxWindowBits === "number") accepted.client_max_window_bits = opts.clientMaxWindowBits;
			else if (accepted.client_max_window_bits === true || opts.clientMaxWindowBits === false) delete accepted.client_max_window_bits;
			return accepted;
		}
		/**
		* Accept the extension negotiation response.
		*
		* @param {Array} response The extension negotiation response
		* @return {Object} Accepted configuration
		* @private
		*/
		acceptAsClient(response) {
			if (response.length > 1) throw new Error("Multiple extension negotiation responses");
			const params = response[0];
			if (!params.client_no_context_takeover) {
				if (this._options.clientNoContextTakeover) params.client_no_context_takeover = true;
			} else if (this._options.clientNoContextTakeover === false) throw new Error("Unexpected parameter \"client_no_context_takeover\"");
			if (this._options.serverNoContextTakeover && !params.server_no_context_takeover) throw new Error("Missing parameter \"server_no_context_takeover\"");
			if (!params.client_max_window_bits) {
				if (typeof this._options.clientMaxWindowBits === "number") params.client_max_window_bits = this._options.clientMaxWindowBits;
			} else if (this._options.clientMaxWindowBits === false || typeof this._options.clientMaxWindowBits === "number" && params.client_max_window_bits > this._options.clientMaxWindowBits) throw new Error("Unexpected or invalid parameter \"client_max_window_bits\"");
			if (typeof this._options.serverMaxWindowBits === "number" && (!params.server_max_window_bits || params.server_max_window_bits > this._options.serverMaxWindowBits)) throw new Error("Missing or invalid parameter \"server_max_window_bits\"");
			return params;
		}
		/**
		* Normalize parameters.
		*
		* @param {Array} configurations The extension negotiation offers/response
		* @return {Array} The offers/response with normalized parameters
		* @private
		*/
		normalizeParams(configurations) {
			configurations.forEach((params) => {
				Object.keys(params).forEach((key) => {
					let value = params[key];
					if (value.length > 1) throw new Error(`Parameter "${key}" must have only a single value`);
					value = value[0];
					if (key === "client_max_window_bits") {
						if (value !== true) {
							if (!windowBitsRegex.test(value)) throw new TypeError(`Invalid value for parameter "${key}": ${value}`);
							value = +value;
						} else if (!this._isServer) throw new TypeError(`Invalid value for parameter "${key}": ${value}`);
					} else if (key === "server_max_window_bits") {
						if (!windowBitsRegex.test(value)) throw new TypeError(`Invalid value for parameter "${key}": ${value}`);
						value = +value;
					} else if (key === "client_no_context_takeover" || key === "server_no_context_takeover") {
						if (value !== true) throw new TypeError(`Invalid value for parameter "${key}": ${value}`);
					} else throw new Error(`Unknown parameter "${key}"`);
					params[key] = value;
				});
			});
			return configurations;
		}
		/**
		* Decompress data. Concurrency limited.
		*
		* @param {Buffer} data Compressed data
		* @param {Boolean} fin Specifies whether or not this is the last fragment
		* @param {Function} callback Callback
		* @public
		*/
		decompress(data, fin, callback) {
			zlibLimiter.add((done) => {
				this._decompress(data, fin, (err, result) => {
					done();
					callback(err, result);
				});
			});
		}
		/**
		* Compress data. Concurrency limited.
		*
		* @param {(Buffer|String)} data Data to compress
		* @param {Boolean} fin Specifies whether or not this is the last fragment
		* @param {Function} callback Callback
		* @public
		*/
		compress(data, fin, callback) {
			zlibLimiter.add((done) => {
				this._compress(data, fin, (err, result) => {
					done();
					callback(err, result);
				});
			});
		}
		/**
		* Decompress data.
		*
		* @param {Buffer} data Compressed data
		* @param {Boolean} fin Specifies whether or not this is the last fragment
		* @param {Function} callback Callback
		* @private
		*/
		_decompress(data, fin, callback) {
			const endpoint = this._isServer ? "client" : "server";
			if (!this._inflate) {
				const key = `${endpoint}_max_window_bits`;
				const windowBits = typeof this.params[key] !== "number" ? zlib.Z_DEFAULT_WINDOWBITS : this.params[key];
				this._inflate = zlib.createInflateRaw({
					...this._options.zlibInflateOptions,
					windowBits
				});
				this._inflate[kPerMessageDeflate] = this;
				this._inflate[kTotalLength] = 0;
				this._inflate[kBuffers] = [];
				this._inflate.on("error", inflateOnError);
				this._inflate.on("data", inflateOnData);
			}
			this._inflate[kCallback] = callback;
			this._inflate.write(data);
			if (fin) this._inflate.write(TRAILER);
			this._inflate.flush(() => {
				if (!this._inflate) return;
				const data = (fin ? bufferUtil.concat : bufferUtil.concatSlow)(this._inflate[kBuffers], this._inflate[kTotalLength]);
				if (this._inflate._readableState.endEmitted) {
					this._inflate.close();
					this._inflate = null;
				} else {
					this._inflate[kTotalLength] = 0;
					this._inflate[kBuffers] = [];
					if (fin && this.params[`${endpoint}_no_context_takeover`]) this._inflate.reset();
				}
				callback(null, data);
			});
		}
		/**
		* Compress data.
		*
		* @param {(Buffer|String)} data Data to compress
		* @param {Boolean} fin Specifies whether or not this is the last fragment
		* @param {Function} callback Callback
		* @private
		*/
		_compress(data, fin, callback) {
			const endpoint = this._isServer ? "server" : "client";
			if (!this._deflate) {
				const key = `${endpoint}_max_window_bits`;
				const windowBits = typeof this.params[key] !== "number" ? zlib.Z_DEFAULT_WINDOWBITS : this.params[key];
				this._deflate = zlib.createDeflateRaw({
					...this._options.zlibDeflateOptions,
					windowBits
				});
				this._deflate[kTotalLength] = 0;
				this._deflate[kBuffers] = [];
				this._deflate.on("data", deflateOnData);
			}
			this._deflate[kCallback] = callback;
			this._deflate.write(data);
			this._deflate.flush(zlib.Z_SYNC_FLUSH, () => {
				if (!this._deflate) return;
				let data = bufferUtil.concat(this._deflate[kBuffers], this._deflate[kTotalLength]);
				if (fin) data = new FastBuffer(data.buffer, data.byteOffset, data.length - 4);
				this._deflate[kCallback] = null;
				this._deflate[kTotalLength] = 0;
				this._deflate[kBuffers] = [];
				if (fin && this.params[`${endpoint}_no_context_takeover`]) this._deflate.reset();
				callback(null, data);
			});
		}
	};
	module.exports = PerMessageDeflate;
	/**
	* The listener of the `zlib.DeflateRaw` stream `'data'` event.
	*
	* @param {Buffer} chunk A chunk of data
	* @private
	*/
	function deflateOnData(chunk) {
		this[kBuffers].push(chunk);
		this[kTotalLength] += chunk.length;
	}
	/**
	* The listener of the `zlib.InflateRaw` stream `'data'` event.
	*
	* @param {Buffer} chunk A chunk of data
	* @private
	*/
	function inflateOnData(chunk) {
		this[kTotalLength] += chunk.length;
		if (this[kPerMessageDeflate]._maxPayload < 1 || this[kTotalLength] <= this[kPerMessageDeflate]._maxPayload) {
			this[kBuffers].push(chunk);
			return;
		}
		this.removeListener("data", inflateOnData);
		this.removeListener("error", inflateOnError);
		this.on("error", NOOP);
		this.close();
		this[kPerMessageDeflate]._inflate = null;
		const err = /* @__PURE__ */ new RangeError("Max payload size exceeded");
		err.code = "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH";
		err[kStatusCode] = 1009;
		this[kCallback](err);
	}
	/**
	* The listener of the `zlib.InflateRaw` stream `'error'` event.
	*
	* @param {Error} err The emitted error
	* @private
	*/
	function inflateOnError(err) {
		this[kPerMessageDeflate]._inflate = null;
		err[kStatusCode] = 1007;
		this[kCallback](err);
	}
}));
// __vite-optional-peer-dep:utf-8-validate:ws
var __vite_optional_peer_dep_utf_8_validate_ws_exports = /* @__PURE__ */ __exportAll({ default: () => __vite_optional_peer_dep_utf_8_validate_ws_default });
var __vite_optional_peer_dep_utf_8_validate_ws_default;
var init___vite_optional_peer_dep_utf_8_validate_ws = __esmMin((() => {
	__vite_optional_peer_dep_utf_8_validate_ws_default = {};
	throw new Error(`Could not resolve "utf-8-validate" imported by "ws". Is it installed?`);
}));
// node_modules/ws/lib/validation.js
var require_validation = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var { isUtf8 } = __require("buffer");
	var { hasBlob } = require_constants();
	/**
	* Checks if a status code is allowed in a close frame.
	*
	* @param {Number} code The status code
	* @return {Boolean} `true` if the status code is valid, else `false`
	* @public
	*/
	function isValidStatusCode(code) {
		return code >= 1e3 && code <= 1014 && code !== 1004 && code !== 1005 && code !== 1006 || code >= 3e3 && code <= 4999;
	}
	/**
	* Checks if a given buffer contains only correct UTF-8.
	* Ported from https://www.cl.cam.ac.uk/%7Emgk25/ucs/utf8_check.c by
	* Markus Kuhn.
	*
	* @param {Buffer} buf The buffer to check
	* @return {Boolean} `true` if `buf` contains only correct UTF-8, else `false`
	* @public
	*/
	function _isValidUTF8(buf) {
		const len = buf.length;
		let i = 0;
		while (i < len) if ((buf[i] & 128) === 0) i++;
		else if ((buf[i] & 224) === 192) {
			if (i + 1 === len || (buf[i + 1] & 192) !== 128 || (buf[i] & 254) === 192) return false;
			i += 2;
		} else if ((buf[i] & 240) === 224) {
			if (i + 2 >= len || (buf[i + 1] & 192) !== 128 || (buf[i + 2] & 192) !== 128 || buf[i] === 224 && (buf[i + 1] & 224) === 128 || buf[i] === 237 && (buf[i + 1] & 224) === 160) return false;
			i += 3;
		} else if ((buf[i] & 248) === 240) {
			if (i + 3 >= len || (buf[i + 1] & 192) !== 128 || (buf[i + 2] & 192) !== 128 || (buf[i + 3] & 192) !== 128 || buf[i] === 240 && (buf[i + 1] & 240) === 128 || buf[i] === 244 && buf[i + 1] > 143 || buf[i] > 244) return false;
			i += 4;
		} else return false;
		return true;
	}
	/**
	* Determines whether a value is a `Blob`.
	*
	* @param {*} value The value to be tested
	* @return {Boolean} `true` if `value` is a `Blob`, else `false`
	* @private
	*/
	function isBlob(value) {
		return hasBlob && typeof value === "object" && typeof value.arrayBuffer === "function" && typeof value.type === "string" && typeof value.stream === "function" && (value[Symbol.toStringTag] === "Blob" || value[Symbol.toStringTag] === "File");
	}
	module.exports = {
		isBlob,
		isValidStatusCode,
		isValidUTF8: _isValidUTF8,
		tokenChars: [
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			1,
			0,
			1,
			1,
			1,
			1,
			1,
			0,
			0,
			1,
			1,
			0,
			1,
			1,
			0,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			0,
			0,
			0,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			0,
			1,
			0,
			1,
			0
		]
	};
	/* istanbul ignore else */
	if (isUtf8) module.exports.isValidUTF8 = function(buf) {
		return buf.length < 24 ? _isValidUTF8(buf) : isUtf8(buf);
	};
	else if (!process.env.WS_NO_UTF_8_VALIDATE) try {
		const isValidUTF8 = (init___vite_optional_peer_dep_utf_8_validate_ws(), __requireESM(__vite_optional_peer_dep_utf_8_validate_ws_exports));
		module.exports.isValidUTF8 = function(buf) {
			return buf.length < 32 ? _isValidUTF8(buf) : isValidUTF8(buf);
		};
	} catch (e) {}
}));
// node_modules/ws/lib/receiver.js
var require_receiver = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var { Writable } = __require("stream");
	var PerMessageDeflate = require_permessage_deflate();
	var { BINARY_TYPES, EMPTY_BUFFER, kStatusCode, kWebSocket } = require_constants();
	var { concat, toArrayBuffer, unmask } = require_buffer_util();
	var { isValidStatusCode, isValidUTF8 } = require_validation();
	var FastBuffer = Buffer[Symbol.species];
	var GET_INFO = 0;
	var GET_PAYLOAD_LENGTH_16 = 1;
	var GET_PAYLOAD_LENGTH_64 = 2;
	var GET_MASK = 3;
	var GET_DATA = 4;
	var INFLATING = 5;
	var DEFER_EVENT = 6;
	/**
	* HyBi Receiver implementation.
	*
	* @extends Writable
	*/
	var Receiver = class extends Writable {
		/**
		* Creates a Receiver instance.
		*
		* @param {Object} [options] Options object
		* @param {Boolean} [options.allowSynchronousEvents=true] Specifies whether
		*     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
		*     multiple times in the same tick
		* @param {String} [options.binaryType=nodebuffer] The type for binary data
		* @param {Object} [options.extensions] An object containing the negotiated
		*     extensions
		* @param {Boolean} [options.isServer=false] Specifies whether to operate in
		*     client or server mode
		* @param {Number} [options.maxBufferedChunks=0] The maximum number of
		*     buffered data chunks
		* @param {Number} [options.maxFragments=0] The maximum number of message
		*     fragments
		* @param {Number} [options.maxPayload=0] The maximum allowed message length
		* @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
		*     not to skip UTF-8 validation for text and close messages
		*/
		constructor(options = {}) {
			super();
			this._allowSynchronousEvents = options.allowSynchronousEvents !== void 0 ? options.allowSynchronousEvents : true;
			this._binaryType = options.binaryType || BINARY_TYPES[0];
			this._extensions = options.extensions || {};
			this._isServer = !!options.isServer;
			this._maxBufferedChunks = options.maxBufferedChunks | 0;
			this._maxFragments = options.maxFragments | 0;
			this._maxPayload = options.maxPayload | 0;
			this._skipUTF8Validation = !!options.skipUTF8Validation;
			this[kWebSocket] = void 0;
			this._bufferedBytes = 0;
			this._buffers = [];
			this._headIndex = 0;
			this._compressed = false;
			this._payloadLength = 0;
			this._mask = void 0;
			this._fragmented = 0;
			this._masked = false;
			this._fin = false;
			this._opcode = 0;
			this._totalPayloadLength = 0;
			this._messageLength = 0;
			this._numFragments = 0;
			this._fragments = [];
			this._errored = false;
			this._loop = false;
			this._state = GET_INFO;
		}
		/**
		* Implements `Writable.prototype._write()`.
		*
		* @param {Buffer} chunk The chunk of data to write
		* @param {String} encoding The character encoding of `chunk`
		* @param {Function} cb Callback
		* @private
		*/
		_write(chunk, encoding, cb) {
			if (this._errored || this._opcode === 8 && this._state === GET_INFO) {
				cb();
				return;
			}
			if (this._maxBufferedChunks > 0 && this._buffers.length >= this._maxBufferedChunks) {
				cb(this.createError(RangeError, "Too many buffered chunks", false, 1008, "WS_ERR_TOO_MANY_BUFFERED_PARTS"));
				return;
			}
			this._bufferedBytes += chunk.length;
			this._buffers.push(chunk);
			this.startLoop(cb);
		}
		/**
		* Consumes `n` bytes from the buffered data.
		*
		* @param {Number} n The number of bytes to consume
		* @return {Buffer} The consumed bytes
		* @private
		*/
		consume(n) {
			this._bufferedBytes -= n;
			const head = this._buffers[this._headIndex];
			if (n === head.length) {
				this._headIndex++;
				if (!this._fin && !this._compressed && this._state === GET_DATA && head.length !== head.buffer.byteLength) {
					const dst = Buffer.allocUnsafeSlow(n);
					dst.set(head);
					return dst;
				}
				return head;
			}
			if (n < head.length) {
				this._buffers[this._headIndex] = new FastBuffer(head.buffer, head.byteOffset + n, head.length - n);
				if (!this._fin && !this._compressed && this._state === GET_DATA) {
					const dst = Buffer.allocUnsafeSlow(n);
					dst.set(new Uint8Array(head.buffer, head.byteOffset, n));
					return dst;
				}
				return new FastBuffer(head.buffer, head.byteOffset, n);
			}
			let dst;
			if (!this._fin && !this._compressed && this._state === GET_DATA) dst = Buffer.allocUnsafeSlow(n);
			else dst = Buffer.allocUnsafe(n);
			do {
				const buf = this._buffers[this._headIndex];
				const offset = dst.length - n;
				if (n >= buf.length) {
					dst.set(buf, offset);
					this._headIndex++;
				} else {
					dst.set(new Uint8Array(buf.buffer, buf.byteOffset, n), offset);
					this._buffers[this._headIndex] = new FastBuffer(buf.buffer, buf.byteOffset + n, buf.length - n);
				}
				n -= buf.length;
			} while (n > 0);
			return dst;
		}
		/**
		* Flushes already consumed buffers.
		*
		* @private
		*/
		flushConsumedBuffers() {
			if (this._headIndex === 0) return;
			this._buffers.splice(0, this._headIndex);
			this._headIndex = 0;
		}
		/**
		* Starts the parsing loop.
		*
		* @param {Function} cb Callback
		* @private
		*/
		startLoop(cb) {
			this._loop = true;
			do
				switch (this._state) {
					case GET_INFO:
						this.getInfo(cb);
						break;
					case GET_PAYLOAD_LENGTH_16:
						this.getPayloadLength16(cb);
						break;
					case GET_PAYLOAD_LENGTH_64:
						this.getPayloadLength64(cb);
						break;
					case GET_MASK:
						this.getMask();
						break;
					case GET_DATA:
						this.getData(cb);
						break;
					case INFLATING:
					case DEFER_EVENT:
						this.flushConsumedBuffers();
						this._loop = false;
						return;
				}
			while (this._loop);
			this.flushConsumedBuffers();
			if (!this._errored) cb();
		}
		/**
		* Reads the first two bytes of a frame.
		*
		* @param {Function} cb Callback
		* @private
		*/
		getInfo(cb) {
			if (this._bufferedBytes < 2) {
				this._loop = false;
				return;
			}
			let buf = this._buffers[this._headIndex];
			if (buf.length > 2) {
				this._bufferedBytes -= 2;
				this._buffers[this._headIndex] = new FastBuffer(buf.buffer, buf.byteOffset + 2, buf.length - 2);
			} else buf = this.consume(2);
			if ((buf[0] & 48) !== 0) {
				cb(this.createError(RangeError, "RSV2 and RSV3 must be clear", true, 1002, "WS_ERR_UNEXPECTED_RSV_2_3"));
				return;
			}
			const compressed = (buf[0] & 64) === 64;
			if (compressed && !this._extensions[PerMessageDeflate.extensionName]) {
				cb(this.createError(RangeError, "RSV1 must be clear", true, 1002, "WS_ERR_UNEXPECTED_RSV_1"));
				return;
			}
			this._fin = (buf[0] & 128) === 128;
			this._opcode = buf[0] & 15;
			this._payloadLength = buf[1] & 127;
			if (this._opcode === 0) {
				if (compressed) {
					cb(this.createError(RangeError, "RSV1 must be clear", true, 1002, "WS_ERR_UNEXPECTED_RSV_1"));
					return;
				}
				if (!this._fragmented) {
					cb(this.createError(RangeError, "invalid opcode 0", true, 1002, "WS_ERR_INVALID_OPCODE"));
					return;
				}
				this._opcode = this._fragmented;
			} else if (this._opcode === 1 || this._opcode === 2) {
				if (this._fragmented) {
					cb(this.createError(RangeError, `invalid opcode ${this._opcode}`, true, 1002, "WS_ERR_INVALID_OPCODE"));
					return;
				}
				this._compressed = compressed;
			} else if (this._opcode > 7 && this._opcode < 11) {
				if (!this._fin) {
					cb(this.createError(RangeError, "FIN must be set", true, 1002, "WS_ERR_EXPECTED_FIN"));
					return;
				}
				if (compressed) {
					cb(this.createError(RangeError, "RSV1 must be clear", true, 1002, "WS_ERR_UNEXPECTED_RSV_1"));
					return;
				}
				if (this._payloadLength > 125 || this._opcode === 8 && this._payloadLength === 1) {
					cb(this.createError(RangeError, `invalid payload length ${this._payloadLength}`, true, 1002, "WS_ERR_INVALID_CONTROL_PAYLOAD_LENGTH"));
					return;
				}
			} else {
				cb(this.createError(RangeError, `invalid opcode ${this._opcode}`, true, 1002, "WS_ERR_INVALID_OPCODE"));
				return;
			}
			if (!this._fin && !this._fragmented) this._fragmented = this._opcode;
			this._masked = (buf[1] & 128) === 128;
			if (this._isServer) {
				if (!this._masked) {
					cb(this.createError(RangeError, "MASK must be set", true, 1002, "WS_ERR_EXPECTED_MASK"));
					return;
				}
			} else if (this._masked) {
				cb(this.createError(RangeError, "MASK must be clear", true, 1002, "WS_ERR_UNEXPECTED_MASK"));
				return;
			}
			if (this._payloadLength === 126) this._state = GET_PAYLOAD_LENGTH_16;
			else if (this._payloadLength === 127) this._state = GET_PAYLOAD_LENGTH_64;
			else this.haveLength(cb);
		}
		/**
		* Gets extended payload length (7+16).
		*
		* @param {Function} cb Callback
		* @private
		*/
		getPayloadLength16(cb) {
			if (this._bufferedBytes < 2) {
				this._loop = false;
				return;
			}
			this._payloadLength = this.consume(2).readUInt16BE(0);
			this.haveLength(cb);
		}
		/**
		* Gets extended payload length (7+64).
		*
		* @param {Function} cb Callback
		* @private
		*/
		getPayloadLength64(cb) {
			if (this._bufferedBytes < 8) {
				this._loop = false;
				return;
			}
			const buf = this.consume(8);
			const num = buf.readUInt32BE(0);
			if (num > Math.pow(2, 21) - 1) {
				cb(this.createError(RangeError, "Unsupported WebSocket frame: payload length > 2^53 - 1", false, 1009, "WS_ERR_UNSUPPORTED_DATA_PAYLOAD_LENGTH"));
				return;
			}
			this._payloadLength = num * Math.pow(2, 32) + buf.readUInt32BE(4);
			this.haveLength(cb);
		}
		/**
		* Payload length has been read.
		*
		* @param {Function} cb Callback
		* @private
		*/
		haveLength(cb) {
			if (this._payloadLength && this._opcode < 8) {
				this._totalPayloadLength += this._payloadLength;
				if (this._totalPayloadLength > this._maxPayload && this._maxPayload > 0) {
					cb(this.createError(RangeError, "Max payload size exceeded", false, 1009, "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH"));
					return;
				}
			}
			if (this._masked) this._state = GET_MASK;
			else this._state = GET_DATA;
		}
		/**
		* Reads mask bytes.
		*
		* @private
		*/
		getMask() {
			if (this._bufferedBytes < 4) {
				this._loop = false;
				return;
			}
			this._mask = this.consume(4);
			this._state = GET_DATA;
		}
		/**
		* Reads data bytes.
		*
		* @param {Function} cb Callback
		* @private
		*/
		getData(cb) {
			let data = EMPTY_BUFFER;
			if (this._payloadLength) {
				if (this._bufferedBytes < this._payloadLength) {
					this._loop = false;
					return;
				}
				data = this.consume(this._payloadLength);
				if (this._masked && (this._mask[0] | this._mask[1] | this._mask[2] | this._mask[3]) !== 0) unmask(data, this._mask);
			}
			this._mask = void 0;
			if (this._opcode > 7) {
				this.controlMessage(data, cb);
				return;
			}
			if (this._maxFragments > 0 && ++this._numFragments > this._maxFragments) {
				cb(this.createError(RangeError, "Too many message fragments", false, 1008, "WS_ERR_TOO_MANY_BUFFERED_PARTS"));
				return;
			}
			if (this._compressed) {
				this._state = INFLATING;
				this.decompress(data, cb);
				return;
			}
			if (data.length) {
				this._messageLength = this._totalPayloadLength;
				this._fragments.push(data);
			}
			this.dataMessage(cb);
		}
		/**
		* Decompresses data.
		*
		* @param {Buffer} data Compressed data
		* @param {Function} cb Callback
		* @private
		*/
		decompress(data, cb) {
			this._extensions[PerMessageDeflate.extensionName].decompress(data, this._fin, (err, buf) => {
				if (err) return cb(err);
				if (buf.length) {
					this._messageLength += buf.length;
					if (this._messageLength > this._maxPayload && this._maxPayload > 0) {
						cb(this.createError(RangeError, "Max payload size exceeded", false, 1009, "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH"));
						return;
					}
					this._fragments.push(buf);
				}
				this.dataMessage(cb);
				if (this._state === GET_INFO) this.startLoop(cb);
			});
		}
		/**
		* Handles a data message.
		*
		* @param {Function} cb Callback
		* @private
		*/
		dataMessage(cb) {
			if (!this._fin) {
				this._state = GET_INFO;
				return;
			}
			const messageLength = this._messageLength;
			const fragments = this._fragments;
			this._totalPayloadLength = 0;
			this._messageLength = 0;
			this._fragmented = 0;
			this._numFragments = 0;
			this._fragments = [];
			if (this._opcode === 2) {
				let data;
				if (this._binaryType === "nodebuffer") data = concat(fragments, messageLength);
				else if (this._binaryType === "arraybuffer") data = toArrayBuffer(concat(fragments, messageLength));
				else if (this._binaryType === "blob") data = new Blob(fragments);
				else data = fragments;
				if (this._allowSynchronousEvents) {
					this.emit("message", data, true);
					this._state = GET_INFO;
				} else {
					this._state = DEFER_EVENT;
					setImmediate(() => {
						this.emit("message", data, true);
						this._state = GET_INFO;
						this.startLoop(cb);
					});
				}
			} else {
				const buf = concat(fragments, messageLength);
				if (!this._skipUTF8Validation && !isValidUTF8(buf)) {
					cb(this.createError(Error, "invalid UTF-8 sequence", true, 1007, "WS_ERR_INVALID_UTF8"));
					return;
				}
				if (this._state === INFLATING || this._allowSynchronousEvents) {
					this.emit("message", buf, false);
					this._state = GET_INFO;
				} else {
					this._state = DEFER_EVENT;
					setImmediate(() => {
						this.emit("message", buf, false);
						this._state = GET_INFO;
						this.startLoop(cb);
					});
				}
			}
		}
		/**
		* Handles a control message.
		*
		* @param {Buffer} data Data to handle
		* @return {(Error|RangeError|undefined)} A possible error
		* @private
		*/
		controlMessage(data, cb) {
			if (this._opcode === 8) {
				if (data.length === 0) {
					this._loop = false;
					this.emit("conclude", 1005, EMPTY_BUFFER);
					this.end();
				} else {
					const code = data.readUInt16BE(0);
					if (!isValidStatusCode(code)) {
						cb(this.createError(RangeError, `invalid status code ${code}`, true, 1002, "WS_ERR_INVALID_CLOSE_CODE"));
						return;
					}
					const buf = new FastBuffer(data.buffer, data.byteOffset + 2, data.length - 2);
					if (!this._skipUTF8Validation && !isValidUTF8(buf)) {
						cb(this.createError(Error, "invalid UTF-8 sequence", true, 1007, "WS_ERR_INVALID_UTF8"));
						return;
					}
					this._loop = false;
					this.emit("conclude", code, buf);
					this.end();
				}
				this._state = GET_INFO;
				return;
			}
			if (this._allowSynchronousEvents) {
				this.emit(this._opcode === 9 ? "ping" : "pong", data);
				this._state = GET_INFO;
			} else {
				this._state = DEFER_EVENT;
				setImmediate(() => {
					this.emit(this._opcode === 9 ? "ping" : "pong", data);
					this._state = GET_INFO;
					this.startLoop(cb);
				});
			}
		}
		/**
		* Builds an error object.
		*
		* @param {function(new:Error|RangeError)} ErrorCtor The error constructor
		* @param {String} message The error message
		* @param {Boolean} prefix Specifies whether or not to add a default prefix to
		*     `message`
		* @param {Number} statusCode The status code
		* @param {String} errorCode The exposed error code
		* @return {(Error|RangeError)} The error
		* @private
		*/
		createError(ErrorCtor, message, prefix, statusCode, errorCode) {
			this._loop = false;
			this._errored = true;
			const err = new ErrorCtor(prefix ? `Invalid WebSocket frame: ${message}` : message);
			Error.captureStackTrace(err, this.createError);
			err.code = errorCode;
			err[kStatusCode] = statusCode;
			return err;
		}
	};
	module.exports = Receiver;
}));
// node_modules/ws/lib/sender.js
var require_sender = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var { Duplex } = __require("stream");
	var { randomFillSync } = __require("crypto");
	var { types: { isUint8Array } } = __require("util");
	var PerMessageDeflate = require_permessage_deflate();
	var { EMPTY_BUFFER, kWebSocket, NOOP } = require_constants();
	var { isBlob, isValidStatusCode } = require_validation();
	var { mask: applyMask, toBuffer } = require_buffer_util();
	var kByteLength = Symbol("kByteLength");
	var maskBuffer = Buffer.alloc(4);
	var RANDOM_POOL_SIZE = 8192;
	var randomPool;
	var randomPoolPointer = RANDOM_POOL_SIZE;
	var DEFAULT = 0;
	var DEFLATING = 1;
	var GET_BLOB_DATA = 2;
	module.exports = class Sender {
		/**
		* Creates a Sender instance.
		*
		* @param {Duplex} socket The connection socket
		* @param {Object} [extensions] An object containing the negotiated extensions
		* @param {Function} [generateMask] The function used to generate the masking
		*     key
		*/
		constructor(socket, extensions, generateMask) {
			this._extensions = extensions || {};
			if (generateMask) {
				this._generateMask = generateMask;
				this._maskBuffer = Buffer.alloc(4);
			}
			this._socket = socket;
			this._firstFragment = true;
			this._compress = false;
			this._bufferedBytes = 0;
			this._queue = [];
			this._state = DEFAULT;
			this.onerror = NOOP;
			this[kWebSocket] = void 0;
		}
		/**
		* Frames a piece of data according to the HyBi WebSocket protocol.
		*
		* @param {(Buffer|String)} data The data to frame
		* @param {Object} options Options object
		* @param {Boolean} [options.fin=false] Specifies whether or not to set the
		*     FIN bit
		* @param {Function} [options.generateMask] The function used to generate the
		*     masking key
		* @param {Boolean} [options.mask=false] Specifies whether or not to mask
		*     `data`
		* @param {Buffer} [options.maskBuffer] The buffer used to store the masking
		*     key
		* @param {Number} options.opcode The opcode
		* @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
		*     modified
		* @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
		*     RSV1 bit
		* @return {(Buffer|String)[]} The framed data
		* @public
		*/
		static frame(data, options) {
			let mask;
			let merge = false;
			let offset = 2;
			let skipMasking = false;
			if (options.mask) {
				mask = options.maskBuffer || maskBuffer;
				if (options.generateMask) options.generateMask(mask);
				else {
					if (randomPoolPointer === RANDOM_POOL_SIZE) {
						/* istanbul ignore else  */
						if (randomPool === void 0) randomPool = Buffer.alloc(RANDOM_POOL_SIZE);
						randomFillSync(randomPool, 0, RANDOM_POOL_SIZE);
						randomPoolPointer = 0;
					}
					mask[0] = randomPool[randomPoolPointer++];
					mask[1] = randomPool[randomPoolPointer++];
					mask[2] = randomPool[randomPoolPointer++];
					mask[3] = randomPool[randomPoolPointer++];
				}
				skipMasking = (mask[0] | mask[1] | mask[2] | mask[3]) === 0;
				offset = 6;
			}
			let dataLength;
			if (typeof data === "string") {
				if ((!options.mask || skipMasking) && options[kByteLength] !== void 0) dataLength = options[kByteLength];
				else {
					data = Buffer.from(data);
					dataLength = data.length;
				}
			} else {
				dataLength = data.length;
				merge = options.mask && options.readOnly && !skipMasking;
			}
			let payloadLength = dataLength;
			if (dataLength >= 65536) {
				offset += 8;
				payloadLength = 127;
			} else if (dataLength > 125) {
				offset += 2;
				payloadLength = 126;
			}
			const target = Buffer.allocUnsafe(merge ? dataLength + offset : offset);
			target[0] = options.fin ? options.opcode | 128 : options.opcode;
			if (options.rsv1) target[0] |= 64;
			target[1] = payloadLength;
			if (payloadLength === 126) target.writeUInt16BE(dataLength, 2);
			else if (payloadLength === 127) {
				target[2] = target[3] = 0;
				target.writeUIntBE(dataLength, 4, 6);
			}
			if (!options.mask) return dataLength ? [target, data] : [target];
			target[1] |= 128;
			target[offset - 4] = mask[0];
			target[offset - 3] = mask[1];
			target[offset - 2] = mask[2];
			target[offset - 1] = mask[3];
			if (!dataLength) return [target];
			if (skipMasking) return [target, data];
			if (merge) {
				applyMask(data, mask, target, offset, dataLength);
				return [target];
			}
			applyMask(data, mask, data, 0, dataLength);
			return [target, data];
		}
		/**
		* Sends a close message to the other peer.
		*
		* @param {Number} [code] The status code component of the body
		* @param {(String|Buffer)} [data] The message component of the body
		* @param {Boolean} [mask=false] Specifies whether or not to mask the message
		* @param {Function} [cb] Callback
		* @public
		*/
		close(code, data, mask, cb) {
			let buf;
			if (code === void 0) buf = EMPTY_BUFFER;
			else if (typeof code !== "number" || !isValidStatusCode(code)) throw new TypeError("First argument must be a valid error code number");
			else if (data === void 0 || !data.length) {
				buf = Buffer.allocUnsafe(2);
				buf.writeUInt16BE(code, 0);
			} else {
				const length = Buffer.byteLength(data);
				if (length > 123) throw new RangeError("The message must not be greater than 123 bytes");
				buf = Buffer.allocUnsafe(2 + length);
				buf.writeUInt16BE(code, 0);
				if (typeof data === "string") buf.write(data, 2);
				else if (isUint8Array(data)) buf.set(data, 2);
				else throw new TypeError("Second argument must be a string or a Uint8Array");
			}
			const options = {
				[kByteLength]: buf.length,
				fin: true,
				generateMask: this._generateMask,
				mask,
				maskBuffer: this._maskBuffer,
				opcode: 8,
				readOnly: false,
				rsv1: false
			};
			if (this._state !== DEFAULT) this.enqueue([
				this.dispatch,
				buf,
				false,
				options,
				cb
			]);
			else this.sendFrame(Sender.frame(buf, options), cb);
		}
		/**
		* Sends a ping message to the other peer.
		*
		* @param {*} data The message to send
		* @param {Boolean} [mask=false] Specifies whether or not to mask `data`
		* @param {Function} [cb] Callback
		* @public
		*/
		ping(data, mask, cb) {
			let byteLength;
			let readOnly;
			if (typeof data === "string") {
				byteLength = Buffer.byteLength(data);
				readOnly = false;
			} else if (isBlob(data)) {
				byteLength = data.size;
				readOnly = false;
			} else {
				data = toBuffer(data);
				byteLength = data.length;
				readOnly = toBuffer.readOnly;
			}
			if (byteLength > 125) throw new RangeError("The data size must not be greater than 125 bytes");
			const options = {
				[kByteLength]: byteLength,
				fin: true,
				generateMask: this._generateMask,
				mask,
				maskBuffer: this._maskBuffer,
				opcode: 9,
				readOnly,
				rsv1: false
			};
			if (isBlob(data)) {
				if (this._state !== DEFAULT) this.enqueue([
					this.getBlobData,
					data,
					false,
					options,
					cb
				]);
				else this.getBlobData(data, false, options, cb);
			} else if (this._state !== DEFAULT) this.enqueue([
				this.dispatch,
				data,
				false,
				options,
				cb
			]);
			else this.sendFrame(Sender.frame(data, options), cb);
		}
		/**
		* Sends a pong message to the other peer.
		*
		* @param {*} data The message to send
		* @param {Boolean} [mask=false] Specifies whether or not to mask `data`
		* @param {Function} [cb] Callback
		* @public
		*/
		pong(data, mask, cb) {
			let byteLength;
			let readOnly;
			if (typeof data === "string") {
				byteLength = Buffer.byteLength(data);
				readOnly = false;
			} else if (isBlob(data)) {
				byteLength = data.size;
				readOnly = false;
			} else {
				data = toBuffer(data);
				byteLength = data.length;
				readOnly = toBuffer.readOnly;
			}
			if (byteLength > 125) throw new RangeError("The data size must not be greater than 125 bytes");
			const options = {
				[kByteLength]: byteLength,
				fin: true,
				generateMask: this._generateMask,
				mask,
				maskBuffer: this._maskBuffer,
				opcode: 10,
				readOnly,
				rsv1: false
			};
			if (isBlob(data)) {
				if (this._state !== DEFAULT) this.enqueue([
					this.getBlobData,
					data,
					false,
					options,
					cb
				]);
				else this.getBlobData(data, false, options, cb);
			} else if (this._state !== DEFAULT) this.enqueue([
				this.dispatch,
				data,
				false,
				options,
				cb
			]);
			else this.sendFrame(Sender.frame(data, options), cb);
		}
		/**
		* Sends a data message to the other peer.
		*
		* @param {*} data The message to send
		* @param {Object} options Options object
		* @param {Boolean} [options.binary=false] Specifies whether `data` is binary
		*     or text
		* @param {Boolean} [options.compress=false] Specifies whether or not to
		*     compress `data`
		* @param {Boolean} [options.fin=false] Specifies whether the fragment is the
		*     last one
		* @param {Boolean} [options.mask=false] Specifies whether or not to mask
		*     `data`
		* @param {Function} [cb] Callback
		* @public
		*/
		send(data, options, cb) {
			const perMessageDeflate = this._extensions[PerMessageDeflate.extensionName];
			let opcode = options.binary ? 2 : 1;
			let rsv1 = options.compress;
			let byteLength;
			let readOnly;
			if (typeof data === "string") {
				byteLength = Buffer.byteLength(data);
				readOnly = false;
			} else if (isBlob(data)) {
				byteLength = data.size;
				readOnly = false;
			} else {
				data = toBuffer(data);
				byteLength = data.length;
				readOnly = toBuffer.readOnly;
			}
			if (this._firstFragment) {
				this._firstFragment = false;
				if (rsv1 && perMessageDeflate && perMessageDeflate.params[perMessageDeflate._isServer ? "server_no_context_takeover" : "client_no_context_takeover"]) rsv1 = byteLength >= perMessageDeflate._threshold;
				this._compress = rsv1;
			} else {
				rsv1 = false;
				opcode = 0;
			}
			if (options.fin) this._firstFragment = true;
			const opts = {
				[kByteLength]: byteLength,
				fin: options.fin,
				generateMask: this._generateMask,
				mask: options.mask,
				maskBuffer: this._maskBuffer,
				opcode,
				readOnly,
				rsv1
			};
			if (isBlob(data)) {
				if (this._state !== DEFAULT) this.enqueue([
					this.getBlobData,
					data,
					this._compress,
					opts,
					cb
				]);
				else this.getBlobData(data, this._compress, opts, cb);
			} else if (this._state !== DEFAULT) this.enqueue([
				this.dispatch,
				data,
				this._compress,
				opts,
				cb
			]);
			else this.dispatch(data, this._compress, opts, cb);
		}
		/**
		* Gets the contents of a blob as binary data.
		*
		* @param {Blob} blob The blob
		* @param {Boolean} [compress=false] Specifies whether or not to compress
		*     the data
		* @param {Object} options Options object
		* @param {Boolean} [options.fin=false] Specifies whether or not to set the
		*     FIN bit
		* @param {Function} [options.generateMask] The function used to generate the
		*     masking key
		* @param {Boolean} [options.mask=false] Specifies whether or not to mask
		*     `data`
		* @param {Buffer} [options.maskBuffer] The buffer used to store the masking
		*     key
		* @param {Number} options.opcode The opcode
		* @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
		*     modified
		* @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
		*     RSV1 bit
		* @param {Function} [cb] Callback
		* @private
		*/
		getBlobData(blob, compress, options, cb) {
			this._bufferedBytes += options[kByteLength];
			this._state = GET_BLOB_DATA;
			blob.arrayBuffer().then((arrayBuffer) => {
				if (this._socket.destroyed) {
					const err = /* @__PURE__ */ new Error("The socket was closed while the blob was being read");
					process.nextTick(callCallbacks, this, err, cb);
					return;
				}
				this._bufferedBytes -= options[kByteLength];
				const data = toBuffer(arrayBuffer);
				if (!compress) {
					this._state = DEFAULT;
					this.sendFrame(Sender.frame(data, options), cb);
					this.dequeue();
				} else this.dispatch(data, compress, options, cb);
			}).catch((err) => {
				process.nextTick(onError, this, err, cb);
			});
		}
		/**
		* Dispatches a message.
		*
		* @param {(Buffer|String)} data The message to send
		* @param {Boolean} [compress=false] Specifies whether or not to compress
		*     `data`
		* @param {Object} options Options object
		* @param {Boolean} [options.fin=false] Specifies whether or not to set the
		*     FIN bit
		* @param {Function} [options.generateMask] The function used to generate the
		*     masking key
		* @param {Boolean} [options.mask=false] Specifies whether or not to mask
		*     `data`
		* @param {Buffer} [options.maskBuffer] The buffer used to store the masking
		*     key
		* @param {Number} options.opcode The opcode
		* @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
		*     modified
		* @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
		*     RSV1 bit
		* @param {Function} [cb] Callback
		* @private
		*/
		dispatch(data, compress, options, cb) {
			if (!compress) {
				this.sendFrame(Sender.frame(data, options), cb);
				return;
			}
			const perMessageDeflate = this._extensions[PerMessageDeflate.extensionName];
			this._bufferedBytes += options[kByteLength];
			this._state = DEFLATING;
			perMessageDeflate.compress(data, options.fin, (_, buf) => {
				if (this._socket.destroyed) {
					const err = /* @__PURE__ */ new Error("The socket was closed while data was being compressed");
					callCallbacks(this, err, cb);
					return;
				}
				this._bufferedBytes -= options[kByteLength];
				this._state = DEFAULT;
				options.readOnly = false;
				this.sendFrame(Sender.frame(buf, options), cb);
				this.dequeue();
			});
		}
		/**
		* Executes queued send operations.
		*
		* @private
		*/
		dequeue() {
			while (this._state === DEFAULT && this._queue.length) {
				const params = this._queue.shift();
				this._bufferedBytes -= params[3][kByteLength];
				Reflect.apply(params[0], this, params.slice(1));
			}
		}
		/**
		* Enqueues a send operation.
		*
		* @param {Array} params Send operation parameters.
		* @private
		*/
		enqueue(params) {
			this._bufferedBytes += params[3][kByteLength];
			this._queue.push(params);
		}
		/**
		* Sends a frame.
		*
		* @param {(Buffer | String)[]} list The frame to send
		* @param {Function} [cb] Callback
		* @private
		*/
		sendFrame(list, cb) {
			if (list.length === 2) {
				this._socket.cork();
				this._socket.write(list[0]);
				this._socket.write(list[1], cb);
				this._socket.uncork();
			} else this._socket.write(list[0], cb);
		}
	};
	/**
	* Calls queued callbacks with an error.
	*
	* @param {Sender} sender The `Sender` instance
	* @param {Error} err The error to call the callbacks with
	* @param {Function} [cb] The first callback
	* @private
	*/
	function callCallbacks(sender, err, cb) {
		if (typeof cb === "function") cb(err);
		for (let i = 0; i < sender._queue.length; i++) {
			const params = sender._queue[i];
			const callback = params[params.length - 1];
			if (typeof callback === "function") callback(err);
		}
	}
	/**
	* Handles a `Sender` error.
	*
	* @param {Sender} sender The `Sender` instance
	* @param {Error} err The error
	* @param {Function} [cb] The first pending callback
	* @private
	*/
	function onError(sender, err, cb) {
		callCallbacks(sender, err, cb);
		sender.onerror(err);
	}
}));
// node_modules/ws/lib/event-target.js
var require_event_target = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var { kForOnEventAttribute, kListener } = require_constants();
	var kCode = Symbol("kCode");
	var kData = Symbol("kData");
	var kError = Symbol("kError");
	var kMessage = Symbol("kMessage");
	var kReason = Symbol("kReason");
	var kTarget = Symbol("kTarget");
	var kType = Symbol("kType");
	var kWasClean = Symbol("kWasClean");
	/**
	* Class representing an event.
	*/
	var Event = class {
		/**
		* Create a new `Event`.
		*
		* @param {String} type The name of the event
		* @throws {TypeError} If the `type` argument is not specified
		*/
		constructor(type) {
			this[kTarget] = null;
			this[kType] = type;
		}
		/**
		* @type {*}
		*/
		get target() {
			return this[kTarget];
		}
		/**
		* @type {String}
		*/
		get type() {
			return this[kType];
		}
	};
	Object.defineProperty(Event.prototype, "target", { enumerable: true });
	Object.defineProperty(Event.prototype, "type", { enumerable: true });
	/**
	* Class representing a close event.
	*
	* @extends Event
	*/
	var CloseEvent = class extends Event {
		/**
		* Create a new `CloseEvent`.
		*
		* @param {String} type The name of the event
		* @param {Object} [options] A dictionary object that allows for setting
		*     attributes via object members of the same name
		* @param {Number} [options.code=0] The status code explaining why the
		*     connection was closed
		* @param {String} [options.reason=''] A human-readable string explaining why
		*     the connection was closed
		* @param {Boolean} [options.wasClean=false] Indicates whether or not the
		*     connection was cleanly closed
		*/
		constructor(type, options = {}) {
			super(type);
			this[kCode] = options.code === void 0 ? 0 : options.code;
			this[kReason] = options.reason === void 0 ? "" : options.reason;
			this[kWasClean] = options.wasClean === void 0 ? false : options.wasClean;
		}
		/**
		* @type {Number}
		*/
		get code() {
			return this[kCode];
		}
		/**
		* @type {String}
		*/
		get reason() {
			return this[kReason];
		}
		/**
		* @type {Boolean}
		*/
		get wasClean() {
			return this[kWasClean];
		}
	};
	Object.defineProperty(CloseEvent.prototype, "code", { enumerable: true });
	Object.defineProperty(CloseEvent.prototype, "reason", { enumerable: true });
	Object.defineProperty(CloseEvent.prototype, "wasClean", { enumerable: true });
	/**
	* Class representing an error event.
	*
	* @extends Event
	*/
	var ErrorEvent = class extends Event {
		/**
		* Create a new `ErrorEvent`.
		*
		* @param {String} type The name of the event
		* @param {Object} [options] A dictionary object that allows for setting
		*     attributes via object members of the same name
		* @param {*} [options.error=null] The error that generated this event
		* @param {String} [options.message=''] The error message
		*/
		constructor(type, options = {}) {
			super(type);
			this[kError] = options.error === void 0 ? null : options.error;
			this[kMessage] = options.message === void 0 ? "" : options.message;
		}
		/**
		* @type {*}
		*/
		get error() {
			return this[kError];
		}
		/**
		* @type {String}
		*/
		get message() {
			return this[kMessage];
		}
	};
	Object.defineProperty(ErrorEvent.prototype, "error", { enumerable: true });
	Object.defineProperty(ErrorEvent.prototype, "message", { enumerable: true });
	/**
	* Class representing a message event.
	*
	* @extends Event
	*/
	var MessageEvent = class extends Event {
		/**
		* Create a new `MessageEvent`.
		*
		* @param {String} type The name of the event
		* @param {Object} [options] A dictionary object that allows for setting
		*     attributes via object members of the same name
		* @param {*} [options.data=null] The message content
		*/
		constructor(type, options = {}) {
			super(type);
			this[kData] = options.data === void 0 ? null : options.data;
		}
		/**
		* @type {*}
		*/
		get data() {
			return this[kData];
		}
	};
	Object.defineProperty(MessageEvent.prototype, "data", { enumerable: true });
	module.exports = {
		CloseEvent,
		ErrorEvent,
		Event,
		EventTarget: {
			/**
			* Register an event listener.
			*
			* @param {String} type A string representing the event type to listen for
			* @param {(Function|Object)} handler The listener to add
			* @param {Object} [options] An options object specifies characteristics about
			*     the event listener
			* @param {Boolean} [options.once=false] A `Boolean` indicating that the
			*     listener should be invoked at most once after being added. If `true`,
			*     the listener would be automatically removed when invoked.
			* @public
			*/
			addEventListener(type, handler, options = {}) {
				for (const listener of this.listeners(type)) if (!options[kForOnEventAttribute] && listener[kListener] === handler && !listener[kForOnEventAttribute]) return;
				let wrapper;
				if (type === "message") wrapper = function onMessage(data, isBinary) {
					const event = new MessageEvent("message", { data: isBinary ? data : data.toString() });
					event[kTarget] = this;
					callListener(handler, this, event);
				};
				else if (type === "close") wrapper = function onClose(code, message) {
					const event = new CloseEvent("close", {
						code,
						reason: message.toString(),
						wasClean: this._closeFrameReceived && this._closeFrameSent
					});
					event[kTarget] = this;
					callListener(handler, this, event);
				};
				else if (type === "error") wrapper = function onError(error) {
					const event = new ErrorEvent("error", {
						error,
						message: error.message
					});
					event[kTarget] = this;
					callListener(handler, this, event);
				};
				else if (type === "open") wrapper = function onOpen() {
					const event = new Event("open");
					event[kTarget] = this;
					callListener(handler, this, event);
				};
				else return;
				wrapper[kForOnEventAttribute] = !!options[kForOnEventAttribute];
				wrapper[kListener] = handler;
				if (options.once) this.once(type, wrapper);
				else this.on(type, wrapper);
			},
			/**
			* Remove an event listener.
			*
			* @param {String} type A string representing the event type to remove
			* @param {(Function|Object)} handler The listener to remove
			* @public
			*/
			removeEventListener(type, handler) {
				for (const listener of this.listeners(type)) if (listener[kListener] === handler && !listener[kForOnEventAttribute]) {
					this.removeListener(type, listener);
					break;
				}
			}
		},
		MessageEvent
	};
	/**
	* Call an event listener
	*
	* @param {(Function|Object)} listener The listener to call
	* @param {*} thisArg The value to use as `this`` when calling the listener
	* @param {Event} event The event to pass to the listener
	* @private
	*/
	function callListener(listener, thisArg, event) {
		if (typeof listener === "object" && listener.handleEvent) listener.handleEvent.call(listener, event);
		else listener.call(thisArg, event);
	}
}));
// node_modules/ws/lib/extension.js
var require_extension = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var { tokenChars } = require_validation();
	/**
	* Adds an offer to the map of extension offers or a parameter to the map of
	* parameters.
	*
	* @param {Object} dest The map of extension offers or parameters
	* @param {String} name The extension or parameter name
	* @param {(Object|Boolean|String)} elem The extension parameters or the
	*     parameter value
	* @private
	*/
	function push(dest, name, elem) {
		if (dest[name] === void 0) dest[name] = [elem];
		else dest[name].push(elem);
	}
	/**
	* Parses the `Sec-WebSocket-Extensions` header into an object.
	*
	* @param {String} header The field value of the header
	* @return {Object} The parsed object
	* @public
	*/
	function parse(header) {
		const offers = Object.create(null);
		let params = Object.create(null);
		let mustUnescape = false;
		let isEscaping = false;
		let inQuotes = false;
		let extensionName;
		let paramName;
		let start = -1;
		let code = -1;
		let end = -1;
		let i = 0;
		for (; i < header.length; i++) {
			code = header.charCodeAt(i);
			if (extensionName === void 0) {
				if (end === -1 && tokenChars[code] === 1) {
					if (start === -1) start = i;
				} else if (i !== 0 && (code === 32 || code === 9)) {
					if (end === -1 && start !== -1) end = i;
				} else if (code === 59 || code === 44) {
					if (start === -1) throw new SyntaxError(`Unexpected character at index ${i}`);
					if (end === -1) end = i;
					const name = header.slice(start, end);
					if (code === 44) {
						push(offers, name, params);
						params = Object.create(null);
					} else extensionName = name;
					start = end = -1;
				} else throw new SyntaxError(`Unexpected character at index ${i}`);
			} else if (paramName === void 0) {
				if (end === -1 && tokenChars[code] === 1) {
					if (start === -1) start = i;
				} else if (code === 32 || code === 9) {
					if (end === -1 && start !== -1) end = i;
				} else if (code === 59 || code === 44) {
					if (start === -1) throw new SyntaxError(`Unexpected character at index ${i}`);
					if (end === -1) end = i;
					push(params, header.slice(start, end), true);
					if (code === 44) {
						push(offers, extensionName, params);
						params = Object.create(null);
						extensionName = void 0;
					}
					start = end = -1;
				} else if (code === 61 && start !== -1 && end === -1) {
					paramName = header.slice(start, i);
					start = end = -1;
				} else throw new SyntaxError(`Unexpected character at index ${i}`);
			} else if (isEscaping) {
				if (tokenChars[code] !== 1) throw new SyntaxError(`Unexpected character at index ${i}`);
				if (start === -1) start = i;
				else if (!mustUnescape) mustUnescape = true;
				isEscaping = false;
			} else if (inQuotes) {
				if (tokenChars[code] === 1) {
					if (start === -1) start = i;
				} else if (code === 34 && start !== -1) {
					inQuotes = false;
					end = i;
				} else if (code === 92) isEscaping = true;
				else throw new SyntaxError(`Unexpected character at index ${i}`);
			} else if (code === 34 && header.charCodeAt(i - 1) === 61) inQuotes = true;
			else if (end === -1 && tokenChars[code] === 1) {
				if (start === -1) start = i;
			} else if (start !== -1 && (code === 32 || code === 9)) {
				if (end === -1) end = i;
			} else if (code === 59 || code === 44) {
				if (start === -1) throw new SyntaxError(`Unexpected character at index ${i}`);
				if (end === -1) end = i;
				let value = header.slice(start, end);
				if (mustUnescape) {
					value = value.replace(/\\/g, "");
					mustUnescape = false;
				}
				push(params, paramName, value);
				if (code === 44) {
					push(offers, extensionName, params);
					params = Object.create(null);
					extensionName = void 0;
				}
				paramName = void 0;
				start = end = -1;
			} else throw new SyntaxError(`Unexpected character at index ${i}`);
		}
		if (start === -1 || inQuotes || code === 32 || code === 9) throw new SyntaxError("Unexpected end of input");
		if (end === -1) end = i;
		const token = header.slice(start, end);
		if (extensionName === void 0) push(offers, token, params);
		else {
			if (paramName === void 0) push(params, token, true);
			else if (mustUnescape) push(params, paramName, token.replace(/\\/g, ""));
			else push(params, paramName, token);
			push(offers, extensionName, params);
		}
		return offers;
	}
	/**
	* Builds the `Sec-WebSocket-Extensions` header field value.
	*
	* @param {Object} extensions The map of extensions and parameters to format
	* @return {String} A string representing the given object
	* @public
	*/
	function format(extensions) {
		return Object.keys(extensions).map((extension) => {
			let configurations = extensions[extension];
			if (!Array.isArray(configurations)) configurations = [configurations];
			return configurations.map((params) => {
				return [extension].concat(Object.keys(params).map((k) => {
					let values = params[k];
					if (!Array.isArray(values)) values = [values];
					return values.map((v) => v === true ? k : `${k}=${v}`).join("; ");
				})).join("; ");
			}).join(", ");
		}).join(", ");
	}
	module.exports = {
		format,
		parse
	};
}));
// node_modules/ws/lib/websocket.js
var require_websocket = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var EventEmitter = __require("events");
	var https = __require("https");
	var http = __require("http");
	var net = __require("net");
	var querystring = __require("querystring");
	var tls = __require("tls");
	var { randomBytes, createHash } = __require("crypto");
	var { Duplex, Readable } = __require("stream");
	var { URL } = __require("url");
	var PerMessageDeflate = require_permessage_deflate();
	var Receiver = require_receiver();
	var Sender = require_sender();
	var { isBlob } = require_validation();
	var { BINARY_TYPES, CLOSE_TIMEOUT, EMPTY_BUFFER, GUID, kForOnEventAttribute, kListener, kStatusCode, kWebSocket, NOOP } = require_constants();
	var { EventTarget: { addEventListener, removeEventListener } } = require_event_target();
	var { format, parse } = require_extension();
	var { toBuffer } = require_buffer_util();
	var kAborted = Symbol("kAborted");
	var protocolVersions = [8, 13];
	var readyStates = [
		"CONNECTING",
		"OPEN",
		"CLOSING",
		"CLOSED"
	];
	var subprotocolRegex = /^[!#$%&'*+\-.0-9A-Z^_`|a-z~]+$/;
	/**
	* Class representing a WebSocket.
	*
	* @extends EventEmitter
	*/
	var WebSocket = class WebSocket extends EventEmitter {
		/**
		* Create a new `WebSocket`.
		*
		* @param {(String|URL)} address The URL to which to connect
		* @param {(String|String[])} [protocols] The subprotocols
		* @param {Object} [options] Connection options
		*/
		constructor(address, protocols, options) {
			super();
			this._binaryType = BINARY_TYPES[0];
			this._closeCode = 1006;
			this._closeFrameReceived = false;
			this._closeFrameSent = false;
			this._closeMessage = EMPTY_BUFFER;
			this._closeTimer = null;
			this._errorEmitted = false;
			this._extensions = {};
			this._paused = false;
			this._protocol = "";
			this._readyState = WebSocket.CONNECTING;
			this._receiver = null;
			this._sender = null;
			this._socket = null;
			if (address !== null) {
				this._bufferedAmount = 0;
				this._isServer = false;
				this._redirects = 0;
				if (protocols === void 0) {
					if (!options || options.protocols === void 0) protocols = [];
					else if (Array.isArray(options.protocols)) protocols = options.protocols;
					else protocols = [options.protocols];
				} else if (!Array.isArray(protocols)) {
					if (typeof protocols === "object" && protocols !== null) {
						options = protocols;
						if (options.protocols === void 0) protocols = [];
						else if (Array.isArray(options.protocols)) protocols = options.protocols;
						else protocols = [options.protocols];
					} else protocols = [protocols];
				}
				options = initAsClient(this, address, protocols, options);
			} else this._isServer = true;
			if (options.autoPong) {
				this._autoPong = true;
				this._autoPongComplete = () => autoPongComplete(this);
				this._pendingAutoPongs = 0;
				this._maxPendingAutoPongs = options.maxPendingAutoPongs | 0;
			}
			this._closeTimeout = options.closeTimeout;
		}
		/**
		* For historical reasons, the custom "nodebuffer" type is used by the default
		* instead of "blob".
		*
		* @type {String}
		*/
		get binaryType() {
			return this._binaryType;
		}
		set binaryType(type) {
			if (!BINARY_TYPES.includes(type)) return;
			this._binaryType = type;
			if (this._receiver) this._receiver._binaryType = type;
		}
		/**
		* @type {Number}
		*/
		get bufferedAmount() {
			if (!this._socket) return this._bufferedAmount;
			return this._socket._writableState.length + this._sender._bufferedBytes;
		}
		/**
		* @type {String}
		*/
		get extensions() {
			return Object.keys(this._extensions).join();
		}
		/**
		* @type {Boolean}
		*/
		get isPaused() {
			return this._paused;
		}
		/**
		* @type {Function}
		*/
		/* istanbul ignore next */
		get onclose() {
			return null;
		}
		/**
		* @type {Function}
		*/
		/* istanbul ignore next */
		get onerror() {
			return null;
		}
		/**
		* @type {Function}
		*/
		/* istanbul ignore next */
		get onopen() {
			return null;
		}
		/**
		* @type {Function}
		*/
		/* istanbul ignore next */
		get onmessage() {
			return null;
		}
		/**
		* @type {String}
		*/
		get protocol() {
			return this._protocol;
		}
		/**
		* @type {Number}
		*/
		get readyState() {
			return this._readyState;
		}
		/**
		* @type {String}
		*/
		get url() {
			return this._url;
		}
		/**
		* Set up the socket and the internal resources.
		*
		* @param {Duplex} socket The network socket between the server and client
		* @param {Buffer} head The first packet of the upgraded stream
		* @param {Object} options Options object
		* @param {Boolean} [options.allowSynchronousEvents=false] Specifies whether
		*     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
		*     multiple times in the same tick
		* @param {Function} [options.generateMask] The function used to generate the
		*     masking key
		* @param {Number} [options.maxBufferedChunks=0] The maximum number of
		*     buffered data chunks
		* @param {Number} [options.maxFragments=0] The maximum number of message
		*     fragments
		* @param {Number} [options.maxPayload=0] The maximum allowed message size
		* @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
		*     not to skip UTF-8 validation for text and close messages
		* @private
		*/
		setSocket(socket, head, options) {
			const receiver = new Receiver({
				allowSynchronousEvents: options.allowSynchronousEvents,
				binaryType: this.binaryType,
				extensions: this._extensions,
				isServer: this._isServer,
				maxBufferedChunks: options.maxBufferedChunks,
				maxFragments: options.maxFragments,
				maxPayload: options.maxPayload,
				skipUTF8Validation: options.skipUTF8Validation
			});
			const sender = new Sender(socket, this._extensions, options.generateMask);
			this._receiver = receiver;
			this._sender = sender;
			this._socket = socket;
			receiver[kWebSocket] = this;
			sender[kWebSocket] = this;
			socket[kWebSocket] = this;
			receiver.on("conclude", receiverOnConclude);
			receiver.on("drain", receiverOnDrain);
			receiver.on("error", receiverOnError);
			receiver.on("message", receiverOnMessage);
			receiver.on("ping", receiverOnPing);
			receiver.on("pong", receiverOnPong);
			sender.onerror = senderOnError;
			if (socket.setTimeout) socket.setTimeout(0);
			if (socket.setNoDelay) socket.setNoDelay();
			if (head.length > 0) socket.unshift(head);
			socket.on("close", socketOnClose);
			socket.on("data", socketOnData);
			socket.on("end", socketOnEnd);
			socket.on("error", socketOnError);
			this._readyState = WebSocket.OPEN;
			this.emit("open");
		}
		/**
		* Emit the `'close'` event.
		*
		* @private
		*/
		emitClose() {
			if (!this._socket) {
				this._readyState = WebSocket.CLOSED;
				this.emit("close", this._closeCode, this._closeMessage);
				return;
			}
			if (this._extensions[PerMessageDeflate.extensionName]) this._extensions[PerMessageDeflate.extensionName].cleanup();
			this._receiver.removeAllListeners();
			this._readyState = WebSocket.CLOSED;
			this.emit("close", this._closeCode, this._closeMessage);
		}
		/**
		* Start a closing handshake.
		*
		*          +----------+   +-----------+   +----------+
		*     - - -|ws.close()|-->|close frame|-->|ws.close()|- - -
		*    |     +----------+   +-----------+   +----------+     |
		*          +----------+   +-----------+         |
		* CLOSING  |ws.close()|<--|close frame|<--+-----+       CLOSING
		*          +----------+   +-----------+   |
		*    |           |                        |   +---+        |
		*                +------------------------+-->|fin| - - - -
		*    |         +---+                      |   +---+
		*     - - - - -|fin|<---------------------+
		*              +---+
		*
		* @param {Number} [code] Status code explaining why the connection is closing
		* @param {(String|Buffer)} [data] The reason why the connection is
		*     closing
		* @public
		*/
		close(code, data) {
			if (this.readyState === WebSocket.CLOSED) return;
			if (this.readyState === WebSocket.CONNECTING) {
				abortHandshake(this, this._req, "WebSocket was closed before the connection was established");
				return;
			}
			if (this.readyState === WebSocket.CLOSING) {
				if (this._closeFrameSent && (this._closeFrameReceived || this._receiver._writableState.errorEmitted)) this._socket.end();
				return;
			}
			this._sender.close(code, data, !this._isServer, (err) => {
				if (err) return;
				this._closeFrameSent = true;
				if (this._closeFrameReceived || this._receiver._writableState.errorEmitted) this._socket.end();
			});
			this._readyState = WebSocket.CLOSING;
			setCloseTimer(this);
		}
		/**
		* Pause the socket.
		*
		* @public
		*/
		pause() {
			if (this.readyState === WebSocket.CONNECTING || this.readyState === WebSocket.CLOSED) return;
			this._paused = true;
			this._socket.pause();
		}
		/**
		* Send a ping.
		*
		* @param {*} [data] The data to send
		* @param {Boolean} [mask] Indicates whether or not to mask `data`
		* @param {Function} [cb] Callback which is executed when the ping is sent
		* @public
		*/
		ping(data, mask, cb) {
			if (this.readyState === WebSocket.CONNECTING) throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
			if (typeof data === "function") {
				cb = data;
				data = mask = void 0;
			} else if (typeof mask === "function") {
				cb = mask;
				mask = void 0;
			}
			if (typeof data === "number") data = data.toString();
			if (this.readyState !== WebSocket.OPEN) {
				sendAfterClose(this, data, cb);
				return;
			}
			if (mask === void 0) mask = !this._isServer;
			this._sender.ping(data || EMPTY_BUFFER, mask, cb);
		}
		/**
		* Send a pong.
		*
		* @param {*} [data] The data to send
		* @param {Boolean} [mask] Indicates whether or not to mask `data`
		* @param {Function} [cb] Callback which is executed when the pong is sent
		* @public
		*/
		pong(data, mask, cb) {
			if (this.readyState === WebSocket.CONNECTING) throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
			if (typeof data === "function") {
				cb = data;
				data = mask = void 0;
			} else if (typeof mask === "function") {
				cb = mask;
				mask = void 0;
			}
			if (typeof data === "number") data = data.toString();
			if (this.readyState !== WebSocket.OPEN) {
				sendAfterClose(this, data, cb);
				return;
			}
			if (mask === void 0) mask = !this._isServer;
			this._sender.pong(data || EMPTY_BUFFER, mask, cb);
		}
		/**
		* Resume the socket.
		*
		* @public
		*/
		resume() {
			if (this.readyState === WebSocket.CONNECTING || this.readyState === WebSocket.CLOSED) return;
			this._paused = false;
			if (!this._receiver._writableState.needDrain) this._socket.resume();
		}
		/**
		* Send a data message.
		*
		* @param {*} data The message to send
		* @param {Object} [options] Options object
		* @param {Boolean} [options.binary] Specifies whether `data` is binary or
		*     text
		* @param {Boolean} [options.compress] Specifies whether or not to compress
		*     `data`
		* @param {Boolean} [options.fin=true] Specifies whether the fragment is the
		*     last one
		* @param {Boolean} [options.mask] Specifies whether or not to mask `data`
		* @param {Function} [cb] Callback which is executed when data is written out
		* @public
		*/
		send(data, options, cb) {
			if (this.readyState === WebSocket.CONNECTING) throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
			if (typeof options === "function") {
				cb = options;
				options = {};
			}
			if (typeof data === "number") data = data.toString();
			if (this.readyState !== WebSocket.OPEN) {
				sendAfterClose(this, data, cb);
				return;
			}
			const opts = {
				binary: typeof data !== "string",
				mask: !this._isServer,
				compress: true,
				fin: true,
				...options
			};
			if (!this._extensions[PerMessageDeflate.extensionName]) opts.compress = false;
			this._sender.send(data || EMPTY_BUFFER, opts, cb);
		}
		/**
		* Forcibly close the connection.
		*
		* @public
		*/
		terminate() {
			if (this.readyState === WebSocket.CLOSED) return;
			if (this.readyState === WebSocket.CONNECTING) {
				abortHandshake(this, this._req, "WebSocket was closed before the connection was established");
				return;
			}
			if (this._socket) {
				this._readyState = WebSocket.CLOSING;
				this._socket.destroy();
			}
		}
	};
	/**
	* @constant {Number} CONNECTING
	* @memberof WebSocket
	*/
	Object.defineProperty(WebSocket, "CONNECTING", {
		enumerable: true,
		value: readyStates.indexOf("CONNECTING")
	});
	/**
	* @constant {Number} CONNECTING
	* @memberof WebSocket.prototype
	*/
	Object.defineProperty(WebSocket.prototype, "CONNECTING", {
		enumerable: true,
		value: readyStates.indexOf("CONNECTING")
	});
	/**
	* @constant {Number} OPEN
	* @memberof WebSocket
	*/
	Object.defineProperty(WebSocket, "OPEN", {
		enumerable: true,
		value: readyStates.indexOf("OPEN")
	});
	/**
	* @constant {Number} OPEN
	* @memberof WebSocket.prototype
	*/
	Object.defineProperty(WebSocket.prototype, "OPEN", {
		enumerable: true,
		value: readyStates.indexOf("OPEN")
	});
	/**
	* @constant {Number} CLOSING
	* @memberof WebSocket
	*/
	Object.defineProperty(WebSocket, "CLOSING", {
		enumerable: true,
		value: readyStates.indexOf("CLOSING")
	});
	/**
	* @constant {Number} CLOSING
	* @memberof WebSocket.prototype
	*/
	Object.defineProperty(WebSocket.prototype, "CLOSING", {
		enumerable: true,
		value: readyStates.indexOf("CLOSING")
	});
	/**
	* @constant {Number} CLOSED
	* @memberof WebSocket
	*/
	Object.defineProperty(WebSocket, "CLOSED", {
		enumerable: true,
		value: readyStates.indexOf("CLOSED")
	});
	/**
	* @constant {Number} CLOSED
	* @memberof WebSocket.prototype
	*/
	Object.defineProperty(WebSocket.prototype, "CLOSED", {
		enumerable: true,
		value: readyStates.indexOf("CLOSED")
	});
	[
		"binaryType",
		"bufferedAmount",
		"extensions",
		"isPaused",
		"protocol",
		"readyState",
		"url"
	].forEach((property) => {
		Object.defineProperty(WebSocket.prototype, property, { enumerable: true });
	});
	[
		"open",
		"error",
		"close",
		"message"
	].forEach((method) => {
		Object.defineProperty(WebSocket.prototype, `on${method}`, {
			enumerable: true,
			get() {
				for (const listener of this.listeners(method)) if (listener[kForOnEventAttribute]) return listener[kListener];
				return null;
			},
			set(handler) {
				for (const listener of this.listeners(method)) if (listener[kForOnEventAttribute]) {
					this.removeListener(method, listener);
					break;
				}
				if (typeof handler !== "function") return;
				this.addEventListener(method, handler, { [kForOnEventAttribute]: true });
			}
		});
	});
	WebSocket.prototype.addEventListener = addEventListener;
	WebSocket.prototype.removeEventListener = removeEventListener;
	module.exports = WebSocket;
	/**
	* Initialize a WebSocket client.
	*
	* @param {WebSocket} websocket The client to initialize
	* @param {(String|URL)} address The URL to which to connect
	* @param {Array} protocols The subprotocols
	* @param {Object} [options] Connection options
	* @param {Boolean} [options.allowSynchronousEvents=true] Specifies whether any
	*     of the `'message'`, `'ping'`, and `'pong'` events can be emitted multiple
	*     times in the same tick
	* @param {Boolean} [options.autoPong=true] Specifies whether or not to
	*     automatically send a pong in response to a ping
	* @param {Number} [options.closeTimeout=30000] Duration in milliseconds to wait
	*     for the closing handshake to finish after `websocket.close()` is called
	* @param {Function} [options.finishRequest] A function which can be used to
	*     customize the headers of each http request before it is sent
	* @param {Boolean} [options.followRedirects=false] Whether or not to follow
	*     redirects
	* @param {Function} [options.generateMask] The function used to generate the
	*     masking key
	* @param {Number} [options.handshakeTimeout] Timeout in milliseconds for the
	*     handshake request
	* @param {Number} [options.maxBufferedChunks=262144] The maximum number of
	*     buffered data chunks
	* @param {Number} [options.maxFragments=16384] The maximum number of message
	*     fragments
	* @param {Number} [options.maxPayload=104857600] The maximum allowed message
	*     size
	* @param {Number} [options.maxPendingAutoPongs=60] The maximum number of
	*     pending automatic pongs
	* @param {Number} [options.maxRedirects=10] The maximum number of redirects
	*     allowed
	* @param {String} [options.origin] Value of the `Origin` or
	*     `Sec-WebSocket-Origin` header
	* @param {(Boolean|Object)} [options.perMessageDeflate=true] Enable/disable
	*     permessage-deflate
	* @param {Number} [options.protocolVersion=13] Value of the
	*     `Sec-WebSocket-Version` header
	* @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
	*     not to skip UTF-8 validation for text and close messages
	* @return {Object} The resolved options object used for initialization
	* @private
	*/
	function initAsClient(websocket, address, protocols, options) {
		const opts = {
			allowSynchronousEvents: true,
			autoPong: true,
			closeTimeout: CLOSE_TIMEOUT,
			protocolVersion: protocolVersions[1],
			maxBufferedChunks: 262144,
			maxFragments: 16384,
			maxPayload: 0x6400000,
			maxPendingAutoPongs: 60,
			skipUTF8Validation: false,
			perMessageDeflate: true,
			followRedirects: false,
			maxRedirects: 10,
			...options,
			socketPath: void 0,
			hostname: void 0,
			protocol: void 0,
			protocols: void 0,
			timeout: void 0,
			method: "GET",
			host: void 0,
			path: void 0,
			port: void 0
		};
		if (!protocolVersions.includes(opts.protocolVersion)) throw new RangeError(`Unsupported protocol version: ${opts.protocolVersion} (supported versions: ${protocolVersions.join(", ")})`);
		let parsedUrl;
		if (address instanceof URL) parsedUrl = address;
		else try {
			parsedUrl = new URL(address);
		} catch {
			throw new SyntaxError(`Invalid URL: ${address}`);
		}
		if (parsedUrl.protocol === "http:" || parsedUrl.protocol === "https:") {
			parsedUrl = new URL(parsedUrl);
			parsedUrl.protocol = parsedUrl.protocol === "http:" ? "ws:" : "wss:";
		}
		websocket._url = parsedUrl.href;
		const isSecure = parsedUrl.protocol === "wss:";
		const isIpcUrl = parsedUrl.protocol === "ws+unix:";
		let invalidUrlMessage;
		if (parsedUrl.protocol !== "ws:" && !isSecure && !isIpcUrl) invalidUrlMessage = "The URL's protocol must be one of \"ws:\", \"wss:\", \"http:\", \"https:\", or \"ws+unix:\"";
		else if (isIpcUrl && !parsedUrl.pathname) invalidUrlMessage = "The URL's pathname is empty";
		else if (parsedUrl.hash) invalidUrlMessage = "The URL contains a fragment identifier";
		if (invalidUrlMessage) {
			const err = new SyntaxError(invalidUrlMessage);
			if (websocket._redirects === 0) throw err;
			else {
				emitErrorAndClose(websocket, err);
				return;
			}
		}
		const defaultPort = isSecure ? 443 : 80;
		const key = randomBytes(16).toString("base64");
		const request = isSecure ? https.request : http.request;
		const protocolSet = /* @__PURE__ */ new Set();
		let perMessageDeflate;
		opts.createConnection = opts.createConnection || (isSecure ? tlsConnect : netConnect);
		opts.defaultPort = opts.defaultPort || defaultPort;
		opts.port = parsedUrl.port || defaultPort;
		opts.host = parsedUrl.hostname.startsWith("[") ? parsedUrl.hostname.slice(1, -1) : parsedUrl.hostname;
		opts.headers = {
			...opts.headers,
			"Sec-WebSocket-Version": opts.protocolVersion,
			"Sec-WebSocket-Key": key,
			Connection: "Upgrade",
			Upgrade: "websocket"
		};
		opts.path = parsedUrl.pathname + parsedUrl.search;
		opts.timeout = opts.handshakeTimeout;
		if (opts.perMessageDeflate) {
			perMessageDeflate = new PerMessageDeflate({
				...opts.perMessageDeflate,
				isServer: false,
				maxPayload: opts.maxPayload
			});
			opts.headers["Sec-WebSocket-Extensions"] = format({ [PerMessageDeflate.extensionName]: perMessageDeflate.offer() });
		}
		if (protocols.length) {
			for (const protocol of protocols) {
				if (typeof protocol !== "string" || !subprotocolRegex.test(protocol) || protocolSet.has(protocol)) throw new SyntaxError("An invalid or duplicated subprotocol was specified");
				protocolSet.add(protocol);
			}
			opts.headers["Sec-WebSocket-Protocol"] = protocols.join(",");
		}
		if (opts.origin) {
			if (opts.protocolVersion < 13) opts.headers["Sec-WebSocket-Origin"] = opts.origin;
			else opts.headers.Origin = opts.origin;
		}
		if (parsedUrl.username || parsedUrl.password) opts.auth = `${querystring.unescape(parsedUrl.username)}:${querystring.unescape(parsedUrl.password)}`;
		if (isIpcUrl) {
			const i = opts.path.indexOf(":");
			if (i === -1) {
				opts.socketPath = opts.path;
				opts.path = "";
			} else {
				opts.socketPath = opts.path.slice(0, i);
				opts.path = opts.path.slice(i + 1);
			}
		}
		let req;
		if (opts.followRedirects) {
			if (websocket._redirects === 0) {
				websocket._originalIpc = isIpcUrl;
				websocket._originalSecure = isSecure;
				websocket._originalHostOrSocketPath = isIpcUrl ? opts.socketPath : parsedUrl.host;
				const headers = options && options.headers;
				options = {
					...options,
					headers: {}
				};
				if (headers) for (const [key, value] of Object.entries(headers)) options.headers[key.toLowerCase()] = value;
			} else if (websocket.listenerCount("redirect") === 0) {
				const isSameHost = isIpcUrl ? websocket._originalIpc ? opts.socketPath === websocket._originalHostOrSocketPath : false : websocket._originalIpc ? false : parsedUrl.host === websocket._originalHostOrSocketPath;
				if (!isSameHost || websocket._originalSecure && !isSecure) {
					delete opts.headers.authorization;
					delete opts.headers.cookie;
					if (!isSameHost) delete opts.headers.host;
					opts.auth = void 0;
				}
			}
			if (opts.auth && !options.headers.authorization) options.headers.authorization = "Basic " + Buffer.from(opts.auth).toString("base64");
			try {
				req = websocket._req = request(opts);
			} catch (err) {
				if (websocket._redirects === 0) throw err;
				emitErrorAndClose(websocket, err);
				return;
			}
			if (websocket._redirects) websocket.emit("redirect", websocket.url, req);
		} else req = websocket._req = request(opts);
		if (opts.timeout) req.on("timeout", () => {
			abortHandshake(websocket, req, "Opening handshake has timed out");
		});
		req.on("error", (err) => {
			if (req === null || req[kAborted]) return;
			req = websocket._req = null;
			emitErrorAndClose(websocket, err);
		});
		req.on("information", (info) => {
			if (req[kAborted]) return;
			abortHandshake(websocket, req, `Unexpected server response: ${info.statusCode}`);
		});
		req.on("response", (res) => {
			if (req[kAborted]) return;
			const location = res.headers.location;
			const statusCode = res.statusCode;
			if (location && opts.followRedirects && statusCode >= 300 && statusCode < 400) {
				if (++websocket._redirects > opts.maxRedirects) {
					abortHandshake(websocket, req, "Maximum redirects exceeded");
					return;
				}
				req.abort();
				let addr;
				try {
					addr = new URL(location, address);
				} catch (e) {
					emitErrorAndClose(websocket, /* @__PURE__ */ new SyntaxError(`Invalid URL: ${location}`));
					return;
				}
				initAsClient(websocket, addr, protocols, options);
			} else if (!websocket.emit("unexpected-response", req, res)) abortHandshake(websocket, req, `Unexpected server response: ${res.statusCode}`);
		});
		req.on("upgrade", (res, socket, head) => {
			if (req[kAborted]) return;
			websocket.emit("upgrade", res);
			if (websocket.readyState !== WebSocket.CONNECTING) return;
			req = websocket._req = null;
			const upgrade = res.headers.upgrade;
			if (upgrade === void 0 || upgrade.toLowerCase() !== "websocket") {
				abortHandshake(websocket, socket, "Invalid Upgrade header");
				return;
			}
			const digest = createHash("sha1").update(key + GUID).digest("base64");
			if (res.headers["sec-websocket-accept"] !== digest) {
				abortHandshake(websocket, socket, "Invalid Sec-WebSocket-Accept header");
				return;
			}
			const serverProt = res.headers["sec-websocket-protocol"];
			let protError;
			if (serverProt !== void 0) {
				if (!protocolSet.size) protError = "Server sent a subprotocol but none was requested";
				else if (!protocolSet.has(serverProt)) protError = "Server sent an invalid subprotocol";
			} else if (protocolSet.size) protError = "Server sent no subprotocol";
			if (protError) {
				abortHandshake(websocket, socket, protError);
				return;
			}
			if (serverProt) websocket._protocol = serverProt;
			const secWebSocketExtensions = res.headers["sec-websocket-extensions"];
			if (secWebSocketExtensions !== void 0) {
				if (!perMessageDeflate) {
					abortHandshake(websocket, socket, "Server sent a Sec-WebSocket-Extensions header but no extension was requested");
					return;
				}
				let extensions;
				try {
					extensions = parse(secWebSocketExtensions);
				} catch (err) {
					abortHandshake(websocket, socket, "Invalid Sec-WebSocket-Extensions header");
					return;
				}
				const extensionNames = Object.keys(extensions);
				if (extensionNames.length !== 1 || extensionNames[0] !== PerMessageDeflate.extensionName) {
					abortHandshake(websocket, socket, "Server indicated an extension that was not requested");
					return;
				}
				try {
					perMessageDeflate.accept(extensions[PerMessageDeflate.extensionName]);
				} catch (err) {
					abortHandshake(websocket, socket, "Invalid Sec-WebSocket-Extensions header");
					return;
				}
				websocket._extensions[PerMessageDeflate.extensionName] = perMessageDeflate;
			}
			websocket.setSocket(socket, head, {
				allowSynchronousEvents: opts.allowSynchronousEvents,
				generateMask: opts.generateMask,
				maxBufferedChunks: opts.maxBufferedChunks,
				maxFragments: opts.maxFragments,
				maxPayload: opts.maxPayload,
				skipUTF8Validation: opts.skipUTF8Validation
			});
		});
		if (opts.finishRequest) opts.finishRequest(req, websocket);
		else req.end();
		return opts;
	}
	/**
	* Emit the `'error'` and `'close'` events.
	*
	* @param {WebSocket} websocket The WebSocket instance
	* @param {Error} err The error to emit
	* @private
	*/
	function emitErrorAndClose(websocket, err) {
		websocket._readyState = WebSocket.CLOSING;
		websocket._errorEmitted = true;
		websocket.emit("error", err);
		websocket.emitClose();
	}
	/**
	* Create a `net.Socket` and initiate a connection.
	*
	* @param {Object} options Connection options
	* @return {net.Socket} The newly created socket used to start the connection
	* @private
	*/
	function netConnect(options) {
		options.path = options.socketPath;
		return net.connect(options);
	}
	/**
	* Create a `tls.TLSSocket` and initiate a connection.
	*
	* @param {Object} options Connection options
	* @return {tls.TLSSocket} The newly created socket used to start the connection
	* @private
	*/
	function tlsConnect(options) {
		options.path = void 0;
		if (!options.servername && options.servername !== "") options.servername = net.isIP(options.host) ? "" : options.host;
		return tls.connect(options);
	}
	/**
	* Abort the handshake and emit an error.
	*
	* @param {WebSocket} websocket The WebSocket instance
	* @param {(http.ClientRequest|net.Socket|tls.Socket)} stream The request to
	*     abort or the socket to destroy
	* @param {String} message The error message
	* @private
	*/
	function abortHandshake(websocket, stream, message) {
		websocket._readyState = WebSocket.CLOSING;
		const err = new Error(message);
		Error.captureStackTrace(err, abortHandshake);
		if (stream.setHeader) {
			stream[kAborted] = true;
			stream.abort();
			if (stream.socket && !stream.socket.destroyed) stream.socket.destroy();
			process.nextTick(emitErrorAndClose, websocket, err);
		} else {
			stream.destroy(err);
			stream.once("error", websocket.emit.bind(websocket, "error"));
			stream.once("close", websocket.emitClose.bind(websocket));
		}
	}
	/**
	* Handle cases where the `ping()`, `pong()`, or `send()` methods are called
	* when the `readyState` attribute is `CLOSING` or `CLOSED`.
	*
	* @param {WebSocket} websocket The WebSocket instance
	* @param {*} [data] The data to send
	* @param {Function} [cb] Callback
	* @private
	*/
	function sendAfterClose(websocket, data, cb) {
		if (data) {
			const length = isBlob(data) ? data.size : toBuffer(data).length;
			if (websocket._socket) websocket._sender._bufferedBytes += length;
			else websocket._bufferedAmount += length;
		}
		if (cb) {
			const err = /* @__PURE__ */ new Error(`WebSocket is not open: readyState ${websocket.readyState} (${readyStates[websocket.readyState]})`);
			process.nextTick(cb, err);
		}
	}
	/**
	* The listener of the `Receiver` `'conclude'` event.
	*
	* @param {Number} code The status code
	* @param {Buffer} reason The reason for closing
	* @private
	*/
	function receiverOnConclude(code, reason) {
		const websocket = this[kWebSocket];
		websocket._closeFrameReceived = true;
		websocket._closeCode = code;
		if (reason.length === 0) websocket._closeMessage = EMPTY_BUFFER;
		else {
			websocket._closeMessage = Buffer.allocUnsafeSlow(reason.length);
			websocket._closeMessage.set(reason);
		}
		if (websocket._socket[kWebSocket] === void 0) return;
		websocket._socket.removeListener("data", socketOnData);
		process.nextTick(resume, websocket._socket);
		if (code === 1005) websocket.close();
		else websocket.close(code, reason);
	}
	/**
	* The listener of the `Receiver` `'drain'` event.
	*
	* @private
	*/
	function receiverOnDrain() {
		const websocket = this[kWebSocket];
		if (!websocket.isPaused) websocket._socket.resume();
	}
	/**
	* The listener of the `Receiver` `'error'` event.
	*
	* @param {(RangeError|Error)} err The emitted error
	* @private
	*/
	function receiverOnError(err) {
		const websocket = this[kWebSocket];
		if (websocket._socket[kWebSocket] !== void 0) {
			websocket._socket.removeListener("data", socketOnData);
			process.nextTick(resume, websocket._socket);
			websocket.close(err[kStatusCode]);
		}
		if (!websocket._errorEmitted) {
			websocket._errorEmitted = true;
			websocket.emit("error", err);
		}
	}
	/**
	* The listener of the `Receiver` `'finish'` event.
	*
	* @private
	*/
	function receiverOnFinish() {
		this[kWebSocket].emitClose();
	}
	/**
	* The listener of the `Receiver` `'message'` event.
	*
	* @param {Buffer|ArrayBuffer|Buffer[])} data The message
	* @param {Boolean} isBinary Specifies whether the message is binary or not
	* @private
	*/
	function receiverOnMessage(data, isBinary) {
		this[kWebSocket].emit("message", data, isBinary);
	}
	/**
	* The listener of the `Receiver` `'ping'` event.
	*
	* @param {Buffer} data The data included in the ping frame
	* @private
	*/
	function receiverOnPing(data) {
		const websocket = this[kWebSocket];
		if (websocket._autoPong && websocket.readyState === WebSocket.OPEN) {
			if (websocket._maxPendingAutoPongs > 0 && websocket._pendingAutoPongs >= websocket._maxPendingAutoPongs) websocket.terminate();
			else {
				websocket._pendingAutoPongs++;
				websocket.pong(data, !this._isServer, websocket._autoPongComplete);
			}
		}
		websocket.emit("ping", data);
	}
	/**
	* The callback for automatic pong responses.
	*
	* @param {WebSocket} websocket The WebSocket instance
	* @private
	*/
	function autoPongComplete(websocket) {
		websocket._pendingAutoPongs--;
	}
	/**
	* The listener of the `Receiver` `'pong'` event.
	*
	* @param {Buffer} data The data included in the pong frame
	* @private
	*/
	function receiverOnPong(data) {
		this[kWebSocket].emit("pong", data);
	}
	/**
	* Resume a readable stream
	*
	* @param {Readable} stream The readable stream
	* @private
	*/
	function resume(stream) {
		stream.resume();
	}
	/**
	* The `Sender` error event handler.
	*
	* @param {Error} err The error
	* @private
	*/
	function senderOnError(err) {
		const websocket = this[kWebSocket];
		if (websocket.readyState === WebSocket.CLOSED) return;
		if (websocket.readyState === WebSocket.OPEN) {
			websocket._readyState = WebSocket.CLOSING;
			setCloseTimer(websocket);
		}
		this._socket.end();
		if (!websocket._errorEmitted) {
			websocket._errorEmitted = true;
			websocket.emit("error", err);
		}
	}
	/**
	* Set a timer to destroy the underlying raw socket of a WebSocket.
	*
	* @param {WebSocket} websocket The WebSocket instance
	* @private
	*/
	function setCloseTimer(websocket) {
		websocket._closeTimer = setTimeout(websocket._socket.destroy.bind(websocket._socket), websocket._closeTimeout);
	}
	/**
	* The listener of the socket `'close'` event.
	*
	* @private
	*/
	function socketOnClose() {
		const websocket = this[kWebSocket];
		this.removeListener("close", socketOnClose);
		this.removeListener("data", socketOnData);
		this.removeListener("end", socketOnEnd);
		websocket._readyState = WebSocket.CLOSING;
		if (!this._readableState.endEmitted && !websocket._closeFrameReceived && !websocket._receiver._writableState.errorEmitted && this._readableState.length !== 0) {
			const chunk = this.read(this._readableState.length);
			websocket._receiver.write(chunk);
		}
		websocket._receiver.end();
		this[kWebSocket] = void 0;
		clearTimeout(websocket._closeTimer);
		if (websocket._receiver._writableState.finished || websocket._receiver._writableState.errorEmitted) websocket.emitClose();
		else {
			websocket._receiver.on("error", receiverOnFinish);
			websocket._receiver.on("finish", receiverOnFinish);
		}
	}
	/**
	* The listener of the socket `'data'` event.
	*
	* @param {Buffer} chunk A chunk of data
	* @private
	*/
	function socketOnData(chunk) {
		if (!this[kWebSocket]._receiver.write(chunk)) this.pause();
	}
	/**
	* The listener of the socket `'end'` event.
	*
	* @private
	*/
	function socketOnEnd() {
		const websocket = this[kWebSocket];
		websocket._readyState = WebSocket.CLOSING;
		websocket._receiver.end();
		this.end();
	}
	/**
	* The listener of the socket `'error'` event.
	*
	* @private
	*/
	function socketOnError() {
		const websocket = this[kWebSocket];
		this.removeListener("error", socketOnError);
		this.on("error", NOOP);
		if (websocket) {
			websocket._readyState = WebSocket.CLOSING;
			this.destroy();
		}
	}
}));
// node_modules/ws/lib/stream.js
var require_stream = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	require_websocket();
	var { Duplex } = __require("stream");
	/**
	* Emits the `'close'` event on a stream.
	*
	* @param {Duplex} stream The stream.
	* @private
	*/
	function emitClose(stream) {
		stream.emit("close");
	}
	/**
	* The listener of the `'end'` event.
	*
	* @private
	*/
	function duplexOnEnd() {
		if (!this.destroyed && this._writableState.finished) this.destroy();
	}
	/**
	* The listener of the `'error'` event.
	*
	* @param {Error} err The error
	* @private
	*/
	function duplexOnError(err) {
		this.removeListener("error", duplexOnError);
		this.destroy();
		if (this.listenerCount("error") === 0) this.emit("error", err);
	}
	/**
	* Wraps a `WebSocket` in a duplex stream.
	*
	* @param {WebSocket} ws The `WebSocket` to wrap
	* @param {Object} [options] The options for the `Duplex` constructor
	* @return {Duplex} The duplex stream
	* @public
	*/
	function createWebSocketStream(ws, options) {
		let terminateOnDestroy = true;
		const duplex = new Duplex({
			...options,
			autoDestroy: false,
			emitClose: false,
			objectMode: false,
			writableObjectMode: false
		});
		ws.on("message", function message(msg, isBinary) {
			const data = !isBinary && duplex._readableState.objectMode ? msg.toString() : msg;
			if (!duplex.push(data)) ws.pause();
		});
		ws.once("error", function error(err) {
			if (duplex.destroyed) return;
			terminateOnDestroy = false;
			duplex.destroy(err);
		});
		ws.once("close", function close() {
			if (duplex.destroyed) return;
			duplex.push(null);
		});
		duplex._destroy = function(err, callback) {
			if (ws.readyState === ws.CLOSED) {
				callback(err);
				process.nextTick(emitClose, duplex);
				return;
			}
			let called = false;
			ws.once("error", function error(err) {
				called = true;
				callback(err);
			});
			ws.once("close", function close() {
				if (!called) callback(err);
				process.nextTick(emitClose, duplex);
			});
			if (terminateOnDestroy) ws.terminate();
		};
		duplex._final = function(callback) {
			if (ws.readyState === ws.CONNECTING) {
				ws.once("open", function open() {
					duplex._final(callback);
				});
				return;
			}
			if (ws._socket === null) return;
			if (ws._socket._writableState.finished) {
				callback();
				if (duplex._readableState.endEmitted) duplex.destroy();
			} else {
				ws._socket.once("finish", function finish() {
					callback();
				});
				ws.close();
			}
		};
		duplex._read = function() {
			if (ws.isPaused) ws.resume();
		};
		duplex._write = function(chunk, encoding, callback) {
			if (ws.readyState === ws.CONNECTING) {
				ws.once("open", function open() {
					duplex._write(chunk, encoding, callback);
				});
				return;
			}
			ws.send(chunk, callback);
		};
		duplex.on("end", duplexOnEnd);
		duplex.on("error", duplexOnError);
		return duplex;
	}
	module.exports = createWebSocketStream;
}));
// node_modules/ws/lib/subprotocol.js
var require_subprotocol = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var { tokenChars } = require_validation();
	/**
	* Parses the `Sec-WebSocket-Protocol` header into a set of subprotocol names.
	*
	* @param {String} header The field value of the header
	* @return {Set} The subprotocol names
	* @public
	*/
	function parse(header) {
		const protocols = /* @__PURE__ */ new Set();
		let start = -1;
		let end = -1;
		let i = 0;
		for (; i < header.length; i++) {
			const code = header.charCodeAt(i);
			if (end === -1 && tokenChars[code] === 1) {
				if (start === -1) start = i;
			} else if (i !== 0 && (code === 32 || code === 9)) {
				if (end === -1 && start !== -1) end = i;
			} else if (code === 44) {
				if (start === -1) throw new SyntaxError(`Unexpected character at index ${i}`);
				if (end === -1) end = i;
				const protocol = header.slice(start, end);
				if (protocols.has(protocol)) throw new SyntaxError(`The "${protocol}" subprotocol is duplicated`);
				protocols.add(protocol);
				start = end = -1;
			} else throw new SyntaxError(`Unexpected character at index ${i}`);
		}
		if (start === -1 || end !== -1) throw new SyntaxError("Unexpected end of input");
		const protocol = header.slice(start, i);
		if (protocols.has(protocol)) throw new SyntaxError(`The "${protocol}" subprotocol is duplicated`);
		protocols.add(protocol);
		return protocols;
	}
	module.exports = { parse };
}));
// node_modules/ws/lib/websocket-server.js
var require_websocket_server = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var EventEmitter = __require("events");
	var http = __require("http");
	var { Duplex } = __require("stream");
	var { createHash } = __require("crypto");
	var extension = require_extension();
	var PerMessageDeflate = require_permessage_deflate();
	var subprotocol = require_subprotocol();
	var WebSocket = require_websocket();
	var { CLOSE_TIMEOUT, GUID, kWebSocket } = require_constants();
	var keyRegex = /^[+/0-9A-Za-z]{22}==$/;
	var RUNNING = 0;
	var CLOSING = 1;
	var CLOSED = 2;
	/**
	* Class representing a WebSocket server.
	*
	* @extends EventEmitter
	*/
	var WebSocketServer = class extends EventEmitter {
		/**
		* Create a `WebSocketServer` instance.
		*
		* @param {Object} options Configuration options
		* @param {Boolean} [options.allowSynchronousEvents=true] Specifies whether
		*     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
		*     multiple times in the same tick
		* @param {Boolean} [options.autoPong=true] Specifies whether or not to
		*     automatically send a pong in response to a ping
		* @param {Number} [options.backlog=511] The maximum length of the queue of
		*     pending connections
		* @param {Boolean} [options.clientTracking=true] Specifies whether or not to
		*     track clients
		* @param {Number} [options.closeTimeout=30000] Duration in milliseconds to
		*     wait for the closing handshake to finish after `websocket.close()` is
		*     called
		* @param {Function} [options.handleProtocols] A hook to handle protocols
		* @param {String} [options.host] The hostname where to bind the server
		* @param {Number} [options.maxBufferedChunks=262144] The maximum number of
		*     buffered data chunks
		* @param {Number} [options.maxFragments=16384] The maximum number of message
		*     fragments
		* @param {Number} [options.maxPayload=104857600] The maximum allowed message
		*     size
		* @param {Number} [options.maxPendingAutoPongs=60] The maximum number of
		*     pending automatic pongs
		* @param {Boolean} [options.noServer=false] Enable no server mode
		* @param {String} [options.path] Accept only connections matching this path
		* @param {(Boolean|Object)} [options.perMessageDeflate=false] Enable/disable
		*     permessage-deflate
		* @param {Number} [options.port] The port where to bind the server
		* @param {(http.Server|https.Server)} [options.server] A pre-created HTTP/S
		*     server to use
		* @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
		*     not to skip UTF-8 validation for text and close messages
		* @param {Function} [options.verifyClient] A hook to reject connections
		* @param {Function} [options.WebSocket=WebSocket] Specifies the `WebSocket`
		*     class to use. It must be the `WebSocket` class or class that extends it
		* @param {Function} [callback] A listener for the `listening` event
		*/
		constructor(options, callback) {
			super();
			options = {
				allowSynchronousEvents: true,
				autoPong: true,
				maxBufferedChunks: 262144,
				maxFragments: 16384,
				maxPayload: 0x6400000,
				maxPendingAutoPongs: 60,
				skipUTF8Validation: false,
				perMessageDeflate: false,
				handleProtocols: null,
				clientTracking: true,
				closeTimeout: CLOSE_TIMEOUT,
				verifyClient: null,
				noServer: false,
				backlog: null,
				server: null,
				host: null,
				path: null,
				port: null,
				WebSocket,
				...options
			};
			if (options.port == null && !options.server && !options.noServer || options.port != null && (options.server || options.noServer) || options.server && options.noServer) throw new TypeError("One and only one of the \"port\", \"server\", or \"noServer\" options must be specified");
			if (options.port != null) {
				this._server = http.createServer((req, res) => {
					const body = http.STATUS_CODES[426];
					res.writeHead(426, {
						Connection: "Upgrade",
						"Content-Length": body.length,
						"Content-Type": "text/plain",
						Upgrade: "websocket"
					});
					res.end(body);
				});
				this._server.listen(options.port, options.host, options.backlog, callback);
			} else if (options.server) this._server = options.server;
			if (this._server) {
				const emitConnection = this.emit.bind(this, "connection");
				this._removeListeners = addListeners(this._server, {
					listening: this.emit.bind(this, "listening"),
					error: this.emit.bind(this, "error"),
					upgrade: (req, socket, head) => {
						this.handleUpgrade(req, socket, head, emitConnection);
					}
				});
			}
			if (options.perMessageDeflate === true) options.perMessageDeflate = {};
			if (options.clientTracking) {
				this.clients = /* @__PURE__ */ new Set();
				this._shouldEmitClose = false;
			}
			this.options = options;
			this._state = RUNNING;
		}
		/**
		* Returns the bound address, the address family name, and port of the server
		* as reported by the operating system if listening on an IP socket.
		* If the server is listening on a pipe or UNIX domain socket, the name is
		* returned as a string.
		*
		* @return {(Object|String|null)} The address of the server
		* @public
		*/
		address() {
			if (this.options.noServer) throw new Error("The server is operating in \"noServer\" mode");
			if (!this._server) return null;
			return this._server.address();
		}
		/**
		* Stop the server from accepting new connections and emit the `'close'` event
		* when all existing connections are closed.
		*
		* @param {Function} [cb] A one-time listener for the `'close'` event
		* @public
		*/
		close(cb) {
			if (this._state === CLOSED) {
				if (cb) this.once("close", () => {
					cb(/* @__PURE__ */ new Error("The server is not running"));
				});
				process.nextTick(emitClose, this);
				return;
			}
			if (cb) this.once("close", cb);
			if (this._state === CLOSING) return;
			this._state = CLOSING;
			if (this.options.noServer || this.options.server) {
				if (this._server) {
					this._removeListeners();
					this._removeListeners = this._server = null;
				}
				if (this.clients) {
					if (!this.clients.size) process.nextTick(emitClose, this);
					else this._shouldEmitClose = true;
				} else process.nextTick(emitClose, this);
			} else {
				const server = this._server;
				this._removeListeners();
				this._removeListeners = this._server = null;
				server.close(() => {
					emitClose(this);
				});
			}
		}
		/**
		* See if a given request should be handled by this server instance.
		*
		* @param {http.IncomingMessage} req Request object to inspect
		* @return {Boolean} `true` if the request is valid, else `false`
		* @public
		*/
		shouldHandle(req) {
			if (this.options.path) {
				const index = req.url.indexOf("?");
				if ((index !== -1 ? req.url.slice(0, index) : req.url) !== this.options.path) return false;
			}
			return true;
		}
		/**
		* Handle a HTTP Upgrade request.
		*
		* @param {http.IncomingMessage} req The request object
		* @param {Duplex} socket The network socket between the server and client
		* @param {Buffer} head The first packet of the upgraded stream
		* @param {Function} cb Callback
		* @public
		*/
		handleUpgrade(req, socket, head, cb) {
			socket.on("error", socketOnError);
			const key = req.headers["sec-websocket-key"];
			const upgrade = req.headers.upgrade;
			const version = req.headers["sec-websocket-version"];
			if (req.method !== "GET") {
				abortHandshakeOrEmitwsClientError(this, req, socket, 405, "Invalid HTTP method", { Allow: "GET" });
				return;
			}
			if (upgrade === void 0 || upgrade.toLowerCase() !== "websocket") {
				abortHandshakeOrEmitwsClientError(this, req, socket, 400, "Invalid Upgrade header");
				return;
			}
			if (key === void 0 || !keyRegex.test(key)) {
				abortHandshakeOrEmitwsClientError(this, req, socket, 400, "Missing or invalid Sec-WebSocket-Key header");
				return;
			}
			if (version !== "13" && version !== "8") {
				abortHandshakeOrEmitwsClientError(this, req, socket, 400, "Missing or invalid Sec-WebSocket-Version header", { "Sec-WebSocket-Version": "13, 8" });
				return;
			}
			if (!this.shouldHandle(req)) {
				abortHandshake(socket, 400);
				return;
			}
			const secWebSocketProtocol = req.headers["sec-websocket-protocol"];
			let protocols = /* @__PURE__ */ new Set();
			if (secWebSocketProtocol !== void 0) try {
				protocols = subprotocol.parse(secWebSocketProtocol);
			} catch (err) {
				abortHandshakeOrEmitwsClientError(this, req, socket, 400, "Invalid Sec-WebSocket-Protocol header");
				return;
			}
			const secWebSocketExtensions = req.headers["sec-websocket-extensions"];
			const extensions = {};
			if (this.options.perMessageDeflate && secWebSocketExtensions !== void 0) {
				const perMessageDeflate = new PerMessageDeflate({
					...this.options.perMessageDeflate,
					isServer: true,
					maxPayload: this.options.maxPayload
				});
				try {
					const offers = extension.parse(secWebSocketExtensions);
					if (offers[PerMessageDeflate.extensionName]) {
						perMessageDeflate.accept(offers[PerMessageDeflate.extensionName]);
						extensions[PerMessageDeflate.extensionName] = perMessageDeflate;
					}
				} catch (err) {
					abortHandshakeOrEmitwsClientError(this, req, socket, 400, "Invalid or unacceptable Sec-WebSocket-Extensions header");
					return;
				}
			}
			if (this.options.verifyClient) {
				const info = {
					origin: req.headers[`${version === "8" ? "sec-websocket-origin" : "origin"}`],
					secure: !!(req.socket.authorized || req.socket.encrypted),
					req
				};
				if (this.options.verifyClient.length === 2) {
					this.options.verifyClient(info, (verified, code, message, headers) => {
						if (!verified) return abortHandshake(socket, code || 401, message, headers);
						this.completeUpgrade(extensions, key, protocols, req, socket, head, cb);
					});
					return;
				}
				if (!this.options.verifyClient(info)) return abortHandshake(socket, 401);
			}
			this.completeUpgrade(extensions, key, protocols, req, socket, head, cb);
		}
		/**
		* Upgrade the connection to WebSocket.
		*
		* @param {Object} extensions The accepted extensions
		* @param {String} key The value of the `Sec-WebSocket-Key` header
		* @param {Set} protocols The subprotocols
		* @param {http.IncomingMessage} req The request object
		* @param {Duplex} socket The network socket between the server and client
		* @param {Buffer} head The first packet of the upgraded stream
		* @param {Function} cb Callback
		* @throws {Error} If called more than once with the same socket
		* @private
		*/
		completeUpgrade(extensions, key, protocols, req, socket, head, cb) {
			if (!socket.readable || !socket.writable) return socket.destroy();
			if (socket[kWebSocket]) throw new Error("server.handleUpgrade() was called more than once with the same socket, possibly due to a misconfiguration");
			if (this._state > RUNNING) return abortHandshake(socket, 503);
			const headers = [
				"HTTP/1.1 101 Switching Protocols",
				"Upgrade: websocket",
				"Connection: Upgrade",
				`Sec-WebSocket-Accept: ${createHash("sha1").update(key + GUID).digest("base64")}`
			];
			const ws = new this.options.WebSocket(null, void 0, this.options);
			if (protocols.size) {
				const protocol = this.options.handleProtocols ? this.options.handleProtocols(protocols, req) : protocols.values().next().value;
				if (protocol) {
					headers.push(`Sec-WebSocket-Protocol: ${protocol}`);
					ws._protocol = protocol;
				}
			}
			if (extensions[PerMessageDeflate.extensionName]) {
				const params = extensions[PerMessageDeflate.extensionName].params;
				const value = extension.format({ [PerMessageDeflate.extensionName]: [params] });
				headers.push(`Sec-WebSocket-Extensions: ${value}`);
				ws._extensions = extensions;
			}
			this.emit("headers", headers, req);
			socket.write(headers.concat("\r\n").join("\r\n"));
			socket.removeListener("error", socketOnError);
			ws.setSocket(socket, head, {
				allowSynchronousEvents: this.options.allowSynchronousEvents,
				maxBufferedChunks: this.options.maxBufferedChunks,
				maxFragments: this.options.maxFragments,
				maxPayload: this.options.maxPayload,
				skipUTF8Validation: this.options.skipUTF8Validation
			});
			if (this.clients) {
				this.clients.add(ws);
				ws.on("close", () => {
					this.clients.delete(ws);
					if (this._shouldEmitClose && !this.clients.size) process.nextTick(emitClose, this);
				});
			}
			cb(ws, req);
		}
	};
	module.exports = WebSocketServer;
	/**
	* Add event listeners on an `EventEmitter` using a map of <event, listener>
	* pairs.
	*
	* @param {EventEmitter} server The event emitter
	* @param {Object.<String, Function>} map The listeners to add
	* @return {Function} A function that will remove the added listeners when
	*     called
	* @private
	*/
	function addListeners(server, map) {
		for (const event of Object.keys(map)) server.on(event, map[event]);
		return function removeListeners() {
			for (const event of Object.keys(map)) server.removeListener(event, map[event]);
		};
	}
	/**
	* Emit a `'close'` event on an `EventEmitter`.
	*
	* @param {EventEmitter} server The event emitter
	* @private
	*/
	function emitClose(server) {
		server._state = CLOSED;
		server.emit("close");
	}
	/**
	* Handle socket errors.
	*
	* @private
	*/
	function socketOnError() {
		this.destroy();
	}
	/**
	* Close the connection when preconditions are not fulfilled.
	*
	* @param {Duplex} socket The socket of the upgrade request
	* @param {Number} code The HTTP response status code
	* @param {String} [message] The HTTP response body
	* @param {Object} [headers] Additional HTTP response headers
	* @private
	*/
	function abortHandshake(socket, code, message, headers) {
		message = message || http.STATUS_CODES[code];
		headers = {
			Connection: "close",
			"Content-Type": "text/html",
			"Content-Length": Buffer.byteLength(message),
			...headers
		};
		socket.once("finish", socket.destroy);
		socket.end(`HTTP/1.1 ${code} ${http.STATUS_CODES[code]}\r\n` + Object.keys(headers).map((h) => `${h}: ${headers[h]}`).join("\r\n") + "\r\n\r\n" + message);
	}
	/**
	* Emit a `'wsClientError'` event on a `WebSocketServer` if there is at least
	* one listener for it, otherwise call `abortHandshake()`.
	*
	* @param {WebSocketServer} server The WebSocket server
	* @param {http.IncomingMessage} req The request object
	* @param {Duplex} socket The socket of the upgrade request
	* @param {Number} code The HTTP response status code
	* @param {String} message The HTTP response body
	* @param {Object} [headers] The HTTP response headers
	* @private
	*/
	function abortHandshakeOrEmitwsClientError(server, req, socket, code, message, headers) {
		if (server.listenerCount("wsClientError")) {
			const err = new Error(message);
			Error.captureStackTrace(err, abortHandshakeOrEmitwsClientError);
			server.emit("wsClientError", err, socket, req);
		} else abortHandshake(socket, code, message, headers);
	}
}));
require_stream();
require_extension();
require_permessage_deflate();
require_receiver();
require_sender();
require_subprotocol();
require_websocket();
var import_websocket_server = /* @__PURE__ */ __toESM(require_websocket_server(), 1);
// src/settings.ts
/** What all throwables have in common. */
var thrown = {
	kind: "throwable",
	slot: 4,
	screenPosition: [
		.15,
		-.105,
		-.36
	],
	screenTurn: [
		6,
		14,
		-6
	],
	drawTime: .6,
	speed: .98,
	push: 1
};
var settings = {
	graphics: {
		maxPixelRatio: 1,
		smoothEdges: false,
		levels: {
			low: {
				shadows: false,
				soft: false,
				fogSteps: 7,
				mirrors: false,
				bloom: false,
				lamps: 4,
				scale: .75,
				grass: .5,
				rain: .4
			},
			medium: {
				shadows: true,
				soft: true,
				fogSteps: 12,
				mirrors: true,
				bloom: true,
				lamps: 6,
				scale: 1,
				grass: .8,
				rain: .7
			},
			high: {
				shadows: true,
				soft: true,
				fogSteps: 20,
				mirrors: true,
				bloom: true,
				lamps: 8,
				scale: 1,
				grass: 1,
				rain: 1
			}
		},
		floorSharpness: 16,
		textureDetail: -1.2
	},
	light: {
		pixel: .0625,
		glowFrom: 1.6,
		wantedFps: 60,
		lowestScale: .5,
		muzzle: {
			color: "#ffc585",
			strength: 3.8,
			range: 15,
			time: .09,
			onHands: .5
		},
		workbenchBlur: 20,
		torch: {
			color: "#fff1d2",
			strength: 4,
			range: 42,
			inner: 11,
			outer: 21
		},
		laser: {
			reach: 120,
			dot: .022,
			beam: .4
		},
		bloom: {
			from: 1.15,
			strength: .55
		},
		shadows: {
			sunSize: 2048,
			sunReach: 62,
			peopleReach: 40,
			torchSize: 512,
			lampSize: 384,
			lampPeopleSize: 640
		},
		lamps: {
			street: {
				color: "#ffc37a",
				strength: 3.4,
				range: 15,
				glow: 7
			},
			lantern: {
				color: "#ffb05c",
				strength: 1.7,
				range: 9,
				glow: 6
			},
			garden: {
				color: "#ffb868",
				strength: 1.5,
				range: 8,
				glow: 6
			},
			ceiling: {
				color: "#ffd9a0",
				strength: 1.7,
				range: 9,
				glow: 6
			}
		},
		looks: {
			dock: {
				ambient: "#59627d",
				around: .8,
				sun: "#8796c4",
				sunStrength: .3,
				from: [
					.25,
					1,
					.18
				]
			},
			valley: {
				ambient: "#46598c",
				around: .62,
				sun: "#7f9fe0",
				sunStrength: .42,
				from: [
					.45,
					.74,
					.5
				]
			},
			duel: {
				ambient: "#a9b6cf",
				around: .62,
				sun: "#ffdca6",
				sunStrength: .86,
				from: [
					.5,
					.92,
					.36
				],
				flashes: .3
			},
			range: {
				ambient: "#b8b4ae",
				around: .6,
				sun: "#000000",
				sunStrength: 0,
				from: [
					0,
					1,
					0
				],
				lamps: 2.6
			}
		}
	},
	air: {
		dock: {
			wind: {
				from: 1.2,
				speed: 2.6,
				gusts: 5.5
			},
			fog: {
				color: "#8c9cb8",
				air: .011,
				ground: .07,
				bottom: -2.4,
				height: 1.9,
				patches: .85,
				size: 11,
				inside: .007,
				sun: .5,
				lamps: 1,
				reach: 65
			}
		},
		valley: {
			wind: {
				from: .7,
				speed: 1.1,
				gusts: 2.2
			},
			fog: {
				color: "#7d93c4",
				air: .0025,
				ground: .13,
				bottom: 0,
				height: 1.1,
				hugs: true,
				lowland: [6.5, 11],
				patches: 1,
				size: 17,
				inside: .005,
				sun: .8,
				lamps: 1,
				reach: 100
			}
		},
		duel: {
			wind: {
				from: 2.4,
				speed: 1.6,
				gusts: 2.6
			},
			fog: {
				color: "#e2c08c",
				air: .003,
				ground: .035,
				bottom: -1.5,
				height: 1.5,
				patches: 1,
				size: 9,
				inside: .012,
				sun: .75,
				lamps: 1,
				reach: 55
			}
		},
		range: { fog: {
			color: "#b9b2a4",
			air: 0,
			ground: 0,
			bottom: 0,
			height: 1,
			patches: .5,
			size: 6,
			inside: .0035,
			sun: 0,
			lamps: .8,
			reach: 45
		} }
	},
	rain: {
		drops: 6500,
		splashes: 900,
		reach: 9,
		height: 7,
		fall: 9.5,
		far: .85,
		lightningEvery: 26
	},
	camera: {
		fieldOfView: 74,
		nearestVisible: .05,
		farthestVisible: 420
	},
	player: {
		health: 100,
		respawnTime: 3.6,
		stepGlideTime: .08,
		bodyRadius: .4,
		cameraWallGap: .15
	},
	mouse: {
		sensitivity: 1.5,
		aimSensitivity: 1,
		degreesPerCount: .022,
		maxLookUpDown: 89,
		ignoreAfterClickIn: .15
	},
	movement: {
		runSpeed: 6.35,
		walkSpeed: 3.3,
		crouchSpeed: 2.15,
		proneSpeed: .9,
		acceleration: 5.5,
		friction: 5.2,
		stopSpeed: 2.03,
		jumpSpeed: 7.67,
		gravity: 20.3,
		airAcceleration: 12,
		airSteerSpeed: .76,
		landingSpeedKept: .85,
		stepHeight: .35,
		crouchJumpLift: .23
	},
	stance: {
		standingEyeHeight: 1.63,
		crouchingEyeHeight: 1.17,
		proneEyeHeight: .35,
		headAboveEyes: .2,
		crouchTime: .15,
		proneTime: .5
	},
	lean: {
		sideDistance: .35,
		tiltAngle: 12,
		leanTime: .15
	},
	viewmodel: {
		fieldOfView: 50,
		clipBlendTime: .12,
		fireBlendTime: .015,
		maxLowerScreen: .4
	},
	calm: {
		downTime: .65,
		upTime: .14,
		lightOn: .8,
		poses: {
			rifle: {
				move: [
					-.028,
					-.032,
					.012
				],
				turn: [
					-15,
					15,
					6
				]
			},
			pistol: {
				move: [
					-.018,
					-.034,
					.02
				],
				turn: [
					-19,
					7,
					2
				]
			},
			knife: {
				move: [
					.025,
					-.055,
					.02
				],
				turn: [
					-26,
					8,
					-16
				]
			},
			throwable: {
				move: [
					.02,
					-.06,
					.03
				],
				turn: [
					-12,
					6,
					-8
				]
			}
		}
	},
	fightTime: 4,
	slots: [
		"Primary",
		"Pistol",
		"Knife",
		"Throwables",
		"Bomb"
	],
	loadout: [
		"ak",
		"glock",
		"bayonet",
		"smoke",
		"flash",
		"impact",
		"molotov"
	],
	wearing: [
		"olive-jacket",
		"cargo-pants",
		"brown-boots",
		"backpack-1"
	],
	wardrobe: [
		"red-dot",
		"mini-dot",
		"holo",
		"scope-2x",
		"scope-4x",
		"scope-8x",
		"scope-12x",
		"flashlight",
		"laser",
		"laser-green",
		"light-laser",
		"ak-mag-45",
		"ak-drum-75",
		"glock-mag-33",
		"glock-drum-50",
		"plate-carrier",
		"operator-helmet",
		"tactical-gloves",
		"balaclava"
	],
	soldWith: { awp: "awp+awp-scope" },
	hitParts: {
		head: 4,
		body: 1,
		stomach: 1.25,
		legs: .75
	},
	damageDropEvery: 12.7,
	weapons: {
		ak: {
			kind: "gun",
			slot: 1,
			label: "AK-47",
			screenPosition: [
				.135,
				-.15,
				-.4
			],
			screenTurn: [
				1.5,
				5,
				0
			],
			automatic: true,
			roundsPerMinute: 600,
			magazineSize: 30,
			spareMagazines: 3,
			reloadTime: 2.47,
			drawTime: 1,
			speed: .86,
			damage: 36,
			keepsDamage: .98,
			push: 1,
			shotSound: "shot",
			hipSpread: 0,
			spraySpread: .25,
			movingSpread: 5,
			jumpingSpread: 7,
			boltAction: false,
			accurateShare: .34,
			viewKick: .45,
			viewKickTime: .035,
			gunKick: .6,
			recoveryTime: .5,
			recoilPattern: [
				[0, 0],
				[.1, .4],
				[0, 1.2],
				[.1, 2.5],
				[0, 3.9],
				[-.3, 5.2],
				[-.5, 6.4],
				[-.9, 7.3],
				[-.5, 7.9],
				[.8, 8],
				[1.7, 8.1],
				[1.3, 8.5],
				[1.9, 8.7],
				[2.9, 8.5],
				[3, 8.7],
				[1.4, 8.8],
				[.6, 9],
				[0, 9.3],
				[-1.1, 9.3],
				[-2.2, 8.9],
				[-1.5, 8.8],
				[-1.8, 9],
				[-1.5, 9.3],
				[-1.2, 9.5],
				[-1.9, 9.4],
				[-2.1, 9.6],
				[-1.3, 9.6],
				[.2, 9.5],
				[1.7, 8.8],
				[2.1, 8.8]
			]
		},
		glock: {
			kind: "gun",
			slot: 2,
			label: "Glock-18",
			screenPosition: [
				.09,
				-.092,
				-.32
			],
			screenTurn: [
				1.5,
				4,
				0
			],
			automatic: false,
			roundsPerMinute: 400,
			magazineSize: 20,
			spareMagazines: 3,
			reloadTime: 2.27,
			drawTime: 1,
			speed: .96,
			damage: 30,
			keepsDamage: .85,
			push: .7,
			shotSound: "pistolShot",
			hipSpread: 0,
			spraySpread: .6,
			boltAction: false,
			movingSpread: 1,
			jumpingSpread: 4,
			accurateShare: .34,
			viewKick: .5,
			viewKickTime: .03,
			gunKick: 1.2,
			recoveryTime: .3,
			recoilPattern: [
				[0, 0],
				[.1, .6],
				[-.1, 1.1],
				[.2, 1.6],
				[0, 2],
				[-.3, 2.3],
				[-.1, 2.6],
				[.3, 2.8],
				[.5, 3],
				[.2, 3.1],
				[-.2, 3.2]
			]
		},
		awp: {
			kind: "gun",
			slot: 1,
			label: "AWP",
			screenPosition: [
				.14,
				-.185,
				-.4
			],
			screenTurn: [
				1.5,
				5,
				0
			],
			automatic: false,
			roundsPerMinute: 41.2,
			magazineSize: 5,
			spareMagazines: 3,
			reloadTime: 3.67,
			drawTime: 1.25,
			speed: .8,
			damage: 115,
			keepsDamage: .99,
			push: 2.1,
			shotSound: "awpShot",
			hipSpread: 3.6,
			spraySpread: 0,
			movingSpread: 9,
			jumpingSpread: 12,
			boltAction: true,
			accurateShare: .3,
			viewKick: .6,
			viewKickTime: .03,
			gunKick: 1.4,
			recoveryTime: .55,
			recoilPattern: [
				[0, 0],
				[.2, 3.4],
				[-.1, 5]
			]
		},
		deagle: {
			kind: "gun",
			slot: 2,
			label: "Desert Eagle",
			screenPosition: [
				.095,
				-.1,
				-.34
			],
			screenTurn: [
				1.5,
				4,
				0
			],
			automatic: false,
			roundsPerMinute: 267,
			magazineSize: 7,
			spareMagazines: 5,
			reloadTime: 2.2,
			drawTime: 1,
			speed: .92,
			damage: 53,
			keepsDamage: .85,
			push: 1.5,
			shotSound: "deagleShot",
			hipSpread: 0,
			spraySpread: 2.4,
			movingSpread: 4.6,
			jumpingSpread: 9,
			boltAction: false,
			accurateShare: .34,
			viewKick: .55,
			viewKickTime: .03,
			gunKick: 1.2,
			recoveryTime: .5,
			recoilPattern: [
				[0, 0],
				[.3, 3.6],
				[-.4, 6],
				[.5, 7.6],
				[.1, 8.6]
			]
		},
		bayonet: {
			kind: "knife",
			slot: 3,
			label: "Bayonet",
			screenPosition: [
				.15,
				-.135,
				-.36
			],
			screenTurn: [
				38,
				28,
				-18
			],
			drawTime: 1,
			speed: 1,
			push: .45,
			swingSound: "knifeSwing",
			hitSound: "knifeHit",
			wallSound: "knifeWall",
			wound: "cut",
			slash: {
				first: 40,
				next: 25,
				back: 90,
				reach: 1.63,
				pauseMissed: .4,
				pauseHit: .5
			},
			stab: {
				first: 65,
				next: 65,
				back: 180,
				reach: 1.22,
				pauseMissed: 1,
				pauseHit: 1.1
			},
			freshAfter: .4,
			width: .4
		},
		hands: {
			kind: "knife",
			slot: 0,
			label: "Hands",
			screenPosition: [
				0,
				0,
				-.4
			],
			screenTurn: [
				0,
				0,
				0
			],
			drawTime: .25,
			speed: 1,
			push: .5,
			swingSound: "knifeSwing",
			hitSound: "punch",
			wallSound: "punch",
			wound: "bruise",
			slash: {
				first: 5,
				next: 5,
				back: 5,
				reach: 1.5,
				pauseMissed: .28,
				pauseHit: .28
			},
			freshAfter: .4,
			width: .3
		},
		smoke: {
			...thrown,
			label: "Smoke grenade",
			count: 1,
			fuse: 1.6,
			bounce: .42
		},
		flash: {
			...thrown,
			label: "Flashbang",
			count: 2,
			fuse: 1.6,
			bounce: .48
		},
		impact: {
			...thrown,
			label: "Grenade",
			count: 2,
			fuse: 2,
			bounce: .42
		},
		molotov: {
			...thrown,
			label: "Molotov",
			count: 1,
			fuse: 4,
			bounce: .15
		}
	},
	ownLegs: {
		behind: .14,
		behindLookingDown: .34,
		behindLying: .6,
		bendBack: 11
	},
	turning: {
		most: 42,
		speed: 9
	},
	sway: {
		perTurn: .03,
		most: 7,
		stepLean: 4.2,
		stepShift: .014,
		turnShift: .0016,
		stiffness: 130,
		damping: 15,
		walk: .011,
		whileAiming: .12
	},
	killCam: {
		watchTime: .9,
		flyTime: .5,
		distance: 2.7,
		fieldOfView: 42
	},
	loot: {
		reach: 2.4,
		comesBack: 60
	},
	piercing: {
		woodKeeps: .4,
		thickest: 1.6,
		most: 2
	},
	dropping: {
		speed: 3.4,
		time: 60,
		most: 16,
		gravity: 13,
		friction: .55,
		bounce: .28,
		longest: 7
	},
	throwing: {
		speed: 17.5,
		lobSpeed: 7.5,
		gravity: 11,
		size: .05,
		smoke: {
			radius: 3.7,
			time: 17,
			growTime: 1.1
		},
		flash: {
			reach: 34,
			time: 3.6
		},
		impact: {
			damage: 98,
			reach: 6.5,
			push: 2.4
		},
		molotov: {
			radius: 2.7,
			time: 7,
			damage: 9,
			every: .22
		}
	},
	attachments: {
		"red-dot": {
			kind: "sight",
			label: "Red dot sight",
			fits: [
				"ak",
				"glock",
				"deagle",
				"awp"
			],
			zoom: 1.25
		},
		"mini-dot": {
			kind: "sight",
			label: "Mini red dot",
			fits: [
				"glock",
				"deagle",
				"ak",
				"awp"
			],
			zoom: 1.2
		},
		holo: {
			kind: "sight",
			label: "Holographic sight",
			fits: [
				"ak",
				"deagle",
				"awp"
			],
			zoom: 1.45
		},
		"scope-2x": {
			kind: "sight",
			label: "2x scope",
			fits: [
				"ak",
				"deagle",
				"awp"
			],
			zoom: 2,
			scope: true
		},
		"pistol-scope": {
			kind: "sight",
			label: "Pistol scope (2.5x)",
			fits: ["deagle"],
			zoom: 2.5,
			scope: true,
			speed: .99
		},
		"scope-4x": {
			kind: "sight",
			label: "4x scope",
			fits: ["ak", "awp"],
			zoom: 4,
			scope: true
		},
		"scope-8x": {
			kind: "sight",
			label: "8x scope",
			fits: ["ak", "awp"],
			zoom: 8,
			scope: true,
			speed: .97
		},
		"awp-scope": {
			kind: "sight",
			label: "AWP scope (2.75x / 8x)",
			fits: ["awp"],
			zoom: 2.75,
			zooms: [2.75, 8],
			scope: true
		},
		"scope-12x": {
			kind: "sight",
			label: "Long scope (6x / 12x)",
			fits: ["awp", "ak"],
			zoom: 6,
			zooms: [6, 12],
			scope: true,
			speed: .97
		},
		"ak-mag-45": {
			kind: "magazine",
			label: "AK long magazine (45)",
			fits: ["ak"],
			rounds: 45,
			speed: .98
		},
		"ak-drum-75": {
			kind: "magazine",
			label: "AK drum (75)",
			fits: ["ak"],
			rounds: 75,
			speed: .93
		},
		"glock-mag-33": {
			kind: "magazine",
			label: "Glock long magazine (33)",
			fits: ["glock"],
			rounds: 33
		},
		"glock-drum-50": {
			kind: "magazine",
			label: "Glock drum (50)",
			fits: ["glock"],
			rounds: 50,
			speed: .97
		},
		"awp-mag-10": {
			kind: "magazine",
			label: "AWP long magazine (10)",
			fits: ["awp"],
			rounds: 10,
			speed: .97
		},
		flashlight: {
			kind: "light",
			label: "Flashlight",
			fits: [
				"ak",
				"glock",
				"deagle",
				"awp"
			],
			torch: true
		},
		laser: {
			kind: "light",
			label: "Red laser",
			fits: [
				"ak",
				"glock",
				"deagle",
				"awp"
			],
			laser: "#ff2a1c",
			steadier: .7
		},
		"laser-green": {
			kind: "light",
			label: "Green laser",
			fits: [
				"ak",
				"glock",
				"deagle",
				"awp"
			],
			laser: "#2cff4a",
			steadier: .7
		},
		"light-laser": {
			kind: "light",
			label: "Flashlight + laser",
			fits: [
				"ak",
				"glock",
				"deagle",
				"awp"
			],
			torch: true,
			laser: "#ff2a1c",
			steadier: .7,
			speed: .99
		},
		"deagle-mag-12": {
			kind: "magazine",
			label: "Deagle long magazine (12)",
			fits: ["deagle"],
			rounds: 12
		}
	},
	effects: {
		markCount: 60,
		markSize: .09,
		flashTime: .03,
		flashSize: 1,
		casingCount: 8,
		casingSpeed: [
			1.7,
			1.1,
			.35
		],
		casingGravity: 9.8,
		casingTime: .5
	},
	valley: {
		sun: [
			.45,
			.74,
			.5
		],
		shadowSide: .46,
		skyTop: "#070b1c",
		clouds: "#2b3658",
		hazeColor: "#1f2c4e",
		hazeFrom: 70,
		hazeTo: 380,
		waterHeight: -.35,
		glassOpacity: .28,
		grass: {
			reach: 28,
			spacing: .6
		}
	},
	match: {
		bots: {
			duel: 1,
			valley: 3,
			dock: 3
		},
		map: "duel"
	},
	deathmatch: {
		maps: ["dock"],
		kills: 50,
		minutes: 10,
		resultTime: 12,
		spawnProtection: 1.5
	},
	online: {
		server: "https://liav-fps.onrender.com",
		playersPerRoom: 4,
		rooms: [
			{
				id: "dock-1",
				name: "Dock 1",
				map: "dock"
			},
			{
				id: "dock-2",
				name: "Dock 2",
				map: "dock"
			},
			{
				id: "duel-1",
				name: "Duel arena",
				map: "duel"
			}
		],
		sendsPerSecond: 30,
		delay: [.06, .35],
		mostLookBack: .6,
		idleTime: 90
	},
	bot: {
		throws: .3,
		health: 100,
		respawnTime: 3,
		weapons: [
			"ak",
			"ak+red-dot+laser",
			"ak+flashlight",
			"ak+holo+light-laser",
			"awp+awp-scope"
		],
		sidearms: [
			"glock",
			"deagle",
			"glock+flashlight"
		],
		pistolBelow: 25,
		calmTime: 1.5,
		reactionTime: .5,
		aimError: 3,
		aimSettleTime: .9,
		turnSpeed: 260,
		recoilControl: .75,
		burst: [3, 7],
		burstPause: [.25, .6],
		viewAngle: 110,
		viewDistance: 95,
		hearingDistance: 50,
		memory: 5,
		walksSlowly: false
	},
	doors: {
		open: 96,
		peek: 27,
		speed: 5.2,
		thickness: .06,
		reach: 2.1,
		marks: 14
	},
	range: {
		health: 100,
		still: [
			[-7.4, -6],
			[2.2, -6],
			[-4.2, -16],
			[5.4, -16],
			[-7.4, -26],
			[2.2, -26],
			[-1, -41],
			[5.4, -41],
			[14.6, 13.4],
			[18.6, 10.4],
			[15.4, 6.4],
			[11, -4.6],
			[15.8, -1.4],
			[19.4, -5.4]
		],
		moving: [
			{
				x: -1,
				z: -11,
				reach: 6,
				speed: 2.5
			},
			{
				x: -1,
				z: -21,
				reach: 7,
				speed: 4.5
			},
			{
				x: -1,
				z: -34,
				reach: 7,
				speed: 3.4
			}
		],
		endlessMagazines: true,
		marksPerTarget: 12,
		stores: {
			guns: {
				title: "GUNS",
				at: [-8.78, 10.3],
				turn: 90,
				width: 8.7,
				height: 3.35,
				cell: [1.05, .66]
			},
			clothes: {
				title: "CLOTHES",
				at: [-.6, 15.78],
				turn: 180,
				width: 8.7,
				height: 3.35,
				cell: [.93, .66]
			}
		},
		storeReach: 3.2,
		distances: [
			10,
			20,
			30,
			45
		],
		mirror: {
			at: [5.6, 14.6],
			turn: 0
		},
		fallTime: .3,
		downTime: 1.2,
		riseTime: .3,
		colors: {
			head: "#d9713c",
			body: "#c9c2b0",
			stomach: "#b5ad98",
			legs: "#6d7f8f"
		}
	},
	sound: {
		halfLoudAt: 11,
		carries: {
			awpShot: 5,
			deagleShot: 3,
			shot: 3,
			pistolShot: 2.4,
			farShot: 9,
			explosion: 5,
			flashBang: 4,
			thunder: 20,
			bulletPass: 1,
			glassBreak: 1.6
		},
		master: .6,
		stepLength: 2.05,
		volumes: {
			awpShot: 1.15,
			deagleShot: 1,
			shot: .95,
			pistolShot: .8,
			farShot: .9,
			bulletPass: .85,
			emptyClick: .4,
			casing: .13,
			magazineOut: .55,
			magazineIn: .75,
			boltBack: .6,
			boltForward: .75,
			draw: .35,
			attach: .5,
			knifeSwing: .35,
			knifeHit: .65,
			knifeWall: .45,
			knifeDraw: .4,
			punch: .6,
			hurt: .8,
			hit: .5,
			headshot: .55,
			headshotVoice: 1.25,
			impactStone: .55,
			impactMetal: .5,
			impactWood: .55,
			impactDirt: .55,
			stepStone: .32,
			stepMetal: .36,
			stepWood: .32,
			stepGrass: .3,
			stepDirt: .32,
			stepWet: .4,
			jump: .25,
			land: .5,
			pin: .45,
			throw: .4,
			bounce: .5,
			explosion: 1.3,
			flashBang: 1.1,
			ringing: .3,
			smokePop: .6,
			glassBreak: .7,
			fire: .6,
			doorOpen: .5,
			doorClose: .6,
			rain: .34,
			night: .3,
			thunder: .8,
			pickUp: .45
		},
		places: {
			dock: {
				seconds: 1.5,
				dull: 3800,
				slaps: [
					.05,
					.09,
					.15
				],
				level: .55
			},
			duel: {
				seconds: 1.3,
				dull: 4600,
				slaps: [
					.04,
					.08,
					.13
				],
				level: .5
			},
			range: {
				seconds: 1.1,
				dull: 5600,
				slaps: [
					.02,
					.034,
					.05,
					.07
				],
				level: .75
			},
			valley: {
				seconds: 2.8,
				dull: 2400,
				slaps: [
					.28,
					.46,
					.75
				],
				level: .5
			}
		}
	},
	hud: {
		hitMark: {
			show: true,
			time: .22,
			length: 11,
			gap: 6,
			thickness: 2.5,
			colors: {
				body: "#ffffff",
				head: "#e0231c",
				down: "#ff6a5e"
			}
		},
		crosshair: {
			color: "#5dff6a",
			length: 6,
			gap: 4,
			thickness: 2
		},
		lowAmmo: 5,
		itemNameTime: 1.6,
		lowHealth: 30,
		hurtTime: .45
	},
	aim: {
		time: .17,
		eyeDistance: .2,
		walkSpeed: 2.9,
		spreadLeft: .45,
		kickLeft: .35
	},
	characterDetail: {
		full: 28,
		half: 120
	},
	wounds: {
		size: {
			hole: .05,
			cut: .045,
			bruise: .085,
			burn: .13
		},
		most: 24,
		drops: 9,
		dropCount: 60,
		stainSize: .42,
		stainReach: 3,
		stainCount: 24
	},
	ragdoll: {
		gravity: 15.2,
		shotPush: 1.6,
		shotFocus: .45,
		friction: .8,
		jointFriction: 2.5,
		firstStiffness: 200,
		stiffTime: .75,
		airDrag: .3,
		longestTime: 8,
		stayTime: 40,
		fadeTime: 2
	},
	smoke: {
		perPuff: 4,
		size: .09,
		time: .8,
		rise: .7,
		spread: .16,
		colors: [
			"#d9dadb",
			"#c3c5c8",
			"#a9acb0",
			"#eceded"
		],
		count: 100
	},
	freeLook: {
		neckLimit: 110,
		returnTime: .07
	},
	thirdPerson: {
		startWithIt: false,
		distance: 2.7,
		side: .55,
		startOnLeft: false,
		swapTime: .35,
		up: .22,
		wallGap: .2,
		deadUp: 1.6,
		deadDistance: 2.4,
		deadAngle: -50,
		deadFollowTime: .15,
		hideBodyBelow: .9,
		moveTime: .3,
		hideProneBodyBelow: 2.1,
		returnTime: .15
	},
	hands: {
		size: [
			.082,
			.082,
			.095
		],
		color: "#cf9f80",
		armWidth: .07,
		armLength: .6,
		sleeveStart: .055,
		sleeveColor: "#4c5a45",
		armColor: "#c69573",
		leftRest: [
			-.2,
			-.215,
			-.42
		],
		leftElbow: [
			-.3,
			-.5,
			-.12
		],
		rightElbow: [
			.36,
			-.5,
			-.05
		]
	},
	pixelArt: {
		pixelSize: .005,
		noise: .16,
		topLight: 1.15,
		sideLight: .85,
		bottomLight: .5
	},
	keys: {
		forward: ["KeyW"],
		back: ["KeyS"],
		left: ["KeyA"],
		right: ["KeyD"],
		walk: ["ShiftLeft"],
		crouch: ["ControlLeft"],
		jump: ["Space"],
		prone: ["KeyZ"],
		leanLeft: ["KeyQ"],
		leanRight: ["KeyE"],
		fire: ["MouseLeft"],
		aim: ["MouseRight"],
		thirdPerson: ["KeyT"],
		swapShoulder: ["KeyV"],
		freeLook: ["AltLeft", "AltRight"],
		inventory: ["Tab"],
		use: ["KeyF"],
		drop: ["KeyG"],
		customize: ["KeyN"],
		light: ["KeyL"],
		reload: ["KeyR"],
		inspect: ["KeyC"],
		slot1: ["Digit1"],
		slot2: ["Digit2"],
		slot3: ["Digit3"],
		slot4: ["Digit4"],
		slot5: ["Digit5"],
		slot6: ["Digit6"],
		slot7: ["Digit7"],
		slot8: ["Digit8"],
		slot9: ["Digit9"],
		lastWeapon: ["KeyX"],
		nextWeapon: ["WheelDown"],
		previousWeapon: ["WheelUp"],
		scoreboard: ["Backquote"]
	},
	keyModes: {
		walk: "hold",
		crouch: "hold",
		leanLeft: "hold",
		leanRight: "hold",
		aim: "hold",
		freeLook: "hold",
		inventory: "hold",
		customize: "hold",
		scoreboard: "hold"
	},
	window: { fullscreenOnClick: true },
	simulation: {
		stepsPerSecond: 128,
		longestFrame: .1
	},
	world: {
		skyColor: "#b9c4cf",
		colors: {
			floor: "#9a9fa6",
			step: "#868b92",
			wall: "#a9aeb5",
			tall: "#7f858d",
			low: "#c3c8ce",
			door: "#8d7358",
			site: "#e07a2f"
		},
		light: {
			floor: .85,
			floorUnderRoof: .55,
			roof: .4,
			boxTop: 1.05,
			north: .62,
			south: 1,
			east: .88,
			west: .74
		}
	},
	fpsCounter: {
		show: true,
		updateEvery: .5
	}
};
/**
* @license
* Copyright 2010-2026 Three.js Authors
* SPDX-License-Identifier: MIT
*/
/**
* The texture will simply repeat to infinity.
*
* @type {number}
* @constant
*/
var RepeatWrapping = 1e3;
/**
* The last pixel of the texture stretches to the edge of the mesh.
*
* @type {number}
* @constant
*/
var ClampToEdgeWrapping = 1001;
/**
* The texture will repeats to infinity, mirroring on each repeat.
*
* @type {number}
* @constant
*/
var MirroredRepeatWrapping = 1002;
/**
* Returns the weighted average of the four texture elements that are closest to the specified
* texture coordinates, and can include items wrapped or repeated from other parts of a texture,
* depending on the values of `wrapS` and `wrapT`, and on the exact mapping.
*
* @type {number}
* @constant
*/
var LinearFilter = 1006;
/**
* Chooses the two mipmaps that most closely match the size of the pixel being textured and uses
* the `LinearFilter` criterion to produce a texture value from each mipmap. The final texture value
* is a weighted average of those two values.
*
* @type {number}
* @constant
*/
var LinearMipmapLinearFilter = 1008;
/**
* An unsigned byte data type for textures.
*
* @type {number}
* @constant
*/
var UnsignedByteType = 1009;
/**
* Reads the red, green, blue and alpha components.
*
* @type {number}
* @constant
*/
var RGBAFormat = 1023;
/**
* Discrete interpolation mode for keyframe tracks.
*
* @type {number}
* @constant
*/
var InterpolateDiscrete = 2300;
/**
* Linear interpolation mode for keyframe tracks.
*
* @type {number}
* @constant
*/
var InterpolateLinear = 2301;
/**
* Smooth interpolation mode for keyframe tracks.
*
* @type {number}
* @constant
*/
var InterpolateSmooth = 2302;
/**
* Bezier interpolation mode for keyframe tracks.
*
* Uses cubic Bezier curves with explicit 2D control points.
* Requires tangent data to be set on the track.
*
* @type {number}
* @constant
*/
var InterpolateBezier = 2303;
/**
* Zero curvature ending for animations.
*
* @type {number}
* @constant
*/
var ZeroCurvatureEnding = 2400;
/**
* Zero slope ending for animations.
*
* @type {number}
* @constant
*/
var ZeroSlopeEnding = 2401;
/**
* Wrap around ending for animations.
*
* @type {number}
* @constant
*/
var WrapAroundEnding = 2402;
/**
* sRGB color space.
*
* @type {string}
* @constant
*/
var SRGBColorSpace = "srgb";
/**
* sRGB-linear color space.
*
* @type {string}
* @constant
*/
var LinearSRGBColorSpace = "srgb-linear";
/**
* Linear transfer function.
*
* @type {string}
* @constant
*/
var LinearTransfer = "linear";
/**
* sRGB transfer function.
*
* @type {string}
* @constant
*/
var SRGBTransfer = "srgb";
/**
* WebGL coordinate system.
*
* @type {number}
* @constant
*/
var WebGLCoordinateSystem = 2e3;
/**
* Map of typed array constructor names to their constructors.
* This mapping enables dynamic creation of typed arrays based on string type names.
*
* @private
* @constant
* @type {Object<string, TypedArrayConstructor>}
*/
var TYPED_ARRAYS = {
	Int8Array,
	Uint8Array,
	Uint8ClampedArray,
	Int16Array,
	Uint16Array,
	Int32Array,
	Uint32Array,
	Float32Array,
	Float64Array
};
if (typeof Float16Array !== "undefined") TYPED_ARRAYS.Float16Array = Float16Array;
/**
* Returns `true` if the given object is a typed array.
*
* @param {any} array - The object to check.
* @return {boolean} Whether the given object is a typed array.
*/
function isTypedArray(array) {
	return ArrayBuffer.isView(array) && !(array instanceof DataView);
}
/**
* Creates an XHTML element with the specified tag name.
*
* This function uses the XHTML namespace to create DOM elements,
* ensuring proper element creation in XML-based contexts.
*
* @private
* @param {string} name - The tag name of the element to create (e.g., 'canvas', 'div').
* @return {HTMLElement} The created XHTML element.
*/
function createElementNS(name) {
	return document.createElementNS("http://www.w3.org/1999/xhtml", name);
}
/**
* Internal cache for tracking warning messages to prevent duplicate warnings.
*
* @private
* @type {Object<string, boolean>}
*/
var _cache = {};
/**
* Custom console function handler for intercepting log, warn, and error calls.
*
* @private
* @type {Function|null}
*/
var _setConsoleFunction = null;
/**
* Enhances log/warn/error messages related to TSL.
*
* @param {Array<any>} params - The original message parameters.
* @returns {Array<any>} The filtered and enhanced message parameters.
*/
function enhanceLogMessage(params) {
	const message = params[0];
	if (typeof message === "string" && message.startsWith("TSL:")) {
		const stackTrace = params[1];
		if (stackTrace && stackTrace.isStackTrace) params[0] += " " + stackTrace.getLocation();
		else params[1] = "Stack trace not available. Enable \"THREE.Node.captureStackTrace\" to capture stack traces.";
	}
	return params;
}
/**
* Logs a warning message with the 'THREE.' prefix.
*
* If a custom console function is set via setConsoleFunction(), it will be used
* instead of the native console.warn. The first parameter is treated as the
* method name and is automatically prefixed with 'THREE.'.
*
* @param {...any} params - The message components. The first param is used as
*                          the method name and prefixed with 'THREE.'.
*/
function warn(...params) {
	params = enhanceLogMessage(params);
	const message = "THREE." + params.shift();
	if (_setConsoleFunction) _setConsoleFunction("warn", message, ...params);
	else {
		const stackTrace = params[0];
		if (stackTrace && stackTrace.isStackTrace) console.warn(stackTrace.getError(message));
		else console.warn(message, ...params);
	}
}
/**
* Logs an error message with the 'THREE.' prefix.
*
* If a custom console function is set via setConsoleFunction(), it will be used
* instead of the native console.error. The first parameter is treated as the
* method name and is automatically prefixed with 'THREE.'.
*
* @param {...any} params - The message components. The first param is used as
*                          the method name and prefixed with 'THREE.'.
*/
function error(...params) {
	params = enhanceLogMessage(params);
	const message = "THREE." + params.shift();
	if (_setConsoleFunction) _setConsoleFunction("error", message, ...params);
	else {
		const stackTrace = params[0];
		if (stackTrace && stackTrace.isStackTrace) console.error(stackTrace.getError(message));
		else console.error(message, ...params);
	}
}
/**
* Logs a warning message only once, preventing duplicate warnings.
*
* This function maintains an internal cache of warning messages and will only
* output each unique warning message once. Useful for warnings that may be
* triggered repeatedly but should only be shown to the user once.
*
* @param {...any} params - The warning message components.
*/
function warnOnce(...params) {
	const message = params.join(" ");
	if (message in _cache) return;
	_cache[message] = true;
	warn(...params);
}
/**
* This modules allows to dispatch event objects on custom JavaScript objects.
*
* Main repository: [eventdispatcher.js](https://github.com/mrdoob/eventdispatcher.js/)
*
* Code Example:
* ```js
* class Car extends EventDispatcher {
* 	start() {
*		this.dispatchEvent( { type: 'start', message: 'vroom vroom!' } );
*	}
*};
*
* // Using events with the custom object
* const car = new Car();
* car.addEventListener( 'start', function ( event ) {
* 	alert( event.message );
* } );
*
* car.start();
* ```
*/
var EventDispatcher = class {
	/**
	* Adds the given event listener to the given event type.
	*
	* @param {string} type - The type of event to listen to.
	* @param {Function} listener - The function that gets called when the event is fired.
	*/
	addEventListener(type, listener) {
		if (this._listeners === void 0) this._listeners = {};
		const listeners = this._listeners;
		if (listeners[type] === void 0) listeners[type] = [];
		if (listeners[type].indexOf(listener) === -1) listeners[type].push(listener);
	}
	/**
	* Returns `true` if the given event listener has been added to the given event type.
	*
	* @param {string} type - The type of event.
	* @param {Function} listener - The listener to check.
	* @return {boolean} Whether the given event listener has been added to the given event type.
	*/
	hasEventListener(type, listener) {
		const listeners = this._listeners;
		if (listeners === void 0) return false;
		return listeners[type] !== void 0 && listeners[type].indexOf(listener) !== -1;
	}
	/**
	* Removes the given event listener from the given event type.
	*
	* @param {string} type - The type of event.
	* @param {Function} listener - The listener to remove.
	*/
	removeEventListener(type, listener) {
		const listeners = this._listeners;
		if (listeners === void 0) return;
		const listenerArray = listeners[type];
		if (listenerArray !== void 0) {
			const index = listenerArray.indexOf(listener);
			if (index !== -1) listenerArray.splice(index, 1);
		}
	}
	/**
	* Dispatches an event object.
	*
	* @param {Object} event - The event that gets fired.
	*/
	dispatchEvent(event) {
		const listeners = this._listeners;
		if (listeners === void 0) return;
		const listenerArray = listeners[event.type];
		if (listenerArray !== void 0) {
			event.target = this;
			const array = listenerArray.slice(0);
			for (let i = 0, l = array.length; i < l; i++) array[i].call(this, event);
			event.target = null;
		}
	}
};
var _lut = [
	"00",
	"01",
	"02",
	"03",
	"04",
	"05",
	"06",
	"07",
	"08",
	"09",
	"0a",
	"0b",
	"0c",
	"0d",
	"0e",
	"0f",
	"10",
	"11",
	"12",
	"13",
	"14",
	"15",
	"16",
	"17",
	"18",
	"19",
	"1a",
	"1b",
	"1c",
	"1d",
	"1e",
	"1f",
	"20",
	"21",
	"22",
	"23",
	"24",
	"25",
	"26",
	"27",
	"28",
	"29",
	"2a",
	"2b",
	"2c",
	"2d",
	"2e",
	"2f",
	"30",
	"31",
	"32",
	"33",
	"34",
	"35",
	"36",
	"37",
	"38",
	"39",
	"3a",
	"3b",
	"3c",
	"3d",
	"3e",
	"3f",
	"40",
	"41",
	"42",
	"43",
	"44",
	"45",
	"46",
	"47",
	"48",
	"49",
	"4a",
	"4b",
	"4c",
	"4d",
	"4e",
	"4f",
	"50",
	"51",
	"52",
	"53",
	"54",
	"55",
	"56",
	"57",
	"58",
	"59",
	"5a",
	"5b",
	"5c",
	"5d",
	"5e",
	"5f",
	"60",
	"61",
	"62",
	"63",
	"64",
	"65",
	"66",
	"67",
	"68",
	"69",
	"6a",
	"6b",
	"6c",
	"6d",
	"6e",
	"6f",
	"70",
	"71",
	"72",
	"73",
	"74",
	"75",
	"76",
	"77",
	"78",
	"79",
	"7a",
	"7b",
	"7c",
	"7d",
	"7e",
	"7f",
	"80",
	"81",
	"82",
	"83",
	"84",
	"85",
	"86",
	"87",
	"88",
	"89",
	"8a",
	"8b",
	"8c",
	"8d",
	"8e",
	"8f",
	"90",
	"91",
	"92",
	"93",
	"94",
	"95",
	"96",
	"97",
	"98",
	"99",
	"9a",
	"9b",
	"9c",
	"9d",
	"9e",
	"9f",
	"a0",
	"a1",
	"a2",
	"a3",
	"a4",
	"a5",
	"a6",
	"a7",
	"a8",
	"a9",
	"aa",
	"ab",
	"ac",
	"ad",
	"ae",
	"af",
	"b0",
	"b1",
	"b2",
	"b3",
	"b4",
	"b5",
	"b6",
	"b7",
	"b8",
	"b9",
	"ba",
	"bb",
	"bc",
	"bd",
	"be",
	"bf",
	"c0",
	"c1",
	"c2",
	"c3",
	"c4",
	"c5",
	"c6",
	"c7",
	"c8",
	"c9",
	"ca",
	"cb",
	"cc",
	"cd",
	"ce",
	"cf",
	"d0",
	"d1",
	"d2",
	"d3",
	"d4",
	"d5",
	"d6",
	"d7",
	"d8",
	"d9",
	"da",
	"db",
	"dc",
	"dd",
	"de",
	"df",
	"e0",
	"e1",
	"e2",
	"e3",
	"e4",
	"e5",
	"e6",
	"e7",
	"e8",
	"e9",
	"ea",
	"eb",
	"ec",
	"ed",
	"ee",
	"ef",
	"f0",
	"f1",
	"f2",
	"f3",
	"f4",
	"f5",
	"f6",
	"f7",
	"f8",
	"f9",
	"fa",
	"fb",
	"fc",
	"fd",
	"fe",
	"ff"
];
/**
* Generate a [UUID](https://en.wikipedia.org/wiki/Universally_unique_identifier)
* (universally unique identifier).
*
* @return {string} The UUID.
*/
function generateUUID() {
	const d0 = Math.random() * 0xffffffff | 0;
	const d1 = Math.random() * 0xffffffff | 0;
	const d2 = Math.random() * 0xffffffff | 0;
	const d3 = Math.random() * 0xffffffff | 0;
	return (_lut[d0 & 255] + _lut[d0 >> 8 & 255] + _lut[d0 >> 16 & 255] + _lut[d0 >> 24 & 255] + "-" + _lut[d1 & 255] + _lut[d1 >> 8 & 255] + "-" + _lut[d1 >> 16 & 15 | 64] + _lut[d1 >> 24 & 255] + "-" + _lut[d2 & 63 | 128] + _lut[d2 >> 8 & 255] + "-" + _lut[d2 >> 16 & 255] + _lut[d2 >> 24 & 255] + _lut[d3 & 255] + _lut[d3 >> 8 & 255] + _lut[d3 >> 16 & 255] + _lut[d3 >> 24 & 255]).toLowerCase();
}
/**
* Clamps the given value between min and max.
*
* @param {number} value - The value to clamp.
* @param {number} min - The min value.
* @param {number} max - The max value.
* @return {number} The clamped value.
*/
function clamp$1(value, min, max) {
	return Math.max(min, Math.min(max, value));
}
/**
* Computes the Euclidean modulo of the given parameters that
* is `( ( n % m ) + m ) % m`.
*
* @param {number} n - The first parameter.
* @param {number} m - The second parameter.
* @return {number} The Euclidean modulo.
*/
function euclideanModulo(n, m) {
	return (n % m + m) % m;
}
/**
* Returns a value linearly interpolated from two known points based on the given interval -
* `t = 0` will return `x` and `t = 1` will return `y`.
*
* @param {number} x - The start point
* @param {number} y - The end point.
* @param {number} t - The interpolation factor in the closed interval `[0, 1]`.
* @return {number} The interpolated value.
*/
function lerp(x, y, t) {
	return (1 - t) * x + t * y;
}
/**
* Class representing a 2D vector. A 2D vector is an ordered pair of numbers
* (labeled x and y), which can be used to represent a number of things, such as:
*
* - A point in 2D space (i.e. a position on a plane).
* - A direction and length across a plane. In three.js the length will
* always be the Euclidean distance(straight-line distance) from `(0, 0)` to `(x, y)`
* and the direction is also measured from `(0, 0)` towards `(x, y)`.
* - Any arbitrary ordered pair of numbers.
*
* There are other things a 2D vector can be used to represent, such as
* momentum vectors, complex numbers and so on, however these are the most
* common uses in three.js.
*
* Iterating through a vector instance will yield its components `(x, y)` in
* the corresponding order.
* ```js
* const a = new THREE.Vector2( 0, 1 );
*
* //no arguments; will be initialised to (0, 0)
* const b = new THREE.Vector2( );
*
* const d = a.distanceTo( b );
* ```
*/
var Vector2 = class {
	static {
		/**
		* This flag can be used for type testing.
		*
		* @type {boolean}
		* @readonly
		* @default true
		*/
		this.prototype.isVector2 = true;
	}
	/**
	* Constructs a new 2D vector.
	*
	* @param {number} [x=0] - The x value of this vector.
	* @param {number} [y=0] - The y value of this vector.
	*/
	constructor(x = 0, y = 0) {
		/**
		* The x value of this vector.
		*
		* @type {number}
		*/
		this.x = x;
		/**
		* The y value of this vector.
		*
		* @type {number}
		*/
		this.y = y;
	}
	/**
	* Alias for {@link Vector2#x}.
	*
	* @type {number}
	*/
	get width() {
		return this.x;
	}
	set width(value) {
		this.x = value;
	}
	/**
	* Alias for {@link Vector2#y}.
	*
	* @type {number}
	*/
	get height() {
		return this.y;
	}
	set height(value) {
		this.y = value;
	}
	/**
	* Sets the vector components.
	*
	* @param {number} x - The value of the x component.
	* @param {number} y - The value of the y component.
	* @return {Vector2} A reference to this vector.
	*/
	set(x, y) {
		this.x = x;
		this.y = y;
		return this;
	}
	/**
	* Sets the vector components to the same value.
	*
	* @param {number} scalar - The value to set for all vector components.
	* @return {Vector2} A reference to this vector.
	*/
	setScalar(scalar) {
		this.x = scalar;
		this.y = scalar;
		return this;
	}
	/**
	* Sets the vector's x component to the given value
	*
	* @param {number} x - The value to set.
	* @return {Vector2} A reference to this vector.
	*/
	setX(x) {
		this.x = x;
		return this;
	}
	/**
	* Sets the vector's y component to the given value
	*
	* @param {number} y - The value to set.
	* @return {Vector2} A reference to this vector.
	*/
	setY(y) {
		this.y = y;
		return this;
	}
	/**
	* Allows to set a vector component with an index.
	*
	* @param {number} index - The component index. `0` equals to x, `1` equals to y.
	* @param {number} value - The value to set.
	* @return {Vector2} A reference to this vector.
	*/
	setComponent(index, value) {
		switch (index) {
			case 0:
				this.x = value;
				break;
			case 1:
				this.y = value;
				break;
			default: throw new Error("THREE.Vector2: index is out of range: " + index);
		}
		return this;
	}
	/**
	* Returns the value of the vector component which matches the given index.
	*
	* @param {number} index - The component index. `0` equals to x, `1` equals to y.
	* @return {number} A vector component value.
	*/
	getComponent(index) {
		switch (index) {
			case 0: return this.x;
			case 1: return this.y;
			default: throw new Error("THREE.Vector2: index is out of range: " + index);
		}
	}
	/**
	* Returns a new vector with copied values from this instance.
	*
	* @return {Vector2} A clone of this instance.
	*/
	clone() {
		return new this.constructor(this.x, this.y);
	}
	/**
	* Copies the values of the given vector to this instance.
	*
	* @param {Vector2} v - The vector to copy.
	* @return {Vector2} A reference to this vector.
	*/
	copy(v) {
		this.x = v.x;
		this.y = v.y;
		return this;
	}
	/**
	* Adds the given vector to this instance.
	*
	* @param {Vector2} v - The vector to add.
	* @return {Vector2} A reference to this vector.
	*/
	add(v) {
		this.x += v.x;
		this.y += v.y;
		return this;
	}
	/**
	* Adds the given scalar value to all components of this instance.
	*
	* @param {number} s - The scalar to add.
	* @return {Vector2} A reference to this vector.
	*/
	addScalar(s) {
		this.x += s;
		this.y += s;
		return this;
	}
	/**
	* Adds the given vectors and stores the result in this instance.
	*
	* @param {Vector2} a - The first vector.
	* @param {Vector2} b - The second vector.
	* @return {Vector2} A reference to this vector.
	*/
	addVectors(a, b) {
		this.x = a.x + b.x;
		this.y = a.y + b.y;
		return this;
	}
	/**
	* Adds the given vector scaled by the given factor to this instance.
	*
	* @param {Vector2} v - The vector.
	* @param {number} s - The factor that scales `v`.
	* @return {Vector2} A reference to this vector.
	*/
	addScaledVector(v, s) {
		this.x += v.x * s;
		this.y += v.y * s;
		return this;
	}
	/**
	* Subtracts the given vector from this instance.
	*
	* @param {Vector2} v - The vector to subtract.
	* @return {Vector2} A reference to this vector.
	*/
	sub(v) {
		this.x -= v.x;
		this.y -= v.y;
		return this;
	}
	/**
	* Subtracts the given scalar value from all components of this instance.
	*
	* @param {number} s - The scalar to subtract.
	* @return {Vector2} A reference to this vector.
	*/
	subScalar(s) {
		this.x -= s;
		this.y -= s;
		return this;
	}
	/**
	* Subtracts the given vectors and stores the result in this instance.
	*
	* @param {Vector2} a - The first vector.
	* @param {Vector2} b - The second vector.
	* @return {Vector2} A reference to this vector.
	*/
	subVectors(a, b) {
		this.x = a.x - b.x;
		this.y = a.y - b.y;
		return this;
	}
	/**
	* Multiplies the given vector with this instance.
	*
	* @param {Vector2} v - The vector to multiply.
	* @return {Vector2} A reference to this vector.
	*/
	multiply(v) {
		this.x *= v.x;
		this.y *= v.y;
		return this;
	}
	/**
	* Multiplies the given scalar value with all components of this instance.
	*
	* @param {number} scalar - The scalar to multiply.
	* @return {Vector2} A reference to this vector.
	*/
	multiplyScalar(scalar) {
		this.x *= scalar;
		this.y *= scalar;
		return this;
	}
	/**
	* Divides this instance by the given vector.
	*
	* @param {Vector2} v - The vector to divide.
	* @return {Vector2} A reference to this vector.
	*/
	divide(v) {
		this.x /= v.x;
		this.y /= v.y;
		return this;
	}
	/**
	* Divides this vector by the given scalar.
	*
	* @param {number} scalar - The scalar to divide.
	* @return {Vector2} A reference to this vector.
	*/
	divideScalar(scalar) {
		return this.multiplyScalar(1 / scalar);
	}
	/**
	* Multiplies this vector (with an implicit 1 as the 3rd component) by
	* the given 3x3 matrix.
	*
	* @param {Matrix3} m - The matrix to apply.
	* @return {Vector2} A reference to this vector.
	*/
	applyMatrix3(m) {
		const x = this.x, y = this.y;
		const e = m.elements;
		this.x = e[0] * x + e[3] * y + e[6];
		this.y = e[1] * x + e[4] * y + e[7];
		return this;
	}
	/**
	* If this vector's x or y value is greater than the given vector's x or y
	* value, replace that value with the corresponding min value.
	*
	* @param {Vector2} v - The vector.
	* @return {Vector2} A reference to this vector.
	*/
	min(v) {
		this.x = Math.min(this.x, v.x);
		this.y = Math.min(this.y, v.y);
		return this;
	}
	/**
	* If this vector's x or y value is less than the given vector's x or y
	* value, replace that value with the corresponding max value.
	*
	* @param {Vector2} v - The vector.
	* @return {Vector2} A reference to this vector.
	*/
	max(v) {
		this.x = Math.max(this.x, v.x);
		this.y = Math.max(this.y, v.y);
		return this;
	}
	/**
	* If this vector's x or y value is greater than the max vector's x or y
	* value, it is replaced by the corresponding value.
	* If this vector's x or y value is less than the min vector's x or y value,
	* it is replaced by the corresponding value.
	*
	* @param {Vector2} min - The minimum x and y values.
	* @param {Vector2} max - The maximum x and y values in the desired range.
	* @return {Vector2} A reference to this vector.
	*/
	clamp(min, max) {
		this.x = clamp$1(this.x, min.x, max.x);
		this.y = clamp$1(this.y, min.y, max.y);
		return this;
	}
	/**
	* If this vector's x or y values are greater than the max value, they are
	* replaced by the max value.
	* If this vector's x or y values are less than the min value, they are
	* replaced by the min value.
	*
	* @param {number} minVal - The minimum value the components will be clamped to.
	* @param {number} maxVal - The maximum value the components will be clamped to.
	* @return {Vector2} A reference to this vector.
	*/
	clampScalar(minVal, maxVal) {
		this.x = clamp$1(this.x, minVal, maxVal);
		this.y = clamp$1(this.y, minVal, maxVal);
		return this;
	}
	/**
	* If this vector's length is greater than the max value, it is replaced by
	* the max value.
	* If this vector's length is less than the min value, it is replaced by the
	* min value.
	*
	* @param {number} min - The minimum value the vector length will be clamped to.
	* @param {number} max - The maximum value the vector length will be clamped to.
	* @return {Vector2} A reference to this vector.
	*/
	clampLength(min, max) {
		const length = this.length();
		return this.divideScalar(length || 1).multiplyScalar(clamp$1(length, min, max));
	}
	/**
	* The components of this vector are rounded down to the nearest integer value.
	*
	* @return {Vector2} A reference to this vector.
	*/
	floor() {
		this.x = Math.floor(this.x);
		this.y = Math.floor(this.y);
		return this;
	}
	/**
	* The components of this vector are rounded up to the nearest integer value.
	*
	* @return {Vector2} A reference to this vector.
	*/
	ceil() {
		this.x = Math.ceil(this.x);
		this.y = Math.ceil(this.y);
		return this;
	}
	/**
	* The components of this vector are rounded to the nearest integer value
	*
	* @return {Vector2} A reference to this vector.
	*/
	round() {
		this.x = Math.round(this.x);
		this.y = Math.round(this.y);
		return this;
	}
	/**
	* The components of this vector are rounded towards zero (up if negative,
	* down if positive) to an integer value.
	*
	* @return {Vector2} A reference to this vector.
	*/
	roundToZero() {
		this.x = Math.trunc(this.x);
		this.y = Math.trunc(this.y);
		return this;
	}
	/**
	* Inverts this vector - i.e. sets x = -x and y = -y.
	*
	* @return {Vector2} A reference to this vector.
	*/
	negate() {
		this.x = -this.x;
		this.y = -this.y;
		return this;
	}
	/**
	* Calculates the dot product of the given vector with this instance.
	*
	* @param {Vector2} v - The vector to compute the dot product with.
	* @return {number} The result of the dot product.
	*/
	dot(v) {
		return this.x * v.x + this.y * v.y;
	}
	/**
	* Calculates the cross product of this vector and the given one (in that order).
	*
	* @param {Vector2} v - The vector to compute the cross product with.
	* @return {number} The result of the cross product.
	*/
	cross(v) {
		return this.x * v.y - this.y * v.x;
	}
	/**
	* Computes the square of the Euclidean length (straight-line length) from
	* (0, 0) to (x, y). If you are comparing the lengths of vectors, you should
	* compare the length squared instead as it is slightly more efficient to calculate.
	*
	* @return {number} The square length of this vector.
	*/
	lengthSq() {
		return this.x * this.x + this.y * this.y;
	}
	/**
	* Computes the  Euclidean length (straight-line length) from (0, 0) to (x, y).
	*
	* @return {number} The length of this vector.
	*/
	length() {
		return Math.sqrt(this.x * this.x + this.y * this.y);
	}
	/**
	* Computes the Manhattan length of this vector.
	*
	* @return {number} The length of this vector.
	*/
	manhattanLength() {
		return Math.abs(this.x) + Math.abs(this.y);
	}
	/**
	* Converts this vector to a unit vector - that is, sets it equal to a vector
	* with the same direction as this one, but with a vector length of `1`.
	*
	* @return {Vector2} A reference to this vector.
	*/
	normalize() {
		return this.divideScalar(this.length() || 1);
	}
	/**
	* Computes the angle in radians of this vector with respect to the positive x-axis.
	*
	* @return {number} The angle in radians.
	*/
	angle() {
		return Math.atan2(-this.y, -this.x) + Math.PI;
	}
	/**
	* Returns the angle between the given vector and this instance in radians.
	*
	* @param {Vector2} v - The vector to compute the angle with.
	* @return {number} The angle in radians.
	*/
	angleTo(v) {
		const denominator = Math.sqrt(this.lengthSq() * v.lengthSq());
		if (denominator === 0) return Math.PI / 2;
		const theta = this.dot(v) / denominator;
		return Math.acos(clamp$1(theta, -1, 1));
	}
	/**
	* Computes the distance from the given vector to this instance.
	*
	* @param {Vector2} v - The vector to compute the distance to.
	* @return {number} The distance.
	*/
	distanceTo(v) {
		return Math.sqrt(this.distanceToSquared(v));
	}
	/**
	* Computes the squared distance from the given vector to this instance.
	* If you are just comparing the distance with another distance, you should compare
	* the distance squared instead as it is slightly more efficient to calculate.
	*
	* @param {Vector2} v - The vector to compute the squared distance to.
	* @return {number} The squared distance.
	*/
	distanceToSquared(v) {
		const dx = this.x - v.x, dy = this.y - v.y;
		return dx * dx + dy * dy;
	}
	/**
	* Computes the Manhattan distance from the given vector to this instance.
	*
	* @param {Vector2} v - The vector to compute the Manhattan distance to.
	* @return {number} The Manhattan distance.
	*/
	manhattanDistanceTo(v) {
		return Math.abs(this.x - v.x) + Math.abs(this.y - v.y);
	}
	/**
	* Sets this vector to a vector with the same direction as this one, but
	* with the specified length.
	*
	* @param {number} length - The new length of this vector.
	* @return {Vector2} A reference to this vector.
	*/
	setLength(length) {
		return this.normalize().multiplyScalar(length);
	}
	/**
	* Linearly interpolates between the given vector and this instance, where
	* alpha is the percent distance along the line - alpha = 0 will be this
	* vector, and alpha = 1 will be the given one.
	*
	* @param {Vector2} v - The vector to interpolate towards.
	* @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
	* @return {Vector2} A reference to this vector.
	*/
	lerp(v, alpha) {
		this.x += (v.x - this.x) * alpha;
		this.y += (v.y - this.y) * alpha;
		return this;
	}
	/**
	* Linearly interpolates between the given vectors, where alpha is the percent
	* distance along the line - alpha = 0 will be first vector, and alpha = 1 will
	* be the second one. The result is stored in this instance.
	*
	* @param {Vector2} v1 - The first vector.
	* @param {Vector2} v2 - The second vector.
	* @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
	* @return {Vector2} A reference to this vector.
	*/
	lerpVectors(v1, v2, alpha) {
		this.x = v1.x + (v2.x - v1.x) * alpha;
		this.y = v1.y + (v2.y - v1.y) * alpha;
		return this;
	}
	/**
	* Returns `true` if this vector is equal with the given one.
	*
	* @param {Vector2} v - The vector to test for equality.
	* @return {boolean} Whether this vector is equal with the given one.
	*/
	equals(v) {
		return v.x === this.x && v.y === this.y;
	}
	/**
	* Sets this vector's x value to be `array[ offset ]` and y
	* value to be `array[ offset + 1 ]`.
	*
	* @param {Array<number>} array - An array holding the vector component values.
	* @param {number} [offset=0] - The offset into the array.
	* @return {Vector2} A reference to this vector.
	*/
	fromArray(array, offset = 0) {
		this.x = array[offset];
		this.y = array[offset + 1];
		return this;
	}
	/**
	* Writes the components of this vector to the given array. If no array is provided,
	* the method returns a new instance.
	*
	* @param {Array<number>} [array=[]] - The target array holding the vector components.
	* @param {number} [offset=0] - Index of the first element in the array.
	* @return {Array<number>} The vector components.
	*/
	toArray(array = [], offset = 0) {
		array[offset] = this.x;
		array[offset + 1] = this.y;
		return array;
	}
	/**
	* Sets the components of this vector from the given buffer attribute.
	*
	* @param {BufferAttribute} attribute - The buffer attribute holding vector data.
	* @param {number} index - The index into the attribute.
	* @return {Vector2} A reference to this vector.
	*/
	fromBufferAttribute(attribute, index) {
		this.x = attribute.getX(index);
		this.y = attribute.getY(index);
		return this;
	}
	/**
	* Rotates this vector around the given center by the given angle.
	*
	* @param {Vector2} center - The point around which to rotate.
	* @param {number} angle - The angle to rotate, in radians.
	* @return {Vector2} A reference to this vector.
	*/
	rotateAround(center, angle) {
		const c = Math.cos(angle), s = Math.sin(angle);
		const x = this.x - center.x;
		const y = this.y - center.y;
		this.x = x * c - y * s + center.x;
		this.y = x * s + y * c + center.y;
		return this;
	}
	/**
	* Sets each component of this vector to a pseudo-random value between `0` and
	* `1`, excluding `1`.
	*
	* @return {Vector2} A reference to this vector.
	*/
	random() {
		this.x = Math.random();
		this.y = Math.random();
		return this;
	}
	*[Symbol.iterator]() {
		yield this.x;
		yield this.y;
	}
};
/**
* Class for representing a Quaternion. Quaternions are used in three.js to represent rotations.
*
* Iterating through a vector instance will yield its components `(x, y, z, w)` in
* the corresponding order.
*
* Note that three.js expects Quaternions to be normalized.
* ```js
* const quaternion = new THREE.Quaternion();
* quaternion.setFromAxisAngle( new THREE.Vector3( 0, 1, 0 ), Math.PI / 2 );
*
* const vector = new THREE.Vector3( 1, 0, 0 );
* vector.applyQuaternion( quaternion );
* ```
*/
var Quaternion = class {
	/**
	* Constructs a new quaternion.
	*
	* @param {number} [x=0] - The x value of this quaternion.
	* @param {number} [y=0] - The y value of this quaternion.
	* @param {number} [z=0] - The z value of this quaternion.
	* @param {number} [w=1] - The w value of this quaternion.
	*/
	constructor(x = 0, y = 0, z = 0, w = 1) {
		/**
		* This flag can be used for type testing.
		*
		* @type {boolean}
		* @readonly
		* @default true
		*/
		this.isQuaternion = true;
		this._x = x;
		this._y = y;
		this._z = z;
		this._w = w;
	}
	/**
	* Interpolates between two quaternions via SLERP. This implementation assumes the
	* quaternion data are managed in flat arrays.
	*
	* @param {Array<number>} dst - The destination array.
	* @param {number} dstOffset - An offset into the destination array.
	* @param {Array<number>} src0 - The source array of the first quaternion.
	* @param {number} srcOffset0 - An offset into the first source array.
	* @param {Array<number>} src1 -  The source array of the second quaternion.
	* @param {number} srcOffset1 - An offset into the second source array.
	* @param {number} t - The interpolation factor. A value in the range `[0,1]` will interpolate. A value outside the range `[0,1]` will extrapolate.
	* @see {@link Quaternion#slerp}
	*/
	static slerpFlat(dst, dstOffset, src0, srcOffset0, src1, srcOffset1, t) {
		let x0 = src0[srcOffset0 + 0], y0 = src0[srcOffset0 + 1], z0 = src0[srcOffset0 + 2], w0 = src0[srcOffset0 + 3];
		let x1 = src1[srcOffset1 + 0], y1 = src1[srcOffset1 + 1], z1 = src1[srcOffset1 + 2], w1 = src1[srcOffset1 + 3];
		if (w0 !== w1 || x0 !== x1 || y0 !== y1 || z0 !== z1) {
			let dot = x0 * x1 + y0 * y1 + z0 * z1 + w0 * w1;
			if (dot < 0) {
				x1 = -x1;
				y1 = -y1;
				z1 = -z1;
				w1 = -w1;
				dot = -dot;
			}
			let s = 1 - t;
			if (dot < .9995) {
				const theta = Math.acos(dot);
				const sin = Math.sin(theta);
				s = Math.sin(s * theta) / sin;
				t = Math.sin(t * theta) / sin;
				x0 = x0 * s + x1 * t;
				y0 = y0 * s + y1 * t;
				z0 = z0 * s + z1 * t;
				w0 = w0 * s + w1 * t;
			} else {
				x0 = x0 * s + x1 * t;
				y0 = y0 * s + y1 * t;
				z0 = z0 * s + z1 * t;
				w0 = w0 * s + w1 * t;
				const f = 1 / Math.sqrt(x0 * x0 + y0 * y0 + z0 * z0 + w0 * w0);
				x0 *= f;
				y0 *= f;
				z0 *= f;
				w0 *= f;
			}
		}
		dst[dstOffset] = x0;
		dst[dstOffset + 1] = y0;
		dst[dstOffset + 2] = z0;
		dst[dstOffset + 3] = w0;
	}
	/**
	* Multiplies two quaternions. This implementation assumes the quaternion data are managed
	* in flat arrays.
	*
	* @param {Array<number>} dst - The destination array.
	* @param {number} dstOffset - An offset into the destination array.
	* @param {Array<number>} src0 - The source array of the first quaternion.
	* @param {number} srcOffset0 - An offset into the first source array.
	* @param {Array<number>} src1 -  The source array of the second quaternion.
	* @param {number} srcOffset1 - An offset into the second source array.
	* @return {Array<number>} The destination array.
	* @see {@link Quaternion#multiplyQuaternions}.
	*/
	static multiplyQuaternionsFlat(dst, dstOffset, src0, srcOffset0, src1, srcOffset1) {
		const x0 = src0[srcOffset0];
		const y0 = src0[srcOffset0 + 1];
		const z0 = src0[srcOffset0 + 2];
		const w0 = src0[srcOffset0 + 3];
		const x1 = src1[srcOffset1];
		const y1 = src1[srcOffset1 + 1];
		const z1 = src1[srcOffset1 + 2];
		const w1 = src1[srcOffset1 + 3];
		dst[dstOffset] = x0 * w1 + w0 * x1 + y0 * z1 - z0 * y1;
		dst[dstOffset + 1] = y0 * w1 + w0 * y1 + z0 * x1 - x0 * z1;
		dst[dstOffset + 2] = z0 * w1 + w0 * z1 + x0 * y1 - y0 * x1;
		dst[dstOffset + 3] = w0 * w1 - x0 * x1 - y0 * y1 - z0 * z1;
		return dst;
	}
	/**
	* The x value of this quaternion.
	*
	* @type {number}
	* @default 0
	*/
	get x() {
		return this._x;
	}
	set x(value) {
		this._x = value;
		this._onChangeCallback();
	}
	/**
	* The y value of this quaternion.
	*
	* @type {number}
	* @default 0
	*/
	get y() {
		return this._y;
	}
	set y(value) {
		this._y = value;
		this._onChangeCallback();
	}
	/**
	* The z value of this quaternion.
	*
	* @type {number}
	* @default 0
	*/
	get z() {
		return this._z;
	}
	set z(value) {
		this._z = value;
		this._onChangeCallback();
	}
	/**
	* The w value of this quaternion.
	*
	* @type {number}
	* @default 1
	*/
	get w() {
		return this._w;
	}
	set w(value) {
		this._w = value;
		this._onChangeCallback();
	}
	/**
	* Sets the quaternion components.
	*
	* @param {number} x - The x value of this quaternion.
	* @param {number} y - The y value of this quaternion.
	* @param {number} z - The z value of this quaternion.
	* @param {number} w - The w value of this quaternion.
	* @return {Quaternion} A reference to this quaternion.
	*/
	set(x, y, z, w) {
		this._x = x;
		this._y = y;
		this._z = z;
		this._w = w;
		this._onChangeCallback();
		return this;
	}
	/**
	* Returns a new quaternion with copied values from this instance.
	*
	* @return {Quaternion} A clone of this instance.
	*/
	clone() {
		return new this.constructor(this._x, this._y, this._z, this._w);
	}
	/**
	* Copies the values of the given quaternion to this instance.
	*
	* @param {Quaternion} quaternion - The quaternion to copy.
	* @return {Quaternion} A reference to this quaternion.
	*/
	copy(quaternion) {
		this._x = quaternion.x;
		this._y = quaternion.y;
		this._z = quaternion.z;
		this._w = quaternion.w;
		this._onChangeCallback();
		return this;
	}
	/**
	* Sets this quaternion from the rotation specified by the given
	* Euler angles.
	*
	* @param {Euler} euler - The Euler angles.
	* @param {boolean} [update=true] - Whether the internal `onChange` callback should be executed or not.
	* @return {Quaternion} A reference to this quaternion.
	*/
	setFromEuler(euler, update = true) {
		const x = euler._x, y = euler._y, z = euler._z, order = euler._order;
		const cos = Math.cos;
		const sin = Math.sin;
		const c1 = cos(x / 2);
		const c2 = cos(y / 2);
		const c3 = cos(z / 2);
		const s1 = sin(x / 2);
		const s2 = sin(y / 2);
		const s3 = sin(z / 2);
		switch (order) {
			case "XYZ":
				this._x = s1 * c2 * c3 + c1 * s2 * s3;
				this._y = c1 * s2 * c3 - s1 * c2 * s3;
				this._z = c1 * c2 * s3 + s1 * s2 * c3;
				this._w = c1 * c2 * c3 - s1 * s2 * s3;
				break;
			case "YXZ":
				this._x = s1 * c2 * c3 + c1 * s2 * s3;
				this._y = c1 * s2 * c3 - s1 * c2 * s3;
				this._z = c1 * c2 * s3 - s1 * s2 * c3;
				this._w = c1 * c2 * c3 + s1 * s2 * s3;
				break;
			case "ZXY":
				this._x = s1 * c2 * c3 - c1 * s2 * s3;
				this._y = c1 * s2 * c3 + s1 * c2 * s3;
				this._z = c1 * c2 * s3 + s1 * s2 * c3;
				this._w = c1 * c2 * c3 - s1 * s2 * s3;
				break;
			case "ZYX":
				this._x = s1 * c2 * c3 - c1 * s2 * s3;
				this._y = c1 * s2 * c3 + s1 * c2 * s3;
				this._z = c1 * c2 * s3 - s1 * s2 * c3;
				this._w = c1 * c2 * c3 + s1 * s2 * s3;
				break;
			case "YZX":
				this._x = s1 * c2 * c3 + c1 * s2 * s3;
				this._y = c1 * s2 * c3 + s1 * c2 * s3;
				this._z = c1 * c2 * s3 - s1 * s2 * c3;
				this._w = c1 * c2 * c3 - s1 * s2 * s3;
				break;
			case "XZY":
				this._x = s1 * c2 * c3 - c1 * s2 * s3;
				this._y = c1 * s2 * c3 - s1 * c2 * s3;
				this._z = c1 * c2 * s3 + s1 * s2 * c3;
				this._w = c1 * c2 * c3 + s1 * s2 * s3;
				break;
			default: warn("Quaternion: .setFromEuler() encountered an unknown order: " + order);
		}
		if (update === true) this._onChangeCallback();
		return this;
	}
	/**
	* Sets this quaternion from the given axis and angle.
	*
	* @param {Vector3} axis - The normalized axis.
	* @param {number} angle - The angle in radians.
	* @return {Quaternion} A reference to this quaternion.
	*/
	setFromAxisAngle(axis, angle) {
		const halfAngle = angle / 2, s = Math.sin(halfAngle);
		this._x = axis.x * s;
		this._y = axis.y * s;
		this._z = axis.z * s;
		this._w = Math.cos(halfAngle);
		this._onChangeCallback();
		return this;
	}
	/**
	* Sets this quaternion from the given rotation matrix.
	*
	* @param {Matrix4} m - A 4x4 matrix of which the upper 3x3 of matrix is a pure rotation matrix (i.e. unscaled).
	* @return {Quaternion} A reference to this quaternion.
	*/
	setFromRotationMatrix(m) {
		const te = m.elements, m11 = te[0], m12 = te[4], m13 = te[8], m21 = te[1], m22 = te[5], m23 = te[9], m31 = te[2], m32 = te[6], m33 = te[10], trace = m11 + m22 + m33;
		if (trace > 0) {
			const s = .5 / Math.sqrt(trace + 1);
			this._w = .25 / s;
			this._x = (m32 - m23) * s;
			this._y = (m13 - m31) * s;
			this._z = (m21 - m12) * s;
		} else if (m11 > m22 && m11 > m33) {
			const s = 2 * Math.sqrt(1 + m11 - m22 - m33);
			this._w = (m32 - m23) / s;
			this._x = .25 * s;
			this._y = (m12 + m21) / s;
			this._z = (m13 + m31) / s;
		} else if (m22 > m33) {
			const s = 2 * Math.sqrt(1 + m22 - m11 - m33);
			this._w = (m13 - m31) / s;
			this._x = (m12 + m21) / s;
			this._y = .25 * s;
			this._z = (m23 + m32) / s;
		} else {
			const s = 2 * Math.sqrt(1 + m33 - m11 - m22);
			this._w = (m21 - m12) / s;
			this._x = (m13 + m31) / s;
			this._y = (m23 + m32) / s;
			this._z = .25 * s;
		}
		this._onChangeCallback();
		return this;
	}
	/**
	* Sets this quaternion to the rotation required to rotate the direction vector
	* `vFrom` to the direction vector `vTo`.
	*
	* @param {Vector3} vFrom - The first (normalized) direction vector.
	* @param {Vector3} vTo - The second (normalized) direction vector.
	* @return {Quaternion} A reference to this quaternion.
	*/
	setFromUnitVectors(vFrom, vTo) {
		let r = vFrom.dot(vTo) + 1;
		if (r < 1e-8) {
			r = 0;
			if (Math.abs(vFrom.x) > Math.abs(vFrom.z)) {
				this._x = -vFrom.y;
				this._y = vFrom.x;
				this._z = 0;
				this._w = r;
			} else {
				this._x = 0;
				this._y = -vFrom.z;
				this._z = vFrom.y;
				this._w = r;
			}
		} else {
			this._x = vFrom.y * vTo.z - vFrom.z * vTo.y;
			this._y = vFrom.z * vTo.x - vFrom.x * vTo.z;
			this._z = vFrom.x * vTo.y - vFrom.y * vTo.x;
			this._w = r;
		}
		return this.normalize();
	}
	/**
	* Returns the angle between this quaternion and the given one in radians.
	*
	* @param {Quaternion} q - The quaternion to compute the angle with.
	* @return {number} The angle in radians.
	*/
	angleTo(q) {
		return 2 * Math.acos(Math.abs(clamp$1(this.dot(q), -1, 1)));
	}
	/**
	* Rotates this quaternion by a given angular step to the given quaternion.
	* The method ensures that the final quaternion will not overshoot `q`.
	*
	* @param {Quaternion} q - The target quaternion.
	* @param {number} step - The angular step in radians.
	* @return {Quaternion} A reference to this quaternion.
	*/
	rotateTowards(q, step) {
		const angle = this.angleTo(q);
		if (angle === 0) return this;
		const t = Math.min(1, step / angle);
		this.slerp(q, t);
		return this;
	}
	/**
	* Sets this quaternion to the identity quaternion; that is, to the
	* quaternion that represents "no rotation".
	*
	* @return {Quaternion} A reference to this quaternion.
	*/
	identity() {
		return this.set(0, 0, 0, 1);
	}
	/**
	* Inverts this quaternion via {@link Quaternion#conjugate}. The
	* quaternion is assumed to have unit length.
	*
	* @return {Quaternion} A reference to this quaternion.
	*/
	invert() {
		return this.conjugate();
	}
	/**
	* Returns the rotational conjugate of this quaternion. The conjugate of a
	* quaternion represents the same rotation in the opposite direction about
	* the rotational axis.
	*
	* @return {Quaternion} A reference to this quaternion.
	*/
	conjugate() {
		this._x *= -1;
		this._y *= -1;
		this._z *= -1;
		this._onChangeCallback();
		return this;
	}
	/**
	* Calculates the dot product of this quaternion and the given one.
	*
	* @param {Quaternion} v - The quaternion to compute the dot product with.
	* @return {number} The result of the dot product.
	*/
	dot(v) {
		return this._x * v._x + this._y * v._y + this._z * v._z + this._w * v._w;
	}
	/**
	* Computes the squared Euclidean length (straight-line length) of this quaternion,
	* considered as a 4 dimensional vector. This can be useful if you are comparing the
	* lengths of two quaternions, as this is a slightly more efficient calculation than
	* {@link Quaternion#length}.
	*
	* @return {number} The squared Euclidean length.
	*/
	lengthSq() {
		return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
	}
	/**
	* Computes the Euclidean length (straight-line length) of this quaternion,
	* considered as a 4 dimensional vector.
	*
	* @return {number} The Euclidean length.
	*/
	length() {
		return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
	}
	/**
	* Normalizes this quaternion - that is, calculated the quaternion that performs
	* the same rotation as this one, but has a length equal to `1`.
	*
	* @return {Quaternion} A reference to this quaternion.
	*/
	normalize() {
		let l = this.length();
		if (l === 0) {
			this._x = 0;
			this._y = 0;
			this._z = 0;
			this._w = 1;
		} else {
			l = 1 / l;
			this._x = this._x * l;
			this._y = this._y * l;
			this._z = this._z * l;
			this._w = this._w * l;
		}
		this._onChangeCallback();
		return this;
	}
	/**
	* Multiplies this quaternion by the given one.
	*
	* @param {Quaternion} q - The quaternion.
	* @return {Quaternion} A reference to this quaternion.
	*/
	multiply(q) {
		return this.multiplyQuaternions(this, q);
	}
	/**
	* Pre-multiplies this quaternion by the given one.
	*
	* @param {Quaternion} q - The quaternion.
	* @return {Quaternion} A reference to this quaternion.
	*/
	premultiply(q) {
		return this.multiplyQuaternions(q, this);
	}
	/**
	* Multiplies the given quaternions and stores the result in this instance.
	*
	* @param {Quaternion} a - The first quaternion.
	* @param {Quaternion} b - The second quaternion.
	* @return {Quaternion} A reference to this quaternion.
	*/
	multiplyQuaternions(a, b) {
		const qax = a._x, qay = a._y, qaz = a._z, qaw = a._w;
		const qbx = b._x, qby = b._y, qbz = b._z, qbw = b._w;
		this._x = qax * qbw + qaw * qbx + qay * qbz - qaz * qby;
		this._y = qay * qbw + qaw * qby + qaz * qbx - qax * qbz;
		this._z = qaz * qbw + qaw * qbz + qax * qby - qay * qbx;
		this._w = qaw * qbw - qax * qbx - qay * qby - qaz * qbz;
		this._onChangeCallback();
		return this;
	}
	/**
	* Performs a spherical linear interpolation between this quaternion and the target quaternion.
	*
	* @param {Quaternion} qb - The target quaternion.
	* @param {number} t - The interpolation factor. A value in the range `[0,1]` will interpolate. A value outside the range `[0,1]` will extrapolate.
	* @return {Quaternion} A reference to this quaternion.
	*/
	slerp(qb, t) {
		let x = qb._x, y = qb._y, z = qb._z, w = qb._w;
		let dot = this.dot(qb);
		if (dot < 0) {
			x = -x;
			y = -y;
			z = -z;
			w = -w;
			dot = -dot;
		}
		let s = 1 - t;
		if (dot < .9995) {
			const theta = Math.acos(dot);
			const sin = Math.sin(theta);
			s = Math.sin(s * theta) / sin;
			t = Math.sin(t * theta) / sin;
			this._x = this._x * s + x * t;
			this._y = this._y * s + y * t;
			this._z = this._z * s + z * t;
			this._w = this._w * s + w * t;
			this._onChangeCallback();
		} else {
			this._x = this._x * s + x * t;
			this._y = this._y * s + y * t;
			this._z = this._z * s + z * t;
			this._w = this._w * s + w * t;
			this.normalize();
		}
		return this;
	}
	/**
	* Performs a spherical linear interpolation between the given quaternions
	* and stores the result in this quaternion.
	*
	* @param {Quaternion} qa - The source quaternion.
	* @param {Quaternion} qb - The target quaternion.
	* @param {number} t - The interpolation factor in the closed interval `[0, 1]`.
	* @return {Quaternion} A reference to this quaternion.
	*/
	slerpQuaternions(qa, qb, t) {
		return this.copy(qa).slerp(qb, t);
	}
	/**
	* Sets this quaternion to a uniformly random, normalized quaternion.
	*
	* @return {Quaternion} A reference to this quaternion.
	*/
	random() {
		const theta1 = 2 * Math.PI * Math.random();
		const theta2 = 2 * Math.PI * Math.random();
		const x0 = Math.random();
		const r1 = Math.sqrt(1 - x0);
		const r2 = Math.sqrt(x0);
		return this.set(r1 * Math.sin(theta1), r1 * Math.cos(theta1), r2 * Math.sin(theta2), r2 * Math.cos(theta2));
	}
	/**
	* Returns `true` if this quaternion is equal with the given one.
	*
	* @param {Quaternion} quaternion - The quaternion to test for equality.
	* @return {boolean} Whether this quaternion is equal with the given one.
	*/
	equals(quaternion) {
		return quaternion._x === this._x && quaternion._y === this._y && quaternion._z === this._z && quaternion._w === this._w;
	}
	/**
	* Sets this quaternion's components from the given array.
	*
	* @param {Array<number>} array - An array holding the quaternion component values.
	* @param {number} [offset=0] - The offset into the array.
	* @return {Quaternion} A reference to this quaternion.
	*/
	fromArray(array, offset = 0) {
		this._x = array[offset];
		this._y = array[offset + 1];
		this._z = array[offset + 2];
		this._w = array[offset + 3];
		this._onChangeCallback();
		return this;
	}
	/**
	* Writes the components of this quaternion to the given array. If no array is provided,
	* the method returns a new instance.
	*
	* @param {Array<number>} [array=[]] - The target array holding the quaternion components.
	* @param {number} [offset=0] - Index of the first element in the array.
	* @return {Array<number>} The quaternion components.
	*/
	toArray(array = [], offset = 0) {
		array[offset] = this._x;
		array[offset + 1] = this._y;
		array[offset + 2] = this._z;
		array[offset + 3] = this._w;
		return array;
	}
	/**
	* Sets the components of this quaternion from the given buffer attribute.
	*
	* @param {BufferAttribute} attribute - The buffer attribute holding quaternion data.
	* @param {number} index - The index into the attribute.
	* @return {Quaternion} A reference to this quaternion.
	*/
	fromBufferAttribute(attribute, index) {
		this._x = attribute.getX(index);
		this._y = attribute.getY(index);
		this._z = attribute.getZ(index);
		this._w = attribute.getW(index);
		this._onChangeCallback();
		return this;
	}
	/**
	* This methods defines the serialization result of this class. Returns the
	* numerical elements of this quaternion in an array of format `[x, y, z, w]`.
	*
	* @return {Array<number>} The serialized quaternion.
	*/
	toJSON() {
		return this.toArray();
	}
	_onChange(callback) {
		this._onChangeCallback = callback;
		return this;
	}
	_onChangeCallback() {}
	*[Symbol.iterator]() {
		yield this._x;
		yield this._y;
		yield this._z;
		yield this._w;
	}
};
/**
* Class representing a 3D vector. A 3D vector is an ordered triplet of numbers
* (labeled x, y and z), which can be used to represent a number of things, such as:
*
* - A point in 3D space.
* - A direction and length in 3D space. In three.js the length will
* always be the Euclidean distance(straight-line distance) from `(0, 0, 0)` to `(x, y, z)`
* and the direction is also measured from `(0, 0, 0)` towards `(x, y, z)`.
* - Any arbitrary ordered triplet of numbers.
*
* There are other things a 3D vector can be used to represent, such as
* momentum vectors and so on, however these are the most
* common uses in three.js.
*
* Iterating through a vector instance will yield its components `(x, y, z)` in
* the corresponding order.
* ```js
* const a = new THREE.Vector3( 0, 1, 0 );
*
* //no arguments; will be initialised to (0, 0, 0)
* const b = new THREE.Vector3( );
*
* const d = a.distanceTo( b );
* ```
*/
var Vector3 = class {
	static {
		/**
		* This flag can be used for type testing.
		*
		* @type {boolean}
		* @readonly
		* @default true
		*/
		this.prototype.isVector3 = true;
	}
	/**
	* Constructs a new 3D vector.
	*
	* @param {number} [x=0] - The x value of this vector.
	* @param {number} [y=0] - The y value of this vector.
	* @param {number} [z=0] - The z value of this vector.
	*/
	constructor(x = 0, y = 0, z = 0) {
		/**
		* The x value of this vector.
		*
		* @type {number}
		*/
		this.x = x;
		/**
		* The y value of this vector.
		*
		* @type {number}
		*/
		this.y = y;
		/**
		* The z value of this vector.
		*
		* @type {number}
		*/
		this.z = z;
	}
	/**
	* Sets the vector components.
	*
	* @param {number} x - The value of the x component.
	* @param {number} y - The value of the y component.
	* @param {number} z - The value of the z component.
	* @return {Vector3} A reference to this vector.
	*/
	set(x, y, z) {
		if (z === void 0) z = this.z;
		this.x = x;
		this.y = y;
		this.z = z;
		return this;
	}
	/**
	* Sets the vector components to the same value.
	*
	* @param {number} scalar - The value to set for all vector components.
	* @return {Vector3} A reference to this vector.
	*/
	setScalar(scalar) {
		this.x = scalar;
		this.y = scalar;
		this.z = scalar;
		return this;
	}
	/**
	* Sets the vector's x component to the given value.
	*
	* @param {number} x - The value to set.
	* @return {Vector3} A reference to this vector.
	*/
	setX(x) {
		this.x = x;
		return this;
	}
	/**
	* Sets the vector's y component to the given value.
	*
	* @param {number} y - The value to set.
	* @return {Vector3} A reference to this vector.
	*/
	setY(y) {
		this.y = y;
		return this;
	}
	/**
	* Sets the vector's z component to the given value.
	*
	* @param {number} z - The value to set.
	* @return {Vector3} A reference to this vector.
	*/
	setZ(z) {
		this.z = z;
		return this;
	}
	/**
	* Allows to set a vector component with an index.
	*
	* @param {number} index - The component index. `0` equals to x, `1` equals to y, `2` equals to z.
	* @param {number} value - The value to set.
	* @return {Vector3} A reference to this vector.
	*/
	setComponent(index, value) {
		switch (index) {
			case 0:
				this.x = value;
				break;
			case 1:
				this.y = value;
				break;
			case 2:
				this.z = value;
				break;
			default: throw new Error("THREE.Vector3: index is out of range: " + index);
		}
		return this;
	}
	/**
	* Returns the value of the vector component which matches the given index.
	*
	* @param {number} index - The component index. `0` equals to x, `1` equals to y, `2` equals to z.
	* @return {number} A vector component value.
	*/
	getComponent(index) {
		switch (index) {
			case 0: return this.x;
			case 1: return this.y;
			case 2: return this.z;
			default: throw new Error("THREE.Vector3: index is out of range: " + index);
		}
	}
	/**
	* Returns a new vector with copied values from this instance.
	*
	* @return {Vector3} A clone of this instance.
	*/
	clone() {
		return new this.constructor(this.x, this.y, this.z);
	}
	/**
	* Copies the values of the given vector to this instance.
	*
	* @param {Vector3} v - The vector to copy.
	* @return {Vector3} A reference to this vector.
	*/
	copy(v) {
		this.x = v.x;
		this.y = v.y;
		this.z = v.z;
		return this;
	}
	/**
	* Adds the given vector to this instance.
	*
	* @param {Vector3} v - The vector to add.
	* @return {Vector3} A reference to this vector.
	*/
	add(v) {
		this.x += v.x;
		this.y += v.y;
		this.z += v.z;
		return this;
	}
	/**
	* Adds the given scalar value to all components of this instance.
	*
	* @param {number} s - The scalar to add.
	* @return {Vector3} A reference to this vector.
	*/
	addScalar(s) {
		this.x += s;
		this.y += s;
		this.z += s;
		return this;
	}
	/**
	* Adds the given vectors and stores the result in this instance.
	*
	* @param {Vector3} a - The first vector.
	* @param {Vector3} b - The second vector.
	* @return {Vector3} A reference to this vector.
	*/
	addVectors(a, b) {
		this.x = a.x + b.x;
		this.y = a.y + b.y;
		this.z = a.z + b.z;
		return this;
	}
	/**
	* Adds the given vector scaled by the given factor to this instance.
	*
	* @param {Vector3|Vector4} v - The vector.
	* @param {number} s - The factor that scales `v`.
	* @return {Vector3} A reference to this vector.
	*/
	addScaledVector(v, s) {
		this.x += v.x * s;
		this.y += v.y * s;
		this.z += v.z * s;
		return this;
	}
	/**
	* Subtracts the given vector from this instance.
	*
	* @param {Vector3} v - The vector to subtract.
	* @return {Vector3} A reference to this vector.
	*/
	sub(v) {
		this.x -= v.x;
		this.y -= v.y;
		this.z -= v.z;
		return this;
	}
	/**
	* Subtracts the given scalar value from all components of this instance.
	*
	* @param {number} s - The scalar to subtract.
	* @return {Vector3} A reference to this vector.
	*/
	subScalar(s) {
		this.x -= s;
		this.y -= s;
		this.z -= s;
		return this;
	}
	/**
	* Subtracts the given vectors and stores the result in this instance.
	*
	* @param {Vector3} a - The first vector.
	* @param {Vector3} b - The second vector.
	* @return {Vector3} A reference to this vector.
	*/
	subVectors(a, b) {
		this.x = a.x - b.x;
		this.y = a.y - b.y;
		this.z = a.z - b.z;
		return this;
	}
	/**
	* Multiplies the given vector with this instance.
	*
	* @param {Vector3} v - The vector to multiply.
	* @return {Vector3} A reference to this vector.
	*/
	multiply(v) {
		this.x *= v.x;
		this.y *= v.y;
		this.z *= v.z;
		return this;
	}
	/**
	* Multiplies the given scalar value with all components of this instance.
	*
	* @param {number} scalar - The scalar to multiply.
	* @return {Vector3} A reference to this vector.
	*/
	multiplyScalar(scalar) {
		this.x *= scalar;
		this.y *= scalar;
		this.z *= scalar;
		return this;
	}
	/**
	* Multiplies the given vectors and stores the result in this instance.
	*
	* @param {Vector3} a - The first vector.
	* @param {Vector3} b - The second vector.
	* @return {Vector3} A reference to this vector.
	*/
	multiplyVectors(a, b) {
		this.x = a.x * b.x;
		this.y = a.y * b.y;
		this.z = a.z * b.z;
		return this;
	}
	/**
	* Applies the given Euler rotation to this vector.
	*
	* @param {Euler} euler - The Euler angles.
	* @return {Vector3} A reference to this vector.
	*/
	applyEuler(euler) {
		return this.applyQuaternion(_quaternion$5.setFromEuler(euler));
	}
	/**
	* Applies a rotation specified by an axis and an angle to this vector.
	*
	* @param {Vector3} axis - A normalized vector representing the rotation axis.
	* @param {number} angle - The angle in radians.
	* @return {Vector3} A reference to this vector.
	*/
	applyAxisAngle(axis, angle) {
		return this.applyQuaternion(_quaternion$5.setFromAxisAngle(axis, angle));
	}
	/**
	* Multiplies this vector with the given 3x3 matrix.
	*
	* @param {Matrix3} m - The 3x3 matrix.
	* @return {Vector3} A reference to this vector.
	*/
	applyMatrix3(m) {
		const x = this.x, y = this.y, z = this.z;
		const e = m.elements;
		this.x = e[0] * x + e[3] * y + e[6] * z;
		this.y = e[1] * x + e[4] * y + e[7] * z;
		this.z = e[2] * x + e[5] * y + e[8] * z;
		return this;
	}
	/**
	* Multiplies this vector by the given normal matrix and normalizes
	* the result.
	*
	* @param {Matrix3} m - The normal matrix.
	* @return {Vector3} A reference to this vector.
	*/
	applyNormalMatrix(m) {
		return this.applyMatrix3(m).normalize();
	}
	/**
	* Multiplies this vector (with an implicit 1 in the 4th dimension) by m, and
	* divides by perspective.
	*
	* @param {Matrix4} m - The matrix to apply.
	* @return {Vector3} A reference to this vector.
	*/
	applyMatrix4(m) {
		const x = this.x, y = this.y, z = this.z;
		const e = m.elements;
		const w = 1 / (e[3] * x + e[7] * y + e[11] * z + e[15]);
		this.x = (e[0] * x + e[4] * y + e[8] * z + e[12]) * w;
		this.y = (e[1] * x + e[5] * y + e[9] * z + e[13]) * w;
		this.z = (e[2] * x + e[6] * y + e[10] * z + e[14]) * w;
		return this;
	}
	/**
	* Applies the given Quaternion to this vector.
	*
	* @param {Quaternion} q - The Quaternion (assumed to be normalized).
	* @return {Vector3} A reference to this vector.
	*/
	applyQuaternion(q) {
		const vx = this.x, vy = this.y, vz = this.z;
		const qx = q.x, qy = q.y, qz = q.z, qw = q.w;
		const tx = 2 * (qy * vz - qz * vy);
		const ty = 2 * (qz * vx - qx * vz);
		const tz = 2 * (qx * vy - qy * vx);
		this.x = vx + qw * tx + qy * tz - qz * ty;
		this.y = vy + qw * ty + qz * tx - qx * tz;
		this.z = vz + qw * tz + qx * ty - qy * tx;
		return this;
	}
	/**
	* Projects this vector from world space into the camera's normalized
	* device coordinate (NDC) space.
	*
	* @param {Camera} camera - The camera.
	* @return {Vector3} A reference to this vector.
	*/
	project(camera) {
		return this.applyMatrix4(camera.matrixWorldInverse).applyMatrix4(camera.projectionMatrix);
	}
	/**
	* Unprojects this vector from the camera's normalized device coordinate (NDC)
	* space into world space.
	*
	* @param {Camera} camera - The camera.
	* @return {Vector3} A reference to this vector.
	*/
	unproject(camera) {
		return this.applyMatrix4(camera.projectionMatrixInverse).applyMatrix4(camera.matrixWorld);
	}
	/**
	* Transforms this vector by the upper left 3x3 sub-matrix of the given 4x4 matrix,
	* and normalizes the result.
	*
	* @param {Matrix4} m - The matrix.
	* @return {Vector3} A reference to this vector.
	*/
	transformDirection(m) {
		const x = this.x, y = this.y, z = this.z;
		const e = m.elements;
		this.x = e[0] * x + e[4] * y + e[8] * z;
		this.y = e[1] * x + e[5] * y + e[9] * z;
		this.z = e[2] * x + e[6] * y + e[10] * z;
		return this.normalize();
	}
	/**
	* Divides this instance by the given vector.
	*
	* @param {Vector3} v - The vector to divide.
	* @return {Vector3} A reference to this vector.
	*/
	divide(v) {
		this.x /= v.x;
		this.y /= v.y;
		this.z /= v.z;
		return this;
	}
	/**
	* Divides this vector by the given scalar.
	*
	* @param {number} scalar - The scalar to divide.
	* @return {Vector3} A reference to this vector.
	*/
	divideScalar(scalar) {
		return this.multiplyScalar(1 / scalar);
	}
	/**
	* If this vector's x, y or z value is greater than the given vector's x, y or z
	* value, replace that value with the corresponding min value.
	*
	* @param {Vector3} v - The vector.
	* @return {Vector3} A reference to this vector.
	*/
	min(v) {
		this.x = Math.min(this.x, v.x);
		this.y = Math.min(this.y, v.y);
		this.z = Math.min(this.z, v.z);
		return this;
	}
	/**
	* If this vector's x, y or z value is less than the given vector's x, y or z
	* value, replace that value with the corresponding max value.
	*
	* @param {Vector3} v - The vector.
	* @return {Vector3} A reference to this vector.
	*/
	max(v) {
		this.x = Math.max(this.x, v.x);
		this.y = Math.max(this.y, v.y);
		this.z = Math.max(this.z, v.z);
		return this;
	}
	/**
	* If this vector's x, y or z value is greater than the max vector's x, y or z
	* value, it is replaced by the corresponding value.
	* If this vector's x, y or z value is less than the min vector's x, y or z value,
	* it is replaced by the corresponding value.
	*
	* @param {Vector3} min - The minimum x, y and z values.
	* @param {Vector3} max - The maximum x, y and z values in the desired range.
	* @return {Vector3} A reference to this vector.
	*/
	clamp(min, max) {
		this.x = clamp$1(this.x, min.x, max.x);
		this.y = clamp$1(this.y, min.y, max.y);
		this.z = clamp$1(this.z, min.z, max.z);
		return this;
	}
	/**
	* If this vector's x, y or z values are greater than the max value, they are
	* replaced by the max value.
	* If this vector's x, y or z values are less than the min value, they are
	* replaced by the min value.
	*
	* @param {number} minVal - The minimum value the components will be clamped to.
	* @param {number} maxVal - The maximum value the components will be clamped to.
	* @return {Vector3} A reference to this vector.
	*/
	clampScalar(minVal, maxVal) {
		this.x = clamp$1(this.x, minVal, maxVal);
		this.y = clamp$1(this.y, minVal, maxVal);
		this.z = clamp$1(this.z, minVal, maxVal);
		return this;
	}
	/**
	* If this vector's length is greater than the max value, it is replaced by
	* the max value.
	* If this vector's length is less than the min value, it is replaced by the
	* min value.
	*
	* @param {number} min - The minimum value the vector length will be clamped to.
	* @param {number} max - The maximum value the vector length will be clamped to.
	* @return {Vector3} A reference to this vector.
	*/
	clampLength(min, max) {
		const length = this.length();
		return this.divideScalar(length || 1).multiplyScalar(clamp$1(length, min, max));
	}
	/**
	* The components of this vector are rounded down to the nearest integer value.
	*
	* @return {Vector3} A reference to this vector.
	*/
	floor() {
		this.x = Math.floor(this.x);
		this.y = Math.floor(this.y);
		this.z = Math.floor(this.z);
		return this;
	}
	/**
	* The components of this vector are rounded up to the nearest integer value.
	*
	* @return {Vector3} A reference to this vector.
	*/
	ceil() {
		this.x = Math.ceil(this.x);
		this.y = Math.ceil(this.y);
		this.z = Math.ceil(this.z);
		return this;
	}
	/**
	* The components of this vector are rounded to the nearest integer value
	*
	* @return {Vector3} A reference to this vector.
	*/
	round() {
		this.x = Math.round(this.x);
		this.y = Math.round(this.y);
		this.z = Math.round(this.z);
		return this;
	}
	/**
	* The components of this vector are rounded towards zero (up if negative,
	* down if positive) to an integer value.
	*
	* @return {Vector3} A reference to this vector.
	*/
	roundToZero() {
		this.x = Math.trunc(this.x);
		this.y = Math.trunc(this.y);
		this.z = Math.trunc(this.z);
		return this;
	}
	/**
	* Inverts this vector - i.e. sets x = -x, y = -y and z = -z.
	*
	* @return {Vector3} A reference to this vector.
	*/
	negate() {
		this.x = -this.x;
		this.y = -this.y;
		this.z = -this.z;
		return this;
	}
	/**
	* Calculates the dot product of the given vector with this instance.
	*
	* @param {Vector3} v - The vector to compute the dot product with.
	* @return {number} The result of the dot product.
	*/
	dot(v) {
		return this.x * v.x + this.y * v.y + this.z * v.z;
	}
	/**
	* Computes the square of the Euclidean length (straight-line length) from
	* (0, 0, 0) to (x, y, z). If you are comparing the lengths of vectors, you should
	* compare the length squared instead as it is slightly more efficient to calculate.
	*
	* @return {number} The square length of this vector.
	*/
	lengthSq() {
		return this.x * this.x + this.y * this.y + this.z * this.z;
	}
	/**
	* Computes the  Euclidean length (straight-line length) from (0, 0, 0) to (x, y, z).
	*
	* @return {number} The length of this vector.
	*/
	length() {
		return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
	}
	/**
	* Computes the Manhattan length of this vector.
	*
	* @return {number} The length of this vector.
	*/
	manhattanLength() {
		return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
	}
	/**
	* Converts this vector to a unit vector - that is, sets it equal to a vector
	* with the same direction as this one, but with a vector length of `1`.
	*
	* @return {Vector3} A reference to this vector.
	*/
	normalize() {
		return this.divideScalar(this.length() || 1);
	}
	/**
	* Sets this vector to a vector with the same direction as this one, but
	* with the specified length.
	*
	* @param {number} length - The new length of this vector.
	* @return {Vector3} A reference to this vector.
	*/
	setLength(length) {
		return this.normalize().multiplyScalar(length);
	}
	/**
	* Linearly interpolates between the given vector and this instance, where
	* alpha is the percent distance along the line - alpha = 0 will be this
	* vector, and alpha = 1 will be the given one.
	*
	* @param {Vector3} v - The vector to interpolate towards.
	* @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
	* @return {Vector3} A reference to this vector.
	*/
	lerp(v, alpha) {
		this.x += (v.x - this.x) * alpha;
		this.y += (v.y - this.y) * alpha;
		this.z += (v.z - this.z) * alpha;
		return this;
	}
	/**
	* Linearly interpolates between the given vectors, where alpha is the percent
	* distance along the line - alpha = 0 will be first vector, and alpha = 1 will
	* be the second one. The result is stored in this instance.
	*
	* @param {Vector3} v1 - The first vector.
	* @param {Vector3} v2 - The second vector.
	* @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
	* @return {Vector3} A reference to this vector.
	*/
	lerpVectors(v1, v2, alpha) {
		this.x = v1.x + (v2.x - v1.x) * alpha;
		this.y = v1.y + (v2.y - v1.y) * alpha;
		this.z = v1.z + (v2.z - v1.z) * alpha;
		return this;
	}
	/**
	* Calculates the cross product of this vector and the given one (in that order)
	* and stores the result in this instance.
	*
	* @param {Vector3} v - The vector to compute the cross product with.
	* @return {Vector3} A reference to this vector.
	*/
	cross(v) {
		return this.crossVectors(this, v);
	}
	/**
	* Calculates the cross product of the given vectors and stores the result
	* in this instance.
	*
	* @param {Vector3} a - The first vector.
	* @param {Vector3} b - The second vector.
	* @return {Vector3} A reference to this vector.
	*/
	crossVectors(a, b) {
		const ax = a.x, ay = a.y, az = a.z;
		const bx = b.x, by = b.y, bz = b.z;
		this.x = ay * bz - az * by;
		this.y = az * bx - ax * bz;
		this.z = ax * by - ay * bx;
		return this;
	}
	/**
	* Projects this vector onto the given one.
	*
	* @param {Vector3} v - The vector to project to.
	* @return {Vector3} A reference to this vector.
	*/
	projectOnVector(v) {
		const denominator = v.lengthSq();
		if (denominator === 0) return this.set(0, 0, 0);
		const scalar = v.dot(this) / denominator;
		return this.copy(v).multiplyScalar(scalar);
	}
	/**
	* Projects this vector onto a plane by subtracting this
	* vector projected onto the plane's normal from this vector.
	*
	* @param {Vector3} planeNormal - The plane normal.
	* @return {Vector3} A reference to this vector.
	*/
	projectOnPlane(planeNormal) {
		_vector$c.copy(this).projectOnVector(planeNormal);
		return this.sub(_vector$c);
	}
	/**
	* Reflects this vector off a plane orthogonal to the given normal vector.
	*
	* @param {Vector3} normal - The (normalized) normal vector.
	* @return {Vector3} A reference to this vector.
	*/
	reflect(normal) {
		return this.sub(_vector$c.copy(normal).multiplyScalar(2 * this.dot(normal)));
	}
	/**
	* Returns the angle between the given vector and this instance in radians.
	*
	* @param {Vector3} v - The vector to compute the angle with.
	* @return {number} The angle in radians.
	*/
	angleTo(v) {
		const denominator = Math.sqrt(this.lengthSq() * v.lengthSq());
		if (denominator === 0) return Math.PI / 2;
		const theta = this.dot(v) / denominator;
		return Math.acos(clamp$1(theta, -1, 1));
	}
	/**
	* Computes the distance from the given vector to this instance.
	*
	* @param {Vector3} v - The vector to compute the distance to.
	* @return {number} The distance.
	*/
	distanceTo(v) {
		return Math.sqrt(this.distanceToSquared(v));
	}
	/**
	* Computes the squared distance from the given vector to this instance.
	* If you are just comparing the distance with another distance, you should compare
	* the distance squared instead as it is slightly more efficient to calculate.
	*
	* @param {Vector3} v - The vector to compute the squared distance to.
	* @return {number} The squared distance.
	*/
	distanceToSquared(v) {
		const dx = this.x - v.x, dy = this.y - v.y, dz = this.z - v.z;
		return dx * dx + dy * dy + dz * dz;
	}
	/**
	* Computes the Manhattan distance from the given vector to this instance.
	*
	* @param {Vector3} v - The vector to compute the Manhattan distance to.
	* @return {number} The Manhattan distance.
	*/
	manhattanDistanceTo(v) {
		return Math.abs(this.x - v.x) + Math.abs(this.y - v.y) + Math.abs(this.z - v.z);
	}
	/**
	* Sets the vector components from the given spherical coordinates.
	*
	* @param {Spherical} s - The spherical coordinates.
	* @return {Vector3} A reference to this vector.
	*/
	setFromSpherical(s) {
		return this.setFromSphericalCoords(s.radius, s.phi, s.theta);
	}
	/**
	* Sets the vector components from the given spherical coordinates.
	*
	* @param {number} radius - The radius.
	* @param {number} phi - The phi angle in radians.
	* @param {number} theta - The theta angle in radians.
	* @return {Vector3} A reference to this vector.
	*/
	setFromSphericalCoords(radius, phi, theta) {
		const sinPhiRadius = Math.sin(phi) * radius;
		this.x = sinPhiRadius * Math.sin(theta);
		this.y = Math.cos(phi) * radius;
		this.z = sinPhiRadius * Math.cos(theta);
		return this;
	}
	/**
	* Sets the vector components from the given cylindrical coordinates.
	*
	* @param {Cylindrical} c - The cylindrical coordinates.
	* @return {Vector3} A reference to this vector.
	*/
	setFromCylindrical(c) {
		return this.setFromCylindricalCoords(c.radius, c.theta, c.y);
	}
	/**
	* Sets the vector components from the given cylindrical coordinates.
	*
	* @param {number} radius - The radius.
	* @param {number} theta - The theta angle in radians.
	* @param {number} y - The y value.
	* @return {Vector3} A reference to this vector.
	*/
	setFromCylindricalCoords(radius, theta, y) {
		this.x = radius * Math.sin(theta);
		this.y = y;
		this.z = radius * Math.cos(theta);
		return this;
	}
	/**
	* Sets the vector components to the position elements of the
	* given transformation matrix.
	*
	* @param {Matrix4} m - The 4x4 matrix.
	* @return {Vector3} A reference to this vector.
	*/
	setFromMatrixPosition(m) {
		const e = m.elements;
		this.x = e[12];
		this.y = e[13];
		this.z = e[14];
		return this;
	}
	/**
	* Sets the vector components to the scale elements of the
	* given transformation matrix.
	*
	* @param {Matrix4} m - The 4x4 matrix.
	* @return {Vector3} A reference to this vector.
	*/
	setFromMatrixScale(m) {
		const sx = this.setFromMatrixColumn(m, 0).length();
		const sy = this.setFromMatrixColumn(m, 1).length();
		const sz = this.setFromMatrixColumn(m, 2).length();
		this.x = sx;
		this.y = sy;
		this.z = sz;
		return this;
	}
	/**
	* Sets the vector components from the specified matrix column.
	*
	* @param {Matrix4} m - The 4x4 matrix.
	* @param {number} index - The column index.
	* @return {Vector3} A reference to this vector.
	*/
	setFromMatrixColumn(m, index) {
		return this.fromArray(m.elements, index * 4);
	}
	/**
	* Sets the vector components from the specified matrix column.
	*
	* @param {Matrix3} m - The 3x3 matrix.
	* @param {number} index - The column index.
	* @return {Vector3} A reference to this vector.
	*/
	setFromMatrix3Column(m, index) {
		return this.fromArray(m.elements, index * 3);
	}
	/**
	* Sets the vector components from the given Euler angles.
	*
	* @param {Euler} e - The Euler angles to set.
	* @return {Vector3} A reference to this vector.
	*/
	setFromEuler(e) {
		this.x = e._x;
		this.y = e._y;
		this.z = e._z;
		return this;
	}
	/**
	* Sets the vector components from the RGB components of the
	* given color.
	*
	* @param {Color} c - The color to set.
	* @return {Vector3} A reference to this vector.
	*/
	setFromColor(c) {
		this.x = c.r;
		this.y = c.g;
		this.z = c.b;
		return this;
	}
	/**
	* Returns `true` if this vector is equal with the given one.
	*
	* @param {Vector3} v - The vector to test for equality.
	* @return {boolean} Whether this vector is equal with the given one.
	*/
	equals(v) {
		return v.x === this.x && v.y === this.y && v.z === this.z;
	}
	/**
	* Sets this vector's x value to be `array[ offset ]`, y value to be `array[ offset + 1 ]`
	* and z value to be `array[ offset + 2 ]`.
	*
	* @param {Array<number>} array - An array holding the vector component values.
	* @param {number} [offset=0] - The offset into the array.
	* @return {Vector3} A reference to this vector.
	*/
	fromArray(array, offset = 0) {
		this.x = array[offset];
		this.y = array[offset + 1];
		this.z = array[offset + 2];
		return this;
	}
	/**
	* Writes the components of this vector to the given array. If no array is provided,
	* the method returns a new instance.
	*
	* @param {Array<number>} [array=[]] - The target array holding the vector components.
	* @param {number} [offset=0] - Index of the first element in the array.
	* @return {Array<number>} The vector components.
	*/
	toArray(array = [], offset = 0) {
		array[offset] = this.x;
		array[offset + 1] = this.y;
		array[offset + 2] = this.z;
		return array;
	}
	/**
	* Sets the components of this vector from the given buffer attribute.
	*
	* @param {BufferAttribute} attribute - The buffer attribute holding vector data.
	* @param {number} index - The index into the attribute.
	* @return {Vector3} A reference to this vector.
	*/
	fromBufferAttribute(attribute, index) {
		this.x = attribute.getX(index);
		this.y = attribute.getY(index);
		this.z = attribute.getZ(index);
		return this;
	}
	/**
	* Sets each component of this vector to a pseudo-random value between `0` and
	* `1`, excluding `1`.
	*
	* @return {Vector3} A reference to this vector.
	*/
	random() {
		this.x = Math.random();
		this.y = Math.random();
		this.z = Math.random();
		return this;
	}
	/**
	* Sets this vector to a uniformly random point on a unit sphere.
	*
	* @return {Vector3} A reference to this vector.
	*/
	randomDirection() {
		const theta = Math.random() * Math.PI * 2;
		const u = Math.random() * 2 - 1;
		const c = Math.sqrt(1 - u * u);
		this.x = c * Math.cos(theta);
		this.y = u;
		this.z = c * Math.sin(theta);
		return this;
	}
	*[Symbol.iterator]() {
		yield this.x;
		yield this.y;
		yield this.z;
	}
};
var _vector$c = /*@__PURE__*/ new Vector3();
var _quaternion$5 = /*@__PURE__*/ new Quaternion();
/**
* Represents a 3x3 matrix.
*
* A Note on Row-Major and Column-Major Ordering:
*
* The constructor and {@link Matrix3#set} method take arguments in
* [row-major](https://en.wikipedia.org/wiki/Row-_and_column-major_order#Column-major_order)
* order, while internally they are stored in the {@link Matrix3#elements} array in column-major order.
* This means that calling:
* ```js
* const m = new THREE.Matrix3();
* m.set( 11, 12, 13,
*        21, 22, 23,
*        31, 32, 33 );
* ```
* will result in the elements array containing:
* ```js
* m.elements = [ 11, 21, 31,
*                12, 22, 32,
*                13, 23, 33 ];
* ```
* and internally all calculations are performed using column-major ordering.
* However, as the actual ordering makes no difference mathematically and
* most people are used to thinking about matrices in row-major order, the
* three.js documentation shows matrices in row-major order. Just bear in
* mind that if you are reading the source code, you'll have to take the
* transpose of any matrices outlined here to make sense of the calculations.
*/
var Matrix3 = class {
	static {
		/**
		* This flag can be used for type testing.
		*
		* @type {boolean}
		* @readonly
		* @default true
		*/
		this.prototype.isMatrix3 = true;
	}
	/**
	* Constructs a new 3x3 matrix. The arguments are supposed to be
	* in row-major order. If no arguments are provided, the constructor
	* initializes the matrix as an identity matrix.
	*
	* @param {number} [n11] - 1-1 matrix element.
	* @param {number} [n12] - 1-2 matrix element.
	* @param {number} [n13] - 1-3 matrix element.
	* @param {number} [n21] - 2-1 matrix element.
	* @param {number} [n22] - 2-2 matrix element.
	* @param {number} [n23] - 2-3 matrix element.
	* @param {number} [n31] - 3-1 matrix element.
	* @param {number} [n32] - 3-2 matrix element.
	* @param {number} [n33] - 3-3 matrix element.
	*/
	constructor(n11, n12, n13, n21, n22, n23, n31, n32, n33) {
		/**
		* A column-major list of matrix values.
		*
		* @type {Array<number>}
		*/
		this.elements = [
			1,
			0,
			0,
			0,
			1,
			0,
			0,
			0,
			1
		];
		if (n11 !== void 0) this.set(n11, n12, n13, n21, n22, n23, n31, n32, n33);
	}
	/**
	* Sets the elements of the matrix.The arguments are supposed to be
	* in row-major order.
	*
	* @param {number} [n11] - 1-1 matrix element.
	* @param {number} [n12] - 1-2 matrix element.
	* @param {number} [n13] - 1-3 matrix element.
	* @param {number} [n21] - 2-1 matrix element.
	* @param {number} [n22] - 2-2 matrix element.
	* @param {number} [n23] - 2-3 matrix element.
	* @param {number} [n31] - 3-1 matrix element.
	* @param {number} [n32] - 3-2 matrix element.
	* @param {number} [n33] - 3-3 matrix element.
	* @return {Matrix3} A reference to this matrix.
	*/
	set(n11, n12, n13, n21, n22, n23, n31, n32, n33) {
		const te = this.elements;
		te[0] = n11;
		te[1] = n21;
		te[2] = n31;
		te[3] = n12;
		te[4] = n22;
		te[5] = n32;
		te[6] = n13;
		te[7] = n23;
		te[8] = n33;
		return this;
	}
	/**
	* Sets this matrix to the 3x3 identity matrix.
	*
	* @return {Matrix3} A reference to this matrix.
	*/
	identity() {
		this.set(1, 0, 0, 0, 1, 0, 0, 0, 1);
		return this;
	}
	/**
	* Copies the values of the given matrix to this instance.
	*
	* @param {Matrix3} m - The matrix to copy.
	* @return {Matrix3} A reference to this matrix.
	*/
	copy(m) {
		const te = this.elements;
		const me = m.elements;
		te[0] = me[0];
		te[1] = me[1];
		te[2] = me[2];
		te[3] = me[3];
		te[4] = me[4];
		te[5] = me[5];
		te[6] = me[6];
		te[7] = me[7];
		te[8] = me[8];
		return this;
	}
	/**
	* Extracts the basis of this matrix into the three axis vectors provided.
	*
	* @param {Vector3} xAxis - The basis's x axis.
	* @param {Vector3} yAxis - The basis's y axis.
	* @param {Vector3} zAxis - The basis's z axis.
	* @return {Matrix3} A reference to this matrix.
	*/
	extractBasis(xAxis, yAxis, zAxis) {
		xAxis.setFromMatrix3Column(this, 0);
		yAxis.setFromMatrix3Column(this, 1);
		zAxis.setFromMatrix3Column(this, 2);
		return this;
	}
	/**
	* Set this matrix to the upper 3x3 matrix of the given 4x4 matrix.
	*
	* @param {Matrix4} m - The 4x4 matrix.
	* @return {Matrix3} A reference to this matrix.
	*/
	setFromMatrix4(m) {
		const me = m.elements;
		this.set(me[0], me[4], me[8], me[1], me[5], me[9], me[2], me[6], me[10]);
		return this;
	}
	/**
	* Post-multiplies this matrix by the given 3x3 matrix.
	*
	* @param {Matrix3} m - The matrix to multiply with.
	* @return {Matrix3} A reference to this matrix.
	*/
	multiply(m) {
		return this.multiplyMatrices(this, m);
	}
	/**
	* Pre-multiplies this matrix by the given 3x3 matrix.
	*
	* @param {Matrix3} m - The matrix to multiply with.
	* @return {Matrix3} A reference to this matrix.
	*/
	premultiply(m) {
		return this.multiplyMatrices(m, this);
	}
	/**
	* Multiples the given 3x3 matrices and stores the result
	* in this matrix.
	*
	* @param {Matrix3} a - The first matrix.
	* @param {Matrix3} b - The second matrix.
	* @return {Matrix3} A reference to this matrix.
	*/
	multiplyMatrices(a, b) {
		const ae = a.elements;
		const be = b.elements;
		const te = this.elements;
		const a11 = ae[0], a12 = ae[3], a13 = ae[6];
		const a21 = ae[1], a22 = ae[4], a23 = ae[7];
		const a31 = ae[2], a32 = ae[5], a33 = ae[8];
		const b11 = be[0], b12 = be[3], b13 = be[6];
		const b21 = be[1], b22 = be[4], b23 = be[7];
		const b31 = be[2], b32 = be[5], b33 = be[8];
		te[0] = a11 * b11 + a12 * b21 + a13 * b31;
		te[3] = a11 * b12 + a12 * b22 + a13 * b32;
		te[6] = a11 * b13 + a12 * b23 + a13 * b33;
		te[1] = a21 * b11 + a22 * b21 + a23 * b31;
		te[4] = a21 * b12 + a22 * b22 + a23 * b32;
		te[7] = a21 * b13 + a22 * b23 + a23 * b33;
		te[2] = a31 * b11 + a32 * b21 + a33 * b31;
		te[5] = a31 * b12 + a32 * b22 + a33 * b32;
		te[8] = a31 * b13 + a32 * b23 + a33 * b33;
		return this;
	}
	/**
	* Multiplies every component of the matrix by the given scalar.
	*
	* @param {number} s - The scalar.
	* @return {Matrix3} A reference to this matrix.
	*/
	multiplyScalar(s) {
		const te = this.elements;
		te[0] *= s;
		te[3] *= s;
		te[6] *= s;
		te[1] *= s;
		te[4] *= s;
		te[7] *= s;
		te[2] *= s;
		te[5] *= s;
		te[8] *= s;
		return this;
	}
	/**
	* Computes and returns the determinant of this matrix.
	*
	* @return {number} The determinant.
	*/
	determinant() {
		const te = this.elements;
		const a = te[0], b = te[1], c = te[2], d = te[3], e = te[4], f = te[5], g = te[6], h = te[7], i = te[8];
		return a * e * i - a * f * h - b * d * i + b * f * g + c * d * h - c * e * g;
	}
	/**
	* Inverts this matrix, using the [analytic method](https://en.wikipedia.org/wiki/Invertible_matrix#Analytic_solution).
	* You can not invert with a determinant of zero. If you attempt this, the method produces
	* a zero matrix instead.
	*
	* @return {Matrix3} A reference to this matrix.
	*/
	invert() {
		const te = this.elements, n11 = te[0], n21 = te[1], n31 = te[2], n12 = te[3], n22 = te[4], n32 = te[5], n13 = te[6], n23 = te[7], n33 = te[8], t11 = n33 * n22 - n32 * n23, t12 = n32 * n13 - n33 * n12, t13 = n23 * n12 - n22 * n13, det = n11 * t11 + n21 * t12 + n31 * t13;
		if (det === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
		const detInv = 1 / det;
		te[0] = t11 * detInv;
		te[1] = (n31 * n23 - n33 * n21) * detInv;
		te[2] = (n32 * n21 - n31 * n22) * detInv;
		te[3] = t12 * detInv;
		te[4] = (n33 * n11 - n31 * n13) * detInv;
		te[5] = (n31 * n12 - n32 * n11) * detInv;
		te[6] = t13 * detInv;
		te[7] = (n21 * n13 - n23 * n11) * detInv;
		te[8] = (n22 * n11 - n21 * n12) * detInv;
		return this;
	}
	/**
	* Transposes this matrix in place.
	*
	* @return {Matrix3} A reference to this matrix.
	*/
	transpose() {
		let tmp;
		const m = this.elements;
		tmp = m[1];
		m[1] = m[3];
		m[3] = tmp;
		tmp = m[2];
		m[2] = m[6];
		m[6] = tmp;
		tmp = m[5];
		m[5] = m[7];
		m[7] = tmp;
		return this;
	}
	/**
	* Computes the normal matrix which is the inverse transpose of the upper
	* left 3x3 portion of the given 4x4 matrix.
	*
	* @param {Matrix4} matrix4 - The 4x4 matrix.
	* @return {Matrix3} A reference to this matrix.
	*/
	getNormalMatrix(matrix4) {
		return this.setFromMatrix4(matrix4).invert().transpose();
	}
	/**
	* Transposes this matrix into the supplied array, and returns itself unchanged.
	*
	* @param {Array<number>} r - An array to store the transposed matrix elements.
	* @return {Matrix3} A reference to this matrix.
	*/
	transposeIntoArray(r) {
		const m = this.elements;
		r[0] = m[0];
		r[1] = m[3];
		r[2] = m[6];
		r[3] = m[1];
		r[4] = m[4];
		r[5] = m[7];
		r[6] = m[2];
		r[7] = m[5];
		r[8] = m[8];
		return this;
	}
	/**
	* Sets the UV transform matrix from offset, repeat, rotation, and center.
	*
	* @param {number} tx - Offset x.
	* @param {number} ty - Offset y.
	* @param {number} sx - Repeat x.
	* @param {number} sy - Repeat y.
	* @param {number} rotation - Rotation, in radians. Positive values rotate counterclockwise.
	* @param {number} cx - Center x of rotation.
	* @param {number} cy - Center y of rotation
	* @return {Matrix3} A reference to this matrix.
	*/
	setUvTransform(tx, ty, sx, sy, rotation, cx, cy) {
		const c = Math.cos(rotation);
		const s = Math.sin(rotation);
		this.set(sx * c, sx * s, -sx * (c * cx + s * cy) + cx + tx, -sy * s, sy * c, -sy * (-s * cx + c * cy) + cy + ty, 0, 0, 1);
		return this;
	}
	/**
	* Scales this matrix with the given scalar values.
	*
	* @deprecated
	* @param {number} sx - The amount to scale in the X axis.
	* @param {number} sy - The amount to scale in the Y axis.
	* @return {Matrix3} A reference to this matrix.
	*/
	scale(sx, sy) {
		warnOnce("Matrix3: .scale() is deprecated. Use .makeScale() instead.");
		this.premultiply(_m3.makeScale(sx, sy));
		return this;
	}
	/**
	* Rotates this matrix by the given angle.
	*
	* @deprecated
	* @param {number} theta - The rotation in radians.
	* @return {Matrix3} A reference to this matrix.
	*/
	rotate(theta) {
		warnOnce("Matrix3: .rotate() is deprecated. Use .makeRotation() instead.");
		this.premultiply(_m3.makeRotation(-theta));
		return this;
	}
	/**
	* Translates this matrix by the given scalar values.
	*
	* @deprecated
	* @param {number} tx - The amount to translate in the X axis.
	* @param {number} ty - The amount to translate in the Y axis.
	* @return {Matrix3} A reference to this matrix.
	*/
	translate(tx, ty) {
		warnOnce("Matrix3: .translate() is deprecated. Use .makeTranslation() instead.");
		this.premultiply(_m3.makeTranslation(tx, ty));
		return this;
	}
	/**
	* Sets this matrix as a 2D translation transform.
	*
	* @param {number|Vector2} x - The amount to translate in the X axis or alternatively a translation vector.
	* @param {number} y - The amount to translate in the Y axis.
	* @return {Matrix3} A reference to this matrix.
	*/
	makeTranslation(x, y) {
		if (x.isVector2) this.set(1, 0, x.x, 0, 1, x.y, 0, 0, 1);
		else this.set(1, 0, x, 0, 1, y, 0, 0, 1);
		return this;
	}
	/**
	* Sets this matrix as a 2D rotational transformation.
	*
	* @param {number} theta - The rotation in radians.
	* @return {Matrix3} A reference to this matrix.
	*/
	makeRotation(theta) {
		const c = Math.cos(theta);
		const s = Math.sin(theta);
		this.set(c, -s, 0, s, c, 0, 0, 0, 1);
		return this;
	}
	/**
	* Sets this matrix as a 2D scale transform.
	*
	* @param {number} x - The amount to scale in the X axis.
	* @param {number} y - The amount to scale in the Y axis.
	* @return {Matrix3} A reference to this matrix.
	*/
	makeScale(x, y) {
		this.set(x, 0, 0, 0, y, 0, 0, 0, 1);
		return this;
	}
	/**
	* Returns `true` if this matrix is equal with the given one.
	*
	* @param {Matrix3} matrix - The matrix to test for equality.
	* @return {boolean} Whether this matrix is equal with the given one.
	*/
	equals(matrix) {
		const te = this.elements;
		const me = matrix.elements;
		for (let i = 0; i < 9; i++) if (te[i] !== me[i]) return false;
		return true;
	}
	/**
	* Sets the elements of the matrix from the given array.
	*
	* @param {Array<number>} array - The matrix elements in column-major order.
	* @param {number} [offset=0] - Index of the first element in the array.
	* @return {Matrix3} A reference to this matrix.
	*/
	fromArray(array, offset = 0) {
		for (let i = 0; i < 9; i++) this.elements[i] = array[i + offset];
		return this;
	}
	/**
	* Writes the elements of this matrix to the given array. If no array is provided,
	* the method returns a new instance.
	*
	* @param {Array<number>} [array=[]] - The target array holding the matrix elements in column-major order.
	* @param {number} [offset=0] - Index of the first element in the array.
	* @return {Array<number>} The matrix elements in column-major order.
	*/
	toArray(array = [], offset = 0) {
		const te = this.elements;
		array[offset] = te[0];
		array[offset + 1] = te[1];
		array[offset + 2] = te[2];
		array[offset + 3] = te[3];
		array[offset + 4] = te[4];
		array[offset + 5] = te[5];
		array[offset + 6] = te[6];
		array[offset + 7] = te[7];
		array[offset + 8] = te[8];
		return array;
	}
	/**
	* Returns a matrix with copied values from this instance.
	*
	* @return {Matrix3} A clone of this instance.
	*/
	clone() {
		return new this.constructor().fromArray(this.elements);
	}
};
var _m3 = /*@__PURE__*/ new Matrix3();
var LINEAR_REC709_TO_XYZ = /*@__PURE__*/ new Matrix3().set(.4123908, .3575843, .1804808, .212639, .7151687, .0721923, .0193308, .1191948, .9505322);
var XYZ_TO_LINEAR_REC709 = /*@__PURE__*/ new Matrix3().set(3.2409699, -1.5373832, -.4986108, -.9692436, 1.8759675, .0415551, .0556301, -.203977, 1.0569715);
function createColorManagement() {
	const ColorManagement = {
		enabled: true,
		workingColorSpace: LinearSRGBColorSpace,
		/**
		* Implementations of supported color spaces.
		*
		* Required:
		*	- primaries: chromaticity coordinates [ rx ry gx gy bx by ]
		*	- whitePoint: reference white [ x y ]
		*	- transfer: transfer function (pre-defined)
		*	- toXYZ: Matrix3 RGB to XYZ transform
		*	- fromXYZ: Matrix3 XYZ to RGB transform
		*	- luminanceCoefficients: RGB luminance coefficients
		*
		* Optional:
		*  - outputColorSpaceConfig: { drawingBufferColorSpace: ColorSpace, toneMappingMode: 'extended' | 'standard' }
		*  - workingColorSpaceConfig: { unpackColorSpace: ColorSpace }
		*
		* Reference:
		* - https://www.russellcottrell.com/photo/matrixCalculator.htm
		*/
		spaces: {},
		convert: function(color, sourceColorSpace, targetColorSpace) {
			if (this.enabled === false || sourceColorSpace === targetColorSpace || !sourceColorSpace || !targetColorSpace) return color;
			if (this.spaces[sourceColorSpace].transfer === "srgb") {
				color.r = SRGBToLinear(color.r);
				color.g = SRGBToLinear(color.g);
				color.b = SRGBToLinear(color.b);
			}
			if (this.spaces[sourceColorSpace].primaries !== this.spaces[targetColorSpace].primaries) {
				color.applyMatrix3(this.spaces[sourceColorSpace].toXYZ);
				color.applyMatrix3(this.spaces[targetColorSpace].fromXYZ);
			}
			if (this.spaces[targetColorSpace].transfer === "srgb") {
				color.r = LinearToSRGB(color.r);
				color.g = LinearToSRGB(color.g);
				color.b = LinearToSRGB(color.b);
			}
			return color;
		},
		workingToColorSpace: function(color, targetColorSpace) {
			return this.convert(color, this.workingColorSpace, targetColorSpace);
		},
		colorSpaceToWorking: function(color, sourceColorSpace) {
			return this.convert(color, sourceColorSpace, this.workingColorSpace);
		},
		getPrimaries: function(colorSpace) {
			return this.spaces[colorSpace].primaries;
		},
		getTransfer: function(colorSpace) {
			if (colorSpace === "") return LinearTransfer;
			return this.spaces[colorSpace].transfer;
		},
		getToneMappingMode: function(colorSpace) {
			return this.spaces[colorSpace].outputColorSpaceConfig.toneMappingMode || "standard";
		},
		getLuminanceCoefficients: function(target, colorSpace = this.workingColorSpace) {
			return target.fromArray(this.spaces[colorSpace].luminanceCoefficients);
		},
		define: function(colorSpaces) {
			Object.assign(this.spaces, colorSpaces);
		},
		_getMatrix: function(targetMatrix, sourceColorSpace, targetColorSpace) {
			return targetMatrix.copy(this.spaces[targetColorSpace].fromXYZ).multiply(this.spaces[sourceColorSpace].toXYZ);
		},
		_getDrawingBufferColorSpace: function(colorSpace) {
			return this.spaces[colorSpace].outputColorSpaceConfig.drawingBufferColorSpace;
		},
		_getUnpackColorSpace: function(colorSpace = this.workingColorSpace) {
			return this.spaces[colorSpace].workingColorSpaceConfig.unpackColorSpace;
		}
	};
	/******************************************************************************
	* sRGB definitions
	*/
	const REC709_PRIMARIES = [
		.64,
		.33,
		.3,
		.6,
		.15,
		.06
	];
	const REC709_LUMINANCE_COEFFICIENTS = [
		.2126,
		.7152,
		.0722
	];
	const D65 = [.3127, .329];
	ColorManagement.define({
		[LinearSRGBColorSpace]: {
			primaries: REC709_PRIMARIES,
			whitePoint: D65,
			transfer: LinearTransfer,
			toXYZ: LINEAR_REC709_TO_XYZ,
			fromXYZ: XYZ_TO_LINEAR_REC709,
			luminanceCoefficients: REC709_LUMINANCE_COEFFICIENTS,
			workingColorSpaceConfig: { unpackColorSpace: SRGBColorSpace },
			outputColorSpaceConfig: { drawingBufferColorSpace: SRGBColorSpace }
		},
		[SRGBColorSpace]: {
			primaries: REC709_PRIMARIES,
			whitePoint: D65,
			transfer: SRGBTransfer,
			toXYZ: LINEAR_REC709_TO_XYZ,
			fromXYZ: XYZ_TO_LINEAR_REC709,
			luminanceCoefficients: REC709_LUMINANCE_COEFFICIENTS,
			outputColorSpaceConfig: { drawingBufferColorSpace: SRGBColorSpace }
		}
	});
	return ColorManagement;
}
var ColorManagement = /*@__PURE__*/ createColorManagement();
function SRGBToLinear(c) {
	return c < .04045 ? c * .0773993808 : Math.pow(c * .9478672986 + .0521327014, 2.4);
}
function LinearToSRGB(c) {
	return c < .0031308 ? c * 12.92 : 1.055 * Math.pow(c, .41666) - .055;
}
var _canvas;
/**
* A class containing utility functions for images.
*
* @hideconstructor
*/
var ImageUtils = class {
	/**
	* Returns a data URI containing a representation of the given image.
	*
	* @param {(HTMLImageElement|HTMLCanvasElement)} image - The image object.
	* @param {string} [type='image/png'] - Indicates the image format.
	* @return {string} The data URI.
	*/
	static getDataURL(image, type = "image/png") {
		if (/^data:/i.test(image.src)) return image.src;
		if (typeof HTMLCanvasElement === "undefined") return image.src;
		let canvas;
		if (image instanceof HTMLCanvasElement) canvas = image;
		else {
			if (_canvas === void 0) _canvas = createElementNS("canvas");
			_canvas.width = image.width;
			_canvas.height = image.height;
			const context = _canvas.getContext("2d");
			if (image instanceof ImageData) context.putImageData(image, 0, 0);
			else context.drawImage(image, 0, 0, image.width, image.height);
			canvas = _canvas;
		}
		return canvas.toDataURL(type);
	}
	/**
	* Converts the given sRGB image data to linear color space.
	*
	* @param {(HTMLImageElement|HTMLCanvasElement|ImageBitmap|Object)} image - The image object.
	* @return {HTMLCanvasElement|Object} The converted image.
	*/
	static sRGBToLinear(image) {
		if (typeof HTMLImageElement !== "undefined" && image instanceof HTMLImageElement || typeof HTMLCanvasElement !== "undefined" && image instanceof HTMLCanvasElement || typeof ImageBitmap !== "undefined" && image instanceof ImageBitmap) {
			const canvas = createElementNS("canvas");
			canvas.width = image.width;
			canvas.height = image.height;
			const context = canvas.getContext("2d");
			context.drawImage(image, 0, 0, image.width, image.height);
			const imageData = context.getImageData(0, 0, image.width, image.height);
			const data = imageData.data;
			for (let i = 0; i < data.length; i++) data[i] = SRGBToLinear(data[i] / 255) * 255;
			context.putImageData(imageData, 0, 0);
			return canvas;
		} else if (image.data) {
			const data = image.data.slice(0);
			for (let i = 0; i < data.length; i++) if (data instanceof Uint8Array || data instanceof Uint8ClampedArray) data[i] = Math.floor(SRGBToLinear(data[i] / 255) * 255);
			else data[i] = SRGBToLinear(data[i]);
			return {
				data,
				width: image.width,
				height: image.height
			};
		} else {
			warn("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.");
			return image;
		}
	}
};
var _sourceId = 0;
/**
* Represents the data source of a texture.
*
* The main purpose of this class is to decouple the data definition from the texture
* definition so the same data can be used with multiple texture instances.
*/
var TextureSource = class {
	/**
	* Constructs a new texture source.
	*
	* @param {any} [data=null] - The data definition of a texture.
	*/
	constructor(data = null) {
		/**
		* This flag can be used for type testing.
		*
		* @type {boolean}
		* @readonly
		* @default true
		*/
		this.isTextureSource = true;
		/**
		* The ID of the source.
		*
		* @name TextureSource#id
		* @type {number}
		* @readonly
		*/
		Object.defineProperty(this, "id", { value: _sourceId++ });
		/**
		* The UUID of the source.
		*
		* @type {string}
		* @readonly
		*/
		this.uuid = generateUUID();
		/**
		* The data definition of a texture.
		*
		* @type {any}
		*/
		this.data = data;
		/**
		* This property is only relevant when {@link TextureSource#needsUpdate} is set to `true` and
		* provides more control on how texture data should be processed. When `dataReady` is set
		* to `false`, the engine performs the memory allocation (if necessary) but does not transfer
		* the data into the GPU memory.
		*
		* @type {boolean}
		* @default true
		*/
		this.dataReady = true;
		/**
		* This starts at `0` and counts how many times {@link TextureSource#needsUpdate} is set to `true`.
		*
		* @type {number}
		* @readonly
		* @default 0
		*/
		this.version = 0;
	}
	/**
	* Returns the dimensions of the source into the given target vector.
	*
	* @param {(Vector2|Vector3)} target - The target object the result is written into.
	* @return {(Vector2|Vector3)} The dimensions of the source.
	*/
	getSize(target) {
		const data = this.data;
		if (typeof HTMLVideoElement !== "undefined" && data instanceof HTMLVideoElement) target.set(data.videoWidth, data.videoHeight, 0);
		else if (typeof VideoFrame !== "undefined" && data instanceof VideoFrame) target.set(data.displayWidth, data.displayHeight, 0);
		else if (data !== null) target.set(data.width || 0, data.height || 0, data.depth || 0);
		else target.set(0, 0, 0);
		return target;
	}
	/**
	* When the property is set to `true`, the engine allocates the memory
	* for the texture (if necessary) and triggers the actual texture upload
	* to the GPU next time the source is used.
	*
	* @type {boolean}
	* @default false
	* @param {boolean} value
	*/
	set needsUpdate(value) {
		if (value === true) this.version++;
	}
	/**
	* Serializes the source into JSON.
	*
	* @param {?(Object|string)} meta - An optional value holding meta information about the serialization.
	* @return {Object} A JSON object representing the serialized source.
	* @see {@link ObjectLoader#parse}
	*/
	toJSON(meta) {
		const isRootObject = meta === void 0 || typeof meta === "string";
		if (!isRootObject && meta.images[this.uuid] !== void 0) return meta.images[this.uuid];
		const output = {
			uuid: this.uuid,
			url: ""
		};
		const data = this.data;
		if (data !== null) {
			let url;
			if (Array.isArray(data)) {
				url = [];
				for (let i = 0, l = data.length; i < l; i++) if (data[i].isDataTexture) url.push(serializeImage(data[i].image));
				else url.push(serializeImage(data[i]));
			} else url = serializeImage(data);
			output.url = url;
		}
		if (!isRootObject) meta.images[this.uuid] = output;
		return output;
	}
};
function serializeImage(image) {
	if (typeof HTMLImageElement !== "undefined" && image instanceof HTMLImageElement || typeof HTMLCanvasElement !== "undefined" && image instanceof HTMLCanvasElement || typeof ImageBitmap !== "undefined" && image instanceof ImageBitmap) return ImageUtils.getDataURL(image);
	else if (image.data) return {
		data: Array.from(image.data),
		width: image.width,
		height: image.height,
		type: image.data.constructor.name
	};
	else {
		warn("Texture: Unable to serialize Texture.");
		return {};
	}
}
var _textureId = 0;
var _tempVec3 = /*@__PURE__*/ new Vector3();
/**
* Base class for all textures.
*
* Note: After the initial use of a texture, its dimensions, format, and type
* cannot be changed. Instead, call {@link Texture#dispose} on the texture and instantiate a new one.
* Changing sampling or upload parameters like wrap modes, filters, anisotropy or `flipY`
* after the initial use requires setting {@link Texture#needsUpdate} to `true`.
*
* @augments EventDispatcher
*/
var Texture = class Texture extends EventDispatcher {
	/**
	* Constructs a new texture.
	*
	* @param {?Object} [image=Texture.DEFAULT_IMAGE] - The image holding the texture data.
	* @param {number} [mapping=Texture.DEFAULT_MAPPING] - The texture mapping.
	* @param {number} [wrapS=ClampToEdgeWrapping] - The wrapS value.
	* @param {number} [wrapT=ClampToEdgeWrapping] - The wrapT value.
	* @param {number} [magFilter=LinearFilter] - The mag filter value.
	* @param {number} [minFilter=LinearMipmapLinearFilter] - The min filter value.
	* @param {number} [format=RGBAFormat] - The texture format.
	* @param {number} [type=UnsignedByteType] - The texture type.
	* @param {number} [anisotropy=Texture.DEFAULT_ANISOTROPY] - The anisotropy value.
	* @param {string} [colorSpace=NoColorSpace] - The color space.
	*/
	constructor(image = Texture.DEFAULT_IMAGE, mapping = Texture.DEFAULT_MAPPING, wrapS = ClampToEdgeWrapping, wrapT = ClampToEdgeWrapping, magFilter = LinearFilter, minFilter = LinearMipmapLinearFilter, format = RGBAFormat, type = UnsignedByteType, anisotropy = Texture.DEFAULT_ANISOTROPY, colorSpace = "") {
		super();
		/**
		* This flag can be used for type testing.
		*
		* @type {boolean}
		* @readonly
		* @default true
		*/
		this.isTexture = true;
		/**
		* The ID of the texture.
		*
		* @name Texture#id
		* @type {number}
		* @readonly
		*/
		Object.defineProperty(this, "id", { value: _textureId++ });
		/**
		* The UUID of the texture.
		*
		* @type {string}
		* @readonly
		*/
		this.uuid = generateUUID();
		/**
		* The name of the texture.
		*
		* @type {string}
		*/
		this.name = "";
		/**
		* The data definition of a texture. A reference to the data source can be
		* shared across textures. This is often useful in context of spritesheets
		* where multiple textures render the same data but with different texture
		* transformations.
		*
		* @type {TextureSource}
		*/
		this.source = new TextureSource(image);
		/**
		* An array holding user-defined mipmaps.
		*
		* @type {Array<Object>}
		*/
		this.mipmaps = [];
		/**
		* How the texture is applied to the object. The value `UVMapping`
		* is the default, where texture or uv coordinates are used to apply the map.
		*
		* @type {(UVMapping|CubeReflectionMapping|CubeRefractionMapping|EquirectangularReflectionMapping|EquirectangularRefractionMapping)}
		* @default UVMapping
		*/
		this.mapping = mapping;
		/**
		* Lets you select the uv attribute to map the texture to. `0` for `uv`,
		* `1` for `uv1`, `2` for `uv2` and `3` for `uv3`.
		*
		* @type {number}
		* @default 0
		*/
		this.channel = 0;
		/**
		* This defines how the texture is wrapped horizontally and corresponds to
		* *U* in UV mapping.
		*
		* @type {(RepeatWrapping|ClampToEdgeWrapping|MirroredRepeatWrapping)}
		* @default ClampToEdgeWrapping
		*/
		this.wrapS = wrapS;
		/**
		* This defines how the texture is wrapped vertically and corresponds to
		* *V* in UV mapping.
		*
		* @type {(RepeatWrapping|ClampToEdgeWrapping|MirroredRepeatWrapping)}
		* @default ClampToEdgeWrapping
		*/
		this.wrapT = wrapT;
		/**
		* How the texture is sampled when a texel covers more than one pixel.
		*
		* @type {(NearestFilter|NearestMipmapNearestFilter|NearestMipmapLinearFilter|LinearFilter|LinearMipmapNearestFilter|LinearMipmapLinearFilter)}
		* @default LinearFilter
		*/
		this.magFilter = magFilter;
		/**
		* How the texture is sampled when a texel covers less than one pixel.
		*
		* @type {(NearestFilter|NearestMipmapNearestFilter|NearestMipmapLinearFilter|LinearFilter|LinearMipmapNearestFilter|LinearMipmapLinearFilter)}
		* @default LinearMipmapLinearFilter
		*/
		this.minFilter = minFilter;
		/**
		* The number of samples taken along the axis through the pixel that has the
		* highest density of texels. By default, this value is `1`. A higher value
		* gives a less blurry result than a basic mipmap, at the cost of more
		* texture samples being used.
		*
		* @type {number}
		* @default Texture.DEFAULT_ANISOTROPY
		*/
		this.anisotropy = anisotropy;
		/**
		* The format of the texture.
		*
		* @type {number}
		* @default RGBAFormat
		*/
		this.format = format;
		/**
		* The default internal format is derived from {@link Texture#format} and {@link Texture#type} and
		* defines how the texture data is going to be stored on the GPU.
		*
		* This property allows to overwrite the default format.
		*
		* @type {?string}
		* @default null
		*/
		this.internalFormat = null;
		/**
		* The data type of the texture.
		*
		* @type {number}
		* @default UnsignedByteType
		*/
		this.type = type;
		/**
		* How much a single repetition of the texture is offset from the beginning,
		* in each direction U and V. Typical range is `0.0` to `1.0`.
		*
		* @type {Vector2}
		* @default (0,0)
		*/
		this.offset = new Vector2(0, 0);
		/**
		* How many times the texture is repeated across the surface, in each
		* direction U and V. If repeat is set greater than `1` in either direction,
		* the corresponding wrap parameter should also be set to `RepeatWrapping`
		* or `MirroredRepeatWrapping` to achieve the desired tiling effect.
		*
		* @type {Vector2}
		* @default (1,1)
		*/
		this.repeat = new Vector2(1, 1);
		/**
		* The point around which rotation occurs. A value of `(0.5, 0.5)` corresponds
		* to the center of the texture. Default is `(0, 0)`, the lower left.
		*
		* @type {Vector2}
		* @default (0,0)
		*/
		this.center = new Vector2(0, 0);
		/**
		* How much the texture is rotated around the center point, in radians.
		* Positive values are counter-clockwise.
		*
		* @type {number}
		* @default 0
		*/
		this.rotation = 0;
		/**
		* Whether to update the texture's uv-transformation {@link Texture#matrix}
		* from the properties {@link Texture#offset}, {@link Texture#repeat},
		* {@link Texture#rotation}, and {@link Texture#center}.
		*
		* Set this to `false` if you are specifying the uv-transform matrix directly.
		*
		* @type {boolean}
		* @default true
		*/
		this.matrixAutoUpdate = true;
		/**
		* The uv-transformation matrix of the texture.
		*
		* @type {Matrix3}
		*/
		this.matrix = new Matrix3();
		/**
		* Whether to generate mipmaps (if possible) for a texture.
		*
		* Set this to `false` if you are creating mipmaps manually.
		*
		* @type {boolean}
		* @default true
		*/
		this.generateMipmaps = true;
		/**
		* Whether the renderer regenerates the mipmaps automatically whenever the
		* texture is uploaded, rendered to or copied into. Set this to `false` to
		* pause the regeneration and write the mip levels yourself. Requires
		* {@link Texture#generateMipmaps}.
		*
		* @type {boolean}
		* @default true
		*/
		this.mipmapsAutoUpdate = true;
		/**
		* If set to `true`, the alpha channel, if present, is multiplied into the
		* color channels when the texture is uploaded to the GPU.
		*
		* Note that with `WebGLRenderer` and the WebGL backend of `WebGPURenderer` this property
		* has no effect when using `ImageBitmap`. You need to configure premultiply alpha on bitmap
		* creation instead. The WebGPU backend applies this property to `ImageBitmap` as well.
		*
		* @type {boolean}
		* @default false
		*/
		this.premultiplyAlpha = false;
		/**
		* If set to `true`, the texture is flipped along the vertical axis when
		* uploaded to the GPU.
		*
		* Note that with `WebGLRenderer` and the WebGL backend of `WebGPURenderer` this property
		* has no effect when using `ImageBitmap`. You need to configure the flip on bitmap
		* creation instead. The WebGPU backend applies this property to `ImageBitmap` as well.
		*
		* @type {boolean}
		* @default true
		*/
		this.flipY = true;
		/**
		* Specifies the alignment requirements for the start of each pixel row in memory.
		* The allowable values are `1` (byte-alignment), `2` (rows aligned to even-numbered bytes),
		* `4` (word-alignment), and `8` (rows start on double-word boundaries).
		*
		* @type {number}
		* @default 4
		*/
		this.unpackAlignment = 4;
		/**
		* Textures containing color data should be annotated with `SRGBColorSpace` or `LinearSRGBColorSpace`.
		*
		* @type {string}
		* @default NoColorSpace
		*/
		this.colorSpace = colorSpace;
		/**
		* An object that can be used to store custom data about the texture. It
		* should not hold references to functions as these will not be cloned.
		*
		* @type {Object}
		*/
		this.userData = {};
		/**
		* This can be used to only update parts of a data texture (for example, just a few rows).
		* Use the `addUpdateRange()` function to add ranges to this array.
		*
		* @type {Array<Object>}
		*/
		this.updateRanges = [];
		/**
		* This starts at `0` and counts how many times {@link Texture#needsUpdate} is set to `true`.
		*
		* @type {number}
		* @readonly
		* @default 0
		*/
		this.version = 0;
		/**
		* A callback function, called when the texture is updated (e.g., when
		* {@link Texture#needsUpdate} has been set to true and then the texture is used).
		*
		* @type {?Function}
		* @default null
		*/
		this.onUpdate = null;
		/**
		* An optional back reference to the textures render target.
		*
		* @type {?(RenderTarget|WebGLRenderTarget)}
		* @default null
		*/
		this.renderTarget = null;
		/**
		* Indicates whether a texture belongs to a render target or not.
		*
		* @type {boolean}
		* @readonly
		* @default false
		*/
		this.isRenderTargetTexture = false;
		/**
		* Indicates if a texture should be handled like a texture array.
		*
		* @type {boolean}
		* @readonly
		* @default false
		*/
		this.isArrayTexture = image && image.depth && image.depth > 1 ? true : false;
		/**
		* Counts how many times {@link Texture#needsPMREMUpdate} was set to `true`. Used
		* by the renderer to detect when the PMREM of this texture must be regenerated.
		*
		* @type {number}
		* @readonly
		* @default 0
		*/
		this.pmremVersion = 0;
		/**
		* Indicates whether this texture is a prefiltered cube environment map generated
		* by {@link PMREMGenerator}.
		*
		* @type {boolean}
		* @readonly
		* @default false
		*/
		this.isPMREMTexture = false;
		/**
		* Whether the texture should use one of the 16 bit integer formats which are normalized
		* to [0, 1] or [-1, 1] (depending on signed/unsigned) when sampled.
		*
		* @type {boolean}
		* @default false
		*/
		this.normalized = false;
	}
	/**
	* The width of the texture in pixels. Returns `0` for cube textures (whose
	* `image` is an array) and when no image is set.
	*/
	get width() {
		return this.source.getSize(_tempVec3).x;
	}
	/**
	* The height of the texture in pixels. Returns `0` for cube textures (whose
	* `image` is an array) and when no image is set.
	*/
	get height() {
		return this.source.getSize(_tempVec3).y;
	}
	/**
	* The depth of the texture in pixels, read from `image.depth`. Returns `0` if the
	* image has no depth, e.g. for cube textures and image, canvas or video sources.
	*/
	get depth() {
		return this.source.getSize(_tempVec3).z;
	}
	/**
	* The image object holding the texture data.
	*
	* @type {?Object}
	*/
	get image() {
		return this.source.data;
	}
	set image(value) {
		this.source.data = value;
	}
	/**
	* Updates the texture transformation matrix from the properties {@link Texture#offset},
	* {@link Texture#repeat}, {@link Texture#rotation}, and {@link Texture#center}.
	*/
	updateMatrix() {
		this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
	}
	/**
	* Adds a range of data in the data texture to be updated on the GPU.
	*
	* Update ranges assume four components per texel, so they currently only work with `RGBAFormat`.
	* Each range must stay within a single row of the texture. To update several rows, add one
	* range per row. Update ranges are only supported in `WebGLRenderer`.
	*
	* @param {number} start - Index of the first array element to update.
	* @param {number} count - The number of array elements to update.
	*/
	addUpdateRange(start, count) {
		this.updateRanges.push({
			start,
			count
		});
	}
	/**
	* Clears the update ranges.
	*/
	clearUpdateRanges() {
		this.updateRanges.length = 0;
	}
	/**
	* Returns a new texture with copied values from this instance.
	*
	* @return {Texture} A clone of this instance.
	*/
	clone() {
		return new this.constructor().copy(this);
	}
	/**
	* Copies the values of the given texture to this instance.
	*
	* @param {Texture} source - The texture to copy.
	* @return {Texture} A reference to this instance.
	*/
	copy(source) {
		this.name = source.name;
		this.source = source.source;
		this.mipmaps = source.mipmaps.slice(0);
		this.mapping = source.mapping;
		this.channel = source.channel;
		this.wrapS = source.wrapS;
		this.wrapT = source.wrapT;
		this.magFilter = source.magFilter;
		this.minFilter = source.minFilter;
		this.anisotropy = source.anisotropy;
		this.format = source.format;
		this.internalFormat = source.internalFormat;
		this.type = source.type;
		this.normalized = source.normalized;
		this.offset.copy(source.offset);
		this.repeat.copy(source.repeat);
		this.center.copy(source.center);
		this.rotation = source.rotation;
		this.matrixAutoUpdate = source.matrixAutoUpdate;
		this.matrix.copy(source.matrix);
		this.generateMipmaps = source.generateMipmaps;
		this.mipmapsAutoUpdate = source.mipmapsAutoUpdate;
		this.premultiplyAlpha = source.premultiplyAlpha;
		this.flipY = source.flipY;
		this.unpackAlignment = source.unpackAlignment;
		this.colorSpace = source.colorSpace;
		this.renderTarget = source.renderTarget;
		this.isRenderTargetTexture = source.isRenderTargetTexture;
		this.isPMREMTexture = source.isPMREMTexture;
		this.isArrayTexture = source.isArrayTexture;
		this.userData = JSON.parse(JSON.stringify(source.userData));
		this.needsUpdate = true;
		return this;
	}
	/**
	* Sets this texture's properties based on `values`.
	* @param {Object} values - A container with texture parameters.
	*/
	setValues(values) {
		for (const key in values) {
			const newValue = values[key];
			if (newValue === void 0) {
				warn(`Texture.setValues(): parameter '${key}' has value of undefined.`);
				continue;
			}
			const currentValue = this[key];
			if (currentValue === void 0) {
				warn(`Texture.setValues(): property '${key}' does not exist.`);
				continue;
			}
			if (currentValue && newValue && currentValue.isVector2 && newValue.isVector2) currentValue.copy(newValue);
			else if (currentValue && newValue && currentValue.isVector3 && newValue.isVector3) currentValue.copy(newValue);
			else if (currentValue && newValue && currentValue.isMatrix3 && newValue.isMatrix3) currentValue.copy(newValue);
			else this[key] = newValue;
		}
	}
	/**
	* Serializes the texture into JSON.
	*
	* @param {?(Object|string)} meta - An optional value holding meta information about the serialization.
	* @return {Object} A JSON object representing the serialized texture.
	* @see {@link ObjectLoader#parse}
	*/
	toJSON(meta) {
		const isRootObject = meta === void 0 || typeof meta === "string";
		if (!isRootObject && meta.textures[this.uuid] !== void 0) return meta.textures[this.uuid];
		const output = {
			metadata: {
				version: 4.7,
				type: "Texture",
				generator: "Texture.toJSON"
			},
			uuid: this.uuid,
			name: this.name,
			image: this.source.toJSON(meta).uuid,
			mapping: this.mapping,
			channel: this.channel,
			repeat: [this.repeat.x, this.repeat.y],
			offset: [this.offset.x, this.offset.y],
			center: [this.center.x, this.center.y],
			rotation: this.rotation,
			wrap: [this.wrapS, this.wrapT],
			format: this.format,
			internalFormat: this.internalFormat,
			type: this.type,
			normalized: this.normalized,
			colorSpace: this.colorSpace,
			minFilter: this.minFilter,
			magFilter: this.magFilter,
			anisotropy: this.anisotropy,
			flipY: this.flipY,
			generateMipmaps: this.generateMipmaps,
			mipmapsAutoUpdate: this.mipmapsAutoUpdate,
			premultiplyAlpha: this.premultiplyAlpha,
			unpackAlignment: this.unpackAlignment
		};
		if (Object.keys(this.userData).length > 0) output.userData = this.userData;
		if (!isRootObject) meta.textures[this.uuid] = output;
		return output;
	}
	/**
	* Frees the GPU-related resources allocated by this instance. Call this
	* method whenever this instance is no longer used in your app.
	*
	* Textures that belong to a render target are managed by the render target.
	* Calling this method on such a texture only dispatches the dispose event but
	* does not free any GPU resources. Use {@link RenderTarget#dispose} instead.
	*
	* @fires Texture#dispose
	*/
	dispose() {
		/**
		* Fires when the texture has been disposed of.
		*
		* @event Texture#dispose
		* @type {Object}
		*/
		this.dispatchEvent({ type: "dispose" });
	}
	/**
	* Transforms the given uv vector with the textures uv transformation matrix.
	*
	* @param {Vector2} uv - The uv vector.
	* @return {Vector2} The transformed uv vector.
	*/
	transformUv(uv) {
		if (this.mapping !== 300) return uv;
		uv.applyMatrix3(this.matrix);
		if (uv.x < 0 || uv.x > 1) switch (this.wrapS) {
			case RepeatWrapping:
				uv.x = uv.x - Math.floor(uv.x);
				break;
			case ClampToEdgeWrapping:
				uv.x = uv.x < 0 ? 0 : 1;
				break;
			case MirroredRepeatWrapping: if (Math.abs(Math.floor(uv.x) % 2) === 1) uv.x = Math.ceil(uv.x) - uv.x;
			else uv.x = uv.x - Math.floor(uv.x);
		}
		if (uv.y < 0 || uv.y > 1) switch (this.wrapT) {
			case RepeatWrapping:
				uv.y = uv.y - Math.floor(uv.y);
				break;
			case ClampToEdgeWrapping:
				uv.y = uv.y < 0 ? 0 : 1;
				break;
			case MirroredRepeatWrapping: if (Math.abs(Math.floor(uv.y) % 2) === 1) uv.y = Math.ceil(uv.y) - uv.y;
			else uv.y = uv.y - Math.floor(uv.y);
		}
		if (this.flipY) uv.y = 1 - uv.y;
		return uv;
	}
	/**
	* Setting this property to `true` indicates the engine the texture
	* must be updated in the next render. This triggers a texture upload
	* to the GPU and ensures correct texture parameter configuration.
	*
	* @type {boolean}
	* @default false
	* @param {boolean} value
	*/
	set needsUpdate(value) {
		if (value === true) {
			this.version++;
			this.source.needsUpdate = true;
		}
	}
	/**
	* Setting this property to `true` indicates the engine the PMREM
	* must be regenerated. Note that `WebGLRenderer` only honors this
	* property for render target textures.
	*
	* @type {boolean}
	* @default false
	* @param {boolean} value
	*/
	set needsPMREMUpdate(value) {
		if (value === true) this.pmremVersion++;
	}
};
/**
* The default image for all textures.
*
* @static
* @type {?Image}
* @default null
*/
Texture.DEFAULT_IMAGE = null;
/**
* The default mapping for all textures.
*
* @static
* @type {number}
* @default UVMapping
*/
Texture.DEFAULT_MAPPING = 300;
/**
* The default anisotropy value for all textures.
*
* @static
* @type {number}
* @default 1
*/
Texture.DEFAULT_ANISOTROPY = 1;
/**
* Class representing a 4D vector. A 4D vector is an ordered quadruplet of numbers
* (labeled x, y, z and w), which can be used to represent a number of things, such as:
*
* - A point in 4D space.
* - A direction and length in 4D space. In three.js the length will
* always be the Euclidean distance(straight-line distance) from `(0, 0, 0, 0)` to `(x, y, z, w)`
* and the direction is also measured from `(0, 0, 0, 0)` towards `(x, y, z, w)`.
* - Any arbitrary ordered quadruplet of numbers.
*
* There are other things a 4D vector can be used to represent, however these
* are the most common uses in *three.js*.
*
* Iterating through a vector instance will yield its components `(x, y, z, w)` in
* the corresponding order.
* ```js
* const a = new THREE.Vector4( 0, 1, 0, 0 );
*
* //no arguments; will be initialised to (0, 0, 0, 1)
* const b = new THREE.Vector4( );
*
* const d = a.dot( b );
* ```
*/
var Vector4 = class {
	static {
		/**
		* This flag can be used for type testing.
		*
		* @type {boolean}
		* @readonly
		* @default true
		*/
		this.prototype.isVector4 = true;
	}
	/**
	* Constructs a new 4D vector.
	*
	* @param {number} [x=0] - The x value of this vector.
	* @param {number} [y=0] - The y value of this vector.
	* @param {number} [z=0] - The z value of this vector.
	* @param {number} [w=1] - The w value of this vector.
	*/
	constructor(x = 0, y = 0, z = 0, w = 1) {
		/**
		* The x value of this vector.
		*
		* @type {number}
		*/
		this.x = x;
		/**
		* The y value of this vector.
		*
		* @type {number}
		*/
		this.y = y;
		/**
		* The z value of this vector.
		*
		* @type {number}
		*/
		this.z = z;
		/**
		* The w value of this vector.
		*
		* @type {number}
		*/
		this.w = w;
	}
	/**
	* Alias for {@link Vector4#z}.
	*
	* @type {number}
	*/
	get width() {
		return this.z;
	}
	set width(value) {
		this.z = value;
	}
	/**
	* Alias for {@link Vector4#w}.
	*
	* @type {number}
	*/
	get height() {
		return this.w;
	}
	set height(value) {
		this.w = value;
	}
	/**
	* Sets the vector components.
	*
	* @param {number} x - The value of the x component.
	* @param {number} y - The value of the y component.
	* @param {number} z - The value of the z component.
	* @param {number} w - The value of the w component.
	* @return {Vector4} A reference to this vector.
	*/
	set(x, y, z, w) {
		this.x = x;
		this.y = y;
		this.z = z;
		this.w = w;
		return this;
	}
	/**
	* Sets the vector components to the same value.
	*
	* @param {number} scalar - The value to set for all vector components.
	* @return {Vector4} A reference to this vector.
	*/
	setScalar(scalar) {
		this.x = scalar;
		this.y = scalar;
		this.z = scalar;
		this.w = scalar;
		return this;
	}
	/**
	* Sets the vector's x component to the given value
	*
	* @param {number} x - The value to set.
	* @return {Vector4} A reference to this vector.
	*/
	setX(x) {
		this.x = x;
		return this;
	}
	/**
	* Sets the vector's y component to the given value
	*
	* @param {number} y - The value to set.
	* @return {Vector4} A reference to this vector.
	*/
	setY(y) {
		this.y = y;
		return this;
	}
	/**
	* Sets the vector's z component to the given value
	*
	* @param {number} z - The value to set.
	* @return {Vector4} A reference to this vector.
	*/
	setZ(z) {
		this.z = z;
		return this;
	}
	/**
	* Sets the vector's w component to the given value
	*
	* @param {number} w - The value to set.
	* @return {Vector4} A reference to this vector.
	*/
	setW(w) {
		this.w = w;
		return this;
	}
	/**
	* Allows to set a vector component with an index.
	*
	* @param {number} index - The component index. `0` equals to x, `1` equals to y,
	* `2` equals to z, `3` equals to w.
	* @param {number} value - The value to set.
	* @return {Vector4} A reference to this vector.
	*/
	setComponent(index, value) {
		switch (index) {
			case 0:
				this.x = value;
				break;
			case 1:
				this.y = value;
				break;
			case 2:
				this.z = value;
				break;
			case 3:
				this.w = value;
				break;
			default: throw new Error("THREE.Vector4: index is out of range: " + index);
		}
		return this;
	}
	/**
	* Returns the value of the vector component which matches the given index.
	*
	* @param {number} index - The component index. `0` equals to x, `1` equals to y,
	* `2` equals to z, `3` equals to w.
	* @return {number} A vector component value.
	*/
	getComponent(index) {
		switch (index) {
			case 0: return this.x;
			case 1: return this.y;
			case 2: return this.z;
			case 3: return this.w;
			default: throw new Error("THREE.Vector4: index is out of range: " + index);
		}
	}
	/**
	* Returns a new vector with copied values from this instance.
	*
	* @return {Vector4} A clone of this instance.
	*/
	clone() {
		return new this.constructor(this.x, this.y, this.z, this.w);
	}
	/**
	* Copies the values of the given vector to this instance.
	*
	* @param {Vector3|Vector4} v - The vector to copy.
	* @return {Vector4} A reference to this vector.
	*/
	copy(v) {
		this.x = v.x;
		this.y = v.y;
		this.z = v.z;
		this.w = v.w !== void 0 ? v.w : 1;
		return this;
	}
	/**
	* Adds the given vector to this instance.
	*
	* @param {Vector4} v - The vector to add.
	* @return {Vector4} A reference to this vector.
	*/
	add(v) {
		this.x += v.x;
		this.y += v.y;
		this.z += v.z;
		this.w += v.w;
		return this;
	}
	/**
	* Adds the given scalar value to all components of this instance.
	*
	* @param {number} s - The scalar to add.
	* @return {Vector4} A reference to this vector.
	*/
	addScalar(s) {
		this.x += s;
		this.y += s;
		this.z += s;
		this.w += s;
		return this;
	}
	/**
	* Adds the given vectors and stores the result in this instance.
	*
	* @param {Vector4} a - The first vector.
	* @param {Vector4} b - The second vector.
	* @return {Vector4} A reference to this vector.
	*/
	addVectors(a, b) {
		this.x = a.x + b.x;
		this.y = a.y + b.y;
		this.z = a.z + b.z;
		this.w = a.w + b.w;
		return this;
	}
	/**
	* Adds the given vector scaled by the given factor to this instance.
	*
	* @param {Vector4} v - The vector.
	* @param {number} s - The factor that scales `v`.
	* @return {Vector4} A reference to this vector.
	*/
	addScaledVector(v, s) {
		this.x += v.x * s;
		this.y += v.y * s;
		this.z += v.z * s;
		this.w += v.w * s;
		return this;
	}
	/**
	* Subtracts the given vector from this instance.
	*
	* @param {Vector4} v - The vector to subtract.
	* @return {Vector4} A reference to this vector.
	*/
	sub(v) {
		this.x -= v.x;
		this.y -= v.y;
		this.z -= v.z;
		this.w -= v.w;
		return this;
	}
	/**
	* Subtracts the given scalar value from all components of this instance.
	*
	* @param {number} s - The scalar to subtract.
	* @return {Vector4} A reference to this vector.
	*/
	subScalar(s) {
		this.x -= s;
		this.y -= s;
		this.z -= s;
		this.w -= s;
		return this;
	}
	/**
	* Subtracts the given vectors and stores the result in this instance.
	*
	* @param {Vector4} a - The first vector.
	* @param {Vector4} b - The second vector.
	* @return {Vector4} A reference to this vector.
	*/
	subVectors(a, b) {
		this.x = a.x - b.x;
		this.y = a.y - b.y;
		this.z = a.z - b.z;
		this.w = a.w - b.w;
		return this;
	}
	/**
	* Multiplies the given vector with this instance.
	*
	* @param {Vector4} v - The vector to multiply.
	* @return {Vector4} A reference to this vector.
	*/
	multiply(v) {
		this.x *= v.x;
		this.y *= v.y;
		this.z *= v.z;
		this.w *= v.w;
		return this;
	}
	/**
	* Multiplies the given scalar value with all components of this instance.
	*
	* @param {number} scalar - The scalar to multiply.
	* @return {Vector4} A reference to this vector.
	*/
	multiplyScalar(scalar) {
		this.x *= scalar;
		this.y *= scalar;
		this.z *= scalar;
		this.w *= scalar;
		return this;
	}
	/**
	* Multiplies this vector with the given 4x4 matrix.
	*
	* @param {Matrix4} m - The 4x4 matrix.
	* @return {Vector4} A reference to this vector.
	*/
	applyMatrix4(m) {
		const x = this.x, y = this.y, z = this.z, w = this.w;
		const e = m.elements;
		this.x = e[0] * x + e[4] * y + e[8] * z + e[12] * w;
		this.y = e[1] * x + e[5] * y + e[9] * z + e[13] * w;
		this.z = e[2] * x + e[6] * y + e[10] * z + e[14] * w;
		this.w = e[3] * x + e[7] * y + e[11] * z + e[15] * w;
		return this;
	}
	/**
	* Divides this instance by the given vector.
	*
	* @param {Vector4} v - The vector to divide.
	* @return {Vector4} A reference to this vector.
	*/
	divide(v) {
		this.x /= v.x;
		this.y /= v.y;
		this.z /= v.z;
		this.w /= v.w;
		return this;
	}
	/**
	* Divides this vector by the given scalar.
	*
	* @param {number} scalar - The scalar to divide.
	* @return {Vector4} A reference to this vector.
	*/
	divideScalar(scalar) {
		return this.multiplyScalar(1 / scalar);
	}
	/**
	* Sets the x, y and z components of this
	* vector to the quaternion's axis and w to the angle.
	*
	* @param {Quaternion} q - The Quaternion to set.
	* @return {Vector4} A reference to this vector.
	*/
	setAxisAngleFromQuaternion(q) {
		const qw = clamp$1(q.w, -1, 1);
		this.w = 2 * Math.acos(qw);
		const s = Math.sqrt(1 - qw * qw);
		if (s < 1e-4) {
			this.x = 1;
			this.y = 0;
			this.z = 0;
		} else {
			this.x = q.x / s;
			this.y = q.y / s;
			this.z = q.z / s;
		}
		return this;
	}
	/**
	* Sets the x, y and z components of this
	* vector to the axis of rotation and w to the angle.
	*
	* @param {Matrix4} m - A 4x4 matrix of which the upper left 3x3 matrix is a pure rotation matrix.
	* @return {Vector4} A reference to this vector.
	*/
	setAxisAngleFromRotationMatrix(m) {
		let angle, x, y, z;
		const epsilon = .01, epsilon2 = .1, te = m.elements, m11 = te[0], m12 = te[4], m13 = te[8], m21 = te[1], m22 = te[5], m23 = te[9], m31 = te[2], m32 = te[6], m33 = te[10];
		if (Math.abs(m12 - m21) < epsilon && Math.abs(m13 - m31) < epsilon && Math.abs(m23 - m32) < epsilon) {
			if (Math.abs(m12 + m21) < epsilon2 && Math.abs(m13 + m31) < epsilon2 && Math.abs(m23 + m32) < epsilon2 && Math.abs(m11 + m22 + m33 - 3) < epsilon2) {
				this.set(1, 0, 0, 0);
				return this;
			}
			angle = Math.PI;
			const xx = (m11 + 1) / 2;
			const yy = (m22 + 1) / 2;
			const zz = (m33 + 1) / 2;
			const xy = (m12 + m21) / 4;
			const xz = (m13 + m31) / 4;
			const yz = (m23 + m32) / 4;
			if (xx > yy && xx > zz) {
				if (xx < epsilon) {
					x = 0;
					y = .707106781;
					z = .707106781;
				} else {
					x = Math.sqrt(xx);
					y = xy / x;
					z = xz / x;
				}
			} else if (yy > zz) {
				if (yy < epsilon) {
					x = .707106781;
					y = 0;
					z = .707106781;
				} else {
					y = Math.sqrt(yy);
					x = xy / y;
					z = yz / y;
				}
			} else if (zz < epsilon) {
				x = .707106781;
				y = .707106781;
				z = 0;
			} else {
				z = Math.sqrt(zz);
				x = xz / z;
				y = yz / z;
			}
			this.set(x, y, z, angle);
			return this;
		}
		let s = Math.sqrt((m32 - m23) * (m32 - m23) + (m13 - m31) * (m13 - m31) + (m21 - m12) * (m21 - m12));
		if (Math.abs(s) < .001) s = 1;
		this.x = (m32 - m23) / s;
		this.y = (m13 - m31) / s;
		this.z = (m21 - m12) / s;
		this.w = Math.acos((m11 + m22 + m33 - 1) / 2);
		return this;
	}
	/**
	* Sets the vector components to the position elements of the
	* given transformation matrix.
	*
	* @param {Matrix4} m - The 4x4 matrix.
	* @return {Vector4} A reference to this vector.
	*/
	setFromMatrixPosition(m) {
		const e = m.elements;
		this.x = e[12];
		this.y = e[13];
		this.z = e[14];
		this.w = e[15];
		return this;
	}
	/**
	* If this vector's x, y, z or w value is greater than the given vector's x, y, z or w
	* value, replace that value with the corresponding min value.
	*
	* @param {Vector4} v - The vector.
	* @return {Vector4} A reference to this vector.
	*/
	min(v) {
		this.x = Math.min(this.x, v.x);
		this.y = Math.min(this.y, v.y);
		this.z = Math.min(this.z, v.z);
		this.w = Math.min(this.w, v.w);
		return this;
	}
	/**
	* If this vector's x, y, z or w value is less than the given vector's x, y, z or w
	* value, replace that value with the corresponding max value.
	*
	* @param {Vector4} v - The vector.
	* @return {Vector4} A reference to this vector.
	*/
	max(v) {
		this.x = Math.max(this.x, v.x);
		this.y = Math.max(this.y, v.y);
		this.z = Math.max(this.z, v.z);
		this.w = Math.max(this.w, v.w);
		return this;
	}
	/**
	* If this vector's x, y, z or w value is greater than the max vector's x, y, z or w
	* value, it is replaced by the corresponding value.
	* If this vector's x, y, z or w value is less than the min vector's x, y, z or w value,
	* it is replaced by the corresponding value.
	*
	* @param {Vector4} min - The minimum x, y and z values.
	* @param {Vector4} max - The maximum x, y and z values in the desired range.
	* @return {Vector4} A reference to this vector.
	*/
	clamp(min, max) {
		this.x = clamp$1(this.x, min.x, max.x);
		this.y = clamp$1(this.y, min.y, max.y);
		this.z = clamp$1(this.z, min.z, max.z);
		this.w = clamp$1(this.w, min.w, max.w);
		return this;
	}
	/**
	* If this vector's x, y, z or w values are greater than the max value, they are
	* replaced by the max value.
	* If this vector's x, y, z or w values are less than the min value, they are
	* replaced by the min value.
	*
	* @param {number} minVal - The minimum value the components will be clamped to.
	* @param {number} maxVal - The maximum value the components will be clamped to.
	* @return {Vector4} A reference to this vector.
	*/
	clampScalar(minVal, maxVal) {
		this.x = clamp$1(this.x, minVal, maxVal);
		this.y = clamp$1(this.y, minVal, maxVal);
		this.z = clamp$1(this.z, minVal, maxVal);
		this.w = clamp$1(this.w, minVal, maxVal);
		return this;
	}
	/**
	* If this vector's length is greater than the max value, it is replaced by
	* the max value.
	* If this vector's length is less than the min value, it is replaced by the
	* min value.
	*
	* @param {number} min - The minimum value the vector length will be clamped to.
	* @param {number} max - The maximum value the vector length will be clamped to.
	* @return {Vector4} A reference to this vector.
	*/
	clampLength(min, max) {
		const length = this.length();
		return this.divideScalar(length || 1).multiplyScalar(clamp$1(length, min, max));
	}
	/**
	* The components of this vector are rounded down to the nearest integer value.
	*
	* @return {Vector4} A reference to this vector.
	*/
	floor() {
		this.x = Math.floor(this.x);
		this.y = Math.floor(this.y);
		this.z = Math.floor(this.z);
		this.w = Math.floor(this.w);
		return this;
	}
	/**
	* The components of this vector are rounded up to the nearest integer value.
	*
	* @return {Vector4} A reference to this vector.
	*/
	ceil() {
		this.x = Math.ceil(this.x);
		this.y = Math.ceil(this.y);
		this.z = Math.ceil(this.z);
		this.w = Math.ceil(this.w);
		return this;
	}
	/**
	* The components of this vector are rounded to the nearest integer value
	*
	* @return {Vector4} A reference to this vector.
	*/
	round() {
		this.x = Math.round(this.x);
		this.y = Math.round(this.y);
		this.z = Math.round(this.z);
		this.w = Math.round(this.w);
		return this;
	}
	/**
	* The components of this vector are rounded towards zero (up if negative,
	* down if positive) to an integer value.
	*
	* @return {Vector4} A reference to this vector.
	*/
	roundToZero() {
		this.x = Math.trunc(this.x);
		this.y = Math.trunc(this.y);
		this.z = Math.trunc(this.z);
		this.w = Math.trunc(this.w);
		return this;
	}
	/**
	* Inverts this vector - i.e. sets x = -x, y = -y, z = -z, w = -w.
	*
	* @return {Vector4} A reference to this vector.
	*/
	negate() {
		this.x = -this.x;
		this.y = -this.y;
		this.z = -this.z;
		this.w = -this.w;
		return this;
	}
	/**
	* Calculates the dot product of the given vector with this instance.
	*
	* @param {Vector4} v - The vector to compute the dot product with.
	* @return {number} The result of the dot product.
	*/
	dot(v) {
		return this.x * v.x + this.y * v.y + this.z * v.z + this.w * v.w;
	}
	/**
	* Computes the square of the Euclidean length (straight-line length) from
	* (0, 0, 0, 0) to (x, y, z, w). If you are comparing the lengths of vectors, you should
	* compare the length squared instead as it is slightly more efficient to calculate.
	*
	* @return {number} The square length of this vector.
	*/
	lengthSq() {
		return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
	}
	/**
	* Computes the  Euclidean length (straight-line length) from (0, 0, 0, 0) to (x, y, z, w).
	*
	* @return {number} The length of this vector.
	*/
	length() {
		return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
	}
	/**
	* Computes the Manhattan length of this vector.
	*
	* @return {number} The length of this vector.
	*/
	manhattanLength() {
		return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
	}
	/**
	* Converts this vector to a unit vector - that is, sets it equal to a vector
	* with the same direction as this one, but with a vector length of `1`.
	*
	* @return {Vector4} A reference to this vector.
	*/
	normalize() {
		return this.divideScalar(this.length() || 1);
	}
	/**
	* Sets this vector to a vector with the same direction as this one, but
	* with the specified length.
	*
	* @param {number} length - The new length of this vector.
	* @return {Vector4} A reference to this vector.
	*/
	setLength(length) {
		return this.normalize().multiplyScalar(length);
	}
	/**
	* Linearly interpolates between the given vector and this instance, where
	* alpha is the percent distance along the line - alpha = 0 will be this
	* vector, and alpha = 1 will be the given one.
	*
	* @param {Vector4} v - The vector to interpolate towards.
	* @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
	* @return {Vector4} A reference to this vector.
	*/
	lerp(v, alpha) {
		this.x += (v.x - this.x) * alpha;
		this.y += (v.y - this.y) * alpha;
		this.z += (v.z - this.z) * alpha;
		this.w += (v.w - this.w) * alpha;
		return this;
	}
	/**
	* Linearly interpolates between the given vectors, where alpha is the percent
	* distance along the line - alpha = 0 will be first vector, and alpha = 1 will
	* be the second one. The result is stored in this instance.
	*
	* @param {Vector4} v1 - The first vector.
	* @param {Vector4} v2 - The second vector.
	* @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
	* @return {Vector4} A reference to this vector.
	*/
	lerpVectors(v1, v2, alpha) {
		this.x = v1.x + (v2.x - v1.x) * alpha;
		this.y = v1.y + (v2.y - v1.y) * alpha;
		this.z = v1.z + (v2.z - v1.z) * alpha;
		this.w = v1.w + (v2.w - v1.w) * alpha;
		return this;
	}
	/**
	* Returns `true` if this vector is equal with the given one.
	*
	* @param {Vector4} v - The vector to test for equality.
	* @return {boolean} Whether this vector is equal with the given one.
	*/
	equals(v) {
		return v.x === this.x && v.y === this.y && v.z === this.z && v.w === this.w;
	}
	/**
	* Sets this vector's x value to be `array[ offset ]`, y value to be `array[ offset + 1 ]`,
	* z value to be `array[ offset + 2 ]`, w value to be `array[ offset + 3 ]`.
	*
	* @param {Array<number>} array - An array holding the vector component values.
	* @param {number} [offset=0] - The offset into the array.
	* @return {Vector4} A reference to this vector.
	*/
	fromArray(array, offset = 0) {
		this.x = array[offset];
		this.y = array[offset + 1];
		this.z = array[offset + 2];
		this.w = array[offset + 3];
		return this;
	}
	/**
	* Writes the components of this vector to the given array. If no array is provided,
	* the method returns a new instance.
	*
	* @param {Array<number>} [array=[]] - The target array holding the vector components.
	* @param {number} [offset=0] - Index of the first element in the array.
	* @return {Array<number>} The vector components.
	*/
	toArray(array = [], offset = 0) {
		array[offset] = this.x;
		array[offset + 1] = this.y;
		array[offset + 2] = this.z;
		array[offset + 3] = this.w;
		return array;
	}
	/**
	* Sets the components of this vector from the given buffer attribute.
	*
	* @param {BufferAttribute} attribute - The buffer attribute holding vector data.
	* @param {number} index - The index into the attribute.
	* @return {Vector4} A reference to this vector.
	*/
	fromBufferAttribute(attribute, index) {
		this.x = attribute.getX(index);
		this.y = attribute.getY(index);
		this.z = attribute.getZ(index);
		this.w = attribute.getW(index);
		return this;
	}
	/**
	* Sets each component of this vector to a pseudo-random value between `0` and
	* `1`, excluding `1`.
	*
	* @return {Vector4} A reference to this vector.
	*/
	random() {
		this.x = Math.random();
		this.y = Math.random();
		this.z = Math.random();
		this.w = Math.random();
		return this;
	}
	*[Symbol.iterator]() {
		yield this.x;
		yield this.y;
		yield this.z;
		yield this.w;
	}
};
/**
* Represents a 4x4 matrix.
*
* The most common use of a 4x4 matrix in 3D computer graphics is as a transformation matrix.
* For an introduction to transformation matrices as used in WebGL, check out [this tutorial](https://www.opengl-tutorial.org/beginners-tutorials/tutorial-3-matrices)
*
* This allows a 3D vector representing a point in 3D space to undergo
* transformations such as translation, rotation, shear, scale, reflection,
* orthogonal or perspective projection and so on, by being multiplied by the
* matrix. This is known as `applying` the matrix to the vector.
*
* A Note on Row-Major and Column-Major Ordering:
*
* The constructor and {@link Matrix4#set} method take arguments in
* [row-major](https://en.wikipedia.org/wiki/Row-_and_column-major_order#Column-major_order)
* order, while internally they are stored in the {@link Matrix4#elements} array in column-major order.
* This means that calling:
* ```js
* const m = new THREE.Matrix4();
* m.set( 11, 12, 13, 14,
*        21, 22, 23, 24,
*        31, 32, 33, 34,
*        41, 42, 43, 44 );
* ```
* will result in the elements array containing:
* ```js
* m.elements = [ 11, 21, 31, 41,
*                12, 22, 32, 42,
*                13, 23, 33, 43,
*                14, 24, 34, 44 ];
* ```
* and internally all calculations are performed using column-major ordering.
* However, as the actual ordering makes no difference mathematically and
* most people are used to thinking about matrices in row-major order, the
* three.js documentation shows matrices in row-major order. Just bear in
* mind that if you are reading the source code, you'll have to take the
* transpose of any matrices outlined here to make sense of the calculations.
*/
var Matrix4 = class Matrix4 {
	static {
		/**
		* This flag can be used for type testing.
		*
		* @type {boolean}
		* @readonly
		* @default true
		*/
		this.prototype.isMatrix4 = true;
	}
	/**
	* Constructs a new 4x4 matrix. The arguments are supposed to be
	* in row-major order. If no arguments are provided, the constructor
	* initializes the matrix as an identity matrix.
	*
	* @param {number} [n11] - 1-1 matrix element.
	* @param {number} [n12] - 1-2 matrix element.
	* @param {number} [n13] - 1-3 matrix element.
	* @param {number} [n14] - 1-4 matrix element.
	* @param {number} [n21] - 2-1 matrix element.
	* @param {number} [n22] - 2-2 matrix element.
	* @param {number} [n23] - 2-3 matrix element.
	* @param {number} [n24] - 2-4 matrix element.
	* @param {number} [n31] - 3-1 matrix element.
	* @param {number} [n32] - 3-2 matrix element.
	* @param {number} [n33] - 3-3 matrix element.
	* @param {number} [n34] - 3-4 matrix element.
	* @param {number} [n41] - 4-1 matrix element.
	* @param {number} [n42] - 4-2 matrix element.
	* @param {number} [n43] - 4-3 matrix element.
	* @param {number} [n44] - 4-4 matrix element.
	*/
	constructor(n11, n12, n13, n14, n21, n22, n23, n24, n31, n32, n33, n34, n41, n42, n43, n44) {
		/**
		* A column-major list of matrix values.
		*
		* @type {Array<number>}
		*/
		this.elements = [
			1,
			0,
			0,
			0,
			0,
			1,
			0,
			0,
			0,
			0,
			1,
			0,
			0,
			0,
			0,
			1
		];
		if (n11 !== void 0) this.set(n11, n12, n13, n14, n21, n22, n23, n24, n31, n32, n33, n34, n41, n42, n43, n44);
	}
	/**
	* Sets the elements of the matrix.The arguments are supposed to be
	* in row-major order.
	*
	* @param {number} [n11] - 1-1 matrix element.
	* @param {number} [n12] - 1-2 matrix element.
	* @param {number} [n13] - 1-3 matrix element.
	* @param {number} [n14] - 1-4 matrix element.
	* @param {number} [n21] - 2-1 matrix element.
	* @param {number} [n22] - 2-2 matrix element.
	* @param {number} [n23] - 2-3 matrix element.
	* @param {number} [n24] - 2-4 matrix element.
	* @param {number} [n31] - 3-1 matrix element.
	* @param {number} [n32] - 3-2 matrix element.
	* @param {number} [n33] - 3-3 matrix element.
	* @param {number} [n34] - 3-4 matrix element.
	* @param {number} [n41] - 4-1 matrix element.
	* @param {number} [n42] - 4-2 matrix element.
	* @param {number} [n43] - 4-3 matrix element.
	* @param {number} [n44] - 4-4 matrix element.
	* @return {Matrix4} A reference to this matrix.
	*/
	set(n11, n12, n13, n14, n21, n22, n23, n24, n31, n32, n33, n34, n41, n42, n43, n44) {
		const te = this.elements;
		te[0] = n11;
		te[4] = n12;
		te[8] = n13;
		te[12] = n14;
		te[1] = n21;
		te[5] = n22;
		te[9] = n23;
		te[13] = n24;
		te[2] = n31;
		te[6] = n32;
		te[10] = n33;
		te[14] = n34;
		te[3] = n41;
		te[7] = n42;
		te[11] = n43;
		te[15] = n44;
		return this;
	}
	/**
	* Sets this matrix to the 4x4 identity matrix.
	*
	* @return {Matrix4} A reference to this matrix.
	*/
	identity() {
		this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1);
		return this;
	}
	/**
	* Returns a matrix with copied values from this instance.
	*
	* @return {Matrix4} A clone of this instance.
	*/
	clone() {
		return new Matrix4().fromArray(this.elements);
	}
	/**
	* Copies the values of the given matrix to this instance.
	*
	* @param {Matrix4} m - The matrix to copy.
	* @return {Matrix4} A reference to this matrix.
	*/
	copy(m) {
		const te = this.elements;
		const me = m.elements;
		te[0] = me[0];
		te[1] = me[1];
		te[2] = me[2];
		te[3] = me[3];
		te[4] = me[4];
		te[5] = me[5];
		te[6] = me[6];
		te[7] = me[7];
		te[8] = me[8];
		te[9] = me[9];
		te[10] = me[10];
		te[11] = me[11];
		te[12] = me[12];
		te[13] = me[13];
		te[14] = me[14];
		te[15] = me[15];
		return this;
	}
	/**
	* Copies the translation component of the given matrix
	* into this matrix's translation component.
	*
	* @param {Matrix4} m - The matrix to copy the translation component.
	* @return {Matrix4} A reference to this matrix.
	*/
	copyPosition(m) {
		const te = this.elements, me = m.elements;
		te[12] = me[12];
		te[13] = me[13];
		te[14] = me[14];
		return this;
	}
	/**
	* Sets the upper-left 3x3 elements of this matrix to the values of the given 3x3 matrix
	* and the remaining elements to the identity (the translation is reset).
	*
	* @param {Matrix3} m - The 3x3 matrix.
	* @return {Matrix4} A reference to this matrix.
	*/
	setFromMatrix3(m) {
		const me = m.elements;
		this.set(me[0], me[3], me[6], 0, me[1], me[4], me[7], 0, me[2], me[5], me[8], 0, 0, 0, 0, 1);
		return this;
	}
	/**
	* Extracts the basis vectors of this matrix into the three vectors provided.
	*
	* @param {Vector3} xAxis - The basis's x axis.
	* @param {Vector3} yAxis - The basis's y axis.
	* @param {Vector3} zAxis - The basis's z axis.
	* @return {Matrix4} A reference to this matrix.
	*/
	extractBasis(xAxis, yAxis, zAxis) {
		if (this.determinantAffine() === 0) {
			xAxis.set(1, 0, 0);
			yAxis.set(0, 1, 0);
			zAxis.set(0, 0, 1);
			return this;
		}
		xAxis.setFromMatrixColumn(this, 0);
		yAxis.setFromMatrixColumn(this, 1);
		zAxis.setFromMatrixColumn(this, 2);
		return this;
	}
	/**
	* Sets the given basis vectors to this matrix.
	*
	* @param {Vector3} xAxis - The basis's x axis.
	* @param {Vector3} yAxis - The basis's y axis.
	* @param {Vector3} zAxis - The basis's z axis.
	* @return {Matrix4} A reference to this matrix.
	*/
	makeBasis(xAxis, yAxis, zAxis) {
		this.set(xAxis.x, yAxis.x, zAxis.x, 0, xAxis.y, yAxis.y, zAxis.y, 0, xAxis.z, yAxis.z, zAxis.z, 0, 0, 0, 0, 1);
		return this;
	}
	/**
	* Extracts the rotation component of the given matrix
	* into this matrix's rotation component.
	*
	* Note: This method does not support reflection matrices.
	*
	* @param {Matrix4} m - The matrix.
	* @return {Matrix4} A reference to this matrix.
	*/
	extractRotation(m) {
		if (m.determinantAffine() === 0) return this.identity();
		const te = this.elements;
		const me = m.elements;
		const scaleX = 1 / _v1$7.setFromMatrixColumn(m, 0).length();
		const scaleY = 1 / _v1$7.setFromMatrixColumn(m, 1).length();
		const scaleZ = 1 / _v1$7.setFromMatrixColumn(m, 2).length();
		te[0] = me[0] * scaleX;
		te[1] = me[1] * scaleX;
		te[2] = me[2] * scaleX;
		te[3] = 0;
		te[4] = me[4] * scaleY;
		te[5] = me[5] * scaleY;
		te[6] = me[6] * scaleY;
		te[7] = 0;
		te[8] = me[8] * scaleZ;
		te[9] = me[9] * scaleZ;
		te[10] = me[10] * scaleZ;
		te[11] = 0;
		te[12] = 0;
		te[13] = 0;
		te[14] = 0;
		te[15] = 1;
		return this;
	}
	/**
	* Sets the rotation component (the upper left 3x3 matrix) of this matrix to
	* the rotation specified by the given Euler angles. The rest of
	* the matrix is set to the identity. Depending on the {@link Euler#order},
	* there are six possible outcomes. See [this page](https://en.wikipedia.org/wiki/Euler_angles#Rotation_matrix)
	* for a complete list.
	*
	* @param {Euler} euler - The Euler angles.
	* @return {Matrix4} A reference to this matrix.
	*/
	makeRotationFromEuler(euler) {
		const te = this.elements;
		const x = euler.x, y = euler.y, z = euler.z;
		const a = Math.cos(x), b = Math.sin(x);
		const c = Math.cos(y), d = Math.sin(y);
		const e = Math.cos(z), f = Math.sin(z);
		if (euler.order === "XYZ") {
			const ae = a * e, af = a * f, be = b * e, bf = b * f;
			te[0] = c * e;
			te[4] = -c * f;
			te[8] = d;
			te[1] = af + be * d;
			te[5] = ae - bf * d;
			te[9] = -b * c;
			te[2] = bf - ae * d;
			te[6] = be + af * d;
			te[10] = a * c;
		} else if (euler.order === "YXZ") {
			const ce = c * e, cf = c * f, de = d * e, df = d * f;
			te[0] = ce + df * b;
			te[4] = de * b - cf;
			te[8] = a * d;
			te[1] = a * f;
			te[5] = a * e;
			te[9] = -b;
			te[2] = cf * b - de;
			te[6] = df + ce * b;
			te[10] = a * c;
		} else if (euler.order === "ZXY") {
			const ce = c * e, cf = c * f, de = d * e, df = d * f;
			te[0] = ce - df * b;
			te[4] = -a * f;
			te[8] = de + cf * b;
			te[1] = cf + de * b;
			te[5] = a * e;
			te[9] = df - ce * b;
			te[2] = -a * d;
			te[6] = b;
			te[10] = a * c;
		} else if (euler.order === "ZYX") {
			const ae = a * e, af = a * f, be = b * e, bf = b * f;
			te[0] = c * e;
			te[4] = be * d - af;
			te[8] = ae * d + bf;
			te[1] = c * f;
			te[5] = bf * d + ae;
			te[9] = af * d - be;
			te[2] = -d;
			te[6] = b * c;
			te[10] = a * c;
		} else if (euler.order === "YZX") {
			const ac = a * c, ad = a * d, bc = b * c, bd = b * d;
			te[0] = c * e;
			te[4] = bd - ac * f;
			te[8] = bc * f + ad;
			te[1] = f;
			te[5] = a * e;
			te[9] = -b * e;
			te[2] = -d * e;
			te[6] = ad * f + bc;
			te[10] = ac - bd * f;
		} else if (euler.order === "XZY") {
			const ac = a * c, ad = a * d, bc = b * c, bd = b * d;
			te[0] = c * e;
			te[4] = -f;
			te[8] = d * e;
			te[1] = ac * f + bd;
			te[5] = a * e;
			te[9] = ad * f - bc;
			te[2] = bc * f - ad;
			te[6] = b * e;
			te[10] = bd * f + ac;
		}
		te[3] = 0;
		te[7] = 0;
		te[11] = 0;
		te[12] = 0;
		te[13] = 0;
		te[14] = 0;
		te[15] = 1;
		return this;
	}
	/**
	* Sets the rotation component of this matrix to the rotation specified by
	* the given Quaternion as outlined [here](https://en.wikipedia.org/wiki/Rotation_matrix#Quaternion)
	* The rest of the matrix is set to the identity.
	*
	* @param {Quaternion} q - The Quaternion.
	* @return {Matrix4} A reference to this matrix.
	*/
	makeRotationFromQuaternion(q) {
		return this.compose(_zero, q, _one);
	}
	/**
	* Sets the rotation component of the transformation matrix, looking from `eye` towards
	* `target`, and oriented by the up-direction. Following the camera convention, the
	* negative z-axis of the result points towards `target`. The translation is not modified.
	*
	* @param {Vector3} eye - The eye vector.
	* @param {Vector3} target - The target vector.
	* @param {Vector3} up - The up vector.
	* @return {Matrix4} A reference to this matrix.
	*/
	lookAt(eye, target, up) {
		const te = this.elements;
		_z.subVectors(eye, target);
		if (_z.lengthSq() === 0) _z.z = 1;
		_z.normalize();
		_x.crossVectors(up, _z);
		if (_x.lengthSq() === 0) {
			if (Math.abs(up.z) === 1) _z.x += 1e-4;
			else _z.z += 1e-4;
			_z.normalize();
			_x.crossVectors(up, _z);
		}
		_x.normalize();
		_y.crossVectors(_z, _x);
		te[0] = _x.x;
		te[4] = _y.x;
		te[8] = _z.x;
		te[1] = _x.y;
		te[5] = _y.y;
		te[9] = _z.y;
		te[2] = _x.z;
		te[6] = _y.z;
		te[10] = _z.z;
		return this;
	}
	/**
	* Post-multiplies this matrix by the given 4x4 matrix.
	*
	* @param {Matrix4} m - The matrix to multiply with.
	* @return {Matrix4} A reference to this matrix.
	*/
	multiply(m) {
		return this.multiplyMatrices(this, m);
	}
	/**
	* Pre-multiplies this matrix by the given 4x4 matrix.
	*
	* @param {Matrix4} m - The matrix to multiply with.
	* @return {Matrix4} A reference to this matrix.
	*/
	premultiply(m) {
		return this.multiplyMatrices(m, this);
	}
	/**
	* Multiples the given 4x4 matrices and stores the result
	* in this matrix.
	*
	* @param {Matrix4} a - The first matrix.
	* @param {Matrix4} b - The second matrix.
	* @return {Matrix4} A reference to this matrix.
	*/
	multiplyMatrices(a, b) {
		const ae = a.elements;
		const be = b.elements;
		const te = this.elements;
		const a11 = ae[0], a12 = ae[4], a13 = ae[8], a14 = ae[12];
		const a21 = ae[1], a22 = ae[5], a23 = ae[9], a24 = ae[13];
		const a31 = ae[2], a32 = ae[6], a33 = ae[10], a34 = ae[14];
		const a41 = ae[3], a42 = ae[7], a43 = ae[11], a44 = ae[15];
		const b11 = be[0], b12 = be[4], b13 = be[8], b14 = be[12];
		const b21 = be[1], b22 = be[5], b23 = be[9], b24 = be[13];
		const b31 = be[2], b32 = be[6], b33 = be[10], b34 = be[14];
		const b41 = be[3], b42 = be[7], b43 = be[11], b44 = be[15];
		te[0] = a11 * b11 + a12 * b21 + a13 * b31 + a14 * b41;
		te[4] = a11 * b12 + a12 * b22 + a13 * b32 + a14 * b42;
		te[8] = a11 * b13 + a12 * b23 + a13 * b33 + a14 * b43;
		te[12] = a11 * b14 + a12 * b24 + a13 * b34 + a14 * b44;
		te[1] = a21 * b11 + a22 * b21 + a23 * b31 + a24 * b41;
		te[5] = a21 * b12 + a22 * b22 + a23 * b32 + a24 * b42;
		te[9] = a21 * b13 + a22 * b23 + a23 * b33 + a24 * b43;
		te[13] = a21 * b14 + a22 * b24 + a23 * b34 + a24 * b44;
		te[2] = a31 * b11 + a32 * b21 + a33 * b31 + a34 * b41;
		te[6] = a31 * b12 + a32 * b22 + a33 * b32 + a34 * b42;
		te[10] = a31 * b13 + a32 * b23 + a33 * b33 + a34 * b43;
		te[14] = a31 * b14 + a32 * b24 + a33 * b34 + a34 * b44;
		te[3] = a41 * b11 + a42 * b21 + a43 * b31 + a44 * b41;
		te[7] = a41 * b12 + a42 * b22 + a43 * b32 + a44 * b42;
		te[11] = a41 * b13 + a42 * b23 + a43 * b33 + a44 * b43;
		te[15] = a41 * b14 + a42 * b24 + a43 * b34 + a44 * b44;
		return this;
	}
	/**
	* Multiplies every component of the matrix by the given scalar.
	*
	* @param {number} s - The scalar.
	* @return {Matrix4} A reference to this matrix.
	*/
	multiplyScalar(s) {
		const te = this.elements;
		te[0] *= s;
		te[4] *= s;
		te[8] *= s;
		te[12] *= s;
		te[1] *= s;
		te[5] *= s;
		te[9] *= s;
		te[13] *= s;
		te[2] *= s;
		te[6] *= s;
		te[10] *= s;
		te[14] *= s;
		te[3] *= s;
		te[7] *= s;
		te[11] *= s;
		te[15] *= s;
		return this;
	}
	/**
	* Computes and returns the determinant of this matrix.
	*
	* @return {number} The determinant.
	*/
	determinant() {
		const te = this.elements;
		const n11 = te[0], n12 = te[4], n13 = te[8], n14 = te[12];
		const n21 = te[1], n22 = te[5], n23 = te[9], n24 = te[13];
		const n31 = te[2], n32 = te[6], n33 = te[10], n34 = te[14];
		const n41 = te[3], n42 = te[7], n43 = te[11], n44 = te[15];
		const t11 = n23 * n34 - n24 * n33;
		const t12 = n22 * n34 - n24 * n32;
		const t13 = n22 * n33 - n23 * n32;
		const t21 = n21 * n34 - n24 * n31;
		const t22 = n21 * n33 - n23 * n31;
		const t23 = n21 * n32 - n22 * n31;
		return n11 * (n42 * t11 - n43 * t12 + n44 * t13) - n12 * (n41 * t11 - n43 * t21 + n44 * t22) + n13 * (n41 * t12 - n42 * t21 + n44 * t23) - n14 * (n41 * t13 - n42 * t22 + n43 * t23);
	}
	/**
	* Computes and returns the determinant of the 4x4 matrix, but assumes the
	* matrix is affine, saving some computations.
	*
	* For affine matrices (like an object's world matrix), this value equals the
	* full 4x4 {@link Matrix4#determinant} but is cheaper to compute.
	*
	* Assumes the bottom row is [0, 0, 0, 1].
	*
	* @return {number} The determinant of the matrix.
	*/
	determinantAffine() {
		const te = this.elements;
		const n11 = te[0], n12 = te[4], n13 = te[8];
		const n21 = te[1], n22 = te[5], n23 = te[9];
		const n31 = te[2], n32 = te[6], n33 = te[10];
		return n11 * (n22 * n33 - n23 * n32) - n12 * (n21 * n33 - n23 * n31) + n13 * (n21 * n32 - n22 * n31);
	}
	/**
	* Transposes this matrix in place.
	*
	* @return {Matrix4} A reference to this matrix.
	*/
	transpose() {
		const te = this.elements;
		let tmp;
		tmp = te[1];
		te[1] = te[4];
		te[4] = tmp;
		tmp = te[2];
		te[2] = te[8];
		te[8] = tmp;
		tmp = te[6];
		te[6] = te[9];
		te[9] = tmp;
		tmp = te[3];
		te[3] = te[12];
		te[12] = tmp;
		tmp = te[7];
		te[7] = te[13];
		te[13] = tmp;
		tmp = te[11];
		te[11] = te[14];
		te[14] = tmp;
		return this;
	}
	/**
	* Sets the position component for this matrix from the given vector,
	* without affecting the rest of the matrix.
	*
	* @param {number|Vector3} x - The x component of the vector or alternatively the vector object.
	* @param {number} y - The y component of the vector.
	* @param {number} z - The z component of the vector.
	* @return {Matrix4} A reference to this matrix.
	*/
	setPosition(x, y, z) {
		const te = this.elements;
		if (x.isVector3) {
			te[12] = x.x;
			te[13] = x.y;
			te[14] = x.z;
		} else {
			te[12] = x;
			te[13] = y;
			te[14] = z;
		}
		return this;
	}
	/**
	* Inverts this matrix, using the [analytic method](https://en.wikipedia.org/wiki/Invertible_matrix#Analytic_solution).
	* You can not invert with a determinant of zero. If you attempt this, the method produces
	* a zero matrix instead.
	*
	* @return {Matrix4} A reference to this matrix.
	*/
	invert() {
		const te = this.elements, n11 = te[0], n21 = te[1], n31 = te[2], n41 = te[3], n12 = te[4], n22 = te[5], n32 = te[6], n42 = te[7], n13 = te[8], n23 = te[9], n33 = te[10], n43 = te[11], n14 = te[12], n24 = te[13], n34 = te[14], n44 = te[15], t1 = n11 * n22 - n21 * n12, t2 = n11 * n32 - n31 * n12, t3 = n11 * n42 - n41 * n12, t4 = n21 * n32 - n31 * n22, t5 = n21 * n42 - n41 * n22, t6 = n31 * n42 - n41 * n32, t7 = n13 * n24 - n23 * n14, t8 = n13 * n34 - n33 * n14, t9 = n13 * n44 - n43 * n14, t10 = n23 * n34 - n33 * n24, t11 = n23 * n44 - n43 * n24, t12 = n33 * n44 - n43 * n34;
		const det = t1 * t12 - t2 * t11 + t3 * t10 + t4 * t9 - t5 * t8 + t6 * t7;
		if (det === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
		const detInv = 1 / det;
		te[0] = (n22 * t12 - n32 * t11 + n42 * t10) * detInv;
		te[1] = (n31 * t11 - n21 * t12 - n41 * t10) * detInv;
		te[2] = (n24 * t6 - n34 * t5 + n44 * t4) * detInv;
		te[3] = (n33 * t5 - n23 * t6 - n43 * t4) * detInv;
		te[4] = (n32 * t9 - n12 * t12 - n42 * t8) * detInv;
		te[5] = (n11 * t12 - n31 * t9 + n41 * t8) * detInv;
		te[6] = (n34 * t3 - n14 * t6 - n44 * t2) * detInv;
		te[7] = (n13 * t6 - n33 * t3 + n43 * t2) * detInv;
		te[8] = (n12 * t11 - n22 * t9 + n42 * t7) * detInv;
		te[9] = (n21 * t9 - n11 * t11 - n41 * t7) * detInv;
		te[10] = (n14 * t5 - n24 * t3 + n44 * t1) * detInv;
		te[11] = (n23 * t3 - n13 * t5 - n43 * t1) * detInv;
		te[12] = (n22 * t8 - n12 * t10 - n32 * t7) * detInv;
		te[13] = (n11 * t10 - n21 * t8 + n31 * t7) * detInv;
		te[14] = (n24 * t2 - n14 * t4 - n34 * t1) * detInv;
		te[15] = (n13 * t4 - n23 * t2 + n33 * t1) * detInv;
		return this;
	}
	/**
	* Scales each of the first three columns of this matrix by the corresponding component of the given vector.
	*
	* @param {Vector3} v - The scale vector.
	* @return {Matrix4} A reference to this matrix.
	*/
	scale(v) {
		const te = this.elements;
		const x = v.x, y = v.y, z = v.z;
		te[0] *= x;
		te[4] *= y;
		te[8] *= z;
		te[1] *= x;
		te[5] *= y;
		te[9] *= z;
		te[2] *= x;
		te[6] *= y;
		te[10] *= z;
		te[3] *= x;
		te[7] *= y;
		te[11] *= z;
		return this;
	}
	/**
	* Gets the maximum scale value of the three axes.
	*
	* @return {number} The maximum scale.
	*/
	getMaxScaleOnAxis() {
		const te = this.elements;
		const scaleXSq = te[0] * te[0] + te[1] * te[1] + te[2] * te[2];
		const scaleYSq = te[4] * te[4] + te[5] * te[5] + te[6] * te[6];
		const scaleZSq = te[8] * te[8] + te[9] * te[9] + te[10] * te[10];
		return Math.sqrt(Math.max(scaleXSq, scaleYSq, scaleZSq));
	}
	/**
	* Sets this matrix as a translation transform from the given vector.
	*
	* @param {number|Vector3} x - The amount to translate in the X axis or alternatively a translation vector.
	* @param {number} y - The amount to translate in the Y axis.
	* @param {number} z - The amount to translate in the z axis.
	* @return {Matrix4} A reference to this matrix.
	*/
	makeTranslation(x, y, z) {
		if (x.isVector3) this.set(1, 0, 0, x.x, 0, 1, 0, x.y, 0, 0, 1, x.z, 0, 0, 0, 1);
		else this.set(1, 0, 0, x, 0, 1, 0, y, 0, 0, 1, z, 0, 0, 0, 1);
		return this;
	}
	/**
	* Sets this matrix as a rotational transformation around the X axis by
	* the given angle.
	*
	* @param {number} theta - The rotation in radians.
	* @return {Matrix4} A reference to this matrix.
	*/
	makeRotationX(theta) {
		const c = Math.cos(theta), s = Math.sin(theta);
		this.set(1, 0, 0, 0, 0, c, -s, 0, 0, s, c, 0, 0, 0, 0, 1);
		return this;
	}
	/**
	* Sets this matrix as a rotational transformation around the Y axis by
	* the given angle.
	*
	* @param {number} theta - The rotation in radians.
	* @return {Matrix4} A reference to this matrix.
	*/
	makeRotationY(theta) {
		const c = Math.cos(theta), s = Math.sin(theta);
		this.set(c, 0, s, 0, 0, 1, 0, 0, -s, 0, c, 0, 0, 0, 0, 1);
		return this;
	}
	/**
	* Sets this matrix as a rotational transformation around the Z axis by
	* the given angle.
	*
	* @param {number} theta - The rotation in radians.
	* @return {Matrix4} A reference to this matrix.
	*/
	makeRotationZ(theta) {
		const c = Math.cos(theta), s = Math.sin(theta);
		this.set(c, -s, 0, 0, s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1);
		return this;
	}
	/**
	* Sets this matrix as a rotational transformation around the given axis by
	* the given angle.
	*
	* @param {Vector3} axis - The normalized rotation axis.
	* @param {number} angle - The rotation in radians.
	* @return {Matrix4} A reference to this matrix.
	*/
	makeRotationAxis(axis, angle) {
		const c = Math.cos(angle);
		const s = Math.sin(angle);
		const t = 1 - c;
		const x = axis.x, y = axis.y, z = axis.z;
		const tx = t * x, ty = t * y;
		this.set(tx * x + c, tx * y - s * z, tx * z + s * y, 0, tx * y + s * z, ty * y + c, ty * z - s * x, 0, tx * z - s * y, ty * z + s * x, t * z * z + c, 0, 0, 0, 0, 1);
		return this;
	}
	/**
	* Sets this matrix as a scale transformation.
	*
	* @param {number} x - The amount to scale in the X axis.
	* @param {number} y - The amount to scale in the Y axis.
	* @param {number} z - The amount to scale in the Z axis.
	* @return {Matrix4} A reference to this matrix.
	*/
	makeScale(x, y, z) {
		this.set(x, 0, 0, 0, 0, y, 0, 0, 0, 0, z, 0, 0, 0, 0, 1);
		return this;
	}
	/**
	* Sets this matrix as a shear transformation.
	*
	* @param {number} xy - The amount to shear X by Y.
	* @param {number} xz - The amount to shear X by Z.
	* @param {number} yx - The amount to shear Y by X.
	* @param {number} yz - The amount to shear Y by Z.
	* @param {number} zx - The amount to shear Z by X.
	* @param {number} zy - The amount to shear Z by Y.
	* @return {Matrix4} A reference to this matrix.
	*/
	makeShear(xy, xz, yx, yz, zx, zy) {
		this.set(1, yx, zx, 0, xy, 1, zy, 0, xz, yz, 1, 0, 0, 0, 0, 1);
		return this;
	}
	/**
	* Sets this matrix to the transformation composed of the given position,
	* rotation (Quaternion) and scale.
	*
	* @param {Vector3} position - The position vector.
	* @param {Quaternion} quaternion - The rotation as a Quaternion.
	* @param {Vector3} scale - The scale vector.
	* @return {Matrix4} A reference to this matrix.
	*/
	compose(position, quaternion, scale) {
		const te = this.elements;
		const x = quaternion._x, y = quaternion._y, z = quaternion._z, w = quaternion._w;
		const x2 = x + x, y2 = y + y, z2 = z + z;
		const xx = x * x2, xy = x * y2, xz = x * z2;
		const yy = y * y2, yz = y * z2, zz = z * z2;
		const wx = w * x2, wy = w * y2, wz = w * z2;
		const sx = scale.x, sy = scale.y, sz = scale.z;
		te[0] = (1 - (yy + zz)) * sx;
		te[1] = (xy + wz) * sx;
		te[2] = (xz - wy) * sx;
		te[3] = 0;
		te[4] = (xy - wz) * sy;
		te[5] = (1 - (xx + zz)) * sy;
		te[6] = (yz + wx) * sy;
		te[7] = 0;
		te[8] = (xz + wy) * sz;
		te[9] = (yz - wx) * sz;
		te[10] = (1 - (xx + yy)) * sz;
		te[11] = 0;
		te[12] = position.x;
		te[13] = position.y;
		te[14] = position.z;
		te[15] = 1;
		return this;
	}
	/**
	* Decomposes this matrix into its position, rotation and scale components
	* and provides the result in the given objects.
	*
	* Note: Not all matrices are decomposable in this way. For example, if an
	* object has a non-uniformly scaled parent, then the object's world matrix
	* may not be decomposable, and this method may not be appropriate.
	*
	* @param {Vector3} position - The position vector.
	* @param {Quaternion} quaternion - The rotation as a Quaternion.
	* @param {Vector3} scale - The scale vector.
	* @return {Matrix4} A reference to this matrix.
	*/
	decompose(position, quaternion, scale) {
		const te = this.elements;
		position.x = te[12];
		position.y = te[13];
		position.z = te[14];
		const det = this.determinantAffine();
		if (det === 0) {
			scale.set(1, 1, 1);
			quaternion.identity();
			return this;
		}
		let sx = _v1$7.set(te[0], te[1], te[2]).length();
		const sy = _v1$7.set(te[4], te[5], te[6]).length();
		const sz = _v1$7.set(te[8], te[9], te[10]).length();
		if (det < 0) sx = -sx;
		_m1$2.copy(this);
		const invSX = 1 / sx;
		const invSY = 1 / sy;
		const invSZ = 1 / sz;
		_m1$2.elements[0] *= invSX;
		_m1$2.elements[1] *= invSX;
		_m1$2.elements[2] *= invSX;
		_m1$2.elements[4] *= invSY;
		_m1$2.elements[5] *= invSY;
		_m1$2.elements[6] *= invSY;
		_m1$2.elements[8] *= invSZ;
		_m1$2.elements[9] *= invSZ;
		_m1$2.elements[10] *= invSZ;
		quaternion.setFromRotationMatrix(_m1$2);
		scale.x = sx;
		scale.y = sy;
		scale.z = sz;
		return this;
	}
	/**
	* Creates a perspective projection matrix. This is used internally by
	* {@link PerspectiveCamera#updateProjectionMatrix}.
	
	* @param {number} left - Left boundary of the viewing frustum at the near plane.
	* @param {number} right - Right boundary of the viewing frustum at the near plane.
	* @param {number} top - Top boundary of the viewing frustum at the near plane.
	* @param {number} bottom - Bottom boundary of the viewing frustum at the near plane.
	* @param {number} near - The distance from the camera to the near plane.
	* @param {number} far - The distance from the camera to the far plane.
	* @param {(WebGLCoordinateSystem|WebGPUCoordinateSystem)} [coordinateSystem=WebGLCoordinateSystem] - The coordinate system.
	* @param {boolean} [reversedDepth=false] - Whether to use a reversed depth.
	* @return {Matrix4} A reference to this matrix.
	*/
	makePerspective(left, right, top, bottom, near, far, coordinateSystem = WebGLCoordinateSystem, reversedDepth = false) {
		const te = this.elements;
		const x = 2 * near / (right - left);
		const y = 2 * near / (top - bottom);
		const a = (right + left) / (right - left);
		const b = (top + bottom) / (top - bottom);
		let c, d;
		if (reversedDepth) {
			c = near / (far - near);
			d = far * near / (far - near);
		} else if (coordinateSystem === 2e3) {
			c = -(far + near) / (far - near);
			d = -2 * far * near / (far - near);
		} else if (coordinateSystem === 2001) {
			c = -far / (far - near);
			d = -far * near / (far - near);
		} else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + coordinateSystem);
		te[0] = x;
		te[4] = 0;
		te[8] = a;
		te[12] = 0;
		te[1] = 0;
		te[5] = y;
		te[9] = b;
		te[13] = 0;
		te[2] = 0;
		te[6] = 0;
		te[10] = c;
		te[14] = d;
		te[3] = 0;
		te[7] = 0;
		te[11] = -1;
		te[15] = 0;
		return this;
	}
	/**
	* Creates a orthographic projection matrix. This is used internally by
	* {@link OrthographicCamera#updateProjectionMatrix}.
	
	* @param {number} left - Left boundary of the viewing frustum at the near plane.
	* @param {number} right - Right boundary of the viewing frustum at the near plane.
	* @param {number} top - Top boundary of the viewing frustum at the near plane.
	* @param {number} bottom - Bottom boundary of the viewing frustum at the near plane.
	* @param {number} near - The distance from the camera to the near plane.
	* @param {number} far - The distance from the camera to the far plane.
	* @param {(WebGLCoordinateSystem|WebGPUCoordinateSystem)} [coordinateSystem=WebGLCoordinateSystem] - The coordinate system.
	* @param {boolean} [reversedDepth=false] - Whether to use a reversed depth.
	* @return {Matrix4} A reference to this matrix.
	*/
	makeOrthographic(left, right, top, bottom, near, far, coordinateSystem = WebGLCoordinateSystem, reversedDepth = false) {
		const te = this.elements;
		const x = 2 / (right - left);
		const y = 2 / (top - bottom);
		const a = -(right + left) / (right - left);
		const b = -(top + bottom) / (top - bottom);
		let c, d;
		if (reversedDepth) {
			c = 1 / (far - near);
			d = far / (far - near);
		} else if (coordinateSystem === 2e3) {
			c = -2 / (far - near);
			d = -(far + near) / (far - near);
		} else if (coordinateSystem === 2001) {
			c = -1 / (far - near);
			d = -near / (far - near);
		} else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + coordinateSystem);
		te[0] = x;
		te[4] = 0;
		te[8] = 0;
		te[12] = a;
		te[1] = 0;
		te[5] = y;
		te[9] = 0;
		te[13] = b;
		te[2] = 0;
		te[6] = 0;
		te[10] = c;
		te[14] = d;
		te[3] = 0;
		te[7] = 0;
		te[11] = 0;
		te[15] = 1;
		return this;
	}
	/**
	* Returns `true` if this matrix is equal with the given one.
	*
	* @param {Matrix4} matrix - The matrix to test for equality.
	* @return {boolean} Whether this matrix is equal with the given one.
	*/
	equals(matrix) {
		const te = this.elements;
		const me = matrix.elements;
		for (let i = 0; i < 16; i++) if (te[i] !== me[i]) return false;
		return true;
	}
	/**
	* Sets the elements of the matrix from the given array.
	*
	* @param {Array<number>} array - The matrix elements in column-major order.
	* @param {number} [offset=0] - Index of the first element in the array.
	* @return {Matrix4} A reference to this matrix.
	*/
	fromArray(array, offset = 0) {
		for (let i = 0; i < 16; i++) this.elements[i] = array[i + offset];
		return this;
	}
	/**
	* Writes the elements of this matrix to the given array. If no array is provided,
	* the method returns a new instance.
	*
	* @param {Array<number>} [array=[]] - The target array holding the matrix elements in column-major order.
	* @param {number} [offset=0] - Index of the first element in the array.
	* @return {Array<number>} The matrix elements in column-major order.
	*/
	toArray(array = [], offset = 0) {
		const te = this.elements;
		array[offset] = te[0];
		array[offset + 1] = te[1];
		array[offset + 2] = te[2];
		array[offset + 3] = te[3];
		array[offset + 4] = te[4];
		array[offset + 5] = te[5];
		array[offset + 6] = te[6];
		array[offset + 7] = te[7];
		array[offset + 8] = te[8];
		array[offset + 9] = te[9];
		array[offset + 10] = te[10];
		array[offset + 11] = te[11];
		array[offset + 12] = te[12];
		array[offset + 13] = te[13];
		array[offset + 14] = te[14];
		array[offset + 15] = te[15];
		return array;
	}
};
var _v1$7 = /*@__PURE__*/ new Vector3();
var _m1$2 = /*@__PURE__*/ new Matrix4();
var _zero = /*@__PURE__*/ new Vector3(0, 0, 0);
var _one = /*@__PURE__*/ new Vector3(1, 1, 1);
var _x = /*@__PURE__*/ new Vector3();
var _y = /*@__PURE__*/ new Vector3();
var _z = /*@__PURE__*/ new Vector3();
var _matrix$2 = /*@__PURE__*/ new Matrix4();
var _quaternion$4 = /*@__PURE__*/ new Quaternion();
/**
* A class representing Euler angles.
*
* Euler angles describe a rotational transformation by rotating an object on
* its various axes in specified amounts per axis, and a specified axis
* order.
*
* Iterating through an instance will yield its components (x, y, z,
* order) in the corresponding order.
*
* ```js
* const a = new THREE.Euler( 0, 1, 1.57, 'XYZ' );
* const b = new THREE.Vector3( 1, 0, 1 );
* b.applyEuler(a);
* ```
*/
var Euler = class Euler {
	/**
	* Constructs a new euler instance.
	*
	* @param {number} [x=0] - The angle of the x axis in radians.
	* @param {number} [y=0] - The angle of the y axis in radians.
	* @param {number} [z=0] - The angle of the z axis in radians.
	* @param {string} [order=Euler.DEFAULT_ORDER] - A string representing the order that the rotations are applied.
	*/
	constructor(x = 0, y = 0, z = 0, order = Euler.DEFAULT_ORDER) {
		/**
		* This flag can be used for type testing.
		*
		* @type {boolean}
		* @readonly
		* @default true
		*/
		this.isEuler = true;
		this._x = x;
		this._y = y;
		this._z = z;
		this._order = order;
	}
	/**
	* The angle of the x axis in radians.
	*
	* @type {number}
	* @default 0
	*/
	get x() {
		return this._x;
	}
	set x(value) {
		this._x = value;
		this._onChangeCallback();
	}
	/**
	* The angle of the y axis in radians.
	*
	* @type {number}
	* @default 0
	*/
	get y() {
		return this._y;
	}
	set y(value) {
		this._y = value;
		this._onChangeCallback();
	}
	/**
	* The angle of the z axis in radians.
	*
	* @type {number}
	* @default 0
	*/
	get z() {
		return this._z;
	}
	set z(value) {
		this._z = value;
		this._onChangeCallback();
	}
	/**
	* A string representing the order that the rotations are applied.
	*
	* three.js uses intrinsic rotations, meaning each rotation is performed around
	* the local axes of the already rotated object. For `'XYZ'`, the object is rotated
	* around its local X axis first, then its local Y axis and finally its local Z axis,
	* which equals the rotation matrix `Rx * Ry * Rz`.
	*
	* @type {string}
	* @default 'XYZ'
	*/
	get order() {
		return this._order;
	}
	set order(value) {
		this._order = value;
		this._onChangeCallback();
	}
	/**
	* Sets the Euler components.
	*
	* @param {number} x - The angle of the x axis in radians.
	* @param {number} y - The angle of the y axis in radians.
	* @param {number} z - The angle of the z axis in radians.
	* @param {string} [order] - A string representing the order that the rotations are applied.
	* @return {Euler} A reference to this Euler instance.
	*/
	set(x, y, z, order = this._order) {
		this._x = x;
		this._y = y;
		this._z = z;
		this._order = order;
		this._onChangeCallback();
		return this;
	}
	/**
	* Returns a new Euler instance with copied values from this instance.
	*
	* @return {Euler} A clone of this instance.
	*/
	clone() {
		return new this.constructor(this._x, this._y, this._z, this._order);
	}
	/**
	* Copies the values of the given Euler instance to this instance.
	*
	* @param {Euler} euler - The Euler instance to copy.
	* @return {Euler} A reference to this Euler instance.
	*/
	copy(euler) {
		this._x = euler._x;
		this._y = euler._y;
		this._z = euler._z;
		this._order = euler._order;
		this._onChangeCallback();
		return this;
	}
	/**
	* Sets the angles of this Euler instance from a pure rotation matrix.
	*
	* @param {Matrix4} m - A 4x4 matrix of which the upper 3x3 of matrix is a pure rotation matrix (i.e. unscaled).
	* @param {string} [order] - A string representing the order that the rotations are applied.
	* @param {boolean} [update=true] - Whether the internal `onChange` callback should be executed or not.
	* @return {Euler} A reference to this Euler instance.
	*/
	setFromRotationMatrix(m, order = this._order, update = true) {
		const te = m.elements;
		const m11 = te[0], m12 = te[4], m13 = te[8];
		const m21 = te[1], m22 = te[5], m23 = te[9];
		const m31 = te[2], m32 = te[6], m33 = te[10];
		switch (order) {
			case "XYZ":
				this._y = Math.asin(clamp$1(m13, -1, 1));
				if (Math.abs(m13) < .9999999) {
					this._x = Math.atan2(-m23, m33);
					this._z = Math.atan2(-m12, m11);
				} else {
					this._x = Math.atan2(m32, m22);
					this._z = 0;
				}
				break;
			case "YXZ":
				this._x = Math.asin(-clamp$1(m23, -1, 1));
				if (Math.abs(m23) < .9999999) {
					this._y = Math.atan2(m13, m33);
					this._z = Math.atan2(m21, m22);
				} else {
					this._y = Math.atan2(-m31, m11);
					this._z = 0;
				}
				break;
			case "ZXY":
				this._x = Math.asin(clamp$1(m32, -1, 1));
				if (Math.abs(m32) < .9999999) {
					this._y = Math.atan2(-m31, m33);
					this._z = Math.atan2(-m12, m22);
				} else {
					this._y = 0;
					this._z = Math.atan2(m21, m11);
				}
				break;
			case "ZYX":
				this._y = Math.asin(-clamp$1(m31, -1, 1));
				if (Math.abs(m31) < .9999999) {
					this._x = Math.atan2(m32, m33);
					this._z = Math.atan2(m21, m11);
				} else {
					this._x = 0;
					this._z = Math.atan2(-m12, m22);
				}
				break;
			case "YZX":
				this._z = Math.asin(clamp$1(m21, -1, 1));
				if (Math.abs(m21) < .9999999) {
					this._x = Math.atan2(-m23, m22);
					this._y = Math.atan2(-m31, m11);
				} else {
					this._x = 0;
					this._y = Math.atan2(m13, m33);
				}
				break;
			case "XZY":
				this._z = Math.asin(-clamp$1(m12, -1, 1));
				if (Math.abs(m12) < .9999999) {
					this._x = Math.atan2(m32, m22);
					this._y = Math.atan2(m13, m11);
				} else {
					this._x = Math.atan2(-m23, m33);
					this._y = 0;
				}
				break;
			default: warn("Euler: .setFromRotationMatrix() encountered an unknown order: " + order);
		}
		this._order = order;
		if (update === true) this._onChangeCallback();
		return this;
	}
	/**
	* Sets the angles of this Euler instance from a normalized quaternion.
	*
	* @param {Quaternion} q - A normalized Quaternion.
	* @param {string} [order] - A string representing the order that the rotations are applied.
	* @param {boolean} [update=true] - Whether the internal `onChange` callback should be executed or not.
	* @return {Euler} A reference to this Euler instance.
	*/
	setFromQuaternion(q, order, update) {
		_matrix$2.makeRotationFromQuaternion(q);
		return this.setFromRotationMatrix(_matrix$2, order, update);
	}
	/**
	* Sets the angles of this Euler instance from the given vector.
	*
	* @param {Vector3} v - The vector.
	* @param {string} [order] - A string representing the order that the rotations are applied.
	* @return {Euler} A reference to this Euler instance.
	*/
	setFromVector3(v, order = this._order) {
		return this.set(v.x, v.y, v.z, order);
	}
	/**
	* Resets the euler angle with a new order by creating a quaternion from this
	* euler angle and then setting this euler angle with the quaternion and the
	* new order.
	*
	* Warning: This discards revolution information.
	*
	* @param {string} [newOrder] - A string representing the new order that the rotations are applied.
	* @return {Euler} A reference to this Euler instance.
	*/
	reorder(newOrder) {
		_quaternion$4.setFromEuler(this);
		return this.setFromQuaternion(_quaternion$4, newOrder);
	}
	/**
	* Returns `true` if this Euler instance is equal with the given one.
	*
	* @param {Euler} euler - The Euler instance to test for equality.
	* @return {boolean} Whether this Euler instance is equal with the given one.
	*/
	equals(euler) {
		return euler._x === this._x && euler._y === this._y && euler._z === this._z && euler._order === this._order;
	}
	/**
	* Sets this Euler instance's components to values from the given array. The first three
	* entries of the array are assign to the x,y and z components. An optional fourth entry
	* defines the Euler order.
	*
	* @param {Array<number,number,number,?string>} array - An array holding the Euler component values.
	* @return {Euler} A reference to this Euler instance.
	*/
	fromArray(array) {
		this._x = array[0];
		this._y = array[1];
		this._z = array[2];
		if (array[3] !== void 0) this._order = array[3];
		this._onChangeCallback();
		return this;
	}
	/**
	* Writes the components of this Euler instance to the given array. If no array is provided,
	* the method returns a new instance.
	*
	* @param {Array<number,number,number,string>} [array=[]] - The target array holding the Euler components.
	* @param {number} [offset=0] - Index of the first element in the array.
	* @return {Array<number,number,number,string>} The Euler components.
	*/
	toArray(array = [], offset = 0) {
		array[offset] = this._x;
		array[offset + 1] = this._y;
		array[offset + 2] = this._z;
		array[offset + 3] = this._order;
		return array;
	}
	_onChange(callback) {
		this._onChangeCallback = callback;
		return this;
	}
	_onChangeCallback() {}
	*[Symbol.iterator]() {
		yield this._x;
		yield this._y;
		yield this._z;
		yield this._order;
	}
};
/**
* The default Euler angle order.
*
* @static
* @type {string}
* @default 'XYZ'
*/
Euler.DEFAULT_ORDER = "XYZ";
/**
* A layers object assigns an 3D object to 1 or more of 32
* layers numbered `0` to `31` - internally the layers are stored as a
* bit mask, and by default all 3D objects are a member of layer `0`.
*
* This can be used to control visibility - an object must share a layer with
* a camera to be visible when that camera's view is
* rendered.
*
* All classes that inherit from {@link Object3D} have an `layers` property which
* is an instance of this class.
*/
var Layers = class {
	/**
	* Constructs a new layers instance, with membership
	* initially set to layer `0`.
	*/
	constructor() {
		/**
		* A bit mask storing which of the 32 layers this layers object is currently
		* a member of.
		*
		* @type {number}
		*/
		this.mask = 1;
	}
	/**
	* Sets membership to the given layer, and remove membership all other layers.
	*
	* @param {number} layer - The layer to set.
	*/
	set(layer) {
		this.mask = (1 << layer | 0) >>> 0;
	}
	/**
	* Adds membership of the given layer.
	*
	* @param {number} layer - The layer to enable.
	*/
	enable(layer) {
		this.mask |= 1 << layer | 0;
	}
	/**
	* Adds membership to all layers.
	*/
	enableAll() {
		this.mask = -1;
	}
	/**
	* Toggles the membership of the given layer.
	*
	* @param {number} layer - The layer to toggle.
	*/
	toggle(layer) {
		this.mask ^= 1 << layer | 0;
	}
	/**
	* Removes membership of the given layer.
	*
	* @param {number} layer - The layer to enable.
	*/
	disable(layer) {
		this.mask &= ~(1 << layer | 0);
	}
	/**
	* Removes the membership from all layers.
	*/
	disableAll() {
		this.mask = 0;
	}
	/**
	* Returns `true` if this and the given layers object have at least one
	* layer in common.
	*
	* @param {Layers} layers - The layers to test.
	* @return {boolean } Whether this and the given layers object have at least one layer in common or not.
	*/
	test(layers) {
		return (this.mask & layers.mask) !== 0;
	}
	/**
	* Returns `true` if the given layer is enabled.
	*
	* @param {number} layer - The layer to test.
	* @return {boolean } Whether the given layer is enabled or not.
	*/
	isEnabled(layer) {
		return (this.mask & (1 << layer | 0)) !== 0;
	}
};
var _object3DId = 0;
var _v1$6 = /*@__PURE__*/ new Vector3();
var _q1 = /*@__PURE__*/ new Quaternion();
var _m1$1 = /*@__PURE__*/ new Matrix4();
var _target = /*@__PURE__*/ new Vector3();
var _position$4 = /*@__PURE__*/ new Vector3();
var _scale$3 = /*@__PURE__*/ new Vector3();
var _quaternion$3 = /*@__PURE__*/ new Quaternion();
var _xAxis = /*@__PURE__*/ new Vector3(1, 0, 0);
var _yAxis = /*@__PURE__*/ new Vector3(0, 1, 0);
var _zAxis = /*@__PURE__*/ new Vector3(0, 0, 1);
/**
* Fires when the object has been added to its parent object.
*
* Adding 3D objects inside a listener of this event is not supported.
*
* @event Object3D#added
* @type {Object}
*/
var _addedEvent = { type: "added" };
/**
* Fires when the object has been removed from its parent object.
*
* Removing 3D objects inside a listener of this event is not supported.
*
* @event Object3D#removed
* @type {Object}
*/
var _removedEvent = { type: "removed" };
/**
* Fires when a new child object has been added.
*
* Adding 3D objects inside a listener of this event is not supported.
*
* @event Object3D#childadded
* @type {Object}
*/
var _childaddedEvent = {
	type: "childadded",
	child: null
};
/**
* Fires when a child object has been removed.
*
* Removing 3D objects inside a listener of this event is not supported.
*
* @event Object3D#childremoved
* @type {Object}
*/
var _childremovedEvent = {
	type: "childremoved",
	child: null
};
var _defaultMatrixAutoUpdate = true;
var _defaultMatrixWorldAutoUpdate = true;
/**
* This is the base class for most objects in three.js and provides a set of
* properties and methods for manipulating objects in 3D space.
*
* @augments EventDispatcher
*/
var Object3D = class Object3D extends EventDispatcher {
	/**
	* Constructs a new 3D object.
	*/
	constructor() {
		super();
		/**
		* This flag can be used for type testing.
		*
		* @type {boolean}
		* @readonly
		* @default true
		*/
		this.isObject3D = true;
		/**
		* The ID of the 3D object.
		*
		* @name Object3D#id
		* @type {number}
		* @readonly
		*/
		Object.defineProperty(this, "id", { value: _object3DId++ });
		/**
		* The UUID of the 3D object.
		*
		* @type {string}
		* @readonly
		*/
		this.uuid = generateUUID();
		/**
		* The name of the 3D object.
		*
		* @type {string}
		*/
		this.name = "";
		/**
		* The type property is used for detecting the object type
		* in context of serialization/deserialization.
		*
		* @type {string}
		* @readonly
		*/
		this.type = "Object3D";
		/**
		* A reference to the parent object.
		*
		* @type {?Object3D}
		* @default null
		*/
		this.parent = null;
		/**
		* An array holding the child 3D objects of this instance.
		*
		* @type {Array<Object3D>}
		*/
		this.children = [];
		/**
		* Defines the `up` direction of the 3D object which influences
		* the orientation via methods like {@link Object3D#lookAt}.
		*
		* The default values for all 3D objects is defined by `Object3D.DEFAULT_UP`.
		*
		* @type {Vector3}
		*/
		this.up = Object3D.DEFAULT_UP.clone();
		const position = new Vector3();
		const rotation = new Euler();
		const quaternion = new Quaternion();
		const scale = new Vector3(1, 1, 1);
		function onRotationChange() {
			quaternion.setFromEuler(rotation, false);
		}
		function onQuaternionChange() {
			rotation.setFromQuaternion(quaternion, void 0, false);
		}
		rotation._onChange(onRotationChange);
		quaternion._onChange(onQuaternionChange);
		Object.defineProperties(this, {
			/**
			* Represents the object's local position.
			*
			* @name Object3D#position
			* @type {Vector3}
			* @default (0,0,0)
			*/
			position: {
				configurable: true,
				enumerable: true,
				value: position
			},
			/**
			* Represents the object's local rotation as Euler angles, in radians.
			*
			* @name Object3D#rotation
			* @type {Euler}
			* @default (0,0,0)
			*/
			rotation: {
				configurable: true,
				enumerable: true,
				value: rotation
			},
			/**
			* Represents the object's local rotation as Quaternions.
			*
			* @name Object3D#quaternion
			* @type {Quaternion}
			*/
			quaternion: {
				configurable: true,
				enumerable: true,
				value: quaternion
			},
			/**
			* Represents the object's local scale.
			*
			* @name Object3D#scale
			* @type {Vector3}
			* @default (1,1,1)
			*/
			scale: {
				configurable: true,
				enumerable: true,
				value: scale
			},
			/**
			* Represents the object's model-view matrix.
			*
			* @name Object3D#modelViewMatrix
			* @type {Matrix4}
			*/
			modelViewMatrix: { value: new Matrix4() },
			/**
			* Represents the object's normal matrix.
			*
			* @name Object3D#normalMatrix
			* @type {Matrix3}
			*/
			normalMatrix: { value: new Matrix3() }
		});
		/**
		* Represents the object's transformation matrix in local space.
		*
		* @type {Matrix4}
		*/
		this.matrix = new Matrix4();
		/**
		* Represents the object's transformation matrix in world space.
		* If the 3D object has no parent, then it's identical to the local transformation matrix
		*
		* @type {Matrix4}
		*/
		this.matrixWorld = new Matrix4();
		/**
		* When set to `true`, the engine automatically computes the local matrix from position,
		* rotation and scale every frame. If set to `false`, the app is responsible for recomputing
		* the local matrix by calling `updateMatrix()`.
		*
		* @type {boolean}
		* @default true
		*/
		this.matrixAutoUpdate = _defaultMatrixAutoUpdate;
		/**
		* When set to `true`, the engine automatically computes the world matrix from the current local
		* matrix and the object's transformation hierarchy. If set to `false`, the app is responsible for
		* recomputing the world matrix by directly updating the `matrixWorld` property.
		*
		* @type {boolean}
		* @default true
		*/
		this.matrixWorldAutoUpdate = _defaultMatrixWorldAutoUpdate;
		/**
		* When set to `true`, it calculates the world matrix in that frame and resets this property
		* to `false`.
		*
		* @type {boolean}
		* @default false
		*/
		this.matrixWorldNeedsUpdate = false;
		/**
		* The layer membership of the 3D object. The 3D object is only visible if it has
		* at least one layer in common with the camera in use. This property can also be
		* used to filter out unwanted objects in ray-intersection tests when using {@link Raycaster}.
		*
		* @type {Layers}
		*/
		this.layers = new Layers();
		/**
		* When set to `true`, the 3D object gets rendered.
		*
		* @type {boolean}
		* @default true
		*/
		this.visible = true;
		/**
		* When set to `true`, the 3D object gets rendered into shadow maps.
		*
		* @type {boolean}
		* @default false
		*/
		this.castShadow = false;
		/**
		* When set to `true`, the 3D object is affected by shadows in the scene.
		*
		* @type {boolean}
		* @default false
		*/
		this.receiveShadow = false;
		/**
		* When set to `true`, the 3D object is honored by view frustum culling.
		*
		* @type {boolean}
		* @default true
		*/
		this.frustumCulled = true;
		/**
		* This value allows the default rendering order of scene graph objects to be
		* overridden although opaque and transparent objects remain sorted independently.
		* When this property is set for an instance of {@link Group}, all descendants
		* objects will be sorted and rendered together. Sorting is from lowest to highest
		* render order.
		*
		* @type {number}
		* @default 0
		*/
		this.renderOrder = 0;
		/**
		* An array holding the animation clips of the 3D object.
		*
		* @type {Array<AnimationClip>}
		*/
		this.animations = [];
		/**
		* Custom depth material to be used when rendering to the depth map. Can only be used
		* in context of meshes, lines and points. When shadow-casting with a {@link DirectionalLight} or {@link SpotLight},
		* if you are modifying vertex positions in the vertex shader you must specify a custom depth
		* material for proper shadows.
		*
		* Only relevant in context of {@link WebGLRenderer}.
		*
		* @type {(Material|undefined)}
		* @default undefined
		*/
		this.customDepthMaterial = void 0;
		/**
		* Same as {@link Object3D#customDepthMaterial}, but used with {@link PointLight}.
		*
		* Only relevant in context of {@link WebGLRenderer}.
		*
		* @type {(Material|undefined)}
		* @default undefined
		*/
		this.customDistanceMaterial = void 0;
		/**
		* Whether the 3D object is supposed to be static or not. If set to `true`, it means
		* the 3D object is not going to be changed after the first render. This includes
		* world transform, geometry, and material settings. A static 3D object can be processed
		* by the renderer slightly faster since certain state checks can be bypassed.
		*
		* The flag is not implicitly applied to children.
		*
		* Only relevant in context of {@link WebGPURenderer}.
		*
		* @type {boolean}
		* @default false
		*/
		this.static = false;
		/**
		* An object that can be used to store custom data about the 3D object. It
		* should not hold references to functions as these will not be cloned.
		*
		* @type {Object}
		*/
		this.userData = {};
		/**
		* The pivot point for rotation and scale transformations.
		* When set, rotation and scale are applied around this point
		* instead of the object's origin.
		*
		* @type {?Vector3}
		* @default null
		*/
		this.pivot = null;
	}
	/**
	* A callback that is executed immediately before a 3D object is rendered to a shadow map.
	*
	* @param {Renderer|WebGLRenderer} renderer - The renderer.
	* @param {Object3D} object - The 3D object.
	* @param {Camera} camera - The camera that is used to render the scene.
	* @param {Camera} shadowCamera - The shadow camera.
	* @param {BufferGeometry} geometry - The 3D object's geometry.
	* @param {Material} depthMaterial - The depth material.
	* @param {Object} group - The geometry group data.
	*/
	onBeforeShadow() {}
	/**
	* A callback that is executed immediately after a 3D object is rendered to a shadow map.
	*
	* @param {Renderer|WebGLRenderer} renderer - The renderer.
	* @param {Object3D} object - The 3D object.
	* @param {Camera} camera - The camera that is used to render the scene.
	* @param {Camera} shadowCamera - The shadow camera.
	* @param {BufferGeometry} geometry - The 3D object's geometry.
	* @param {Material} depthMaterial - The depth material.
	* @param {Object} group - The geometry group data.
	*/
	onAfterShadow() {}
	/**
	* A callback that is executed immediately before a 3D object is rendered.
	* Only invoked for renderable 3D objects like meshes, lines, points or sprites, and for
	* the scene passed to `render()` (with different arguments).
	*
	* @param {Renderer|WebGLRenderer} renderer - The renderer.
	* @param {Object3D} scene - The scene.
	* @param {Camera} camera - The camera that is used to render the scene.
	* @param {BufferGeometry} geometry - The 3D object's geometry.
	* @param {Material} material - The 3D object's material.
	* @param {Object} group - The geometry group data.
	*/
	onBeforeRender() {}
	/**
	* A callback that is executed immediately after a 3D object is rendered.
	* Only invoked for renderable 3D objects like meshes, lines, points or sprites, and for
	* the scene passed to `render()` (with different arguments).
	*
	* @param {Renderer|WebGLRenderer} renderer - The renderer.
	* @param {Object3D} scene - The scene.
	* @param {Camera} camera - The camera that is used to render the scene.
	* @param {BufferGeometry} geometry - The 3D object's geometry.
	* @param {Material} material - The 3D object's material.
	* @param {Object} group - The geometry group data.
	*/
	onAfterRender() {}
	/**
	* Applies the given transformation matrix to the object and updates the object's position,
	* rotation and scale.
	*
	* @param {Matrix4} matrix - The transformation matrix.
	*/
	applyMatrix4(matrix) {
		if (this.matrixAutoUpdate) this.updateMatrix();
		this.matrix.premultiply(matrix);
		this.matrix.decompose(this.position, this.quaternion, this.scale);
		if (this.pivot !== null) this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot);
	}
	/**
	* Applies a rotation represented by given the quaternion to the 3D object.
	*
	* @param {Quaternion} q - The quaternion.
	* @return {Object3D} A reference to this instance.
	*/
	applyQuaternion(q) {
		this.quaternion.premultiply(q);
		return this;
	}
	/**
	* Sets the given rotation represented as an axis/angle couple to the 3D object.
	*
	* @param {Vector3} axis - The (normalized) axis vector.
	* @param {number} angle - The angle in radians.
	*/
	setRotationFromAxisAngle(axis, angle) {
		this.quaternion.setFromAxisAngle(axis, angle);
	}
	/**
	* Sets the given rotation represented as Euler angles to the 3D object.
	*
	* @param {Euler} euler - The Euler angles.
	*/
	setRotationFromEuler(euler) {
		this.quaternion.setFromEuler(euler, true);
	}
	/**
	* Sets the given rotation represented as rotation matrix to the 3D object.
	*
	* @param {Matrix4} m - Although a 4x4 matrix is expected, the upper 3x3 portion must be
	* a pure rotation matrix (i.e, unscaled).
	*/
	setRotationFromMatrix(m) {
		this.quaternion.setFromRotationMatrix(m);
	}
	/**
	* Sets the given rotation represented as a Quaternion to the 3D object.
	*
	* @param {Quaternion} q - The Quaternion
	*/
	setRotationFromQuaternion(q) {
		this.quaternion.copy(q);
	}
	/**
	* Rotates the 3D object along an axis in local space.
	*
	* @param {Vector3} axis - The (normalized) axis vector.
	* @param {number} angle - The angle in radians.
	* @return {Object3D} A reference to this instance.
	*/
	rotateOnAxis(axis, angle) {
		_q1.setFromAxisAngle(axis, angle);
		this.quaternion.multiply(_q1);
		return this;
	}
	/**
	* Rotates the 3D object along an axis in world space. The method assumes the
	* 3D object has no rotated parent; otherwise the axis is interpreted in the
	* parent's space.
	*
	* @param {Vector3} axis - The (normalized) axis vector.
	* @param {number} angle - The angle in radians.
	* @return {Object3D} A reference to this instance.
	*/
	rotateOnWorldAxis(axis, angle) {
		_q1.setFromAxisAngle(axis, angle);
		this.quaternion.premultiply(_q1);
		return this;
	}
	/**
	* Rotates the 3D object around its X axis in local space.
	*
	* @param {number} angle - The angle in radians.
	* @return {Object3D} A reference to this instance.
	*/
	rotateX(angle) {
		return this.rotateOnAxis(_xAxis, angle);
	}
	/**
	* Rotates the 3D object around its Y axis in local space.
	*
	* @param {number} angle - The angle in radians.
	* @return {Object3D} A reference to this instance.
	*/
	rotateY(angle) {
		return this.rotateOnAxis(_yAxis, angle);
	}
	/**
	* Rotates the 3D object around its Z axis in local space.
	*
	* @param {number} angle - The angle in radians.
	* @return {Object3D} A reference to this instance.
	*/
	rotateZ(angle) {
		return this.rotateOnAxis(_zAxis, angle);
	}
	/**
	* Translate the 3D object by a distance along the given axis in local space.
	*
	* @param {Vector3} axis - The (normalized) axis vector.
	* @param {number} distance - The distance in world units.
	* @return {Object3D} A reference to this instance.
	*/
	translateOnAxis(axis, distance) {
		_v1$6.copy(axis).applyQuaternion(this.quaternion);
		this.position.add(_v1$6.multiplyScalar(distance));
		return this;
	}
	/**
	* Translate the 3D object by a distance along its X-axis in local space.
	*
	* @param {number} distance - The distance in world units.
	* @return {Object3D} A reference to this instance.
	*/
	translateX(distance) {
		return this.translateOnAxis(_xAxis, distance);
	}
	/**
	* Translate the 3D object by a distance along its Y-axis in local space.
	*
	* @param {number} distance - The distance in world units.
	* @return {Object3D} A reference to this instance.
	*/
	translateY(distance) {
		return this.translateOnAxis(_yAxis, distance);
	}
	/**
	* Translate the 3D object by a distance along its Z-axis in local space.
	*
	* @param {number} distance - The distance in world units.
	* @return {Object3D} A reference to this instance.
	*/
	translateZ(distance) {
		return this.translateOnAxis(_zAxis, distance);
	}
	/**
	* Converts the given vector from this 3D object's local space to world space.
	* The vector is interpreted as a position, so the translation is applied as well.
	*
	* @param {Vector3} vector - The vector to convert.
	* @return {Vector3} The converted vector.
	*/
	localToWorld(vector) {
		this.updateWorldMatrix(true, false);
		return vector.applyMatrix4(this.matrixWorld);
	}
	/**
	* Converts the given vector from world space to this 3D object's local space.
	* The vector is interpreted as a position, so the translation is applied as well.
	*
	* @param {Vector3} vector - The vector to convert.
	* @return {Vector3} The converted vector.
	*/
	worldToLocal(vector) {
		this.updateWorldMatrix(true, false);
		return vector.applyMatrix4(_m1$1.copy(this.matrixWorld).invert());
	}
	/**
	* Rotates the object to face a point in world space.
	*
	* This method does not support objects having non-uniformly-scaled parent(s).
	*
	* @param {number|Vector3} x - The x coordinate in world space. Alternatively, a vector representing a position in world space
	* @param {number} [y] - The y coordinate in world space.
	* @param {number} [z] - The z coordinate in world space.
	*/
	lookAt(x, y, z) {
		if (x.isVector3) _target.copy(x);
		else _target.set(x, y, z);
		const parent = this.parent;
		this.updateWorldMatrix(true, false);
		_position$4.setFromMatrixPosition(this.matrixWorld);
		if (this.isCamera || this.isLight) _m1$1.lookAt(_position$4, _target, this.up);
		else _m1$1.lookAt(_target, _position$4, this.up);
		this.quaternion.setFromRotationMatrix(_m1$1);
		if (parent) {
			_m1$1.extractRotation(parent.matrixWorld);
			_q1.setFromRotationMatrix(_m1$1);
			this.quaternion.premultiply(_q1.invert());
		}
	}
	/**
	* Adds the given 3D object as a child to this 3D object. An arbitrary number of
	* objects may be added. Any current parent on an object passed in here will be
	* removed, since an object can have at most one parent.
	*
	* @fires Object3D#added
	* @fires Object3D#childadded
	* @param {Object3D} object - The 3D object to add.
	* @return {Object3D} A reference to this instance.
	*/
	add(object) {
		if (arguments.length > 1) {
			for (let i = 0; i < arguments.length; i++) this.add(arguments[i]);
			return this;
		}
		if (object === this) {
			error("Object3D.add: object can't be added as a child of itself.", object);
			return this;
		}
		if (object && object.isObject3D) {
			object.removeFromParent();
			object.parent = this;
			this.children.push(object);
			object.dispatchEvent(_addedEvent);
			_childaddedEvent.child = object;
			this.dispatchEvent(_childaddedEvent);
			_childaddedEvent.child = null;
		} else error("Object3D.add: object not an instance of THREE.Object3D.", object);
		return this;
	}
	/**
	* Removes the given 3D object as child from this 3D object.
	* An arbitrary number of objects may be removed.
	*
	* @fires Object3D#removed
	* @fires Object3D#childremoved
	* @param {Object3D} object - The 3D object to remove.
	* @return {Object3D} A reference to this instance.
	*/
	remove(object) {
		if (arguments.length > 1) {
			for (let i = 0; i < arguments.length; i++) this.remove(arguments[i]);
			return this;
		}
		const index = this.children.indexOf(object);
		if (index !== -1) {
			object.parent = null;
			this.children.splice(index, 1);
			object.dispatchEvent(_removedEvent);
			_childremovedEvent.child = object;
			this.dispatchEvent(_childremovedEvent);
			_childremovedEvent.child = null;
		}
		return this;
	}
	/**
	* Removes this 3D object from its current parent.
	*
	* @fires Object3D#removed
	* @fires Object3D#childremoved
	* @return {Object3D} A reference to this instance.
	*/
	removeFromParent() {
		const parent = this.parent;
		if (parent !== null) parent.remove(this);
		return this;
	}
	/**
	* Removes all child objects.
	*
	* @fires Object3D#removed
	* @fires Object3D#childremoved
	* @return {Object3D} A reference to this instance.
	*/
	clear() {
		return this.remove(...this.children);
	}
	/**
	* Adds the given 3D object as a child of this 3D object, while maintaining the object's world
	* transform. This method does not support scene graphs having non-uniformly-scaled nodes(s).
	*
	* @fires Object3D#added
	* @fires Object3D#childadded
	* @param {Object3D} object - The 3D object to attach.
	* @return {Object3D} A reference to this instance.
	*/
	attach(object) {
		this.updateWorldMatrix(true, false);
		_m1$1.copy(this.matrixWorld).invert();
		if (object.parent !== null) {
			object.parent.updateWorldMatrix(true, false);
			_m1$1.multiply(object.parent.matrixWorld);
		}
		object.applyMatrix4(_m1$1);
		object.removeFromParent();
		object.parent = this;
		this.children.push(object);
		object.updateWorldMatrix(false, true);
		object.dispatchEvent(_addedEvent);
		_childaddedEvent.child = object;
		this.dispatchEvent(_childaddedEvent);
		_childaddedEvent.child = null;
		return this;
	}
	/**
	* Searches through the 3D object and its children, starting with the 3D object
	* itself, and returns the first with a matching ID.
	*
	* @param {number} id - The id.
	* @return {Object3D|undefined} The found 3D object. Returns `undefined` if no 3D object has been found.
	*/
	getObjectById(id) {
		return this.getObjectByProperty("id", id);
	}
	/**
	* Searches through the 3D object and its children, starting with the 3D object
	* itself, and returns the first with a matching name.
	*
	* @param {string} name - The name.
	* @return {Object3D|undefined} The found 3D object. Returns `undefined` if no 3D object has been found.
	*/
	getObjectByName(name) {
		return this.getObjectByProperty("name", name);
	}
	/**
	* Searches through the 3D object and its children, starting with the 3D object
	* itself, and returns the first with a matching property value.
	*
	* @param {string} name - The name of the property.
	* @param {any} value - The value.
	* @return {Object3D|undefined} The found 3D object. Returns `undefined` if no 3D object has been found.
	*/
	getObjectByProperty(name, value) {
		if (this[name] === value) return this;
		for (let i = 0, l = this.children.length; i < l; i++) {
			const object = this.children[i].getObjectByProperty(name, value);
			if (object !== void 0) return object;
		}
	}
	/**
	* Searches through the 3D object and its children, starting with the 3D object
	* itself, and returns all 3D objects with a matching property value.
	*
	* @param {string} name - The name of the property.
	* @param {any} value - The value.
	* @param {Array<Object3D>} [result=[]] - The method stores the result in this array.
	* @return {Array<Object3D>} The found 3D objects.
	*/
	getObjectsByProperty(name, value, result = []) {
		if (this[name] === value) result.push(this);
		const children = this.children;
		for (let i = 0, l = children.length; i < l; i++) children[i].getObjectsByProperty(name, value, result);
		return result;
	}
	/**
	* Returns a vector representing the position of the 3D object in world space.
	*
	* @param {Vector3} target - The target vector the result is stored to.
	* @return {Vector3} The 3D object's position in world space.
	*/
	getWorldPosition(target) {
		this.updateWorldMatrix(true, false);
		return target.setFromMatrixPosition(this.matrixWorld);
	}
	/**
	* Returns a Quaternion representing the rotation of the 3D object in world space.
	*
	* @param {Quaternion} target - The target Quaternion the result is stored to.
	* @return {Quaternion} The 3D object's rotation in world space.
	*/
	getWorldQuaternion(target) {
		this.updateWorldMatrix(true, false);
		this.matrixWorld.decompose(_position$4, target, _scale$3);
		return target;
	}
	/**
	* Returns a vector representing the scale of the 3D object in world space.
	*
	* @param {Vector3} target - The target vector the result is stored to.
	* @return {Vector3} The 3D object's scale in world space.
	*/
	getWorldScale(target) {
		this.updateWorldMatrix(true, false);
		this.matrixWorld.decompose(_position$4, _quaternion$3, target);
		return target;
	}
	/**
	* Returns a vector representing the ("look") direction of the 3D object in world space.
	*
	* @param {Vector3} target - The target vector the result is stored to.
	* @return {Vector3} The 3D object's direction in world space.
	*/
	getWorldDirection(target) {
		this.updateWorldMatrix(true, false);
		const e = this.matrixWorld.elements;
		return target.set(e[8], e[9], e[10]).normalize();
	}
	/**
	* Abstract method to get intersections between a casted ray and this
	* 3D object. Renderable 3D objects such as {@link Mesh}, {@link Line} or {@link Points}
	* implement this method in order to use raycasting.
	*
	* @abstract
	* @param {Raycaster} raycaster - The raycaster.
	* @param {Array<Object>} intersects - An array holding the result of the method.
	*/
	raycast() {}
	/**
	* Returns `true` if this 3D object intersects the given frustum. Renderable 3D objects
	* such as {@link Mesh}, {@link Line} or {@link Points} override this method in order
	* to use frustum culling. The default implementation always returns `true`.
	*
	* @param {Frustum|FrustumArray} frustum - The frustum to test.
	* @return {boolean} Whether this 3D object intersects the given frustum or not.
	*/
	intersectsFrustum() {
		return true;
	}
	/**
	* Executes the callback on this 3D object and all descendants.
	*
	* Note: Modifying the scene graph inside the callback is discouraged.
	*
	* @param {Function} callback - A callback function that allows to process the current 3D object.
	*/
	traverse(callback) {
		callback(this);
		const children = this.children;
		for (let i = 0, l = children.length; i < l; i++) children[i].traverse(callback);
	}
	/**
	* Like {@link Object3D#traverse}, but the callback will only be executed for visible 3D objects.
	* Descendants of invisible 3D objects are not traversed.
	*
	* Note: Modifying the scene graph inside the callback is discouraged.
	*
	* @param {Function} callback - A callback function that allows to process the current 3D object.
	*/
	traverseVisible(callback) {
		if (this.visible === false) return;
		callback(this);
		const children = this.children;
		for (let i = 0, l = children.length; i < l; i++) children[i].traverseVisible(callback);
	}
	/**
	* Like {@link Object3D#traverse}, but the callback will only be executed for all ancestors.
	*
	* Note: Modifying the scene graph inside the callback is discouraged.
	*
	* @param {Function} callback - A callback function that allows to process the current 3D object.
	*/
	traverseAncestors(callback) {
		const parent = this.parent;
		if (parent !== null) {
			callback(parent);
			parent.traverseAncestors(callback);
		}
	}
	/**
	* Updates the transformation matrix in local space by computing it from the current
	* position, rotation and scale values.
	*/
	updateMatrix() {
		this.matrix.compose(this.position, this.quaternion, this.scale);
		const pivot = this.pivot;
		if (pivot !== null) {
			const px = pivot.x, py = pivot.y, pz = pivot.z;
			const te = this.matrix.elements;
			te[12] += px - te[0] * px - te[4] * py - te[8] * pz;
			te[13] += py - te[1] * px - te[5] * py - te[9] * pz;
			te[14] += pz - te[2] * px - te[6] * py - te[10] * pz;
		}
		this.matrixWorldNeedsUpdate = true;
	}
	/**
	* Updates the transformation matrix in world space of this 3D objects and its descendants.
	*
	* To ensure correct results, this method also recomputes the 3D object's transformation matrix in
	* local space. The computation of the local and world matrix can be controlled with the
	* {@link Object3D#matrixAutoUpdate} and {@link Object3D#matrixWorldAutoUpdate} flags which are both
	* `true` by default.  Set these flags to `false` if you need more control over the update matrix process.
	*
	* @param {boolean} [force=false] - When set to `true`, a recomputation of world matrices is forced even
	* when {@link Object3D#matrixWorldNeedsUpdate} is `false`.
	*/
	updateMatrixWorld(force) {
		if (this.matrixAutoUpdate) this.updateMatrix();
		if (this.matrixWorldNeedsUpdate || force) {
			if (this.matrixWorldAutoUpdate === true) {
				if (this.parent === null) this.matrixWorld.copy(this.matrix);
				else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix);
			}
			this.matrixWorldNeedsUpdate = false;
			force = true;
		}
		const children = this.children;
		for (let i = 0, l = children.length; i < l; i++) children[i].updateMatrixWorld(force);
	}
	/**
	* An alternative version of {@link Object3D#updateMatrixWorld} with more control over the
	* update of ancestor and descendant nodes.
	*
	* @param {boolean} [updateParents=false] Whether ancestor nodes should be updated or not.
	* @param {boolean} [updateChildren=false] Whether descendant nodes should be updated or not.
	* @param {boolean} [force=false] - When set to `true`, a recomputation of world matrices is forced even
	* when {@link Object3D#matrixWorldNeedsUpdate} is `false`.
	* @return {boolean} Whether the world matrix has changed or not.
	*/
	updateWorldMatrix(updateParents, updateChildren, force = false) {
		const parent = this.parent;
		if (updateParents === true && parent !== null) {
			if (parent.updateWorldMatrix(true, false) === true) force = true;
		}
		if (this.matrixAutoUpdate) this.updateMatrix();
		if (this.matrixWorldNeedsUpdate || force) {
			if (this.matrixWorldAutoUpdate === true) {
				if (this.parent === null) this.matrixWorld.copy(this.matrix);
				else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix);
			}
			this.matrixWorldNeedsUpdate = false;
			force = true;
		}
		if (updateChildren === true) {
			const children = this.children;
			for (let i = 0, l = children.length; i < l; i++) children[i].updateWorldMatrix(false, true, force);
		}
		return force;
	}
	/**
	* Serializes the 3D object into JSON.
	*
	* @param {?(Object|string)} meta - An optional value holding meta information about the serialization.
	* @return {Object} A JSON object representing the serialized 3D object.
	* @see {@link ObjectLoader#parse}
	*/
	toJSON(meta) {
		const isRootObject = meta === void 0 || typeof meta === "string";
		const output = {};
		if (isRootObject) {
			meta = {
				geometries: {},
				materials: {},
				textures: {},
				images: {},
				shapes: {},
				skeletons: {},
				animations: {},
				nodes: {}
			};
			output.metadata = {
				version: 4.7,
				type: "Object",
				generator: "Object3D.toJSON"
			};
		}
		const object = {};
		object.uuid = this.uuid;
		object.type = this.type;
		object.name = this.name;
		object.castShadow = this.castShadow;
		object.receiveShadow = this.receiveShadow;
		object.visible = this.visible;
		object.frustumCulled = this.frustumCulled;
		object.renderOrder = this.renderOrder;
		object.static = this.static;
		object.matrixAutoUpdate = this.matrixAutoUpdate;
		object.matrixWorldAutoUpdate = this.matrixWorldAutoUpdate;
		if (Object.keys(this.userData).length > 0) object.userData = this.userData;
		object.layers = this.layers.mask;
		object.matrix = this.matrix.toArray();
		object.up = this.up.toArray();
		if (this.pivot !== null) object.pivot = this.pivot.toArray();
		if (this.morphTargetDictionary !== void 0) object.morphTargetDictionary = Object.assign({}, this.morphTargetDictionary);
		if (this.morphTargetInfluences !== void 0) object.morphTargetInfluences = this.morphTargetInfluences.slice();
		if (this.isMesh) object.count = this.count;
		if (this.isInstancedMesh) {
			object.type = "InstancedMesh";
			object.instanceMatrix = this.instanceMatrix.toJSON();
			if (this.instanceColor !== null) object.instanceColor = this.instanceColor.toJSON();
			if (this.morphTexture !== null) object.morphTexture = this.morphTexture.toJSON(meta);
		}
		if (this.isBatchedMesh) {
			object.type = "BatchedMesh";
			object.perObjectFrustumCulled = this.perObjectFrustumCulled;
			object.sortObjects = this.sortObjects;
			object.drawRanges = this._drawRanges;
			object.reservedRanges = this._reservedRanges;
			object.geometryInfo = this._geometryInfo.map((info) => ({
				...info,
				boundingBox: info.boundingBox ? info.boundingBox.toJSON() : void 0,
				boundingSphere: info.boundingSphere ? info.boundingSphere.toJSON() : void 0
			}));
			object.instanceInfo = this._instanceInfo.map((info) => ({ ...info }));
			object.availableInstanceIds = this._availableInstanceIds.slice();
			object.availableGeometryIds = this._availableGeometryIds.slice();
			object.nextIndexStart = this._nextIndexStart;
			object.nextVertexStart = this._nextVertexStart;
			object.geometryCount = this._geometryCount;
			object.maxInstanceCount = this._maxInstanceCount;
			object.maxVertexCount = this._maxVertexCount;
			object.maxIndexCount = this._maxIndexCount;
			object.geometryInitialized = this._geometryInitialized;
			object.matricesTexture = this._matricesTexture.toJSON(meta);
			object.indirectTexture = this._indirectTexture.toJSON(meta);
			if (this._colorsTexture !== null) object.colorsTexture = this._colorsTexture.toJSON(meta);
			if (this.boundingSphere !== null) object.boundingSphere = this.boundingSphere.toJSON();
			if (this.boundingBox !== null) object.boundingBox = this.boundingBox.toJSON();
		}
		function serialize(library, element) {
			if (library[element.uuid] === void 0) library[element.uuid] = element.toJSON(meta);
			return element.uuid;
		}
		if (this.isScene) {
			if (this.background) {
				if (this.background.isColor) object.background = this.background.toJSON();
				else if (this.background.isTexture) object.background = this.background.toJSON(meta).uuid;
			}
			if (this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== true) object.environment = this.environment.toJSON(meta).uuid;
		} else if (this.isMesh || this.isLine || this.isPoints) {
			object.geometry = serialize(meta.geometries, this.geometry);
			const parameters = this.geometry.parameters;
			if (parameters !== void 0 && parameters.shapes !== void 0) {
				const shapes = parameters.shapes;
				if (Array.isArray(shapes)) for (let i = 0, l = shapes.length; i < l; i++) {
					const shape = shapes[i];
					serialize(meta.shapes, shape);
				}
				else serialize(meta.shapes, shapes);
			}
		}
		if (this.isSkinnedMesh) {
			object.bindMode = this.bindMode;
			object.bindMatrix = this.bindMatrix.toArray();
			if (this.skeleton !== void 0) {
				serialize(meta.skeletons, this.skeleton);
				object.skeleton = this.skeleton.uuid;
			}
		}
		if (this.material !== void 0) {
			if (Array.isArray(this.material)) {
				const uuids = [];
				for (let i = 0, l = this.material.length; i < l; i++) uuids.push(serialize(meta.materials, this.material[i]));
				object.material = uuids;
			} else object.material = serialize(meta.materials, this.material);
		}
		if (this.children.length > 0) {
			object.children = [];
			for (let i = 0; i < this.children.length; i++) object.children.push(this.children[i].toJSON(meta).object);
		}
		if (this.animations.length > 0) {
			object.animations = [];
			for (let i = 0; i < this.animations.length; i++) {
				const animation = this.animations[i];
				object.animations.push(serialize(meta.animations, animation));
			}
		}
		if (isRootObject) {
			const geometries = extractFromCache(meta.geometries);
			const materials = extractFromCache(meta.materials);
			const textures = extractFromCache(meta.textures);
			const images = extractFromCache(meta.images);
			const shapes = extractFromCache(meta.shapes);
			const skeletons = extractFromCache(meta.skeletons);
			const animations = extractFromCache(meta.animations);
			const nodes = extractFromCache(meta.nodes);
			if (geometries.length > 0) output.geometries = geometries;
			if (materials.length > 0) output.materials = materials;
			if (textures.length > 0) output.textures = textures;
			if (images.length > 0) output.images = images;
			if (shapes.length > 0) output.shapes = shapes;
			if (skeletons.length > 0) output.skeletons = skeletons;
			if (animations.length > 0) output.animations = animations;
			if (nodes.length > 0) output.nodes = nodes;
		}
		output.object = object;
		return output;
		function extractFromCache(cache) {
			const values = [];
			for (const key in cache) {
				const data = cache[key];
				delete data.metadata;
				values.push(data);
			}
			return values;
		}
	}
	/**
	* Returns a new 3D object with copied values from this instance.
	*
	* @param {boolean} [recursive=true] - When set to `true`, descendants of the 3D object are also cloned.
	* @return {Object3D} A clone of this instance.
	*/
	clone(recursive) {
		return new this.constructor().copy(this, recursive);
	}
	/**
	* Copies the values of the given 3D object to this instance.
	*
	* @param {Object3D} source - The 3D object to copy.
	* @param {boolean} [recursive=true] - When set to `true`, descendants of the 3D object are cloned.
	* @return {Object3D} A reference to this instance.
	*/
	copy(source, recursive = true) {
		this.name = source.name;
		this.up.copy(source.up);
		this.position.copy(source.position);
		this.rotation.order = source.rotation.order;
		this.quaternion.copy(source.quaternion);
		this.scale.copy(source.scale);
		this.pivot = source.pivot !== null ? source.pivot.clone() : null;
		this.matrix.copy(source.matrix);
		this.matrixWorld.copy(source.matrixWorld);
		this.matrixAutoUpdate = source.matrixAutoUpdate;
		this.matrixWorldAutoUpdate = source.matrixWorldAutoUpdate;
		this.matrixWorldNeedsUpdate = source.matrixWorldNeedsUpdate;
		this.layers.mask = source.layers.mask;
		this.visible = source.visible;
		this.castShadow = source.castShadow;
		this.receiveShadow = source.receiveShadow;
		this.frustumCulled = source.frustumCulled;
		this.renderOrder = source.renderOrder;
		this.static = source.static;
		this.animations = source.animations.slice();
		this.userData = JSON.parse(JSON.stringify(source.userData));
		if (recursive === true) for (let i = 0; i < source.children.length; i++) {
			const child = source.children[i];
			this.add(child.clone());
		}
		return this;
	}
	/**
	* Frees the GPU-related resources allocated by this instance. Call this
	* method whenever this instance is no longer used in your app.
	*
	* Geometries, materials and textures are potentially shared with other
	* 3D objects and must be disposed of separately.
	*
	* @fires Object3D#dispose
	*/
	dispose() {
		/**
		* Fires when the 3D object has been disposed of.
		*
		* @event Object3D#dispose
		* @type {Object}
		*/
		this.dispatchEvent({ type: "dispose" });
	}
	/**
	* The default setting for {@link Object3D#matrixAutoUpdate} for
	* newly created 3D objects.
	*
	* @static
	* @type {boolean}
	* @default true
	* @deprecated since r188. Set {@link Object3D#matrixAutoUpdate} per object instead.
	*/
	static get DEFAULT_MATRIX_AUTO_UPDATE() {
		warnOnce("Object3D: \"DEFAULT_MATRIX_AUTO_UPDATE\" has been deprecated. Set \"matrixAutoUpdate\" per object instead.");
		return _defaultMatrixAutoUpdate;
	}
	static set DEFAULT_MATRIX_AUTO_UPDATE(value) {
		warnOnce("Object3D: \"DEFAULT_MATRIX_AUTO_UPDATE\" has been deprecated. Set \"matrixAutoUpdate\" per object instead.");
		_defaultMatrixAutoUpdate = value;
	}
	/**
	* The default setting for {@link Object3D#matrixWorldAutoUpdate} for
	* newly created 3D objects.
	*
	* @static
	* @type {boolean}
	* @default true
	* @deprecated since r188. Set {@link Object3D#matrixWorldAutoUpdate} per object instead.
	*/
	static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE() {
		warnOnce("Object3D: \"DEFAULT_MATRIX_WORLD_AUTO_UPDATE\" has been deprecated. Set \"matrixWorldAutoUpdate\" per object instead.");
		return _defaultMatrixWorldAutoUpdate;
	}
	static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(value) {
		warnOnce("Object3D: \"DEFAULT_MATRIX_WORLD_AUTO_UPDATE\" has been deprecated. Set \"matrixWorldAutoUpdate\" per object instead.");
		_defaultMatrixWorldAutoUpdate = value;
	}
};
/**
* The default up direction for objects, also used as the default
* position for {@link DirectionalLight} and {@link HemisphereLight}.
*
* @static
* @type {Vector3}
* @default (0,1,0)
*/
Object3D.DEFAULT_UP = /*@__PURE__*/ new Vector3(0, 1, 0);
var _colorKeywords = {
	"aliceblue": 0xf0f8ff,
	"antiquewhite": 0xfaebd7,
	"aqua": 65535,
	"aquamarine": 8388564,
	"azure": 0xf0ffff,
	"beige": 0xf5f5dc,
	"bisque": 0xffe4c4,
	"black": 0,
	"blanchedalmond": 0xffebcd,
	"blue": 255,
	"blueviolet": 9055202,
	"brown": 0xa52a2a,
	"burlywood": 0xdeb887,
	"cadetblue": 6266528,
	"chartreuse": 8388352,
	"chocolate": 0xd2691e,
	"coral": 0xff7f50,
	"cornflowerblue": 6591981,
	"cornsilk": 0xfff8dc,
	"crimson": 0xdc143c,
	"cyan": 65535,
	"darkblue": 139,
	"darkcyan": 35723,
	"darkgoldenrod": 0xb8860b,
	"darkgray": 0xa9a9a9,
	"darkgreen": 25600,
	"darkgrey": 0xa9a9a9,
	"darkkhaki": 0xbdb76b,
	"darkmagenta": 9109643,
	"darkolivegreen": 5597999,
	"darkorange": 0xff8c00,
	"darkorchid": 0x9932cc,
	"darkred": 9109504,
	"darksalmon": 0xe9967a,
	"darkseagreen": 9419919,
	"darkslateblue": 4734347,
	"darkslategray": 3100495,
	"darkslategrey": 3100495,
	"darkturquoise": 52945,
	"darkviolet": 9699539,
	"deeppink": 0xff1493,
	"deepskyblue": 49151,
	"dimgray": 6908265,
	"dimgrey": 6908265,
	"dodgerblue": 2003199,
	"firebrick": 0xb22222,
	"floralwhite": 0xfffaf0,
	"forestgreen": 2263842,
	"fuchsia": 0xff00ff,
	"gainsboro": 0xdcdcdc,
	"ghostwhite": 0xf8f8ff,
	"gold": 0xffd700,
	"goldenrod": 0xdaa520,
	"gray": 8421504,
	"green": 32768,
	"greenyellow": 0xadff2f,
	"grey": 8421504,
	"honeydew": 0xf0fff0,
	"hotpink": 0xff69b4,
	"indianred": 0xcd5c5c,
	"indigo": 4915330,
	"ivory": 0xfffff0,
	"khaki": 0xf0e68c,
	"lavender": 0xe6e6fa,
	"lavenderblush": 0xfff0f5,
	"lawngreen": 8190976,
	"lemonchiffon": 0xfffacd,
	"lightblue": 0xadd8e6,
	"lightcoral": 0xf08080,
	"lightcyan": 0xe0ffff,
	"lightgoldenrodyellow": 0xfafad2,
	"lightgray": 0xd3d3d3,
	"lightgreen": 9498256,
	"lightgrey": 0xd3d3d3,
	"lightpink": 0xffb6c1,
	"lightsalmon": 0xffa07a,
	"lightseagreen": 2142890,
	"lightskyblue": 8900346,
	"lightslategray": 7833753,
	"lightslategrey": 7833753,
	"lightsteelblue": 0xb0c4de,
	"lightyellow": 0xffffe0,
	"lime": 65280,
	"limegreen": 3329330,
	"linen": 0xfaf0e6,
	"magenta": 0xff00ff,
	"maroon": 8388608,
	"mediumaquamarine": 6737322,
	"mediumblue": 205,
	"mediumorchid": 0xba55d3,
	"mediumpurple": 9662683,
	"mediumseagreen": 3978097,
	"mediumslateblue": 8087790,
	"mediumspringgreen": 64154,
	"mediumturquoise": 4772300,
	"mediumvioletred": 0xc71585,
	"midnightblue": 1644912,
	"mintcream": 0xf5fffa,
	"mistyrose": 0xffe4e1,
	"moccasin": 0xffe4b5,
	"navajowhite": 0xffdead,
	"navy": 128,
	"oldlace": 0xfdf5e6,
	"olive": 8421376,
	"olivedrab": 7048739,
	"orange": 0xffa500,
	"orangered": 0xff4500,
	"orchid": 0xda70d6,
	"palegoldenrod": 0xeee8aa,
	"palegreen": 0x98fb98,
	"paleturquoise": 0xafeeee,
	"palevioletred": 0xdb7093,
	"papayawhip": 0xffefd5,
	"peachpuff": 0xffdab9,
	"peru": 0xcd853f,
	"pink": 0xffc0cb,
	"plum": 0xdda0dd,
	"powderblue": 0xb0e0e6,
	"purple": 8388736,
	"rebeccapurple": 6697881,
	"red": 0xff0000,
	"rosybrown": 0xbc8f8f,
	"royalblue": 4286945,
	"saddlebrown": 9127187,
	"salmon": 0xfa8072,
	"sandybrown": 0xf4a460,
	"seagreen": 3050327,
	"seashell": 0xfff5ee,
	"sienna": 0xa0522d,
	"silver": 0xc0c0c0,
	"skyblue": 8900331,
	"slateblue": 6970061,
	"slategray": 7372944,
	"slategrey": 7372944,
	"snow": 0xfffafa,
	"springgreen": 65407,
	"steelblue": 4620980,
	"tan": 0xd2b48c,
	"teal": 32896,
	"thistle": 0xd8bfd8,
	"tomato": 0xff6347,
	"turquoise": 4251856,
	"violet": 0xee82ee,
	"wheat": 0xf5deb3,
	"white": 0xffffff,
	"whitesmoke": 0xf5f5f5,
	"yellow": 0xffff00,
	"yellowgreen": 0x9acd32
};
var _hslA = {
	h: 0,
	s: 0,
	l: 0
};
var _hslB = {
	h: 0,
	s: 0,
	l: 0
};
function hue2rgb(p, q, t) {
	if (t < 0) t += 1;
	if (t > 1) t -= 1;
	if (t < 1 / 6) return p + (q - p) * 6 * t;
	if (t < .5) return q;
	if (t < 2 / 3) return p + (q - p) * 6 * (2 / 3 - t);
	return p;
}
/**
* A Color instance is represented by RGB components in the linear <i>working
* color space</i>, which defaults to `LinearSRGBColorSpace`. Inputs
* conventionally using `SRGBColorSpace` (such as hexadecimals and CSS
* strings) are converted to the working color space automatically.
*
* ```js
* // converted automatically from SRGBColorSpace to LinearSRGBColorSpace
* const color = new THREE.Color().setHex( 0x112233 );
* ```
* Source color spaces may be specified explicitly, to ensure correct conversions.
* ```js
* // assumed already LinearSRGBColorSpace; no conversion
* const color = new THREE.Color().setRGB( 0.5, 0.5, 0.5 );
*
* // converted explicitly from SRGBColorSpace to LinearSRGBColorSpace
* const color = new THREE.Color().setRGB( 0.5, 0.5, 0.5, SRGBColorSpace );
* ```
* If THREE.ColorManagement is disabled, no conversions occur. For details,
* see <i>Color management</i>. Iterating through a Color instance will yield
* its components (r, g, b) in the corresponding order. A Color can be initialised
* in any of the following ways:
* ```js
* //empty constructor - will default white
* const color1 = new THREE.Color();
*
* //Hexadecimal color (recommended)
* const color2 = new THREE.Color( 0xff0000 );
*
* //RGB string
* const color3 = new THREE.Color("rgb(255, 0, 0)");
* const color4 = new THREE.Color("rgb(100%, 0%, 0%)");
*
* //X11 color name - all 140 color names are supported.
* //Note the lack of CamelCase in the name
* const color5 = new THREE.Color( 'skyblue' );
* //HSL string
* const color6 = new THREE.Color("hsl(0, 100%, 50%)");
*
* //Separate RGB values between 0 and 1
* const color7 = new THREE.Color( 1, 0, 0 );
* ```
*/
var Color = class {
	/**
	* Constructs a new color.
	*
	* Note that standard method of specifying color in three.js is with a hexadecimal triplet,
	* and that method is used throughout the rest of the documentation.
	*
	* @param {(number|string|Color)} [r] - The red component of the color. If `g` and `b` are
	* not provided, it can be hexadecimal triplet, a CSS-style string or another `Color` instance.
	* @param {number} [g] - The green component.
	* @param {number} [b] - The blue component.
	*/
	constructor(r, g, b) {
		/**
		* This flag can be used for type testing.
		*
		* @type {boolean}
		* @readonly
		* @default true
		*/
		this.isColor = true;
		/**
		* The red component.
		*
		* @type {number}
		* @default 1
		*/
		this.r = 1;
		/**
		* The green component.
		*
		* @type {number}
		* @default 1
		*/
		this.g = 1;
		/**
		* The blue component.
		*
		* @type {number}
		* @default 1
		*/
		this.b = 1;
		return this.set(r, g, b);
	}
	/**
	* Sets the colors's components from the given values.
	*
	* @param {(number|string|Color)} [r] - The red component of the color. If `g` and `b` are
	* not provided, it can be hexadecimal triplet, a CSS-style string or another `Color` instance.
	* @param {number} [g] - The green component.
	* @param {number} [b] - The blue component.
	* @return {Color} A reference to this color.
	*/
	set(r, g, b) {
		if (g === void 0 && b === void 0) {
			const value = r;
			if (value && value.isColor) this.copy(value);
			else if (typeof value === "number") this.setHex(value);
			else if (typeof value === "string") this.setStyle(value);
		} else this.setRGB(r, g, b);
		return this;
	}
	/**
	* Sets the colors's components to the given scalar value.
	*
	* @param {number} scalar - The scalar value.
	* @return {Color} A reference to this color.
	*/
	setScalar(scalar) {
		this.r = scalar;
		this.g = scalar;
		this.b = scalar;
		return this;
	}
	/**
	* Sets this color from a hexadecimal value.
	*
	* @param {number} hex - The hexadecimal value.
	* @param {string} [colorSpace=SRGBColorSpace] - The color space.
	* @return {Color} A reference to this color.
	*/
	setHex(hex, colorSpace = SRGBColorSpace) {
		hex = Math.floor(hex);
		this.r = (hex >> 16 & 255) / 255;
		this.g = (hex >> 8 & 255) / 255;
		this.b = (hex & 255) / 255;
		ColorManagement.colorSpaceToWorking(this, colorSpace);
		return this;
	}
	/**
	* Sets this color from RGB values.
	*
	* @param {number} r - Red channel value between `0.0` and `1.0`.
	* @param {number} g - Green channel value between `0.0` and `1.0`.
	* @param {number} b - Blue channel value between `0.0` and `1.0`.
	* @param {string} [colorSpace=ColorManagement.workingColorSpace] - The color space.
	* @return {Color} A reference to this color.
	*/
	setRGB(r, g, b, colorSpace = ColorManagement.workingColorSpace) {
		this.r = r;
		this.g = g;
		this.b = b;
		ColorManagement.colorSpaceToWorking(this, colorSpace);
		return this;
	}
	/**
	* Sets this color from HSL values.
	*
	* @param {number} h - Hue value between `0.0` and `1.0`.
	* @param {number} s - Saturation value between `0.0` and `1.0`.
	* @param {number} l - Lightness value between `0.0` and `1.0`.
	* @param {string} [colorSpace=ColorManagement.workingColorSpace] - The color space.
	* @return {Color} A reference to this color.
	*/
	setHSL(h, s, l, colorSpace = ColorManagement.workingColorSpace) {
		h = euclideanModulo(h, 1);
		s = clamp$1(s, 0, 1);
		l = clamp$1(l, 0, 1);
		if (s === 0) this.r = this.g = this.b = l;
		else {
			const p = l <= .5 ? l * (1 + s) : l + s - l * s;
			const q = 2 * l - p;
			this.r = hue2rgb(q, p, h + 1 / 3);
			this.g = hue2rgb(q, p, h);
			this.b = hue2rgb(q, p, h - 1 / 3);
		}
		ColorManagement.colorSpaceToWorking(this, colorSpace);
		return this;
	}
	/**
	* Sets this color from a CSS-style string. For example, `rgb(250, 0,0)`,
	* `rgb(100%, 0%, 0%)`, `hsl(0, 100%, 50%)`, `#ff0000`, `#f00`, or `red` ( or
	* any [X11 color name](https://en.wikipedia.org/wiki/X11_color_names#Color_name_chart) -
	* all 140 color names are supported).
	*
	* @param {string} style - Color as a CSS-style string.
	* @param {string} [colorSpace=SRGBColorSpace] - The color space.
	* @return {Color} A reference to this color.
	*/
	setStyle(style, colorSpace = SRGBColorSpace) {
		function handleAlpha(string) {
			if (string === void 0) return;
			if (parseFloat(string) < 1) warn("Color: Alpha component of " + style + " will be ignored.");
		}
		let m;
		if (m = /^(\w+)\(([^\)]*)\)/.exec(style)) {
			let color;
			const name = m[1];
			const components = m[2];
			switch (name) {
				case "rgb":
				case "rgba":
					if (color = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(components)) {
						handleAlpha(color[4]);
						return this.setRGB(Math.min(255, parseInt(color[1], 10)) / 255, Math.min(255, parseInt(color[2], 10)) / 255, Math.min(255, parseInt(color[3], 10)) / 255, colorSpace);
					}
					if (color = /^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(components)) {
						handleAlpha(color[4]);
						return this.setRGB(Math.min(100, parseFloat(color[1])) / 100, Math.min(100, parseFloat(color[2])) / 100, Math.min(100, parseFloat(color[3])) / 100, colorSpace);
					}
					break;
				case "hsl":
				case "hsla":
					if (color = /^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(components)) {
						handleAlpha(color[4]);
						return this.setHSL(parseFloat(color[1]) / 360, parseFloat(color[2]) / 100, parseFloat(color[3]) / 100, colorSpace);
					}
					break;
				default: warn("Color: Unknown color model " + style);
			}
		} else if (m = /^\#([A-Fa-f\d]+)$/.exec(style)) {
			const hex = m[1];
			const size = hex.length;
			if (size === 3) return this.setRGB(parseInt(hex.charAt(0), 16) / 15, parseInt(hex.charAt(1), 16) / 15, parseInt(hex.charAt(2), 16) / 15, colorSpace);
			else if (size === 6) return this.setHex(parseInt(hex, 16), colorSpace);
			else warn("Color: Invalid hex color " + style);
		} else if (style && style.length > 0) return this.setColorName(style, colorSpace);
		return this;
	}
	/**
	* Sets this color from a color name. Faster than {@link Color#setStyle} if
	* you don't need the other CSS-style formats.
	*
	* For convenience, the list of names is exposed in `Color.NAMES` as a hash.
	* ```js
	* Color.NAMES.aliceblue // returns 0xF0F8FF
	* ```
	*
	* @param {string} style - The color name.
	* @param {string} [colorSpace=SRGBColorSpace] - The color space.
	* @return {Color} A reference to this color.
	*/
	setColorName(style, colorSpace = SRGBColorSpace) {
		const hex = _colorKeywords[style.toLowerCase()];
		if (hex !== void 0) this.setHex(hex, colorSpace);
		else warn("Color: Unknown color " + style);
		return this;
	}
	/**
	* Returns a new color with copied values from this instance.
	*
	* @return {Color} A clone of this instance.
	*/
	clone() {
		return new this.constructor(this.r, this.g, this.b);
	}
	/**
	* Copies the values of the given color to this instance.
	*
	* @param {Color} color - The color to copy.
	* @return {Color} A reference to this color.
	*/
	copy(color) {
		this.r = color.r;
		this.g = color.g;
		this.b = color.b;
		return this;
	}
	/**
	* Copies the given color into this color, and then converts this color from
	* `SRGBColorSpace` to `LinearSRGBColorSpace`.
	*
	* @param {Color} color - The color to copy/convert.
	* @return {Color} A reference to this color.
	*/
	copySRGBToLinear(color) {
		this.r = SRGBToLinear(color.r);
		this.g = SRGBToLinear(color.g);
		this.b = SRGBToLinear(color.b);
		return this;
	}
	/**
	* Copies the given color into this color, and then converts this color from
	* `LinearSRGBColorSpace` to `SRGBColorSpace`.
	*
	* @param {Color} color - The color to copy/convert.
	* @return {Color} A reference to this color.
	*/
	copyLinearToSRGB(color) {
		this.r = LinearToSRGB(color.r);
		this.g = LinearToSRGB(color.g);
		this.b = LinearToSRGB(color.b);
		return this;
	}
	/**
	* Converts this color from `SRGBColorSpace` to `LinearSRGBColorSpace`.
	*
	* @return {Color} A reference to this color.
	*/
	convertSRGBToLinear() {
		this.copySRGBToLinear(this);
		return this;
	}
	/**
	* Converts this color from `LinearSRGBColorSpace` to `SRGBColorSpace`.
	*
	* @return {Color} A reference to this color.
	*/
	convertLinearToSRGB() {
		this.copyLinearToSRGB(this);
		return this;
	}
	/**
	* Returns the hexadecimal value of this color.
	*
	* @param {string} [colorSpace=SRGBColorSpace] - The color space.
	* @return {number} The hexadecimal value.
	*/
	getHex(colorSpace = SRGBColorSpace) {
		ColorManagement.workingToColorSpace(_color.copy(this), colorSpace);
		return Math.round(clamp$1(_color.r * 255, 0, 255)) * 65536 + Math.round(clamp$1(_color.g * 255, 0, 255)) * 256 + Math.round(clamp$1(_color.b * 255, 0, 255));
	}
	/**
	* Returns the hexadecimal value of this color as a string (for example, 'FFFFFF').
	*
	* @param {string} [colorSpace=SRGBColorSpace] - The color space.
	* @return {string} The hexadecimal value as a string.
	*/
	getHexString(colorSpace = SRGBColorSpace) {
		return ("000000" + this.getHex(colorSpace).toString(16)).slice(-6);
	}
	/**
	* Converts the colors RGB values into the HSL format and stores them into the
	* given target object.
	*
	* @param {{h:number,s:number,l:number}} target - The target object that is used to store the method's result.
	* @param {string} [colorSpace=ColorManagement.workingColorSpace] - The color space.
	* @return {{h:number,s:number,l:number}} The HSL representation of this color.
	*/
	getHSL(target, colorSpace = ColorManagement.workingColorSpace) {
		ColorManagement.workingToColorSpace(_color.copy(this), colorSpace);
		const r = _color.r, g = _color.g, b = _color.b;
		const max = Math.max(r, g, b);
		const min = Math.min(r, g, b);
		let hue, saturation;
		const lightness = (min + max) / 2;
		if (min === max) {
			hue = 0;
			saturation = 0;
		} else {
			const delta = max - min;
			saturation = lightness <= .5 ? delta / (max + min) : delta / (2 - max - min);
			switch (max) {
				case r:
					hue = (g - b) / delta + (g < b ? 6 : 0);
					break;
				case g:
					hue = (b - r) / delta + 2;
					break;
				case b: hue = (r - g) / delta + 4;
			}
			hue /= 6;
		}
		target.h = hue;
		target.s = saturation;
		target.l = lightness;
		return target;
	}
	/**
	* Returns the RGB values of this color and stores them into the given target object.
	*
	* @param {Color} target - The target color that is used to store the method's result.
	* @param {string} [colorSpace=ColorManagement.workingColorSpace] - The color space.
	* @return {Color} The RGB representation of this color.
	*/
	getRGB(target, colorSpace = ColorManagement.workingColorSpace) {
		ColorManagement.workingToColorSpace(_color.copy(this), colorSpace);
		target.r = _color.r;
		target.g = _color.g;
		target.b = _color.b;
		return target;
	}
	/**
	* Returns the value of this color as a CSS style string. Example: `rgb(255,0,0)`.
	*
	* @param {string} [colorSpace=SRGBColorSpace] - The color space.
	* @return {string} The CSS representation of this color.
	*/
	getStyle(colorSpace = SRGBColorSpace) {
		ColorManagement.workingToColorSpace(_color.copy(this), colorSpace);
		const r = _color.r, g = _color.g, b = _color.b;
		if (colorSpace !== "srgb") return `color(${colorSpace} ${r.toFixed(3)} ${g.toFixed(3)} ${b.toFixed(3)})`;
		return `rgb(${Math.round(r * 255)},${Math.round(g * 255)},${Math.round(b * 255)})`;
	}
	/**
	* Adds the given HSL values to this color's values.
	* Internally, this converts the color's RGB values to HSL, adds HSL
	* and then converts the color back to RGB.
	*
	* @param {number} h - Hue value between `0.0` and `1.0`.
	* @param {number} s - Saturation value between `0.0` and `1.0`.
	* @param {number} l - Lightness value between `0.0` and `1.0`.
	* @return {Color} A reference to this color.
	*/
	offsetHSL(h, s, l) {
		this.getHSL(_hslA);
		return this.setHSL(_hslA.h + h, _hslA.s + s, _hslA.l + l);
	}
	/**
	* Adds the RGB values of the given color to the RGB values of this color.
	*
	* @param {Color} color - The color to add.
	* @return {Color} A reference to this color.
	*/
	add(color) {
		this.r += color.r;
		this.g += color.g;
		this.b += color.b;
		return this;
	}
	/**
	* Adds the RGB values of the given colors and stores the result in this instance.
	*
	* @param {Color} color1 - The first color.
	* @param {Color} color2 - The second color.
	* @return {Color} A reference to this color.
	*/
	addColors(color1, color2) {
		this.r = color1.r + color2.r;
		this.g = color1.g + color2.g;
		this.b = color1.b + color2.b;
		return this;
	}
	/**
	* Adds the given scalar value to the RGB values of this color.
	*
	* @param {number} s - The scalar to add.
	* @return {Color} A reference to this color.
	*/
	addScalar(s) {
		this.r += s;
		this.g += s;
		this.b += s;
		return this;
	}
	/**
	* Subtracts the RGB values of the given color from the RGB values of this color.
	* The resulting components are clamped to a minimum of `0`.
	*
	* @param {Color} color - The color to subtract.
	* @return {Color} A reference to this color.
	*/
	sub(color) {
		this.r = Math.max(0, this.r - color.r);
		this.g = Math.max(0, this.g - color.g);
		this.b = Math.max(0, this.b - color.b);
		return this;
	}
	/**
	* Multiplies the RGB values of the given color with the RGB values of this color.
	*
	* @param {Color} color - The color to multiply.
	* @return {Color} A reference to this color.
	*/
	multiply(color) {
		this.r *= color.r;
		this.g *= color.g;
		this.b *= color.b;
		return this;
	}
	/**
	* Multiplies the given scalar value with the RGB values of this color.
	*
	* @param {number} s - The scalar to multiply.
	* @return {Color} A reference to this color.
	*/
	multiplyScalar(s) {
		this.r *= s;
		this.g *= s;
		this.b *= s;
		return this;
	}
	/**
	* Linearly interpolates this color's RGB values toward the RGB values of the
	* given color. The alpha argument can be thought of as the ratio between
	* the two colors, where `0.0` is this color and `1.0` is the first argument.
	*
	* @param {Color} color - The color to converge on.
	* @param {number} alpha - The interpolation factor in the closed interval `[0,1]`.
	* @return {Color} A reference to this color.
	*/
	lerp(color, alpha) {
		this.r += (color.r - this.r) * alpha;
		this.g += (color.g - this.g) * alpha;
		this.b += (color.b - this.b) * alpha;
		return this;
	}
	/**
	* Linearly interpolates between the given colors and stores the result in this instance.
	* The alpha argument can be thought of as the ratio between the two colors, where `0.0`
	* is the first and `1.0` is the second color.
	*
	* @param {Color} color1 - The first color.
	* @param {Color} color2 - The second color.
	* @param {number} alpha - The interpolation factor in the closed interval `[0,1]`.
	* @return {Color} A reference to this color.
	*/
	lerpColors(color1, color2, alpha) {
		this.r = color1.r + (color2.r - color1.r) * alpha;
		this.g = color1.g + (color2.g - color1.g) * alpha;
		this.b = color1.b + (color2.b - color1.b) * alpha;
		return this;
	}
	/**
	* Linearly interpolates this color's HSL values toward the HSL values of the
	* given color. It differs from {@link Color#lerp} by not interpolating straight
	* from one color to the other, but instead going through all the hues in between
	* those two colors. The alpha argument can be thought of as the ratio between
	* the two colors, where 0.0 is this color and 1.0 is the first argument.
	*
	* @param {Color} color - The color to converge on.
	* @param {number} alpha - The interpolation factor in the closed interval `[0,1]`.
	* @return {Color} A reference to this color.
	*/
	lerpHSL(color, alpha) {
		this.getHSL(_hslA);
		color.getHSL(_hslB);
		if (_hslA.s === 0) _hslA.h = _hslB.h;
		if (_hslB.s === 0) _hslB.h = _hslA.h;
		const h = lerp(_hslA.h, _hslB.h, alpha);
		const s = lerp(_hslA.s, _hslB.s, alpha);
		const l = lerp(_hslA.l, _hslB.l, alpha);
		this.setHSL(h, s, l);
		return this;
	}
	/**
	* Sets the color's RGB components from the given 3D vector.
	*
	* @param {Vector3} v - The vector to set.
	* @return {Color} A reference to this color.
	*/
	setFromVector3(v) {
		this.r = v.x;
		this.g = v.y;
		this.b = v.z;
		return this;
	}
	/**
	* Transforms this color with the given 3x3 matrix.
	*
	* @param {Matrix3} m - The matrix.
	* @return {Color} A reference to this color.
	*/
	applyMatrix3(m) {
		const r = this.r, g = this.g, b = this.b;
		const e = m.elements;
		this.r = e[0] * r + e[3] * g + e[6] * b;
		this.g = e[1] * r + e[4] * g + e[7] * b;
		this.b = e[2] * r + e[5] * g + e[8] * b;
		return this;
	}
	/**
	* Returns `true` if this color is equal with the given one.
	*
	* @param {Color} c - The color to test for equality.
	* @return {boolean} Whether this bounding color is equal with the given one.
	*/
	equals(c) {
		return c.r === this.r && c.g === this.g && c.b === this.b;
	}
	/**
	* Sets this color's RGB components from the given array.
	*
	* @param {Array<number>} array - An array holding the RGB values.
	* @param {number} [offset=0] - The offset into the array.
	* @return {Color} A reference to this color.
	*/
	fromArray(array, offset = 0) {
		this.r = array[offset];
		this.g = array[offset + 1];
		this.b = array[offset + 2];
		return this;
	}
	/**
	* Writes the RGB components of this color to the given array. If no array is provided,
	* the method returns a new instance.
	*
	* @param {Array<number>} [array=[]] - The target array holding the color components.
	* @param {number} [offset=0] - Index of the first element in the array.
	* @return {Array<number>} The color components.
	*/
	toArray(array = [], offset = 0) {
		array[offset] = this.r;
		array[offset + 1] = this.g;
		array[offset + 2] = this.b;
		return array;
	}
	/**
	* Sets the components of this color from the given buffer attribute.
	*
	* @param {BufferAttribute} attribute - The buffer attribute holding color data.
	* @param {number} index - The index into the attribute.
	* @return {Color} A reference to this color.
	*/
	fromBufferAttribute(attribute, index) {
		this.r = attribute.getX(index);
		this.g = attribute.getY(index);
		this.b = attribute.getZ(index);
		return this;
	}
	/**
	* This methods defines the serialization result of this class. Returns the color
	* as a hexadecimal value.
	*
	* @return {number} The hexadecimal value.
	*/
	toJSON() {
		return this.getHex();
	}
	*[Symbol.iterator]() {
		yield this.r;
		yield this.g;
		yield this.b;
	}
};
var _color = /*@__PURE__*/ new Color();
/**
* A dictionary with X11 color names.
*
* Note that multiple words such as Dark Orange become the string 'darkorange'.
*
* @static
* @type {Object}
*/
Color.NAMES = _colorKeywords;
/**
* Converts an array to a specific type.
*
* @param {TypedArray|Array} array - The array to convert.
* @param {TypedArray.constructor} type - The constructor of a typed array that defines the new type.
* @return {TypedArray} The converted array.
*/
function convertArray(array, type) {
	if (!array || array.constructor === type) return array;
	if (typeof type.BYTES_PER_ELEMENT === "number") return new type(array);
	return Array.prototype.slice.call(array);
}
/**
* Returns `true` if the given keyframe track settings hold Bezier tangent data.
*
* @param {?Object} settings - The settings of a keyframe track.
* @return {boolean} Whether both tangent arrays are defined or not.
*/
function hasTangents(settings) {
	return settings !== void 0 && settings.inTangents !== void 0 && settings.outTangents !== void 0;
}
/**
* Abstract base class of interpolants over parametric samples.
*
* The parameter domain is one dimensional, typically the time or a path
* along a curve defined by the data.
*
* The sample values can have any dimensionality and derived classes may
* apply special interpretations to the data.
*
* This class provides the interval seek in a Template Method, deferring
* the actual interpolation to derived classes.
*
* Time complexity is O(1) for linear access crossing at most two points
* and O(log N) for random access, where N is the number of positions.
*
* References: {@link http://www.oodesign.com/template-method-pattern.html}
*
* @abstract
*/
var Interpolant = class {
	/**
	* Constructs a new interpolant.
	*
	* @param {TypedArray} parameterPositions - The ascending parameter positions of the samples, e.g. keyframe times.
	* @param {TypedArray} sampleValues - The sample values.
	* @param {number} sampleSize - The sample size
	* @param {TypedArray} [resultBuffer] - The result buffer.
	*/
	constructor(parameterPositions, sampleValues, sampleSize, resultBuffer) {
		/**
		* The parameter positions.
		*
		* @type {TypedArray}
		*/
		this.parameterPositions = parameterPositions;
		/**
		* A cache index.
		*
		* @private
		* @type {number}
		* @default 0
		*/
		this._cachedIndex = 0;
		/**
		* The result buffer.
		*
		* @type {TypedArray}
		*/
		this.resultBuffer = resultBuffer !== void 0 ? resultBuffer : new sampleValues.constructor(sampleSize);
		/**
		* The sample values.
		*
		* @type {TypedArray}
		*/
		this.sampleValues = sampleValues;
		/**
		* The value size.
		*
		* @type {number}
		*/
		this.valueSize = sampleSize;
		/**
		* The interpolation settings.
		*
		* @type {?Object}
		* @default null
		*/
		this.settings = null;
		/**
		* The default settings object.
		*
		* @type {Object}
		*/
		this.DefaultSettings_ = {};
	}
	/**
	* Evaluate the interpolant at position `t`.
	*
	* @param {number} t - The parameter position (e.g. time) at which to evaluate.
	* @return {TypedArray} The result buffer.
	*/
	evaluate(t) {
		const pp = this.parameterPositions;
		let i1 = this._cachedIndex, t1 = pp[i1], t0 = pp[i1 - 1];
		validate_interval: {
			seek: {
				let right;
				linear_scan: {
					forward_scan: if (!(t < t1)) {
						for (let giveUpAt = i1 + 2;;) {
							if (t1 === void 0) {
								if (t < t0) break forward_scan;
								i1 = pp.length;
								this._cachedIndex = i1;
								return this.copySampleValue_(i1 - 1);
							}
							if (i1 === giveUpAt) break;
							t0 = t1;
							t1 = pp[++i1];
							if (t < t1) break seek;
						}
						right = pp.length;
						break linear_scan;
					}
					if (!(t >= t0)) {
						const t1global = pp[1];
						if (t < t1global) {
							i1 = 2;
							t0 = t1global;
						}
						for (let giveUpAt = i1 - 2;;) {
							if (t0 === void 0) {
								this._cachedIndex = 0;
								return this.copySampleValue_(0);
							}
							if (i1 === giveUpAt) break;
							t1 = t0;
							t0 = pp[--i1 - 1];
							if (t >= t0) break seek;
						}
						right = i1;
						i1 = 0;
						break linear_scan;
					}
					break validate_interval;
				}
				while (i1 < right) {
					const mid = i1 + right >>> 1;
					if (t < pp[mid]) right = mid;
					else i1 = mid + 1;
				}
				t1 = pp[i1];
				t0 = pp[i1 - 1];
				if (t0 === void 0) {
					this._cachedIndex = 0;
					return this.copySampleValue_(0);
				}
				if (t1 === void 0) {
					i1 = pp.length;
					this._cachedIndex = i1;
					return this.copySampleValue_(i1 - 1);
				}
			}
			this._cachedIndex = i1;
			this.intervalChanged_(i1, t0, t1);
		}
		return this.interpolate_(i1, t0, t, t1);
	}
	/**
	* Returns the interpolation settings.
	*
	* @return {Object} The interpolation settings.
	*/
	getSettings_() {
		return this.settings || this.DefaultSettings_;
	}
	/**
	* Copies a sample value to the result buffer.
	*
	* @param {number} index - An index into the sample value buffer.
	* @return {TypedArray} The result buffer.
	*/
	copySampleValue_(index) {
		const result = this.resultBuffer, values = this.sampleValues, stride = this.valueSize, offset = index * stride;
		for (let i = 0; i !== stride; ++i) result[i] = values[offset + i];
		return result;
	}
	/**
	* Interpolates between the samples at `i1 - 1` and `i1` and writes the result
	* to the result buffer.
	*
	* @abstract
	* @param {number} i1 - An index into the sample value buffer.
	* @param {number} t0 - The previous parameter position.
	* @param {number} t - The current parameter position.
	* @param {number} t1 - The next parameter position.
	* @return {TypedArray} The result buffer.
	*/
	interpolate_() {
		throw new Error("THREE.Interpolant: Call to abstract method.");
	}
	/**
	* Optional method that is executed when the interval has changed.
	*
	* @param {number} i1 - An index into the sample value buffer.
	* @param {number} t0 - The previous parameter position.
	* @param {number} t1 - The next parameter position.
	*/
	intervalChanged_() {}
};
/**
* Fast and simple cubic spline interpolant.
*
* It was derived from a Hermitian construction setting the first derivative
* at each sample position to the linear slope between neighboring positions
* over their parameter interval.
*
* @augments Interpolant
*/
var CubicInterpolant = class extends Interpolant {
	/**
	* Constructs a new cubic interpolant.
	*
	* @param {TypedArray} parameterPositions - The ascending parameter positions of the samples, e.g. keyframe times.
	* @param {TypedArray} sampleValues - The sample values.
	* @param {number} sampleSize - The sample size
	* @param {TypedArray} [resultBuffer] - The result buffer.
	*/
	constructor(parameterPositions, sampleValues, sampleSize, resultBuffer) {
		super(parameterPositions, sampleValues, sampleSize, resultBuffer);
		this._weightPrev = -0;
		this._offsetPrev = -0;
		this._weightNext = -0;
		this._offsetNext = -0;
		this.DefaultSettings_ = {
			endingStart: ZeroCurvatureEnding,
			endingEnd: ZeroCurvatureEnding
		};
	}
	intervalChanged_(i1, t0, t1) {
		const pp = this.parameterPositions;
		let iPrev = i1 - 2, iNext = i1 + 1, tPrev = pp[iPrev], tNext = pp[iNext];
		if (tPrev === void 0) switch (this.getSettings_().endingStart) {
			case ZeroSlopeEnding:
				iPrev = i1;
				tPrev = 2 * t0 - t1;
				break;
			case WrapAroundEnding:
				iPrev = pp.length - 2;
				tPrev = t0 + pp[iPrev] - pp[iPrev + 1];
				break;
			default:
				iPrev = i1;
				tPrev = t1;
		}
		if (tNext === void 0) switch (this.getSettings_().endingEnd) {
			case ZeroSlopeEnding:
				iNext = i1;
				tNext = 2 * t1 - t0;
				break;
			case WrapAroundEnding:
				iNext = 1;
				tNext = t1 + pp[1] - pp[0];
				break;
			default:
				iNext = i1 - 1;
				tNext = t0;
		}
		const halfDt = (t1 - t0) * .5, stride = this.valueSize;
		this._weightPrev = halfDt / (t0 - tPrev);
		this._weightNext = halfDt / (tNext - t1);
		this._offsetPrev = iPrev * stride;
		this._offsetNext = iNext * stride;
	}
	interpolate_(i1, t0, t, t1) {
		const result = this.resultBuffer, values = this.sampleValues, stride = this.valueSize, o1 = i1 * stride, o0 = o1 - stride, oP = this._offsetPrev, oN = this._offsetNext, wP = this._weightPrev, wN = this._weightNext, p = (t - t0) / (t1 - t0), pp = p * p, ppp = pp * p;
		const sP = -wP * ppp + 2 * wP * pp - wP * p;
		const s0 = (1 + wP) * ppp + (-1.5 - 2 * wP) * pp + (-.5 + wP) * p + 1;
		const s1 = (-1 - wN) * ppp + (1.5 + wN) * pp + .5 * p;
		const sN = wN * ppp - wN * pp;
		for (let i = 0; i !== stride; ++i) result[i] = sP * values[oP + i] + s0 * values[o0 + i] + s1 * values[o1 + i] + sN * values[oN + i];
		return result;
	}
};
/**
* A basic linear interpolant.
*
* @augments Interpolant
*/
var LinearInterpolant = class extends Interpolant {
	/**
	* Constructs a new linear interpolant.
	*
	* @param {TypedArray} parameterPositions - The ascending parameter positions of the samples, e.g. keyframe times.
	* @param {TypedArray} sampleValues - The sample values.
	* @param {number} sampleSize - The sample size
	* @param {TypedArray} [resultBuffer] - The result buffer.
	*/
	constructor(parameterPositions, sampleValues, sampleSize, resultBuffer) {
		super(parameterPositions, sampleValues, sampleSize, resultBuffer);
	}
	interpolate_(i1, t0, t, t1) {
		const result = this.resultBuffer, values = this.sampleValues, stride = this.valueSize, offset1 = i1 * stride, offset0 = offset1 - stride, weight1 = (t - t0) / (t1 - t0), weight0 = 1 - weight1;
		for (let i = 0; i !== stride; ++i) result[i] = values[offset0 + i] * weight0 + values[offset1 + i] * weight1;
		return result;
	}
};
/**
* Interpolant that evaluates to the sample value at the position preceding
* the parameter.
*
* @augments Interpolant
*/
var DiscreteInterpolant = class extends Interpolant {
	/**
	* Constructs a new discrete interpolant.
	*
	* @param {TypedArray} parameterPositions - The ascending parameter positions of the samples, e.g. keyframe times.
	* @param {TypedArray} sampleValues - The sample values.
	* @param {number} sampleSize - The sample size
	* @param {TypedArray} [resultBuffer] - The result buffer.
	*/
	constructor(parameterPositions, sampleValues, sampleSize, resultBuffer) {
		super(parameterPositions, sampleValues, sampleSize, resultBuffer);
	}
	interpolate_(i1) {
		return this.copySampleValue_(i1 - 1);
	}
};
/**
* A Bezier interpolant using cubic Bezier curves with 2D control points.
*
* This interpolant supports the COLLADA/Maya style of Bezier animation where
* each keyframe has explicit in/out tangent control points specified as
* 2D coordinates (time, value).
*
* Tangent data is read from `inTangents` and `outTangents` on the interpolant
* (populated by `KeyframeTrack.InterpolantFactoryMethodBezier`).
*
* For a track with N keyframes and stride S:
* - Each tangent array has N * S * 2 values
* - Layout: [k0_c0_time, k0_c0_value, k0_c1_time, k0_c1_value, ..., k0_cS_time, k0_cS_value,
*            k1_c0_time, k1_c0_value, ...]
*
* @augments Interpolant
*/
var BezierInterpolant = class extends Interpolant {
	interpolate_(i1, t0, t, t1) {
		const result = this.resultBuffer;
		const values = this.sampleValues;
		const stride = this.valueSize;
		const offset1 = i1 * stride;
		const offset0 = offset1 - stride;
		const inTangents = this.inTangents;
		const outTangents = this.outTangents;
		if (!inTangents || !outTangents) {
			const weight1 = (t - t0) / (t1 - t0);
			const weight0 = 1 - weight1;
			for (let i = 0; i !== stride; ++i) result[i] = values[offset0 + i] * weight0 + values[offset1 + i] * weight1;
			return result;
		}
		const tangentStride = stride * 2;
		const i0 = i1 - 1;
		for (let i = 0; i !== stride; ++i) {
			const v0 = values[offset0 + i];
			const v1 = values[offset1 + i];
			const outTangentOffset = i0 * tangentStride + i * 2;
			const c0x = outTangents[outTangentOffset];
			const c0y = outTangents[outTangentOffset + 1];
			const inTangentOffset = i1 * tangentStride + i * 2;
			const c1x = inTangents[inTangentOffset];
			const c1y = inTangents[inTangentOffset + 1];
			const s = solveBezierParameter(t, t0, c0x, c1x, t1);
			result[i] = cubicBezier(s, v0, c0y, c1y, v1);
		}
		return result;
	}
};
function cubicBezier(s, p0, p1, p2, p3) {
	const k = 1 - s;
	return k * k * k * p0 + 3 * k * k * s * p1 + 3 * k * s * s * p2 + s * s * s * p3;
}
function cubicBezierSlope(s, p0, p1, p2, p3) {
	const k = 1 - s;
	return 3 * k * k * (p1 - p0) + 6 * k * s * (p2 - p1) + 3 * s * s * (p3 - p2);
}
function solveBezierParameter(x, x0, x1, x2, x3) {
	let s = (x - x0) / (x3 - x0);
	for (let i = 0; i < 8; i++) {
		const error = cubicBezier(s, x0, x1, x2, x3) - x;
		if (Math.abs(error) < 1e-10) break;
		const slope = cubicBezierSlope(s, x0, x1, x2, x3);
		if (Math.abs(slope) < 1e-10) break;
		s = Math.max(0, Math.min(1, s - error / slope));
	}
	return s;
}
/**
* Represents a timed sequence of keyframes, which are composed of lists of
* times and related values, and which are used to animate a specific property
* of an object.
*/
var KeyframeTrack = class {
	/**
	* Constructs a new keyframe track.
	*
	* @param {string} name - The keyframe track's name.
	* @param {Array<number>} times - A list of keyframe times.
	* @param {Array<number|string|boolean>} values - A list of keyframe values.
	* @param {(InterpolateLinear|InterpolateDiscrete|InterpolateSmooth|InterpolateBezier)} [interpolation] - The interpolation type.
	*/
	constructor(name, times, values, interpolation) {
		if (name === void 0) throw new Error("THREE.KeyframeTrack: track name is undefined");
		if (times === void 0 || times.length === 0) throw new Error("THREE.KeyframeTrack: no keyframes in track named " + name);
		/**
		* The track's name can refer to morph targets or bones or
		* possibly other values within an animated object. See {@link PropertyBinding#parseTrackName}
		* for the forms of strings that can be parsed for property binding.
		*
		* @type {string}
		*/
		this.name = name;
		/**
		* The keyframe times.
		*
		* @type {Float32Array}
		*/
		this.times = convertArray(times, this.TimeBufferType);
		/**
		* The keyframe values.
		*
		* @type {Float32Array}
		*/
		this.values = convertArray(values, this.ValueBufferType);
		this.setInterpolation(interpolation || this.DefaultInterpolation);
	}
	/**
	* Converts the keyframe track to JSON.
	*
	* @static
	* @param {KeyframeTrack} track - The keyframe track to serialize.
	* @return {Object} The serialized keyframe track as JSON.
	*/
	static toJSON(track) {
		const trackType = track.constructor;
		let json;
		if (trackType.toJSON !== this.toJSON) json = trackType.toJSON(track);
		else {
			json = {
				"name": track.name,
				"times": convertArray(track.times, Array),
				"values": convertArray(track.values, Array)
			};
			const interpolation = track.getInterpolation();
			if (interpolation !== track.DefaultInterpolation) json.interpolation = interpolation;
			if (hasTangents(track.settings)) json.settings = {
				inTangents: convertArray(track.settings.inTangents, Array),
				outTangents: convertArray(track.settings.outTangents, Array)
			};
		}
		json.type = track.ValueTypeName;
		return json;
	}
	/**
	* Factory method for creating a new discrete interpolant.
	*
	* @static
	* @param {TypedArray} [result] - The result buffer.
	* @return {DiscreteInterpolant} The new interpolant.
	*/
	InterpolantFactoryMethodDiscrete(result) {
		return new DiscreteInterpolant(this.times, this.values, this.getValueSize(), result);
	}
	/**
	* Factory method for creating a new linear interpolant.
	*
	* @static
	* @param {TypedArray} [result] - The result buffer.
	* @return {LinearInterpolant} The new interpolant.
	*/
	InterpolantFactoryMethodLinear(result) {
		return new LinearInterpolant(this.times, this.values, this.getValueSize(), result);
	}
	/**
	* Factory method for creating a new smooth interpolant.
	*
	* @static
	* @param {TypedArray} [result] - The result buffer.
	* @return {CubicInterpolant} The new interpolant.
	*/
	InterpolantFactoryMethodSmooth(result) {
		return new CubicInterpolant(this.times, this.values, this.getValueSize(), result);
	}
	/**
	* Factory method for creating a new Bezier interpolant.
	*
	* The Bezier interpolant requires tangent data to be set via the `settings` property
	* on the track before creating the interpolant. The settings should contain:
	* - `inTangents`: Float32Array with [time, value] pairs per keyframe per component
	* - `outTangents`: Float32Array with [time, value] pairs per keyframe per component
	*
	* @static
	* @param {TypedArray} [result] - The result buffer.
	* @return {BezierInterpolant} The new interpolant.
	*/
	InterpolantFactoryMethodBezier(result) {
		const interpolant = new BezierInterpolant(this.times, this.values, this.getValueSize(), result);
		if (this.settings) {
			interpolant.inTangents = this.settings.inTangents;
			interpolant.outTangents = this.settings.outTangents;
		}
		return interpolant;
	}
	/**
	* Defines the interpolation factor method for this keyframe track.
	*
	* @param {(InterpolateLinear|InterpolateDiscrete|InterpolateSmooth|InterpolateBezier)} interpolation - The interpolation type.
	* @return {KeyframeTrack} A reference to this keyframe track.
	*/
	setInterpolation(interpolation) {
		let factoryMethod;
		switch (interpolation) {
			case InterpolateDiscrete:
				factoryMethod = this.InterpolantFactoryMethodDiscrete;
				break;
			case InterpolateLinear:
				factoryMethod = this.InterpolantFactoryMethodLinear;
				break;
			case InterpolateSmooth:
				factoryMethod = this.InterpolantFactoryMethodSmooth;
				break;
			case InterpolateBezier: factoryMethod = this.InterpolantFactoryMethodBezier;
		}
		if (factoryMethod === void 0) {
			const message = "unsupported interpolation for " + this.ValueTypeName + " keyframe track named " + this.name;
			if (this.createInterpolant === void 0) {
				if (interpolation !== this.DefaultInterpolation) this.setInterpolation(this.DefaultInterpolation);
				else throw new Error(message);
			}
			warn("KeyframeTrack:", message);
			return this;
		}
		this.createInterpolant = factoryMethod;
		return this;
	}
	/**
	* Returns the current interpolation type.
	*
	* @return {(InterpolateLinear|InterpolateDiscrete|InterpolateSmooth|InterpolateBezier)} The interpolation type.
	*/
	getInterpolation() {
		switch (this.createInterpolant) {
			case this.InterpolantFactoryMethodDiscrete: return InterpolateDiscrete;
			case this.InterpolantFactoryMethodLinear: return InterpolateLinear;
			case this.InterpolantFactoryMethodSmooth: return InterpolateSmooth;
			case this.InterpolantFactoryMethodBezier: return InterpolateBezier;
		}
	}
	/**
	* Returns the value size.
	*
	* @return {number} The value size.
	*/
	getValueSize() {
		return this.values.length / this.times.length;
	}
	/**
	* Moves all keyframes either forward or backward in time.
	*
	* @param {number} timeOffset - The offset to move the time values.
	* @return {KeyframeTrack} A reference to this keyframe track.
	*/
	shift(timeOffset) {
		if (timeOffset !== 0) {
			const times = this.times;
			for (let i = 0, n = times.length; i !== n; ++i) times[i] += timeOffset;
			if (hasTangents(this.settings)) {
				shiftTangentTimes(this.settings.inTangents, timeOffset);
				shiftTangentTimes(this.settings.outTangents, timeOffset);
			}
		}
		return this;
	}
	/**
	* Scale all keyframe times by a factor (useful for frame - seconds conversions).
	*
	* @param {number} timeScale - The time scale.
	* @return {KeyframeTrack} A reference to this keyframe track.
	*/
	scale(timeScale) {
		if (timeScale !== 1) {
			const times = this.times;
			for (let i = 0, n = times.length; i !== n; ++i) times[i] *= timeScale;
			if (hasTangents(this.settings)) {
				scaleTangentTimes(this.settings.inTangents, timeScale);
				scaleTangentTimes(this.settings.outTangents, timeScale);
			}
		}
		return this;
	}
	/**
	* Removes keyframes before and after animation without changing any values within the defined time range.
	*
	* Note: The method does not shift around keys to the start of the track time, because for interpolated
	* keys this will change their values
	*
	* @param {number} startTime - The start time.
	* @param {number} endTime - The end time.
	* @return {KeyframeTrack} A reference to this keyframe track.
	*/
	trim(startTime, endTime) {
		const times = this.times, nKeys = times.length;
		let from = 0, to = nKeys - 1;
		while (from !== nKeys && times[from] < startTime) ++from;
		while (to !== -1 && times[to] > endTime) --to;
		++to;
		if (from !== 0 || to !== nKeys) {
			if (from >= to) {
				to = Math.max(to, 1);
				from = to - 1;
			}
			const stride = this.getValueSize();
			this.times = times.slice(from, to);
			this.values = this.values.slice(from * stride, to * stride);
		}
		return this;
	}
	/**
	* Performs minimal validation on the keyframe track. Returns `true` if the values
	* are valid.
	*
	* @return {boolean} Whether the keyframes are valid or not.
	*/
	validate() {
		let valid = true;
		const valueSize = this.getValueSize();
		if (valueSize - Math.floor(valueSize) !== 0) {
			error("KeyframeTrack: Invalid value size in track.", this);
			valid = false;
		}
		const times = this.times, values = this.values, nKeys = times.length;
		if (nKeys === 0) {
			error("KeyframeTrack: Track is empty.", this);
			valid = false;
		}
		let prevTime = null;
		for (let i = 0; i !== nKeys; i++) {
			const currTime = times[i];
			if (typeof currTime === "number" && isNaN(currTime)) {
				error("KeyframeTrack: Time is not a valid number.", this, i, currTime);
				valid = false;
				break;
			}
			if (prevTime !== null && prevTime > currTime) {
				error("KeyframeTrack: Out of order keys.", this, i, currTime, prevTime);
				valid = false;
				break;
			}
			prevTime = currTime;
		}
		if (values !== void 0) {
			if (isTypedArray(values)) for (let i = 0, n = values.length; i !== n; ++i) {
				const value = values[i];
				if (isNaN(value)) {
					error("KeyframeTrack: Value is not a valid number.", this, i, value);
					valid = false;
					break;
				}
			}
		}
		return valid;
	}
	/**
	* Optimizes this keyframe track by removing equivalent sequential keys (which are
	* common in morph target sequences).
	*
	* @return {KeyframeTrack} A reference to this keyframe track.
	*/
	optimize() {
		const times = this.times.slice(), values = this.values.slice(), stride = this.getValueSize(), smoothInterpolation = this.getInterpolation() === InterpolateSmooth, lastIndex = times.length - 1;
		let writeIndex = 1;
		for (let i = 1; i < lastIndex; ++i) {
			let keep = false;
			const time = times[i];
			if (time !== times[i + 1] && (i !== 1 || time !== times[0])) {
				if (!smoothInterpolation) {
					const offset = i * stride, offsetP = offset - stride, offsetN = offset + stride;
					for (let j = 0; j !== stride; ++j) {
						const value = values[offset + j];
						if (value !== values[offsetP + j] || value !== values[offsetN + j]) {
							keep = true;
							break;
						}
					}
				} else keep = true;
			}
			if (keep) {
				if (i !== writeIndex) {
					times[writeIndex] = times[i];
					const readOffset = i * stride, writeOffset = writeIndex * stride;
					for (let j = 0; j !== stride; ++j) values[writeOffset + j] = values[readOffset + j];
				}
				++writeIndex;
			}
		}
		if (lastIndex > 0) {
			times[writeIndex] = times[lastIndex];
			for (let readOffset = lastIndex * stride, writeOffset = writeIndex * stride, j = 0; j !== stride; ++j) values[writeOffset + j] = values[readOffset + j];
			++writeIndex;
		}
		if (writeIndex !== times.length) {
			this.times = times.slice(0, writeIndex);
			this.values = values.slice(0, writeIndex * stride);
		} else {
			this.times = times;
			this.values = values;
		}
		return this;
	}
	/**
	* Returns a new keyframe track with copied values from this instance.
	*
	* @return {KeyframeTrack} A clone of this instance.
	*/
	clone() {
		const times = this.times.slice();
		const values = this.values.slice();
		const track = new this.constructor(this.name, times, values);
		track.createInterpolant = this.createInterpolant;
		if (hasTangents(this.settings)) track.settings = {
			inTangents: this.settings.inTangents.slice(),
			outTangents: this.settings.outTangents.slice()
		};
		return track;
	}
};
function shiftTangentTimes(tangents, timeOffset) {
	for (let i = 0, n = tangents.length; i !== n; i += 2) tangents[i] += timeOffset;
}
function scaleTangentTimes(tangents, timeScale) {
	for (let i = 0, n = tangents.length; i !== n; i += 2) tangents[i] *= timeScale;
}
/**
* The value type name.
*
* @type {string}
* @default ''
*/
KeyframeTrack.prototype.ValueTypeName = "";
/**
* The time buffer type of this keyframe track.
*
* @type {(TypedArray.constructor|Array.constructor)}
* @default Float32Array
*/
KeyframeTrack.prototype.TimeBufferType = Float32Array;
/**
* The value buffer type of this keyframe track.
*
* @type {(TypedArray.constructor|Array.constructor)}
* @default Float32Array
*/
KeyframeTrack.prototype.ValueBufferType = Float32Array;
/**
* The default interpolation type of this keyframe track.
*
* @type {(InterpolateLinear|InterpolateDiscrete|InterpolateSmooth|InterpolateBezier)}
* @default InterpolateLinear
*/
KeyframeTrack.prototype.DefaultInterpolation = InterpolateLinear;
/**
* A track for boolean keyframe values.
*
* @augments KeyframeTrack
*/
var BooleanKeyframeTrack = class extends KeyframeTrack {
	/**
	* Constructs a new boolean keyframe track.
	*
	* This keyframe track type has no `interpolation` parameter because the
	* interpolation is always discrete.
	*
	* @param {string} name - The keyframe track's name.
	* @param {Array<number>} times - A list of keyframe times.
	* @param {Array<boolean>} values - A list of keyframe values.
	*/
	constructor(name, times, values) {
		super(name, times, values);
	}
};
/**
* The value type name.
*
* @type {string}
* @default 'bool'
*/
BooleanKeyframeTrack.prototype.ValueTypeName = "bool";
/**
* The value buffer type of this keyframe track.
*
* @type {(TypedArray.constructor|Array.constructor)}
* @default Array
*/
BooleanKeyframeTrack.prototype.ValueBufferType = Array;
/**
* The default interpolation type of this keyframe track.
*
* @type {(InterpolateLinear|InterpolateDiscrete|InterpolateSmooth)}
* @default InterpolateDiscrete
*/
BooleanKeyframeTrack.prototype.DefaultInterpolation = InterpolateDiscrete;
BooleanKeyframeTrack.prototype.InterpolantFactoryMethodLinear = void 0;
BooleanKeyframeTrack.prototype.InterpolantFactoryMethodSmooth = void 0;
/**
* A track for color keyframe values.
*
* @augments KeyframeTrack
*/
var ColorKeyframeTrack = class extends KeyframeTrack {
	/**
	* Constructs a new color keyframe track.
	*
	* @param {string} name - The keyframe track's name.
	* @param {Array<number>} times - A list of keyframe times.
	* @param {Array<number>} values - A list of keyframe values.
	* @param {(InterpolateLinear|InterpolateDiscrete|InterpolateSmooth|InterpolateBezier)} [interpolation] - The interpolation type.
	*/
	constructor(name, times, values, interpolation) {
		super(name, times, values, interpolation);
	}
};
/**
* The value type name.
*
* @type {string}
* @default 'color'
*/
ColorKeyframeTrack.prototype.ValueTypeName = "color";
/**
* A track for numeric keyframe values.
*
* @augments KeyframeTrack
*/
var NumberKeyframeTrack = class extends KeyframeTrack {
	/**
	* Constructs a new number keyframe track.
	*
	* @param {string} name - The keyframe track's name.
	* @param {Array<number>} times - A list of keyframe times.
	* @param {Array<number>} values - A list of keyframe values.
	* @param {(InterpolateLinear|InterpolateDiscrete|InterpolateSmooth|InterpolateBezier)} [interpolation] - The interpolation type.
	*/
	constructor(name, times, values, interpolation) {
		super(name, times, values, interpolation);
	}
};
/**
* The value type name.
*
* @type {string}
* @default 'number'
*/
NumberKeyframeTrack.prototype.ValueTypeName = "number";
/**
* Spherical linear unit quaternion interpolant.
*
* @augments Interpolant
*/
var QuaternionLinearInterpolant = class extends Interpolant {
	/**
	* Constructs a new SLERP interpolant.
	*
	* @param {TypedArray} parameterPositions - The ascending parameter positions of the samples, e.g. keyframe times.
	* @param {TypedArray} sampleValues - The sample values.
	* @param {number} sampleSize - The sample size
	* @param {TypedArray} [resultBuffer] - The result buffer.
	*/
	constructor(parameterPositions, sampleValues, sampleSize, resultBuffer) {
		super(parameterPositions, sampleValues, sampleSize, resultBuffer);
	}
	interpolate_(i1, t0, t, t1) {
		const result = this.resultBuffer, values = this.sampleValues, stride = this.valueSize, alpha = (t - t0) / (t1 - t0);
		let offset = i1 * stride;
		for (let end = offset + stride; offset !== end; offset += 4) Quaternion.slerpFlat(result, 0, values, offset - stride, values, offset, alpha);
		return result;
	}
};
/**
* A track for Quaternion keyframe values.
*
* @augments KeyframeTrack
*/
var QuaternionKeyframeTrack = class extends KeyframeTrack {
	/**
	* Constructs a new Quaternion keyframe track.
	*
	* @param {string} name - The keyframe track's name.
	* @param {Array<number>} times - A list of keyframe times.
	* @param {Array<number>} values - A list of keyframe values.
	* @param {(InterpolateLinear|InterpolateDiscrete)} [interpolation] - The interpolation type. `InterpolateSmooth` is not supported for quaternions.
	*/
	constructor(name, times, values, interpolation) {
		super(name, times, values, interpolation);
	}
	/**
	* Overwritten so the method returns Quaternion based interpolant.
	*
	* @static
	* @param {TypedArray} [result] - The result buffer.
	* @return {QuaternionLinearInterpolant} The new interpolant.
	*/
	InterpolantFactoryMethodLinear(result) {
		return new QuaternionLinearInterpolant(this.times, this.values, this.getValueSize(), result);
	}
};
/**
* The value type name.
*
* @type {string}
* @default 'quaternion'
*/
QuaternionKeyframeTrack.prototype.ValueTypeName = "quaternion";
QuaternionKeyframeTrack.prototype.InterpolantFactoryMethodSmooth = void 0;
/**
* A track for string keyframe values.
*
* @augments KeyframeTrack
*/
var StringKeyframeTrack = class extends KeyframeTrack {
	/**
	* Constructs a new string keyframe track.
	*
	* This keyframe track type has no `interpolation` parameter because the
	* interpolation is always discrete.
	*
	* @param {string} name - The keyframe track's name.
	* @param {Array<number>} times - A list of keyframe times.
	* @param {Array<string>} values - A list of keyframe values.
	*/
	constructor(name, times, values) {
		super(name, times, values);
	}
};
/**
* The value type name.
*
* @type {string}
* @default 'string'
*/
StringKeyframeTrack.prototype.ValueTypeName = "string";
/**
* The value buffer type of this keyframe track.
*
* @type {(TypedArray.constructor|Array.constructor)}
* @default Array
*/
StringKeyframeTrack.prototype.ValueBufferType = Array;
/**
* The default interpolation type of this keyframe track.
*
* @type {(InterpolateLinear|InterpolateDiscrete|InterpolateSmooth)}
* @default InterpolateDiscrete
*/
StringKeyframeTrack.prototype.DefaultInterpolation = InterpolateDiscrete;
StringKeyframeTrack.prototype.InterpolantFactoryMethodLinear = void 0;
StringKeyframeTrack.prototype.InterpolantFactoryMethodSmooth = void 0;
/**
* A track for vector keyframe values.
*
* @augments KeyframeTrack
*/
var VectorKeyframeTrack = class extends KeyframeTrack {
	/**
	* Constructs a new vector keyframe track.
	*
	* @param {string} name - The keyframe track's name.
	* @param {Array<number>} times - A list of keyframe times.
	* @param {Array<number>} values - A list of keyframe values.
	* @param {(InterpolateLinear|InterpolateDiscrete|InterpolateSmooth|InterpolateBezier)} [interpolation] - The interpolation type.
	*/
	constructor(name, times, values, interpolation) {
		super(name, times, values, interpolation);
	}
};
/**
* The value type name.
*
* @type {string}
* @default 'vector'
*/
VectorKeyframeTrack.prototype.ValueTypeName = "vector";
/**
* Handles and keeps track of loaded and pending data. A default global
* instance of this class is created and used by loaders if not supplied
* manually.
*
* In general that should be sufficient, however there are times when it can
* be useful to have separate loaders - for example if you want to show
* separate loading bars for objects and textures.
*
* ```js
* const manager = new THREE.LoadingManager();
* manager.onLoad = () => console.log( 'Loading complete!' );
*
* const loader1 = new OBJLoader( manager );
* const loader2 = new ColladaLoader( manager );
* ```
*/
var LoadingManager = class {
	/**
	* Constructs a new loading manager.
	*
	* @param {Function} [onLoad] - Executes when all items have been loaded.
	* @param {Function} [onProgress] - Executes when single items have been loaded. Receives `( url, itemsLoaded, itemsTotal )`.
	* @param {Function} [onError] - Executes when an error occurs. Receives the `url` of the item that failed.
	*/
	constructor(onLoad, onProgress, onError) {
		const scope = this;
		let isLoading = false;
		let itemsLoaded = 0;
		let itemsTotal = 0;
		let urlModifier = void 0;
		const handlers = [];
		/**
		* Executes when the first item of a new loading batch starts loading.
		* Receives `( url, itemsLoaded, itemsTotal )`.
		*
		* @type {Function|undefined}
		* @default undefined
		*/
		this.onStart = void 0;
		/**
		* Executes when all items have been loaded.
		*
		* @type {Function|undefined}
		* @default undefined
		*/
		this.onLoad = onLoad;
		/**
		* Executes when single items have been loaded.
		* Receives `( url, itemsLoaded, itemsTotal )`.
		*
		* @type {Function|undefined}
		* @default undefined
		*/
		this.onProgress = onProgress;
		/**
		* Executes when an error occurs. Receives the `url` of the item that failed.
		*
		* @type {Function|undefined}
		* @default undefined
		*/
		this.onError = onError;
		/**
		* Used for aborting ongoing requests in loaders using this manager.
		*
		* @private
		* @type {AbortController | null}
		*/
		this._abortController = null;
		/**
		* This should be called by any loader using the manager when the loader
		* starts loading an item.
		*
		* @param {string} url - The URL to load.
		*/
		this.itemStart = function(url) {
			itemsTotal++;
			if (isLoading === false) {
				if (scope.onStart !== void 0) scope.onStart(url, itemsLoaded, itemsTotal);
			}
			isLoading = true;
		};
		/**
		* This should be called by any loader using the manager when the loader
		* ended loading an item.
		*
		* @param {string} url - The URL of the loaded item.
		*/
		this.itemEnd = function(url) {
			itemsLoaded++;
			if (scope.onProgress !== void 0) scope.onProgress(url, itemsLoaded, itemsTotal);
			if (itemsLoaded === itemsTotal) {
				isLoading = false;
				if (scope.onLoad !== void 0) scope.onLoad();
			}
		};
		/**
		* This should be called by any loader using the manager when the loader
		* encounters an error when loading an item.
		*
		* @param {string} url - The URL of the item that produces an error.
		*/
		this.itemError = function(url) {
			if (scope.onError !== void 0) scope.onError(url);
		};
		/**
		* Given a URL, uses the URL modifier callback (if any) and returns a
		* resolved URL. If no URL modifier is set, returns the original URL.
		*
		* @param {string} url - The URL to load.
		* @return {string} The resolved URL.
		*/
		this.resolveURL = function(url) {
			url = url.normalize("NFC");
			if (urlModifier) return urlModifier(url);
			return url;
		};
		/**
		* If provided, the callback will be passed each resource URL before a
		* request is sent. The callback may return the original URL, or a new URL to
		* override loading behavior. This behavior can be used to load assets from
		* .ZIP files, drag-and-drop APIs, and Data URIs.
		*
		* ```js
		* const blobs = {'fish.gltf': blob1, 'diffuse.png': blob2, 'normal.png': blob3};
		*
		* const manager = new THREE.LoadingManager();
		*
		* // Initialize loading manager with URL callback.
		* const objectURLs = [];
		* manager.setURLModifier( ( url ) => {
		*
		* 	// resources of the glTF asset are requested relative to it, e.g. './diffuse.png'
		* 	const blob = blobs[ url.replace( /^\.\//, '' ) ];
		* 	if ( blob === undefined ) return url;
		*
		* 	url = URL.createObjectURL( blob );
		* 	objectURLs.push( url );
		* 	return url;
		*
		* } );
		*
		* // Load as usual, then revoke the blob URLs.
		* const loader = new GLTFLoader( manager );
		* loader.load( 'fish.gltf', (gltf) => {
		*
		* 	scene.add( gltf.scene );
		* 	objectURLs.forEach( ( url ) => URL.revokeObjectURL( url ) );
		*
		* } );
		* ```
		*
		* @param {function(string):string} transform - URL modifier callback. Called with an URL and must return a resolved URL.
		* @return {LoadingManager} A reference to this loading manager.
		*/
		this.setURLModifier = function(transform) {
			urlModifier = transform;
			return this;
		};
		/**
		* Registers a loader with the given regular expression. Can be used to
		* define what loader should be used in order to load specific files. A
		* typical use case is to overwrite the default loader for textures.
		*
		* ```js
		* // add handler for TGA textures
		* manager.addHandler( /\.tga$/i, new TGALoader() );
		* ```
		*
		* @param {RegExp} regex - A regular expression.
		* @param {Loader} loader - A loader that should handle matched cases.
		* @return {LoadingManager} A reference to this loading manager.
		*/
		this.addHandler = function(regex, loader) {
			handlers.push(regex, loader);
			return this;
		};
		/**
		* Removes the loader for the given regular expression.
		*
		* @param {RegExp} regex - The same regular expression instance that was passed to {@link LoadingManager#addHandler}.
		* @return {LoadingManager} A reference to this loading manager.
		*/
		this.removeHandler = function(regex) {
			const index = handlers.indexOf(regex);
			if (index !== -1) handlers.splice(index, 2);
			return this;
		};
		/**
		* Can be used to retrieve the registered loader for the given file path.
		*
		* @param {string} file - The file path.
		* @return {?Loader} The registered loader. Returns `null` if no loader was found.
		*/
		this.getHandler = function(file) {
			for (let i = 0, l = handlers.length; i < l; i += 2) {
				const regex = handlers[i];
				const loader = handlers[i + 1];
				if (regex.global) regex.lastIndex = 0;
				if (regex.test(file)) return loader;
			}
			return null;
		};
		/**
		* Can be used to abort ongoing loading requests in loaders using this manager.
		* The abort only works for loaders that observe {@link LoadingManager#abortController}
		* (e.g. {@link FileLoader} and {@link ImageBitmapLoader}) and if `AbortSignal.any()`
		* is supported in the browser.
		*
		* @return {LoadingManager} A reference to this loading manager.
		*/
		this.abort = function() {
			this.abortController.abort();
			this._abortController = null;
			return this;
		};
	}
	/**
	* Used for aborting ongoing requests in loaders using this manager.
	*
	* @type {AbortController}
	*/
	get abortController() {
		if (!this._abortController) this._abortController = new AbortController();
		return this._abortController;
	}
};
/**
* The global default loading manager.
*
* @constant
* @type {LoadingManager}
*/
var DefaultLoadingManager = /*@__PURE__*/ new LoadingManager();
/**
* Abstract base class for loaders.
*
* @abstract
*/
var Loader = class {
	/**
	* Constructs a new loader.
	*
	* @param {LoadingManager} [manager] - The loading manager.
	*/
	constructor(manager) {
		/**
		* The loading manager.
		*
		* @type {LoadingManager}
		* @default DefaultLoadingManager
		*/
		this.manager = manager !== void 0 ? manager : DefaultLoadingManager;
		/**
		* The crossOrigin string to implement CORS for loading the url from a
		* different domain that allows CORS.
		*
		* @type {string}
		* @default 'anonymous'
		*/
		this.crossOrigin = "anonymous";
		/**
		* Whether cross-origin `fetch()` requests include credentials.
		*
		* @type {boolean}
		* @default false
		*/
		this.withCredentials = false;
		/**
		* The base path from which the asset will be loaded.
		*
		* @type {string}
		*/
		this.path = "";
		/**
		* The base path from which additional resources like textures will be loaded.
		*
		* @type {string}
		*/
		this.resourcePath = "";
		/**
		* The [request header](https://developer.mozilla.org/en-US/docs/Glossary/Request_header)
		* used in HTTP request.
		*
		* @type {Object<string, any>}
		*/
		this.requestHeader = {};
		/**
		* The request priority hint. Image loaders use `HTMLImageElement.fetchPriority`.
		*
		* @type {('high'|'low'|'auto')}
		* @default 'auto'
		*/
		this.priority = "auto";
		/**
		* The HTTP cache mode passed to `fetch()`. This does not affect {@link Cache}
		* or loaders using `HTMLImageElement`.
		*
		* @type {('default'|'no-store'|'reload'|'no-cache'|'force-cache')}
		* @default 'default'
		*/
		this.cache = "default";
		if (typeof __THREE_DEVTOOLS__ !== "undefined") __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
	}
	/**
	* This method needs to be implemented by all concrete loaders. It holds the
	* logic for loading assets from the backend.
	*
	* @abstract
	* @param {string} url - The path/URL of the file to be loaded.
	* @param {Function} onLoad - Executed when the loading process has been finished.
	* @param {onProgressCallback} [onProgress] - Executed while the loading is in progress.
	* @param {onErrorCallback} [onError] - Executed when errors occur.
	*/
	load() {}
	/**
	* A async version of {@link Loader#load}.
	*
	* @param {string} url - The path/URL of the file to be loaded.
	* @param {onProgressCallback} [onProgress] - Executed while the loading is in progress.
	* @return {Promise} A Promise that resolves when the asset has been loaded.
	*/
	loadAsync(url, onProgress) {
		const scope = this;
		return new Promise(function(resolve, reject) {
			scope.load(url, resolve, onProgress, reject);
		});
	}
	/**
	* This method needs to be implemented by all concrete loaders. It holds the
	* logic for parsing the asset into three.js entities.
	*
	* @abstract
	* @param {any} data - The data to parse.
	*/
	parse() {}
	/**
	* Sets the `crossOrigin` String to implement CORS for loading the URL
	* from a different domain that allows CORS.
	*
	* @param {string} crossOrigin - The `crossOrigin` value.
	* @return {Loader} A reference to this instance.
	*/
	setCrossOrigin(crossOrigin) {
		this.crossOrigin = crossOrigin;
		return this;
	}
	/**
	* Whether `fetch()` requests include credentials such as cookies, authorization
	* headers or TLS client certificates on cross-origin requests, see [Request.credentials](https://developer.mozilla.org/en-US/docs/Web/API/Request/credentials).
	*
	* Note: This setting has no effect if you are loading files locally or from the same domain.
	* Loaders using `HTMLImageElement` (e.g. {@link ImageLoader} or {@link TextureLoader}) ignore it,
	* use {@link Loader#setCrossOrigin} with `'use-credentials'` instead.
	*
	* @param {boolean} value - The `withCredentials` value.
	* @return {Loader} A reference to this instance.
	*/
	setWithCredentials(value) {
		this.withCredentials = value;
		return this;
	}
	/**
	* Sets the base path for the asset.
	*
	* @param {string} path - The base path.
	* @return {Loader} A reference to this instance.
	*/
	setPath(path) {
		this.path = path;
		return this;
	}
	/**
	* Sets the base path for dependent resources like textures.
	*
	* @param {string} resourcePath - The resource path.
	* @return {Loader} A reference to this instance.
	*/
	setResourcePath(resourcePath) {
		this.resourcePath = resourcePath;
		return this;
	}
	/**
	* Sets the given request header.
	*
	* @param {Object} requestHeader - A [request header](https://developer.mozilla.org/en-US/docs/Glossary/Request_header)
	* for configuring the HTTP request.
	* @return {Loader} A reference to this instance.
	*/
	setRequestHeader(requestHeader) {
		this.requestHeader = requestHeader;
		return this;
	}
	/**
	* Sets a browser scheduling hint. Browsers may ignore this hint.
	* Internally created loaders inherit it. Loaders supplied by the application
	* (for example decoder loaders or loading manager handlers) retain their own settings.
	*
	* @param {('high'|'low'|'auto')} value - The request priority hint.
	* @return {Loader} A reference to this instance.
	*/
	setPriority(value) {
		this.priority = value;
		return this;
	}
	/**
	* Sets the HTTP cache mode for fetch requests. `no-cache` revalidates cached
	* responses; `no-store` bypasses the HTTP cache. This does not affect
	* {@link Cache} or image element requests.
	*
	* @param {('default'|'no-store'|'reload'|'no-cache'|'force-cache')} value - The HTTP cache mode.
	* @return {Loader} A reference to this instance.
	*/
	setCache(value) {
		this.cache = value;
		return this;
	}
	/**
	* This method can be implemented in loaders for aborting ongoing requests.
	*
	* @abstract
	* @return {Loader} A reference to this instance.
	*/
	abort() {
		return this;
	}
};
/**
* Callback for onProgress in loaders.
*
* @callback onProgressCallback
* @param {ProgressEvent} event - An instance of `ProgressEvent` that represents the current loading status.
*/
/**
* Callback for onError in loaders.
*
* @callback onErrorCallback
* @param {Error} error - The error which occurred during the loading process.
*/
/**
* The default material name that is used by loaders
* when creating materials for loaded 3D objects.
*
* Note: Not all loaders might honor this setting.
*
* @static
* @type {string}
* @default '__DEFAULT'
*/
Loader.DEFAULT_MATERIAL_NAME = "__DEFAULT";
var _RESERVED_CHARS_RE = "\\[\\]\\.:\\/";
var _reservedRe = /* @__PURE__ */ new RegExp("[\\[\\]\\.:\\/]", "g");
var _wordChar = "[^\\[\\]\\.:\\/]";
var _wordCharOrDot = "[^" + _RESERVED_CHARS_RE.replace("\\.", "") + "]";
var _directoryRe = /*@__PURE__*/ /((?:WC+[\/:])*)/.source.replace("WC", _wordChar);
var _nodeRe = /*@__PURE__*/ /(WCOD+)?/.source.replace("WCOD", _wordCharOrDot);
var _objectRe = /*@__PURE__*/ /(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC", _wordChar);
var _propertyRe = /*@__PURE__*/ /\.(WC+)(?:\[(.+)\])?/.source.replace("WC", _wordChar);
var _trackRe = new RegExp("^" + _directoryRe + _nodeRe + _objectRe + _propertyRe + "$");
var _supportedObjectNames = [
	"material",
	"materials",
	"bones",
	"map"
];
var _unsafeKeys = [
	"__proto__",
	"constructor",
	"prototype"
];
var Composite = class {
	constructor(targetGroup, path, optionalParsedPath) {
		const parsedPath = optionalParsedPath || PropertyBinding.parseTrackName(path);
		this._targetGroup = targetGroup;
		this._bindings = targetGroup.subscribe_(path, parsedPath);
	}
	getValue(array, offset) {
		this.bind();
		const firstValidIndex = this._targetGroup.nCachedObjects_, binding = this._bindings[firstValidIndex];
		if (binding !== void 0) binding.getValue(array, offset);
	}
	setValue(array, offset) {
		const bindings = this._bindings;
		for (let i = this._targetGroup.nCachedObjects_, n = bindings.length; i !== n; ++i) bindings[i].setValue(array, offset);
	}
	bind() {
		const bindings = this._bindings;
		for (let i = this._targetGroup.nCachedObjects_, n = bindings.length; i !== n; ++i) bindings[i].bind();
	}
	unbind() {
		const bindings = this._bindings;
		for (let i = this._targetGroup.nCachedObjects_, n = bindings.length; i !== n; ++i) bindings[i].unbind();
	}
};
/**
* This holds a reference to a real property in the scene graph; used internally.
*/
var PropertyBinding = class PropertyBinding {
	/**
	* Constructs a new property binding.
	*
	* @param {Object} rootNode - The root node.
	* @param {string} path - The path.
	* @param {?Object} [parsedPath] - The parsed path.
	*/
	constructor(rootNode, path, parsedPath) {
		/**
		* The object path to the animated property.
		*
		* @type {string}
		*/
		this.path = path;
		/**
		* An object holding information about the path.
		*
		* @type {Object}
		*/
		this.parsedPath = parsedPath || PropertyBinding.parseTrackName(path);
		/**
		* The object owns the animated property.
		*
		* @type {?Object}
		*/
		this.node = PropertyBinding.findNode(rootNode, this.parsedPath.nodeName);
		/**
		* The root node.
		*
		* @type {Object3D|Skeleton}
		*/
		this.rootNode = rootNode;
		this.getValue = this._getValue_unbound;
		this.setValue = this._setValue_unbound;
	}
	/**
	* Factory method for creating a property binding from the given parameters.
	*
	* @static
	* @param {Object} root - The root node.
	* @param {string} path - The path.
	* @param {?Object} [parsedPath] - The parsed path.
	* @return {PropertyBinding|Composite} The created property binding or composite.
	*/
	static create(root, path, parsedPath) {
		if (!(root && root.isAnimationObjectGroup)) return new PropertyBinding(root, path, parsedPath);
		else return new PropertyBinding.Composite(root, path, parsedPath);
	}
	/**
	* Replaces spaces with underscores and removes unsupported characters from
	* node names, to ensure compatibility with parseTrackName().
	*
	* @param {string} name - Node name to be sanitized.
	* @return {string} The sanitized node name.
	*/
	static sanitizeNodeName(name) {
		return name.replace(/\s/g, "_").replace(_reservedRe, "");
	}
	/**
	* Parses the given track name (an object path to an animated property) and
	* returns an object with information about the path. Matches strings in the following forms:
	*
	* - nodeName.property
	* - nodeName.property[accessor]
	* - nodeName.material.property[accessor]
	* - uuid.property[accessor]
	* - uuid.objectName[objectIndex].propertyName[propertyIndex]
	* - parentName/nodeName.property
	* - parentName/parentName/nodeName.property[index]
	* - .bones[Armature.DEF_cog].position
	* - scene:helium_balloon_model:helium_balloon_model.position
	*
	* @static
	* @param {string} trackName - The track name to parse.
	* @return {Object} The parsed track name as an object.
	*/
	static parseTrackName(trackName) {
		const matches = _trackRe.exec(trackName);
		if (matches === null) throw new Error("THREE.PropertyBinding: Cannot parse trackName: " + trackName);
		const results = {
			nodeName: matches[2],
			objectName: matches[3],
			objectIndex: matches[4],
			propertyName: matches[5],
			propertyIndex: matches[6]
		};
		const lastDot = results.nodeName && results.nodeName.lastIndexOf(".");
		if (lastDot !== void 0 && lastDot !== -1) {
			const objectName = results.nodeName.substring(lastDot + 1);
			if (_supportedObjectNames.indexOf(objectName) !== -1) {
				results.nodeName = results.nodeName.substring(0, lastDot);
				results.objectName = objectName;
			}
		}
		if (results.propertyName === null || results.propertyName.length === 0) throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: " + trackName);
		return results;
	}
	/**
	* Searches for a node in the hierarchy of the given root object by the given
	* node name.
	*
	* @static
	* @param {Object} root - The root object.
	* @param {string|number} nodeName - The name of the node.
	* @return {?Object} The found node. Returns `null` if no object was found.
	*/
	static findNode(root, nodeName) {
		if (nodeName === void 0 || nodeName === "" || nodeName === "." || nodeName === -1 || nodeName === root.name || nodeName === root.uuid) return root;
		if (root.skeleton) {
			const bone = root.skeleton.getBoneByName(nodeName);
			if (bone !== void 0) return bone;
		}
		if (root.children) {
			const searchNodeSubtree = function(children) {
				for (let i = 0; i < children.length; i++) {
					const childNode = children[i];
					if (childNode.name === nodeName || childNode.uuid === nodeName) return childNode;
					const result = searchNodeSubtree(childNode.children);
					if (result) return result;
				}
				return null;
			};
			const subTreeNode = searchNodeSubtree(root.children);
			if (subTreeNode) return subTreeNode;
		}
		return null;
	}
	_getValue_unavailable() {}
	_setValue_unavailable() {}
	_getValue_direct(buffer, offset) {
		buffer[offset] = this.targetObject[this.propertyName];
	}
	_getValue_array(buffer, offset) {
		const source = this.resolvedProperty;
		for (let i = 0, n = source.length; i !== n; ++i) buffer[offset++] = source[i];
	}
	_getValue_arrayElement(buffer, offset) {
		buffer[offset] = this.resolvedProperty[this.propertyIndex];
	}
	_getValue_toArray(buffer, offset) {
		this.resolvedProperty.toArray(buffer, offset);
	}
	_setValue_direct(buffer, offset) {
		this.targetObject[this.propertyName] = buffer[offset];
	}
	_setValue_direct_setNeedsUpdate(buffer, offset) {
		this.targetObject[this.propertyName] = buffer[offset];
		this.targetObject.needsUpdate = true;
	}
	_setValue_direct_setMatrixWorldNeedsUpdate(buffer, offset) {
		this.targetObject[this.propertyName] = buffer[offset];
		this.targetObject.matrixWorldNeedsUpdate = true;
	}
	_setValue_array(buffer, offset) {
		const dest = this.resolvedProperty;
		for (let i = 0, n = dest.length; i !== n; ++i) dest[i] = buffer[offset++];
	}
	_setValue_array_setNeedsUpdate(buffer, offset) {
		const dest = this.resolvedProperty;
		for (let i = 0, n = dest.length; i !== n; ++i) dest[i] = buffer[offset++];
		this.targetObject.needsUpdate = true;
	}
	_setValue_array_setMatrixWorldNeedsUpdate(buffer, offset) {
		const dest = this.resolvedProperty;
		for (let i = 0, n = dest.length; i !== n; ++i) dest[i] = buffer[offset++];
		this.targetObject.matrixWorldNeedsUpdate = true;
	}
	_setValue_arrayElement(buffer, offset) {
		this.resolvedProperty[this.propertyIndex] = buffer[offset];
	}
	_setValue_arrayElement_setNeedsUpdate(buffer, offset) {
		this.resolvedProperty[this.propertyIndex] = buffer[offset];
		this.targetObject.needsUpdate = true;
	}
	_setValue_arrayElement_setMatrixWorldNeedsUpdate(buffer, offset) {
		this.resolvedProperty[this.propertyIndex] = buffer[offset];
		this.targetObject.matrixWorldNeedsUpdate = true;
	}
	_setValue_fromArray(buffer, offset) {
		this.resolvedProperty.fromArray(buffer, offset);
	}
	_setValue_fromArray_setNeedsUpdate(buffer, offset) {
		this.resolvedProperty.fromArray(buffer, offset);
		this.targetObject.needsUpdate = true;
	}
	_setValue_fromArray_setMatrixWorldNeedsUpdate(buffer, offset) {
		this.resolvedProperty.fromArray(buffer, offset);
		this.targetObject.matrixWorldNeedsUpdate = true;
	}
	_getValue_unbound(targetArray, offset) {
		this.bind();
		this.getValue(targetArray, offset);
	}
	_setValue_unbound(sourceArray, offset) {
		this.bind();
		this.setValue(sourceArray, offset);
	}
	/**
	* Creates a getter / setter pair for the property tracked by this binding.
	*/
	bind() {
		let targetObject = this.node;
		const parsedPath = this.parsedPath;
		const objectName = parsedPath.objectName;
		const propertyName = parsedPath.propertyName;
		let propertyIndex = parsedPath.propertyIndex;
		if (!targetObject) {
			targetObject = PropertyBinding.findNode(this.rootNode, parsedPath.nodeName);
			this.node = targetObject;
		}
		this.getValue = this._getValue_unavailable;
		this.setValue = this._setValue_unavailable;
		if (!targetObject) {
			warn("PropertyBinding: No target node found for track: " + this.path + ".");
			return;
		}
		if (_unsafeKeys.includes(objectName) || _unsafeKeys.includes(parsedPath.objectIndex) || _unsafeKeys.includes(propertyName) || _unsafeKeys.includes(propertyIndex)) {
			error("PropertyBinding: Can not bind to unsafe property for track: " + this.path + ".");
			return;
		}
		if (objectName) {
			let objectIndex = parsedPath.objectIndex;
			switch (objectName) {
				case "materials":
					if (!targetObject.material) {
						error("PropertyBinding: Can not bind to material as node does not have a material.", this);
						return;
					}
					if (!targetObject.material.materials) {
						error("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.", this);
						return;
					}
					targetObject = targetObject.material.materials;
					break;
				case "bones":
					if (!targetObject.skeleton) {
						error("PropertyBinding: Can not bind to bones as node does not have a skeleton.", this);
						return;
					}
					targetObject = targetObject.skeleton.bones;
					for (let i = 0; i < targetObject.length; i++) if (targetObject[i].name === objectIndex) {
						objectIndex = i;
						break;
					}
					break;
				case "map":
					if ("map" in targetObject) {
						targetObject = targetObject.map;
						break;
					}
					if (!targetObject.material) {
						error("PropertyBinding: Can not bind to material as node does not have a material.", this);
						return;
					}
					if (!targetObject.material.map) {
						error("PropertyBinding: Can not bind to material.map as node.material does not have a map.", this);
						return;
					}
					targetObject = targetObject.material.map;
					break;
				default:
					if (targetObject[objectName] === void 0) {
						error("PropertyBinding: Can not bind to objectName of node undefined.", this);
						return;
					}
					targetObject = targetObject[objectName];
			}
			if (objectIndex !== void 0) {
				if (targetObject[objectIndex] === void 0) {
					error("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.", this, targetObject);
					return;
				}
				targetObject = targetObject[objectIndex];
			}
		}
		const nodeProperty = targetObject[propertyName];
		if (nodeProperty === void 0) {
			error("PropertyBinding: Trying to update property for track: " + parsedPath.nodeName + "." + propertyName + " but it wasn't found.", targetObject);
			return;
		}
		let versioning = this.Versioning.None;
		this.targetObject = targetObject;
		if (targetObject.isMaterial === true) versioning = this.Versioning.NeedsUpdate;
		else if (targetObject.isObject3D === true) versioning = this.Versioning.MatrixWorldNeedsUpdate;
		let bindingType = this.BindingType.Direct;
		if (propertyIndex !== void 0) {
			if (propertyName === "morphTargetInfluences") {
				if (!targetObject.geometry) {
					error("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.", this);
					return;
				}
				if (!targetObject.geometry.morphAttributes) {
					error("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.", this);
					return;
				}
				if (targetObject.morphTargetDictionary[propertyIndex] !== void 0) propertyIndex = targetObject.morphTargetDictionary[propertyIndex];
			}
			if (nodeProperty[propertyIndex] === void 0) {
				error("PropertyBinding: Trying to update property index for track: " + this.path + " but it wasn't found.", targetObject);
				return;
			}
			bindingType = this.BindingType.ArrayElement;
			this.resolvedProperty = nodeProperty;
			this.propertyIndex = propertyIndex;
		} else if (nodeProperty.fromArray !== void 0 && nodeProperty.toArray !== void 0) {
			bindingType = this.BindingType.HasFromToArray;
			this.resolvedProperty = nodeProperty;
		} else if (Array.isArray(nodeProperty)) {
			bindingType = this.BindingType.EntireArray;
			this.resolvedProperty = nodeProperty;
		} else this.propertyName = propertyName;
		this.getValue = this.GetterByBindingType[bindingType];
		this.setValue = this.SetterByBindingTypeAndVersioning[bindingType][versioning];
	}
	/**
	* Unbinds the property.
	*/
	unbind() {
		this.node = null;
		this.getValue = this._getValue_unbound;
		this.setValue = this._setValue_unbound;
	}
};
PropertyBinding.Composite = Composite;
PropertyBinding.prototype.BindingType = {
	Direct: 0,
	EntireArray: 1,
	ArrayElement: 2,
	HasFromToArray: 3
};
PropertyBinding.prototype.Versioning = {
	None: 0,
	NeedsUpdate: 1,
	MatrixWorldNeedsUpdate: 2
};
PropertyBinding.prototype.GetterByBindingType = [
	PropertyBinding.prototype._getValue_direct,
	PropertyBinding.prototype._getValue_array,
	PropertyBinding.prototype._getValue_arrayElement,
	PropertyBinding.prototype._getValue_toArray
];
PropertyBinding.prototype.SetterByBindingTypeAndVersioning = [
	[
		PropertyBinding.prototype._setValue_direct,
		PropertyBinding.prototype._setValue_direct_setNeedsUpdate,
		PropertyBinding.prototype._setValue_direct_setMatrixWorldNeedsUpdate
	],
	[
		PropertyBinding.prototype._setValue_array,
		PropertyBinding.prototype._setValue_array_setNeedsUpdate,
		PropertyBinding.prototype._setValue_array_setMatrixWorldNeedsUpdate
	],
	[
		PropertyBinding.prototype._setValue_arrayElement,
		PropertyBinding.prototype._setValue_arrayElement_setNeedsUpdate,
		PropertyBinding.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate
	],
	[
		PropertyBinding.prototype._setValue_fromArray,
		PropertyBinding.prototype._setValue_fromArray_setNeedsUpdate,
		PropertyBinding.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate
	]
];
/**
* Represents a 2x2 matrix.
*
* A Note on Row-Major and Column-Major Ordering:
*
* The constructor and {@link Matrix2#set} method take arguments in
* [row-major](https://en.wikipedia.org/wiki/Row-_and_column-major_order#Column-major_order)
* order, while internally they are stored in the {@link Matrix2#elements} array in column-major order.
* This means that calling:
* ```js
* const m = new THREE.Matrix2();
* m.set( 11, 12,
*        21, 22 );
* ```
* will result in the elements array containing:
* ```js
* m.elements = [ 11, 21,
*                12, 22 ];
* ```
* and internally all calculations are performed using column-major ordering.
* However, as the actual ordering makes no difference mathematically and
* most people are used to thinking about matrices in row-major order, the
* three.js documentation shows matrices in row-major order. Just bear in
* mind that if you are reading the source code, you'll have to take the
* transpose of any matrices outlined here to make sense of the calculations.
*/
var Matrix2 = class {
	static {
		/**
		* This flag can be used for type testing.
		*
		* @type {boolean}
		* @readonly
		* @default true
		*/
		this.prototype.isMatrix2 = true;
	}
	/**
	* Constructs a new 2x2 matrix. The arguments are supposed to be
	* in row-major order. If no arguments are provided, the constructor
	* initializes the matrix as an identity matrix.
	*
	* @param {number} [n11] - 1-1 matrix element.
	* @param {number} [n12] - 1-2 matrix element.
	* @param {number} [n21] - 2-1 matrix element.
	* @param {number} [n22] - 2-2 matrix element.
	*/
	constructor(n11, n12, n21, n22) {
		/**
		* A column-major list of matrix values.
		*
		* @type {Array<number>}
		*/
		this.elements = [
			1,
			0,
			0,
			1
		];
		if (n11 !== void 0) this.set(n11, n12, n21, n22);
	}
	/**
	* Sets this matrix to the 2x2 identity matrix.
	*
	* @return {Matrix2} A reference to this matrix.
	*/
	identity() {
		this.set(1, 0, 0, 1);
		return this;
	}
	/**
	* Sets the elements of the matrix from the given array.
	*
	* @param {Array<number>} array - The matrix elements in column-major order.
	* @param {number} [offset=0] - Index of the first element in the array.
	* @return {Matrix2} A reference to this matrix.
	*/
	fromArray(array, offset = 0) {
		for (let i = 0; i < 4; i++) this.elements[i] = array[i + offset];
		return this;
	}
	/**
	* Sets the elements of the matrix.The arguments are supposed to be
	* in row-major order.
	*
	* @param {number} n11 - 1-1 matrix element.
	* @param {number} n12 - 1-2 matrix element.
	* @param {number} n21 - 2-1 matrix element.
	* @param {number} n22 - 2-2 matrix element.
	* @return {Matrix2} A reference to this matrix.
	*/
	set(n11, n12, n21, n22) {
		const te = this.elements;
		te[0] = n11;
		te[2] = n12;
		te[1] = n21;
		te[3] = n22;
		return this;
	}
};
if (typeof __THREE_DEVTOOLS__ !== "undefined") __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: { revision: "188" } }));
if (typeof window !== "undefined") {
	if (window.__THREE__) warn("WARNING: Multiple instances of Three.js being imported.");
	else window.__THREE__ = "188";
}
var dock_default = {
	about: "Dock: a harbour in the rain at nightfall for deathmatch, 4 players. Turned by 180 degrees both halves are the same. Metres, x = left/right, second number = north(-)/south(+).",
	wallTop: 5.2,
	look: {
		"sky": "#2b3044",
		"skyTop": "#12141f",
		"tint": "#ffffff",
		"floor": {
			"color": "#8d8a86",
			"surface": "concrete"
		},
		"wall": {
			"color": "#8f8d8c",
			"surface": "concrete"
		},
		"step": {
			"color": "#7d7a78",
			"surface": "concrete"
		},
		"clouds": "#3a4056",
		"rain": true
	},
	floors: [
		{
			"name": "North yard",
			"shape": [
				[-22, -17],
				[22, -17],
				[22, -3],
				[-22, -3]
			]
		},
		{
			"name": "South yard",
			"shape": [
				[-22, 3],
				[22, 3],
				[22, 17],
				[-22, 17]
			]
		},
		{
			"name": "West end",
			"shape": [
				[-22, -3],
				[-17, -3],
				[-17, 3],
				[-22, 3]
			]
		},
		{
			"name": "East end",
			"shape": [
				[17, -3],
				[22, -3],
				[22, 3],
				[17, 3]
			]
		},
		{
			"name": "Canal",
			"shape": [
				[-13, -3],
				[13, -3],
				[13, 3],
				[-13, 3]
			],
			"height": -2.4
		},
		{
			"name": "West stairs",
			"shape": [
				[-17, -3],
				[-13, -3],
				[-13, 3],
				[-17, 3]
			],
			"stairs": {
				"along": "x",
				"from": [-17, 0],
				"to": [-13, -2.4]
			}
		},
		{
			"name": "East stairs",
			"shape": [
				[13, -3],
				[17, -3],
				[17, 3],
				[13, 3]
			],
			"stairs": {
				"along": "x",
				"from": [17, 0],
				"to": [13, -2.4]
			}
		}
	],
	cover: [
		{
			"kind": "container",
			"at": [-11, -8.5],
			"size": [6.06, 2.44],
			"height": 2.6,
			"color": "#a8443a",
			"walk": true
		},
		{
			"kind": "container",
			"at": [11, 8.5],
			"size": [6.06, 2.44],
			"height": 2.6,
			"color": "#3f6d9c",
			"walk": true
		},
		{
			"kind": "container",
			"at": [-18.6, -12],
			"size": [2.44, 6.06],
			"height": 2.6,
			"color": "#4f8a72"
		},
		{
			"kind": "container",
			"at": [18.6, 12],
			"size": [2.44, 6.06],
			"height": 2.6,
			"color": "#c9c6bd"
		},
		{
			"kind": "container",
			"at": [13, -7],
			"size": [6.06, 2.44],
			"height": 2.6,
			"color": "#c99a3b"
		},
		{
			"kind": "container",
			"at": [-13, 7],
			"size": [6.06, 2.44],
			"height": 2.6,
			"color": "#4f8a72"
		},
		{
			"kind": "container",
			"at": [14, -7],
			"size": [6.06, 2.44],
			"height": 5.220000000000001,
			"color": "#6d7780",
			"base": 2.62
		},
		{
			"kind": "container",
			"at": [-14, 7],
			"size": [6.06, 2.44],
			"height": 5.220000000000001,
			"color": "#a8443a",
			"base": 2.62
		},
		{
			"kind": "container",
			"at": [6.3, -13.7],
			"size": [2.44, 6.06],
			"height": 2.6,
			"color": "#c9c6bd"
		},
		{
			"kind": "container",
			"at": [-6.3, 13.7],
			"size": [2.44, 6.06],
			"height": 2.6,
			"color": "#c76b34"
		},
		{
			"kind": "tall",
			"at": [0, -12.16],
			"size": [6.06, .12],
			"height": 2.45,
			"color": "#c76b34",
			"surface": "metal"
		},
		{
			"kind": "tall",
			"at": [0, 12.16],
			"size": [6.06, .12],
			"height": 2.45,
			"color": "#c99a3b",
			"surface": "metal"
		},
		{
			"kind": "tall",
			"at": [0, -9.84],
			"size": [6.06, .12],
			"height": 2.45,
			"color": "#c76b34",
			"surface": "metal"
		},
		{
			"kind": "tall",
			"at": [0, 9.84],
			"size": [6.06, .12],
			"height": 2.45,
			"color": "#c99a3b",
			"surface": "metal"
		},
		{
			"kind": "tall",
			"at": [0, -11],
			"size": [6.159999999999999, 2.54],
			"height": 2.6,
			"base": 2.45,
			"walk": true,
			"color": "#c76b34",
			"surface": "metal"
		},
		{
			"kind": "tall",
			"at": [0, 11],
			"size": [6.159999999999999, 2.54],
			"height": 2.6,
			"base": 2.45,
			"walk": true,
			"color": "#c99a3b",
			"surface": "metal"
		},
		{
			"kind": "tall",
			"at": [-5.5, -9.65],
			"size": [5.5, 1.4],
			"height": 2.68,
			"base": 2.5,
			"walk": true,
			"color": "#8b939b",
			"surface": "metal"
		},
		{
			"kind": "tall",
			"at": [5.5, 9.65],
			"size": [5.5, 1.4],
			"height": 2.68,
			"base": 2.5,
			"walk": true,
			"color": "#8b939b",
			"surface": "metal"
		},
		{
			"kind": "tall",
			"at": [-14.27, -8],
			"size": [.42, 1.3],
			"height": 2.58,
			"walk": true,
			"color": "#7e878f",
			"surface": "metal"
		},
		{
			"kind": "tall",
			"at": [14.27, 8],
			"size": [.42, 1.3],
			"height": 2.58,
			"walk": true,
			"color": "#7e878f",
			"surface": "metal"
		},
		{
			"kind": "tall",
			"at": [-14.69, -8],
			"size": [.42, 1.3],
			"height": 2.275,
			"walk": true,
			"color": "#7e878f",
			"surface": "metal"
		},
		{
			"kind": "tall",
			"at": [14.69, 8],
			"size": [.42, 1.3],
			"height": 2.275,
			"walk": true,
			"color": "#7e878f",
			"surface": "metal"
		},
		{
			"kind": "tall",
			"at": [-15.11, -8],
			"size": [.42, 1.3],
			"height": 1.95,
			"walk": true,
			"color": "#7e878f",
			"surface": "metal"
		},
		{
			"kind": "tall",
			"at": [15.11, 8],
			"size": [.42, 1.3],
			"height": 1.95,
			"walk": true,
			"color": "#7e878f",
			"surface": "metal"
		},
		{
			"kind": "tall",
			"at": [-15.53, -8],
			"size": [.42, 1.3],
			"height": 1.625,
			"walk": true,
			"color": "#7e878f",
			"surface": "metal"
		},
		{
			"kind": "tall",
			"at": [15.53, 8],
			"size": [.42, 1.3],
			"height": 1.625,
			"walk": true,
			"color": "#7e878f",
			"surface": "metal"
		},
		{
			"kind": "tall",
			"at": [-15.95, -8],
			"size": [.42, 1.3],
			"height": 1.3,
			"walk": true,
			"color": "#7e878f",
			"surface": "metal"
		},
		{
			"kind": "tall",
			"at": [15.95, 8],
			"size": [.42, 1.3],
			"height": 1.3,
			"walk": true,
			"color": "#7e878f",
			"surface": "metal"
		},
		{
			"kind": "tall",
			"at": [-16.37, -8],
			"size": [.42, 1.3],
			"height": .975,
			"walk": true,
			"color": "#7e878f",
			"surface": "metal"
		},
		{
			"kind": "tall",
			"at": [16.37, 8],
			"size": [.42, 1.3],
			"height": .975,
			"walk": true,
			"color": "#7e878f",
			"surface": "metal"
		},
		{
			"kind": "tall",
			"at": [-16.79, -8],
			"size": [.42, 1.3],
			"height": .65,
			"walk": true,
			"color": "#7e878f",
			"surface": "metal"
		},
		{
			"kind": "tall",
			"at": [16.79, 8],
			"size": [.42, 1.3],
			"height": .65,
			"walk": true,
			"color": "#7e878f",
			"surface": "metal"
		},
		{
			"kind": "tall",
			"at": [-17.21, -8],
			"size": [.42, 1.3],
			"height": .325,
			"walk": true,
			"color": "#7e878f",
			"surface": "metal"
		},
		{
			"kind": "tall",
			"at": [17.21, 8],
			"size": [.42, 1.3],
			"height": .325,
			"walk": true,
			"color": "#7e878f",
			"surface": "metal"
		},
		{
			"kind": "tall",
			"at": [17.4, -14.4],
			"size": [9.2, 5.2],
			"height": 1,
			"walk": true,
			"color": "#a39d92",
			"surface": "concrete"
		},
		{
			"kind": "tall",
			"at": [-17.4, 14.4],
			"size": [9.2, 5.2],
			"height": 1,
			"walk": true,
			"color": "#a39d92",
			"surface": "concrete"
		},
		{
			"kind": "tall",
			"at": [12.55, -14.4],
			"size": [.5, 3],
			"height": .67,
			"walk": true,
			"color": "#948e84",
			"surface": "concrete"
		},
		{
			"kind": "tall",
			"at": [-12.55, 14.4],
			"size": [.5, 3],
			"height": .67,
			"walk": true,
			"color": "#948e84",
			"surface": "concrete"
		},
		{
			"kind": "tall",
			"at": [12.05, -14.4],
			"size": [.5, 3],
			"height": .34,
			"walk": true,
			"color": "#948e84",
			"surface": "concrete"
		},
		{
			"kind": "tall",
			"at": [-12.05, 14.4],
			"size": [.5, 3],
			"height": .34,
			"walk": true,
			"color": "#948e84",
			"surface": "concrete"
		},
		{
			"kind": "tall",
			"at": [17.4, -14.4],
			"size": [9.6, 5.2],
			"height": 4.6,
			"base": 4.35,
			"color": "#7d4a3a",
			"surface": "metal"
		},
		{
			"kind": "tall",
			"at": [-17.4, 14.4],
			"size": [9.6, 5.2],
			"height": 4.6,
			"base": 4.35,
			"color": "#7d4a3a",
			"surface": "metal"
		},
		{
			"kind": "tall",
			"at": [13.1, -12.1],
			"size": [.3, .3],
			"height": 4.35,
			"color": "#5d646b",
			"surface": "painted"
		},
		{
			"kind": "tall",
			"at": [-13.1, 12.1],
			"size": [.3, .3],
			"height": 4.35,
			"color": "#5d646b",
			"surface": "painted"
		},
		{
			"kind": "tall",
			"at": [21.4, -12.1],
			"size": [.3, .3],
			"height": 4.35,
			"color": "#5d646b",
			"surface": "painted"
		},
		{
			"kind": "tall",
			"at": [-21.4, 12.1],
			"size": [.3, .3],
			"height": 4.35,
			"color": "#5d646b",
			"surface": "painted"
		},
		{
			"kind": "low",
			"at": [16.4, -15.6],
			"size": [1.2, 1.2],
			"height": 2.2,
			"color": "#a87f4f",
			"surface": "wood"
		},
		{
			"kind": "low",
			"at": [-16.4, 15.6],
			"size": [1.2, 1.2],
			"height": 2.2,
			"color": "#a87f4f",
			"surface": "wood"
		},
		{
			"kind": "low",
			"at": [19.4, -13.2],
			"size": [1.1, 1.1],
			"height": 2.1,
			"color": "#a87f4f",
			"surface": "wood"
		},
		{
			"kind": "low",
			"at": [-19.4, 13.2],
			"size": [1.1, 1.1],
			"height": 2.1,
			"color": "#a87f4f",
			"surface": "wood"
		},
		{
			"kind": "low",
			"at": [-4.6, -5.2],
			"size": [1.3, 1.3],
			"height": 1.3,
			"color": "#a87f4f",
			"surface": "wood"
		},
		{
			"kind": "low",
			"at": [4.6, 5.2],
			"size": [1.3, 1.3],
			"height": 1.3,
			"color": "#a87f4f",
			"surface": "wood"
		},
		{
			"kind": "low",
			"at": [-5.85, -5],
			"size": [.95, .95],
			"height": .65,
			"color": "#a87f4f",
			"surface": "wood"
		},
		{
			"kind": "low",
			"at": [5.85, 5],
			"size": [.95, .95],
			"height": .65,
			"color": "#a87f4f",
			"surface": "wood"
		},
		{
			"kind": "low",
			"at": [2.9, -6.2],
			"size": [1.3, 1.3],
			"height": 1.3,
			"color": "#a87f4f",
			"surface": "wood"
		},
		{
			"kind": "low",
			"at": [-2.9, 6.2],
			"size": [1.3, 1.3],
			"height": 1.3,
			"color": "#a87f4f",
			"surface": "wood"
		},
		{
			"kind": "low",
			"at": [4.2, -6.3],
			"size": [1.2, 1.2],
			"height": .62,
			"color": "#a87f4f",
			"surface": "wood"
		},
		{
			"kind": "low",
			"at": [-4.2, 6.3],
			"size": [1.2, 1.2],
			"height": .62,
			"color": "#a87f4f",
			"surface": "wood"
		},
		{
			"kind": "low",
			"at": [-14.7, -14.6],
			"size": [1.4, 1.4],
			"height": 1.4,
			"color": "#a87f4f",
			"surface": "wood"
		},
		{
			"kind": "low",
			"at": [14.7, 14.6],
			"size": [1.4, 1.4],
			"height": 1.4,
			"color": "#a87f4f",
			"surface": "wood"
		},
		{
			"kind": "low",
			"at": [-20.9, -6],
			"size": [1.1, 1.1],
			"height": 1.1,
			"color": "#a87f4f",
			"surface": "wood"
		},
		{
			"kind": "low",
			"at": [20.9, 6],
			"size": [1.1, 1.1],
			"height": 1.1,
			"color": "#a87f4f",
			"surface": "wood"
		},
		{
			"kind": "low",
			"at": [-1.2, -15.9],
			"size": [.62, .62],
			"height": .95,
			"color": "#3f7ea6",
			"surface": "barrel"
		},
		{
			"kind": "low",
			"at": [1.2, 15.9],
			"size": [.62, .62],
			"height": .95,
			"color": "#3f7ea6",
			"surface": "barrel"
		},
		{
			"kind": "low",
			"at": [-.5, -16.2],
			"size": [.62, .62],
			"height": .95,
			"color": "#3f7ea6",
			"surface": "barrel"
		},
		{
			"kind": "low",
			"at": [.5, 16.2],
			"size": [.62, .62],
			"height": .95,
			"color": "#3f7ea6",
			"surface": "barrel"
		},
		{
			"kind": "low",
			"at": [9.2, -16.2],
			"size": [.62, .62],
			"height": .95,
			"color": "#3f7ea6",
			"surface": "barrel"
		},
		{
			"kind": "low",
			"at": [-9.2, 16.2],
			"size": [.62, .62],
			"height": .95,
			"color": "#3f7ea6",
			"surface": "barrel"
		},
		{
			"kind": "low",
			"at": [20.9, -9.2],
			"size": [.62, .62],
			"height": .95,
			"color": "#3f7ea6",
			"surface": "barrel"
		},
		{
			"kind": "low",
			"at": [-20.9, 9.2],
			"size": [.62, .62],
			"height": .95,
			"color": "#3f7ea6",
			"surface": "barrel"
		},
		{
			"kind": "low",
			"at": [-9.2, -4],
			"size": [3, .45],
			"height": .95,
			"color": "#c8c4b8",
			"surface": "concrete"
		},
		{
			"kind": "low",
			"at": [9.2, 4],
			"size": [3, .45],
			"height": .95,
			"color": "#c8c4b8",
			"surface": "concrete"
		},
		{
			"kind": "low",
			"at": [8.6, -4.1],
			"size": [3, .45],
			"height": .95,
			"color": "#c8c4b8",
			"surface": "concrete"
		},
		{
			"kind": "low",
			"at": [-8.6, 4.1],
			"size": [3, .45],
			"height": .95,
			"color": "#c8c4b8",
			"surface": "concrete"
		},
		{
			"kind": "low",
			"at": [17.2, -3.6],
			"size": [.45, 2.4],
			"height": .95,
			"color": "#c8c4b8",
			"surface": "concrete"
		},
		{
			"kind": "low",
			"at": [-17.2, 3.6],
			"size": [.45, 2.4],
			"height": .95,
			"color": "#c8c4b8",
			"surface": "concrete"
		},
		{
			"kind": "tall",
			"at": [0, 0],
			"size": [2.4, 6.5],
			"height": 2.45,
			"base": 2.25,
			"walk": true,
			"color": "#8a6a45",
			"surface": "wood"
		},
		{
			"kind": "tall",
			"at": [9.4, 0],
			"size": [1.3, 6.5],
			"height": 2.45,
			"base": 2.25,
			"walk": true,
			"color": "#8a6a45",
			"surface": "wood"
		},
		{
			"kind": "tall",
			"at": [-9.4, 0],
			"size": [1.3, 6.5],
			"height": 2.45,
			"base": 2.25,
			"walk": true,
			"color": "#8a6a45",
			"surface": "wood"
		},
		{
			"kind": "container",
			"at": [-4.6, -1.77],
			"size": [6.06, 2.44],
			"height": 2.6,
			"color": "#3f6d9c"
		},
		{
			"kind": "container",
			"at": [4.6, 1.77],
			"size": [6.06, 2.44],
			"height": 2.6,
			"color": "#a8443a"
		},
		{
			"kind": "low",
			"at": [10.9, -2.2],
			"size": [1.1, 1.1],
			"height": 1.1,
			"color": "#a87f4f",
			"surface": "wood"
		},
		{
			"kind": "low",
			"at": [-10.9, 2.2],
			"size": [1.1, 1.1],
			"height": 1.1,
			"color": "#a87f4f",
			"surface": "wood"
		}
	],
	hangs: [{
		"from": [
			-4,
			15.6,
			4
		],
		"heavy": 70,
		"boxes": [
			{
				"at": [
					-6.6,
					13.2,
					3.1
				],
				"size": [
					.09,
					4.8,
					.09
				],
				"color": "#2c3136",
				"surface": "steel"
			},
			{
				"at": [
					-1.4,
					13.2,
					3.1
				],
				"size": [
					.09,
					4.8,
					.09
				],
				"color": "#2c3136",
				"surface": "steel"
			},
			{
				"at": [
					-6.6,
					13.2,
					4.9
				],
				"size": [
					.09,
					4.8,
					.09
				],
				"color": "#2c3136",
				"surface": "steel"
			},
			{
				"at": [
					-1.4,
					13.2,
					4.9
				],
				"size": [
					.09,
					4.8,
					.09
				],
				"color": "#2c3136",
				"surface": "steel"
			},
			{
				"at": [
					-4,
					10.98,
					4
				],
				"size": [
					6,
					.22,
					2.3
				],
				"color": "#e0a030",
				"surface": "painted"
			},
			{
				"at": [
					-4,
					9.6,
					4
				],
				"size": [
					6.06,
					2.6,
					2.44
				],
				"color": "#3f6d9c",
				"surface": "metal"
			}
		]
	}],
	scenery: [
		{
			"at": [
				-21.195643986810524,
				3.93,
				-20.5
			],
			"size": [
				6.06,
				2.6,
				2.44
			],
			"color": "#4f8a72",
			"surface": "metal"
		},
		{
			"at": [
				-20.763845147547443,
				6.550000000000001,
				-20.5
			],
			"size": [
				6.06,
				2.6,
				2.44
			],
			"color": "#6d7780",
			"surface": "metal"
		},
		{
			"at": [
				-20.808081140208056,
				9.17,
				-20.5
			],
			"size": [
				6.06,
				2.6,
				2.44
			],
			"color": "#c9c6bd",
			"surface": "metal"
		},
		{
			"at": [
				-13.727721503581865,
				3.93,
				-20.5
			],
			"size": [
				6.06,
				2.6,
				2.44
			],
			"color": "#6d7780",
			"surface": "metal"
		},
		{
			"at": [
				-6.88082035749046,
				3.93,
				-20.5
			],
			"size": [
				6.06,
				2.6,
				2.44
			],
			"color": "#3f6d9c",
			"surface": "metal"
		},
		{
			"at": [
				-.10256531555015425,
				3.93,
				-20.5
			],
			"size": [
				6.06,
				2.6,
				2.44
			],
			"color": "#6d7780",
			"surface": "metal"
		},
		{
			"at": [
				6.904606333635812,
				3.93,
				-20.5
			],
			"size": [
				6.06,
				2.6,
				2.44
			],
			"color": "#a8443a",
			"surface": "metal"
		},
		{
			"at": [
				13.79946457155415,
				3.93,
				-20.5
			],
			"size": [
				6.06,
				2.6,
				2.44
			],
			"color": "#c76b34",
			"surface": "metal"
		},
		{
			"at": [
				13.773383840371078,
				6.550000000000001,
				-20.5
			],
			"size": [
				6.06,
				2.6,
				2.44
			],
			"color": "#4f8a72",
			"surface": "metal"
		},
		{
			"at": [
				13.745660531022223,
				9.17,
				-20.5
			],
			"size": [
				6.06,
				2.6,
				2.44
			],
			"color": "#6d7780",
			"surface": "metal"
		},
		{
			"at": [
				20.72768336988643,
				3.93,
				-20.5
			],
			"size": [
				6.06,
				2.6,
				2.44
			],
			"color": "#6d7780",
			"surface": "metal"
		},
		{
			"at": [
				20.65754538857202,
				6.550000000000001,
				-20.5
			],
			"size": [
				6.06,
				2.6,
				2.44
			],
			"color": "#c9c6bd",
			"surface": "metal"
		},
		{
			"at": [
				-25.5,
				3.93,
				-14
			],
			"size": [
				2.44,
				2.6,
				6.06
			],
			"color": "#3f6d9c",
			"surface": "metal"
		},
		{
			"at": [
				-25.5,
				6.550000000000001,
				-14
			],
			"size": [
				2.44,
				2.6,
				6.06
			],
			"color": "#3f6d9c",
			"surface": "metal"
		},
		{
			"at": [
				-25.5,
				9.17,
				-14
			],
			"size": [
				2.44,
				2.6,
				6.06
			],
			"color": "#a8443a",
			"surface": "metal"
		},
		{
			"at": [
				-25.5,
				3.93,
				0
			],
			"size": [
				2.44,
				2.6,
				6.06
			],
			"color": "#6d7780",
			"surface": "metal"
		},
		{
			"at": [
				-25.5,
				3.93,
				7
			],
			"size": [
				2.44,
				2.6,
				6.06
			],
			"color": "#3f6d9c",
			"surface": "metal"
		},
		{
			"at": [
				-25.5,
				3.93,
				14
			],
			"size": [
				2.44,
				2.6,
				6.06
			],
			"color": "#4f8a72",
			"surface": "metal"
		},
		{
			"at": [
				-20.630817608839934,
				3.93,
				20.5
			],
			"size": [
				6.06,
				2.6,
				2.44
			],
			"color": "#c9c6bd",
			"surface": "metal"
		},
		{
			"at": [
				-20.699104853404577,
				6.550000000000001,
				20.5
			],
			"size": [
				6.06,
				2.6,
				2.44
			],
			"color": "#c76b34",
			"surface": "metal"
		},
		{
			"at": [
				-14.254665065163517,
				3.93,
				20.5
			],
			"size": [
				6.06,
				2.6,
				2.44
			],
			"color": "#c76b34",
			"surface": "metal"
		},
		{
			"at": [
				-6.626748550146243,
				3.93,
				20.5
			],
			"size": [
				6.06,
				2.6,
				2.44
			],
			"color": "#c99a3b",
			"surface": "metal"
		},
		{
			"at": [
				-.382743833296359,
				3.93,
				20.5
			],
			"size": [
				6.06,
				2.6,
				2.44
			],
			"color": "#c99a3b",
			"surface": "metal"
		},
		{
			"at": [
				-.26723515429620354,
				6.550000000000001,
				20.5
			],
			"size": [
				6.06,
				2.6,
				2.44
			],
			"color": "#3f6d9c",
			"surface": "metal"
		},
		{
			"at": [
				6.652111770700541,
				3.93,
				20.5
			],
			"size": [
				6.06,
				2.6,
				2.44
			],
			"color": "#4f8a72",
			"surface": "metal"
		},
		{
			"at": [
				7.253920248765409,
				6.550000000000001,
				20.5
			],
			"size": [
				6.06,
				2.6,
				2.44
			],
			"color": "#c9c6bd",
			"surface": "metal"
		},
		{
			"at": [
				14.076783160435761,
				3.93,
				20.5
			],
			"size": [
				6.06,
				2.6,
				2.44
			],
			"color": "#c76b34",
			"surface": "metal"
		},
		{
			"at": [
				20.652817960440863,
				3.93,
				20.5
			],
			"size": [
				6.06,
				2.6,
				2.44
			],
			"color": "#4f8a72",
			"surface": "metal"
		},
		{
			"at": [
				21.254814459717657,
				6.550000000000001,
				20.5
			],
			"size": [
				6.06,
				2.6,
				2.44
			],
			"color": "#c99a3b",
			"surface": "metal"
		},
		{
			"at": [
				25.5,
				3.93,
				-14
			],
			"size": [
				2.44,
				2.6,
				6.06
			],
			"color": "#3f6d9c",
			"surface": "metal"
		},
		{
			"at": [
				25.5,
				6.550000000000001,
				-14
			],
			"size": [
				2.44,
				2.6,
				6.06
			],
			"color": "#c99a3b",
			"surface": "metal"
		},
		{
			"at": [
				25.5,
				3.93,
				-7
			],
			"size": [
				2.44,
				2.6,
				6.06
			],
			"color": "#c76b34",
			"surface": "metal"
		},
		{
			"at": [
				25.5,
				6.550000000000001,
				-7
			],
			"size": [
				2.44,
				2.6,
				6.06
			],
			"color": "#3f6d9c",
			"surface": "metal"
		},
		{
			"at": [
				25.5,
				9.17,
				-7
			],
			"size": [
				2.44,
				2.6,
				6.06
			],
			"color": "#a8443a",
			"surface": "metal"
		},
		{
			"at": [
				25.5,
				3.93,
				0
			],
			"size": [
				2.44,
				2.6,
				6.06
			],
			"color": "#a8443a",
			"surface": "metal"
		},
		{
			"at": [
				25.5,
				6.550000000000001,
				0
			],
			"size": [
				2.44,
				2.6,
				6.06
			],
			"color": "#c76b34",
			"surface": "metal"
		},
		{
			"at": [
				25.5,
				3.93,
				7
			],
			"size": [
				2.44,
				2.6,
				6.06
			],
			"color": "#6d7780",
			"surface": "metal"
		},
		{
			"at": [
				25.5,
				6.550000000000001,
				7
			],
			"size": [
				2.44,
				2.6,
				6.06
			],
			"color": "#c99a3b",
			"surface": "metal"
		},
		{
			"at": [
				-15,
				8,
				-24
			],
			"size": [
				1,
				16,
				1
			],
			"color": "#e0a030",
			"surface": "painted"
		},
		{
			"at": [
				-15,
				8,
				24
			],
			"size": [
				1,
				16,
				1
			],
			"color": "#e0a030",
			"surface": "painted"
		},
		{
			"at": [
				-15,
				16.4,
				0
			],
			"size": [
				1.2,
				1.2,
				56
			],
			"color": "#e0a030",
			"surface": "painted"
		},
		{
			"at": [
				15,
				8,
				-24
			],
			"size": [
				1,
				16,
				1
			],
			"color": "#e0a030",
			"surface": "painted"
		},
		{
			"at": [
				15,
				8,
				24
			],
			"size": [
				1,
				16,
				1
			],
			"color": "#e0a030",
			"surface": "painted"
		},
		{
			"at": [
				15,
				16.4,
				0
			],
			"size": [
				1.2,
				1.2,
				56
			],
			"color": "#e0a030",
			"surface": "painted"
		},
		{
			"at": [
				0,
				15.6,
				-24
			],
			"size": [
				30,
				1,
				1
			],
			"color": "#e0a030",
			"surface": "painted"
		},
		{
			"at": [
				0,
				15.6,
				24
			],
			"size": [
				30,
				1,
				1
			],
			"color": "#e0a030",
			"surface": "painted"
		},
		{
			"at": [
				0,
				17.4,
				4
			],
			"size": [
				32,
				1.6,
				2
			],
			"color": "#e0a030",
			"surface": "painted"
		},
		{
			"at": [
				-4,
				16.2,
				4
			],
			"size": [
				3,
				1.6,
				2.6
			],
			"color": "#4d555d",
			"surface": "painted"
		},
		{
			"at": [
				0,
				.005,
				-3.35
			],
			"size": [
				33,
				.03,
				.14
			],
			"color": "#d8b04a",
			"surface": "line"
		},
		{
			"at": [
				0,
				.005,
				3.35
			],
			"size": [
				33,
				.03,
				.14
			],
			"color": "#d8b04a",
			"surface": "line"
		}
	],
	sites: {},
	loot: [
		{
			"item": "backpack-2",
			"at": [
				0,
				2.6,
				-11
			]
		},
		{
			"item": "backpack-2",
			"at": [
				0,
				2.6,
				11
			]
		},
		{
			"item": "backpack-3",
			"at": [
				-5.6,
				.2,
				-1.77
			]
		},
		{
			"item": "smoke",
			"at": [
				-1.6,
				0,
				-11
			]
		},
		{
			"item": "flash",
			"at": [
				1.6,
				0,
				11
			]
		},
		{
			"item": "impact",
			"at": [
				11,
				-2.4,
				0
			]
		},
		{
			"item": "molotov",
			"at": [
				-11,
				-2.4,
				0
			]
		},
		{
			"item": "awp+awp-scope",
			"at": [
				-20,
				0,
				1
			]
		},
		{
			"item": "awp+awp-scope",
			"at": [
				20,
				0,
				-1
			]
		},
		{
			"item": "deagle",
			"at": [
				0,
				-2.4,
				1.6
			]
		}
	],
	spawns: [
		{
			"name": "spawn 1",
			"at": [-20.8, -4.4],
			"facing": -102
		},
		{
			"name": "spawn 2",
			"at": [20.8, 4.4],
			"facing": 78
		},
		{
			"name": "spawn 3",
			"at": [-16, -16],
			"facing": -135
		},
		{
			"name": "spawn 4",
			"at": [16, 16],
			"facing": 45
		},
		{
			"name": "spawn 5",
			"at": [10, -15.5],
			"facing": 147
		},
		{
			"name": "spawn 6",
			"at": [-10, 15.5],
			"facing": -33
		},
		{
			"name": "spawn 7",
			"at": [20.8, -5.2],
			"facing": 104
		},
		{
			"name": "spawn 8",
			"at": [-20.8, 5.2],
			"facing": -76
		}
	],
	botSpots: [
		{
			"name": "spot 1",
			"at": [-20, -8]
		},
		{
			"name": "spot 2",
			"at": [-15.6, -5.5]
		},
		{
			"name": "spot 3",
			"at": [-7, -12]
		},
		{
			"name": "spot 4",
			"at": [-2, -7]
		},
		{
			"name": "spot 5",
			"at": [3.8, -8.6]
		},
		{
			"name": "spot 6",
			"at": [9, -10]
		},
		{
			"name": "spot 7",
			"at": [9, -5.6]
		},
		{
			"name": "spot 8",
			"at": [19, -7.5]
		},
		{
			"name": "spot 9",
			"at": [-7, 1.6]
		},
		{
			"name": "spot 10",
			"at": [7, -1.6]
		},
		{
			"name": "spot 11",
			"at": [0, 1.6]
		},
		{
			"name": "spot 12",
			"at": [-20, 8]
		},
		{
			"name": "spot 13",
			"at": [20, -1]
		},
		{
			"name": "spot 14",
			"at": [-20, 1]
		},
		{
			"name": "spot 15",
			"at": [15.6, 5.5]
		},
		{
			"name": "spot 16",
			"at": [7, 12]
		},
		{
			"name": "spot 17",
			"at": [2, 7]
		},
		{
			"name": "spot 18",
			"at": [-3.8, 8.6]
		},
		{
			"name": "spot 19",
			"at": [-9, 10]
		},
		{
			"name": "spot 20",
			"at": [-9, 5.6]
		},
		{
			"name": "spot 21",
			"at": [-19, 7.5]
		}
	],
	lamps: [
		{
			"kind": "street",
			"at": [
				-15.9,
				0,
				-4.5
			],
			"turn": 0
		},
		{
			"kind": "street",
			"at": [
				15.9,
				0,
				4.5
			],
			"turn": 180
		},
		{
			"kind": "street",
			"at": [
				9.3,
				0,
				-9.3
			],
			"turn": 180
		},
		{
			"kind": "street",
			"at": [
				-9.3,
				0,
				9.3
			],
			"turn": 0
		},
		{
			"kind": "street",
			"at": [
				21.75,
				0,
				-2.6
			],
			"turn": 180
		},
		{
			"kind": "street",
			"at": [
				-21.75,
				0,
				2.6
			],
			"turn": 0
		},
		{
			"kind": "lantern",
			"at": [
				-11,
				1.9,
				-7.25
			],
			"turn": 0
		},
		{
			"kind": "lantern",
			"at": [
				11,
				1.9,
				7.25
			],
			"turn": 180
		},
		{
			"kind": "lantern",
			"at": [
				-17.35,
				1.9,
				-11.5
			],
			"turn": 90
		},
		{
			"kind": "lantern",
			"at": [
				17.35,
				1.9,
				11.5
			],
			"turn": 270
		},
		{
			"kind": "ceiling",
			"at": [
				0,
				2.45,
				-11
			],
			"turn": 0
		},
		{
			"kind": "ceiling",
			"at": [
				0,
				2.45,
				11
			],
			"turn": 180
		},
		{
			"kind": "ceiling",
			"at": [
				15.2,
				4.35,
				-14.2
			],
			"turn": 0
		},
		{
			"kind": "ceiling",
			"at": [
				-15.2,
				4.35,
				14.2
			],
			"turn": 180
		},
		{
			"kind": "lantern",
			"at": [
				5.4,
				-.75,
				-2.98
			],
			"turn": 0
		},
		{
			"kind": "lantern",
			"at": [
				-5.4,
				-.75,
				2.98
			],
			"turn": 180
		},
		{
			"kind": "garden",
			"at": [
				-1.9,
				0,
				-3.6
			],
			"turn": 0
		},
		{
			"kind": "garden",
			"at": [
				1.9,
				0,
				3.6
			],
			"turn": 180
		}
	]
};
var duel_default = {
	about: "Duel arena: a small dusty desert yard. Both sides are mirrored. Metres, x = left/right, second number = north(-)/south(+).",
	wallTop: 6,
	floors: [
		{
			"name": "Main floor",
			"shape": [
				[-22, -9],
				[22, -9],
				[22, 9],
				[-22, 9]
			],
			"height": 0
		},
		{
			"name": "Walkway",
			"shape": [
				[-9, -14.5],
				[9, -14.5],
				[9, -9],
				[-9, -9]
			],
			"height": 1.8
		},
		{
			"name": "West stairs up",
			"shape": [
				[-14, -14.5],
				[-9, -14.5],
				[-9, -9],
				[-14, -9]
			],
			"stairs": {
				"along": "x",
				"from": [-14, 0],
				"to": [-9, 1.8]
			}
		},
		{
			"name": "East stairs up",
			"shape": [
				[9, -14.5],
				[14, -14.5],
				[14, -9],
				[9, -9]
			],
			"stairs": {
				"along": "x",
				"from": [14, 0],
				"to": [9, 1.8]
			}
		},
		{
			"name": "North west corner",
			"shape": [
				[-20, -14.5],
				[-14, -14.5],
				[-14, -9],
				[-20, -9]
			],
			"height": 0
		},
		{
			"name": "North east corner",
			"shape": [
				[14, -14.5],
				[20, -14.5],
				[20, -9],
				[14, -9]
			],
			"height": 0
		},
		{
			"name": "Trench",
			"shape": [
				[-10, 9],
				[10, 9],
				[10, 14],
				[-10, 14]
			],
			"height": -1.2
		},
		{
			"name": "West stairs down",
			"shape": [
				[-14, 9],
				[-10, 9],
				[-10, 14],
				[-14, 14]
			],
			"stairs": {
				"along": "x",
				"from": [-14, 0],
				"to": [-10, -1.2]
			}
		},
		{
			"name": "East stairs down",
			"shape": [
				[10, 9],
				[14, 9],
				[14, 14],
				[10, 14]
			],
			"stairs": {
				"along": "x",
				"from": [14, 0],
				"to": [10, -1.2]
			}
		},
		{
			"name": "South west corner",
			"shape": [
				[-20, 9],
				[-14, 9],
				[-14, 14],
				[-20, 14]
			],
			"height": 0
		},
		{
			"name": "South east corner",
			"shape": [
				[14, 9],
				[20, 9],
				[20, 14],
				[14, 14]
			],
			"height": 0
		}
	],
	cover: [
		{
			"kind": "tall",
			"at": [13.2, 0],
			"size": [1.6, 3.4],
			"height": 2.6,
			"color": "#e0c390",
			"surface": "plaster"
		},
		{
			"kind": "tall",
			"at": [12.6, -5.4],
			"size": [2.2, 2.2],
			"height": 3,
			"color": "#c99f68",
			"surface": "sandstone"
		},
		{
			"kind": "low",
			"at": [14.4, 5.2],
			"size": [1.6, 2.6],
			"height": 1.2,
			"color": "#a87f4d",
			"surface": "crate"
		},
		{
			"kind": "tall",
			"at": [10.4, 6.4],
			"size": [1.8, 1.8],
			"height": 2.2,
			"color": "#8f6c42",
			"surface": "crate"
		},
		{
			"kind": "low",
			"at": [8, -2.4],
			"size": [1.6, 1.6],
			"height": 1.2,
			"color": "#a87f4d",
			"surface": "crate"
		},
		{
			"kind": "low",
			"at": [7.2, 3],
			"size": [1.4, 2.8],
			"height": 1.2,
			"color": "#a87f4d",
			"surface": "crate"
		},
		{
			"kind": "tall",
			"at": [4.6, -6.6],
			"size": [2.4, 1.6],
			"height": 2.4,
			"color": "#8f6c42",
			"surface": "crate"
		},
		{
			"kind": "low",
			"at": [17.6, -7.4],
			"size": [2, 2],
			"height": 1.2,
			"color": "#a87f4d",
			"surface": "crate"
		},
		{
			"kind": "low",
			"at": [5.4, -12.9],
			"size": [1.4, 1.8],
			"height": 1.2,
			"color": "#a87f4d",
			"surface": "crate"
		},
		{
			"kind": "low",
			"at": [4.8, 12.6],
			"size": [1.6, 1.4],
			"height": 1.2,
			"color": "#a87f4d",
			"surface": "crate"
		},
		{
			"kind": "tall",
			"at": [-13.2, 0],
			"size": [1.6, 3.4],
			"height": 2.6,
			"color": "#e0c390",
			"surface": "plaster"
		},
		{
			"kind": "tall",
			"at": [-12.6, -5.4],
			"size": [2.2, 2.2],
			"height": 3,
			"color": "#c99f68",
			"surface": "sandstone"
		},
		{
			"kind": "low",
			"at": [-14.4, 5.2],
			"size": [1.6, 2.6],
			"height": 1.2,
			"color": "#a87f4d",
			"surface": "crate"
		},
		{
			"kind": "tall",
			"at": [-10.4, 6.4],
			"size": [1.8, 1.8],
			"height": 2.2,
			"color": "#8f6c42",
			"surface": "crate"
		},
		{
			"kind": "low",
			"at": [-8, -2.4],
			"size": [1.6, 1.6],
			"height": 1.2,
			"color": "#a87f4d",
			"surface": "crate"
		},
		{
			"kind": "low",
			"at": [-7.2, 3],
			"size": [1.4, 2.8],
			"height": 1.2,
			"color": "#a87f4d",
			"surface": "crate"
		},
		{
			"kind": "tall",
			"at": [-4.6, -6.6],
			"size": [2.4, 1.6],
			"height": 2.4,
			"color": "#8f6c42",
			"surface": "crate"
		},
		{
			"kind": "low",
			"at": [-17.6, -7.4],
			"size": [2, 2],
			"height": 1.2,
			"color": "#a87f4d",
			"surface": "crate"
		},
		{
			"kind": "low",
			"at": [-5.4, -12.9],
			"size": [1.4, 1.8],
			"height": 1.2,
			"color": "#a87f4d",
			"surface": "crate"
		},
		{
			"kind": "low",
			"at": [-4.8, 12.6],
			"size": [1.6, 1.4],
			"height": 1.2,
			"color": "#a87f4d",
			"surface": "crate"
		},
		{
			"kind": "low",
			"at": [0, 0],
			"size": [1.6, 3.2],
			"height": 1.2,
			"color": "#8a6a44",
			"surface": "crate"
		},
		{
			"kind": "tall",
			"at": [0, -11.4],
			"size": [1.4, 2],
			"height": 2.4,
			"color": "#e0c390",
			"surface": "plaster"
		}
	],
	sites: {},
	spawns: [{
		"name": "west",
		"at": [-19.5, 0],
		"facing": -90
	}, {
		"name": "east",
		"at": [19.5, 0],
		"facing": 90
	}],
	botSpots: [
		{
			"name": "middle north",
			"at": [0, -4]
		},
		{
			"name": "middle south",
			"at": [0, 4.5]
		},
		{
			"name": "walkway",
			"at": [3, -12.6]
		},
		{
			"name": "trench",
			"at": [0, 11.5]
		},
		{
			"name": "west lane north",
			"at": [-9.5, -7.2]
		},
		{
			"name": "west lane south",
			"at": [-12.4, 7.6]
		},
		{
			"name": "west base",
			"at": [-18, 2]
		},
		{
			"name": "west stairs up",
			"at": [-16, -11.5]
		},
		{
			"name": "west stairs down",
			"at": [-16, 11.5]
		},
		{
			"name": "east lane north",
			"at": [9.5, -7.2]
		},
		{
			"name": "east lane south",
			"at": [12.4, 7.6]
		},
		{
			"name": "east base",
			"at": [18, 2]
		},
		{
			"name": "east stairs up",
			"at": [16, -11.5]
		},
		{
			"name": "east stairs down",
			"at": [16, 11.5]
		}
	],
	look: {
		"sky": "#e6d3ad",
		"skyTop": "#6aa3d6",
		"clouds": "#f7ecd6",
		"floor": {
			"color": "#cbab78",
			"surface": "sand"
		},
		"wall": {
			"color": "#dcb981",
			"surface": "sandstone"
		},
		"step": {
			"color": "#c9a771",
			"surface": "plaster"
		},
		"trim": {
			"foot": {
				"color": "#a9804e",
				"surface": "plaster"
			},
			"footHeight": .5,
			"top": {
				"color": "#b98f5b",
				"surface": "concrete"
			},
			"topHeight": .3,
			"thick": .06
		}
	},
	lamps: [],
	loot: [{
		"item": "awp+awp-scope",
		"at": [
			0,
			1.8,
			-13.6
		]
	}, {
		"item": "deagle",
		"at": [
			0,
			-1.2,
			11.5
		]
	}],
	hangs: [
		{
			"from": [
				-7,
				5.434,
				-7.8
			],
			"heavy": 1,
			"boxes": [{
				"at": [
					-7,
					5.014,
					-7.8
				],
				"size": [
					.9,
					.85,
					.02
				],
				"color": "#b5533c",
				"surface": "fabric"
			}]
		},
		{
			"from": [
				-3.4,
				5.209,
				-7.8
			],
			"heavy": 1,
			"boxes": [{
				"at": [
					-3.4,
					4.789,
					-7.8
				],
				"size": [
					.9,
					.85,
					.02
				],
				"color": "#e9dcc0",
				"surface": "fabric"
			}]
		},
		{
			"from": [
				1.6,
				5.155,
				-7.8
			],
			"heavy": 1,
			"boxes": [{
				"at": [
					1.6,
					4.735,
					-7.8
				],
				"size": [
					.9,
					.85,
					.02
				],
				"color": "#4f7f93",
				"surface": "fabric"
			}]
		},
		{
			"from": [
				5.6,
				5.328,
				-7.8
			],
			"heavy": 1,
			"boxes": [{
				"at": [
					5.6,
					4.908,
					-7.8
				],
				"size": [
					.9,
					.85,
					.02
				],
				"color": "#c99a3a",
				"surface": "fabric"
			}]
		}
	],
	scenery: [
		{
			"at": [
				-21.95,
				1.35,
				3.6
			],
			"size": [
				.1,
				2.7,
				2.2
			],
			"color": "#5d7f6d",
			"surface": "wood"
		},
		{
			"at": [
				-21.9,
				1.4,
				2.35
			],
			"size": [
				.2,
				2.8,
				.3
			],
			"color": "#c39b63",
			"surface": "sandstone"
		},
		{
			"at": [
				-21.9,
				1.4,
				4.85
			],
			"size": [
				.2,
				2.8,
				.3
			],
			"color": "#c39b63",
			"surface": "sandstone"
		},
		{
			"at": [
				-21.88,
				2.95,
				3.6
			],
			"size": [
				.24,
				.32,
				2.9
			],
			"color": "#c39b63",
			"surface": "sandstone"
		},
		{
			"at": [
				-21.89,
				1.35,
				3.6
			],
			"size": [
				.03,
				2.7,
				.05
			],
			"color": "#3a4f45",
			"surface": "wood"
		},
		{
			"at": [
				-21.86,
				1.25,
				3.35
			],
			"size": [
				.06,
				.3,
				.08
			],
			"color": "#c9a24a",
			"surface": "steel"
		},
		{
			"at": [
				-21.86,
				1.25,
				3.85
			],
			"size": [
				.06,
				.3,
				.08
			],
			"color": "#c9a24a",
			"surface": "steel"
		},
		{
			"at": [
				-21.89,
				.55,
				3.6
			],
			"size": [
				.03,
				.12,
				2.1
			],
			"color": "#465f53",
			"surface": "wood"
		},
		{
			"at": [
				-21.89,
				2.1,
				3.6
			],
			"size": [
				.03,
				.12,
				2.1
			],
			"color": "#465f53",
			"surface": "wood"
		},
		{
			"at": [
				21.95,
				1.35,
				-3.6
			],
			"size": [
				.1,
				2.7,
				2.2
			],
			"color": "#5d7f6d",
			"surface": "wood"
		},
		{
			"at": [
				21.9,
				1.4,
				-2.35
			],
			"size": [
				.2,
				2.8,
				.3
			],
			"color": "#c39b63",
			"surface": "sandstone"
		},
		{
			"at": [
				21.9,
				1.4,
				-4.85
			],
			"size": [
				.2,
				2.8,
				.3
			],
			"color": "#c39b63",
			"surface": "sandstone"
		},
		{
			"at": [
				21.88,
				2.95,
				-3.6
			],
			"size": [
				.24,
				.32,
				2.9
			],
			"color": "#c39b63",
			"surface": "sandstone"
		},
		{
			"at": [
				21.89,
				1.35,
				-3.6
			],
			"size": [
				.03,
				2.7,
				.05
			],
			"color": "#3a4f45",
			"surface": "wood"
		},
		{
			"at": [
				21.86,
				1.25,
				-3.35
			],
			"size": [
				.06,
				.3,
				.08
			],
			"color": "#c9a24a",
			"surface": "steel"
		},
		{
			"at": [
				21.86,
				1.25,
				-3.85
			],
			"size": [
				.06,
				.3,
				.08
			],
			"color": "#c9a24a",
			"surface": "steel"
		},
		{
			"at": [
				21.89,
				.55,
				-3.6
			],
			"size": [
				.03,
				.12,
				2.1
			],
			"color": "#465f53",
			"surface": "wood"
		},
		{
			"at": [
				21.89,
				2.1,
				-3.6
			],
			"size": [
				.03,
				.12,
				2.1
			],
			"color": "#465f53",
			"surface": "wood"
		},
		{
			"at": [
				-21.97,
				3.2,
				-4.4
			],
			"size": [
				.06,
				1.3,
				1
			],
			"color": "#3b2c1e",
			"surface": "furniture"
		},
		{
			"at": [
				-21.93,
				3.92,
				-4.4
			],
			"size": [
				.14,
				.16,
				1.35
			],
			"color": "#c39b63",
			"surface": "plaster"
		},
		{
			"at": [
				-21.91,
				2.48,
				-4.4
			],
			"size": [
				.18,
				.14,
				1.35
			],
			"color": "#c39b63",
			"surface": "plaster"
		},
		{
			"at": [
				-21.94,
				3.2,
				-5.17
			],
			"size": [
				.07,
				1.3,
				.5
			],
			"color": "#4f7f93",
			"surface": "wood"
		},
		{
			"at": [
				-21.94,
				3.2,
				-3.63
			],
			"size": [
				.07,
				1.3,
				.5
			],
			"color": "#4f7f93",
			"surface": "wood"
		},
		{
			"at": [
				-21.93,
				3.2,
				-4.4
			],
			"size": [
				.05,
				1.3,
				.07
			],
			"color": "#7a5b38",
			"surface": "furniture"
		},
		{
			"at": [
				-21.93,
				3.2,
				-4.4
			],
			"size": [
				.05,
				.07,
				1
			],
			"color": "#7a5b38",
			"surface": "furniture"
		},
		{
			"at": [
				21.97,
				3.2,
				4.4
			],
			"size": [
				.06,
				1.3,
				1
			],
			"color": "#3b2c1e",
			"surface": "furniture"
		},
		{
			"at": [
				21.93,
				3.92,
				4.4
			],
			"size": [
				.14,
				.16,
				1.35
			],
			"color": "#c39b63",
			"surface": "plaster"
		},
		{
			"at": [
				21.91,
				2.48,
				4.4
			],
			"size": [
				.18,
				.14,
				1.35
			],
			"color": "#c39b63",
			"surface": "plaster"
		},
		{
			"at": [
				21.94,
				3.2,
				5.17
			],
			"size": [
				.07,
				1.3,
				.5
			],
			"color": "#4f7f93",
			"surface": "wood"
		},
		{
			"at": [
				21.94,
				3.2,
				3.63
			],
			"size": [
				.07,
				1.3,
				.5
			],
			"color": "#4f7f93",
			"surface": "wood"
		},
		{
			"at": [
				21.93,
				3.2,
				4.4
			],
			"size": [
				.05,
				1.3,
				.07
			],
			"color": "#7a5b38",
			"surface": "furniture"
		},
		{
			"at": [
				21.93,
				3.2,
				4.4
			],
			"size": [
				.05,
				.07,
				1
			],
			"color": "#7a5b38",
			"surface": "furniture"
		},
		{
			"at": [
				-21.97,
				3.9,
				0
			],
			"size": [
				.06,
				1.3,
				1
			],
			"color": "#3b2c1e",
			"surface": "furniture"
		},
		{
			"at": [
				-21.93,
				4.62,
				0
			],
			"size": [
				.14,
				.16,
				1.35
			],
			"color": "#c39b63",
			"surface": "plaster"
		},
		{
			"at": [
				-21.91,
				3.18,
				0
			],
			"size": [
				.18,
				.14,
				1.35
			],
			"color": "#c39b63",
			"surface": "plaster"
		},
		{
			"at": [
				-21.94,
				3.9,
				-.77
			],
			"size": [
				.07,
				1.3,
				.5
			],
			"color": "#a5603f",
			"surface": "wood"
		},
		{
			"at": [
				-21.94,
				3.9,
				.77
			],
			"size": [
				.07,
				1.3,
				.5
			],
			"color": "#a5603f",
			"surface": "wood"
		},
		{
			"at": [
				-21.93,
				3.9,
				0
			],
			"size": [
				.05,
				1.3,
				.07
			],
			"color": "#7a5b38",
			"surface": "furniture"
		},
		{
			"at": [
				-21.93,
				3.9,
				0
			],
			"size": [
				.05,
				.07,
				1
			],
			"color": "#7a5b38",
			"surface": "furniture"
		},
		{
			"at": [
				21.97,
				3.9,
				0
			],
			"size": [
				.06,
				1.3,
				1
			],
			"color": "#3b2c1e",
			"surface": "furniture"
		},
		{
			"at": [
				21.93,
				4.62,
				0
			],
			"size": [
				.14,
				.16,
				1.35
			],
			"color": "#c39b63",
			"surface": "plaster"
		},
		{
			"at": [
				21.91,
				3.18,
				0
			],
			"size": [
				.18,
				.14,
				1.35
			],
			"color": "#c39b63",
			"surface": "plaster"
		},
		{
			"at": [
				21.94,
				3.9,
				.77
			],
			"size": [
				.07,
				1.3,
				.5
			],
			"color": "#a5603f",
			"surface": "wood"
		},
		{
			"at": [
				21.94,
				3.9,
				-.77
			],
			"size": [
				.07,
				1.3,
				.5
			],
			"color": "#a5603f",
			"surface": "wood"
		},
		{
			"at": [
				21.93,
				3.9,
				0
			],
			"size": [
				.05,
				1.3,
				.07
			],
			"color": "#7a5b38",
			"surface": "furniture"
		},
		{
			"at": [
				21.93,
				3.9,
				0
			],
			"size": [
				.05,
				.07,
				1
			],
			"color": "#7a5b38",
			"surface": "furniture"
		},
		{
			"at": [
				-15.717,
				3.3,
				13.5
			],
			"size": [
				.429,
				.07,
				1
			],
			"color": "#b5533c",
			"surface": "fabric"
		},
		{
			"at": [
				-15.717,
				3.18,
				13.02
			],
			"size": [
				.429,
				.2,
				.05
			],
			"color": "#b5533c",
			"surface": "fabric"
		},
		{
			"at": [
				-16.15,
				3.3,
				13.5
			],
			"size": [
				.429,
				.07,
				1
			],
			"color": "#e9dcc0",
			"surface": "fabric"
		},
		{
			"at": [
				-16.15,
				3.18,
				13.02
			],
			"size": [
				.429,
				.2,
				.05
			],
			"color": "#e9dcc0",
			"surface": "fabric"
		},
		{
			"at": [
				-16.583,
				3.3,
				13.5
			],
			"size": [
				.429,
				.07,
				1
			],
			"color": "#b5533c",
			"surface": "fabric"
		},
		{
			"at": [
				-16.583,
				3.18,
				13.02
			],
			"size": [
				.429,
				.2,
				.05
			],
			"color": "#b5533c",
			"surface": "fabric"
		},
		{
			"at": [
				-17.017,
				3.3,
				13.5
			],
			"size": [
				.429,
				.07,
				1
			],
			"color": "#e9dcc0",
			"surface": "fabric"
		},
		{
			"at": [
				-17.017,
				3.18,
				13.02
			],
			"size": [
				.429,
				.2,
				.05
			],
			"color": "#e9dcc0",
			"surface": "fabric"
		},
		{
			"at": [
				-17.45,
				3.3,
				13.5
			],
			"size": [
				.429,
				.07,
				1
			],
			"color": "#b5533c",
			"surface": "fabric"
		},
		{
			"at": [
				-17.45,
				3.18,
				13.02
			],
			"size": [
				.429,
				.2,
				.05
			],
			"color": "#b5533c",
			"surface": "fabric"
		},
		{
			"at": [
				-17.883,
				3.3,
				13.5
			],
			"size": [
				.429,
				.07,
				1
			],
			"color": "#e9dcc0",
			"surface": "fabric"
		},
		{
			"at": [
				-17.883,
				3.18,
				13.02
			],
			"size": [
				.429,
				.2,
				.05
			],
			"color": "#e9dcc0",
			"surface": "fabric"
		},
		{
			"at": [
				-16.8,
				2,
				13.97
			],
			"size": [
				1,
				1.3,
				.06
			],
			"color": "#3b2c1e",
			"surface": "furniture"
		},
		{
			"at": [
				-16.8,
				2.72,
				13.93
			],
			"size": [
				1.35,
				.16,
				.14
			],
			"color": "#c39b63",
			"surface": "plaster"
		},
		{
			"at": [
				-16.8,
				1.28,
				13.91
			],
			"size": [
				1.35,
				.14,
				.18
			],
			"color": "#c39b63",
			"surface": "plaster"
		},
		{
			"at": [
				-16.03,
				2,
				13.94
			],
			"size": [
				.5,
				1.3,
				.07
			],
			"color": "#4f7f93",
			"surface": "wood"
		},
		{
			"at": [
				-17.57,
				2,
				13.94
			],
			"size": [
				.5,
				1.3,
				.07
			],
			"color": "#4f7f93",
			"surface": "wood"
		},
		{
			"at": [
				-16.8,
				2,
				13.93
			],
			"size": [
				.07,
				1.3,
				.05
			],
			"color": "#7a5b38",
			"surface": "furniture"
		},
		{
			"at": [
				-16.8,
				2,
				13.93
			],
			"size": [
				1,
				.07,
				.05
			],
			"color": "#7a5b38",
			"surface": "furniture"
		},
		{
			"at": [
				17.883,
				3.3,
				13.5
			],
			"size": [
				.429,
				.07,
				1
			],
			"color": "#b5533c",
			"surface": "fabric"
		},
		{
			"at": [
				17.883,
				3.18,
				13.02
			],
			"size": [
				.429,
				.2,
				.05
			],
			"color": "#b5533c",
			"surface": "fabric"
		},
		{
			"at": [
				17.45,
				3.3,
				13.5
			],
			"size": [
				.429,
				.07,
				1
			],
			"color": "#e9dcc0",
			"surface": "fabric"
		},
		{
			"at": [
				17.45,
				3.18,
				13.02
			],
			"size": [
				.429,
				.2,
				.05
			],
			"color": "#e9dcc0",
			"surface": "fabric"
		},
		{
			"at": [
				17.017,
				3.3,
				13.5
			],
			"size": [
				.429,
				.07,
				1
			],
			"color": "#b5533c",
			"surface": "fabric"
		},
		{
			"at": [
				17.017,
				3.18,
				13.02
			],
			"size": [
				.429,
				.2,
				.05
			],
			"color": "#b5533c",
			"surface": "fabric"
		},
		{
			"at": [
				16.583,
				3.3,
				13.5
			],
			"size": [
				.429,
				.07,
				1
			],
			"color": "#e9dcc0",
			"surface": "fabric"
		},
		{
			"at": [
				16.583,
				3.18,
				13.02
			],
			"size": [
				.429,
				.2,
				.05
			],
			"color": "#e9dcc0",
			"surface": "fabric"
		},
		{
			"at": [
				16.15,
				3.3,
				13.5
			],
			"size": [
				.429,
				.07,
				1
			],
			"color": "#b5533c",
			"surface": "fabric"
		},
		{
			"at": [
				16.15,
				3.18,
				13.02
			],
			"size": [
				.429,
				.2,
				.05
			],
			"color": "#b5533c",
			"surface": "fabric"
		},
		{
			"at": [
				15.717,
				3.3,
				13.5
			],
			"size": [
				.429,
				.07,
				1
			],
			"color": "#e9dcc0",
			"surface": "fabric"
		},
		{
			"at": [
				15.717,
				3.18,
				13.02
			],
			"size": [
				.429,
				.2,
				.05
			],
			"color": "#e9dcc0",
			"surface": "fabric"
		},
		{
			"at": [
				16.8,
				2,
				13.97
			],
			"size": [
				1,
				1.3,
				.06
			],
			"color": "#3b2c1e",
			"surface": "furniture"
		},
		{
			"at": [
				16.8,
				2.72,
				13.93
			],
			"size": [
				1.35,
				.16,
				.14
			],
			"color": "#c39b63",
			"surface": "plaster"
		},
		{
			"at": [
				16.8,
				1.28,
				13.91
			],
			"size": [
				1.35,
				.14,
				.18
			],
			"color": "#c39b63",
			"surface": "plaster"
		},
		{
			"at": [
				17.57,
				2,
				13.94
			],
			"size": [
				.5,
				1.3,
				.07
			],
			"color": "#4f7f93",
			"surface": "wood"
		},
		{
			"at": [
				16.03,
				2,
				13.94
			],
			"size": [
				.5,
				1.3,
				.07
			],
			"color": "#4f7f93",
			"surface": "wood"
		},
		{
			"at": [
				16.8,
				2,
				13.93
			],
			"size": [
				.07,
				1.3,
				.05
			],
			"color": "#7a5b38",
			"surface": "furniture"
		},
		{
			"at": [
				16.8,
				2,
				13.93
			],
			"size": [
				1,
				.07,
				.05
			],
			"color": "#7a5b38",
			"surface": "furniture"
		},
		{
			"at": [
				-17,
				3.2,
				-14.47
			],
			"size": [
				1,
				1.3,
				.06
			],
			"color": "#3b2c1e",
			"surface": "furniture"
		},
		{
			"at": [
				-17,
				3.92,
				-14.43
			],
			"size": [
				1.35,
				.16,
				.14
			],
			"color": "#c39b63",
			"surface": "plaster"
		},
		{
			"at": [
				-17,
				2.48,
				-14.41
			],
			"size": [
				1.35,
				.14,
				.18
			],
			"color": "#c39b63",
			"surface": "plaster"
		},
		{
			"at": [
				-17.77,
				3.2,
				-14.44
			],
			"size": [
				.5,
				1.3,
				.07
			],
			"color": "#a5603f",
			"surface": "wood"
		},
		{
			"at": [
				-16.23,
				3.2,
				-14.44
			],
			"size": [
				.5,
				1.3,
				.07
			],
			"color": "#a5603f",
			"surface": "wood"
		},
		{
			"at": [
				-17,
				3.2,
				-14.43
			],
			"size": [
				.07,
				1.3,
				.05
			],
			"color": "#7a5b38",
			"surface": "furniture"
		},
		{
			"at": [
				-17,
				3.2,
				-14.43
			],
			"size": [
				1,
				.07,
				.05
			],
			"color": "#7a5b38",
			"surface": "furniture"
		},
		{
			"at": [
				17,
				3.2,
				-14.47
			],
			"size": [
				1,
				1.3,
				.06
			],
			"color": "#3b2c1e",
			"surface": "furniture"
		},
		{
			"at": [
				17,
				3.92,
				-14.43
			],
			"size": [
				1.35,
				.16,
				.14
			],
			"color": "#c39b63",
			"surface": "plaster"
		},
		{
			"at": [
				17,
				2.48,
				-14.41
			],
			"size": [
				1.35,
				.14,
				.18
			],
			"color": "#c39b63",
			"surface": "plaster"
		},
		{
			"at": [
				16.23,
				3.2,
				-14.44
			],
			"size": [
				.5,
				1.3,
				.07
			],
			"color": "#a5603f",
			"surface": "wood"
		},
		{
			"at": [
				17.77,
				3.2,
				-14.44
			],
			"size": [
				.5,
				1.3,
				.07
			],
			"color": "#a5603f",
			"surface": "wood"
		},
		{
			"at": [
				17,
				3.2,
				-14.43
			],
			"size": [
				.07,
				1.3,
				.05
			],
			"color": "#7a5b38",
			"surface": "furniture"
		},
		{
			"at": [
				17,
				3.2,
				-14.43
			],
			"size": [
				1,
				.07,
				.05
			],
			"color": "#7a5b38",
			"surface": "furniture"
		},
		{
			"at": [
				-6,
				4.2,
				-14.47
			],
			"size": [
				1,
				1.3,
				.06
			],
			"color": "#3b2c1e",
			"surface": "furniture"
		},
		{
			"at": [
				-6,
				4.92,
				-14.43
			],
			"size": [
				1.35,
				.16,
				.14
			],
			"color": "#c39b63",
			"surface": "plaster"
		},
		{
			"at": [
				-6,
				3.48,
				-14.41
			],
			"size": [
				1.35,
				.14,
				.18
			],
			"color": "#c39b63",
			"surface": "plaster"
		},
		{
			"at": [
				-6.77,
				4.2,
				-14.44
			],
			"size": [
				.5,
				1.3,
				.07
			],
			"color": "#4f7f93",
			"surface": "wood"
		},
		{
			"at": [
				-5.23,
				4.2,
				-14.44
			],
			"size": [
				.5,
				1.3,
				.07
			],
			"color": "#4f7f93",
			"surface": "wood"
		},
		{
			"at": [
				-6,
				4.2,
				-14.43
			],
			"size": [
				.07,
				1.3,
				.05
			],
			"color": "#7a5b38",
			"surface": "furniture"
		},
		{
			"at": [
				-6,
				4.2,
				-14.43
			],
			"size": [
				1,
				.07,
				.05
			],
			"color": "#7a5b38",
			"surface": "furniture"
		},
		{
			"at": [
				-2,
				4.2,
				-14.47
			],
			"size": [
				1,
				1.3,
				.06
			],
			"color": "#3b2c1e",
			"surface": "furniture"
		},
		{
			"at": [
				-2,
				4.92,
				-14.43
			],
			"size": [
				1.35,
				.16,
				.14
			],
			"color": "#c39b63",
			"surface": "plaster"
		},
		{
			"at": [
				-2,
				3.48,
				-14.41
			],
			"size": [
				1.35,
				.14,
				.18
			],
			"color": "#c39b63",
			"surface": "plaster"
		},
		{
			"at": [
				-2.77,
				4.2,
				-14.44
			],
			"size": [
				.5,
				1.3,
				.07
			],
			"color": "#4f7f93",
			"surface": "wood"
		},
		{
			"at": [
				-1.23,
				4.2,
				-14.44
			],
			"size": [
				.5,
				1.3,
				.07
			],
			"color": "#4f7f93",
			"surface": "wood"
		},
		{
			"at": [
				-2,
				4.2,
				-14.43
			],
			"size": [
				.07,
				1.3,
				.05
			],
			"color": "#7a5b38",
			"surface": "furniture"
		},
		{
			"at": [
				-2,
				4.2,
				-14.43
			],
			"size": [
				1,
				.07,
				.05
			],
			"color": "#7a5b38",
			"surface": "furniture"
		},
		{
			"at": [
				2,
				4.2,
				-14.47
			],
			"size": [
				1,
				1.3,
				.06
			],
			"color": "#3b2c1e",
			"surface": "furniture"
		},
		{
			"at": [
				2,
				4.92,
				-14.43
			],
			"size": [
				1.35,
				.16,
				.14
			],
			"color": "#c39b63",
			"surface": "plaster"
		},
		{
			"at": [
				2,
				3.48,
				-14.41
			],
			"size": [
				1.35,
				.14,
				.18
			],
			"color": "#c39b63",
			"surface": "plaster"
		},
		{
			"at": [
				1.23,
				4.2,
				-14.44
			],
			"size": [
				.5,
				1.3,
				.07
			],
			"color": "#4f7f93",
			"surface": "wood"
		},
		{
			"at": [
				2.77,
				4.2,
				-14.44
			],
			"size": [
				.5,
				1.3,
				.07
			],
			"color": "#4f7f93",
			"surface": "wood"
		},
		{
			"at": [
				2,
				4.2,
				-14.43
			],
			"size": [
				.07,
				1.3,
				.05
			],
			"color": "#7a5b38",
			"surface": "furniture"
		},
		{
			"at": [
				2,
				4.2,
				-14.43
			],
			"size": [
				1,
				.07,
				.05
			],
			"color": "#7a5b38",
			"surface": "furniture"
		},
		{
			"at": [
				6,
				4.2,
				-14.47
			],
			"size": [
				1,
				1.3,
				.06
			],
			"color": "#3b2c1e",
			"surface": "furniture"
		},
		{
			"at": [
				6,
				4.92,
				-14.43
			],
			"size": [
				1.35,
				.16,
				.14
			],
			"color": "#c39b63",
			"surface": "plaster"
		},
		{
			"at": [
				6,
				3.48,
				-14.41
			],
			"size": [
				1.35,
				.14,
				.18
			],
			"color": "#c39b63",
			"surface": "plaster"
		},
		{
			"at": [
				5.23,
				4.2,
				-14.44
			],
			"size": [
				.5,
				1.3,
				.07
			],
			"color": "#4f7f93",
			"surface": "wood"
		},
		{
			"at": [
				6.77,
				4.2,
				-14.44
			],
			"size": [
				.5,
				1.3,
				.07
			],
			"color": "#4f7f93",
			"surface": "wood"
		},
		{
			"at": [
				6,
				4.2,
				-14.43
			],
			"size": [
				.07,
				1.3,
				.05
			],
			"color": "#7a5b38",
			"surface": "furniture"
		},
		{
			"at": [
				6,
				4.2,
				-14.43
			],
			"size": [
				1,
				.07,
				.05
			],
			"color": "#7a5b38",
			"surface": "furniture"
		},
		{
			"at": [
				-7,
				3,
				13.97
			],
			"size": [
				1,
				1.3,
				.06
			],
			"color": "#3b2c1e",
			"surface": "furniture"
		},
		{
			"at": [
				-7,
				3.72,
				13.93
			],
			"size": [
				1.35,
				.16,
				.14
			],
			"color": "#c39b63",
			"surface": "plaster"
		},
		{
			"at": [
				-7,
				2.28,
				13.91
			],
			"size": [
				1.35,
				.14,
				.18
			],
			"color": "#c39b63",
			"surface": "plaster"
		},
		{
			"at": [
				-6.23,
				3,
				13.94
			],
			"size": [
				.5,
				1.3,
				.07
			],
			"color": "#a5603f",
			"surface": "wood"
		},
		{
			"at": [
				-7.77,
				3,
				13.94
			],
			"size": [
				.5,
				1.3,
				.07
			],
			"color": "#a5603f",
			"surface": "wood"
		},
		{
			"at": [
				-7,
				3,
				13.93
			],
			"size": [
				.07,
				1.3,
				.05
			],
			"color": "#7a5b38",
			"surface": "furniture"
		},
		{
			"at": [
				-7,
				3,
				13.93
			],
			"size": [
				1,
				.07,
				.05
			],
			"color": "#7a5b38",
			"surface": "furniture"
		},
		{
			"at": [
				0,
				3,
				13.97
			],
			"size": [
				1,
				1.3,
				.06
			],
			"color": "#3b2c1e",
			"surface": "furniture"
		},
		{
			"at": [
				0,
				3.72,
				13.93
			],
			"size": [
				1.35,
				.16,
				.14
			],
			"color": "#c39b63",
			"surface": "plaster"
		},
		{
			"at": [
				0,
				2.28,
				13.91
			],
			"size": [
				1.35,
				.14,
				.18
			],
			"color": "#c39b63",
			"surface": "plaster"
		},
		{
			"at": [
				.77,
				3,
				13.94
			],
			"size": [
				.5,
				1.3,
				.07
			],
			"color": "#a5603f",
			"surface": "wood"
		},
		{
			"at": [
				-.77,
				3,
				13.94
			],
			"size": [
				.5,
				1.3,
				.07
			],
			"color": "#a5603f",
			"surface": "wood"
		},
		{
			"at": [
				0,
				3,
				13.93
			],
			"size": [
				.07,
				1.3,
				.05
			],
			"color": "#7a5b38",
			"surface": "furniture"
		},
		{
			"at": [
				0,
				3,
				13.93
			],
			"size": [
				1,
				.07,
				.05
			],
			"color": "#7a5b38",
			"surface": "furniture"
		},
		{
			"at": [
				7,
				3,
				13.97
			],
			"size": [
				1,
				1.3,
				.06
			],
			"color": "#3b2c1e",
			"surface": "furniture"
		},
		{
			"at": [
				7,
				3.72,
				13.93
			],
			"size": [
				1.35,
				.16,
				.14
			],
			"color": "#c39b63",
			"surface": "plaster"
		},
		{
			"at": [
				7,
				2.28,
				13.91
			],
			"size": [
				1.35,
				.14,
				.18
			],
			"color": "#c39b63",
			"surface": "plaster"
		},
		{
			"at": [
				7.77,
				3,
				13.94
			],
			"size": [
				.5,
				1.3,
				.07
			],
			"color": "#a5603f",
			"surface": "wood"
		},
		{
			"at": [
				6.23,
				3,
				13.94
			],
			"size": [
				.5,
				1.3,
				.07
			],
			"color": "#a5603f",
			"surface": "wood"
		},
		{
			"at": [
				7,
				3,
				13.93
			],
			"size": [
				.07,
				1.3,
				.05
			],
			"color": "#7a5b38",
			"surface": "furniture"
		},
		{
			"at": [
				7,
				3,
				13.93
			],
			"size": [
				1,
				.07,
				.05
			],
			"color": "#7a5b38",
			"surface": "furniture"
		},
		{
			"at": [
				-17,
				4.5,
				-19
			],
			"size": [
				8,
				9,
				7
			],
			"color": "#d8b27a",
			"surface": "plaster"
		},
		{
			"at": [
				-17,
				9.12,
				-19
			],
			"size": [
				8.3,
				.26,
				7.3
			],
			"color": "#b98f5b",
			"surface": "wood"
		},
		{
			"at": [
				-19.8,
				7.5,
				-15.48
			],
			"size": [
				.8,
				1.1,
				.06
			],
			"color": "#4a3827",
			"surface": "furniture"
		},
		{
			"at": [
				-17.6,
				7.5,
				-15.48
			],
			"size": [
				.8,
				1.1,
				.06
			],
			"color": "#4a3827",
			"surface": "furniture"
		},
		{
			"at": [
				-15.4,
				7.5,
				-15.48
			],
			"size": [
				.8,
				1.1,
				.06
			],
			"color": "#4a3827",
			"surface": "furniture"
		},
		{
			"at": [
				-6,
				4,
				-20
			],
			"size": [
				9,
				8,
				8
			],
			"color": "#e2c491",
			"surface": "plaster"
		},
		{
			"at": [
				-6,
				8.12,
				-20
			],
			"size": [
				9.3,
				.26,
				8.3
			],
			"color": "#b98f5b",
			"surface": "wood"
		},
		{
			"at": [
				-9.3,
				6.5,
				-15.98
			],
			"size": [
				.8,
				1.1,
				.06
			],
			"color": "#4a3827",
			"surface": "furniture"
		},
		{
			"at": [
				-7.1,
				6.5,
				-15.98
			],
			"size": [
				.8,
				1.1,
				.06
			],
			"color": "#4a3827",
			"surface": "furniture"
		},
		{
			"at": [
				-4.9,
				6.5,
				-15.98
			],
			"size": [
				.8,
				1.1,
				.06
			],
			"color": "#4a3827",
			"surface": "furniture"
		},
		{
			"at": [
				-2.7,
				6.5,
				-15.98
			],
			"size": [
				.8,
				1.1,
				.06
			],
			"color": "#4a3827",
			"surface": "furniture"
		},
		{
			"at": [
				5,
				5.25,
				-19.5
			],
			"size": [
				7,
				10.5,
				7
			],
			"color": "#cfa66c",
			"surface": "plaster"
		},
		{
			"at": [
				5,
				10.62,
				-19.5
			],
			"size": [
				7.3,
				.26,
				7.3
			],
			"color": "#b98f5b",
			"surface": "wood"
		},
		{
			"at": [
				2.7,
				9,
				-15.98
			],
			"size": [
				.8,
				1.1,
				.06
			],
			"color": "#4a3827",
			"surface": "furniture"
		},
		{
			"at": [
				4.9,
				9,
				-15.98
			],
			"size": [
				.8,
				1.1,
				.06
			],
			"color": "#4a3827",
			"surface": "furniture"
		},
		{
			"at": [
				7.1,
				9,
				-15.98
			],
			"size": [
				.8,
				1.1,
				.06
			],
			"color": "#4a3827",
			"surface": "furniture"
		},
		{
			"at": [
				15,
				4.3,
				-20
			],
			"size": [
				10,
				8.6,
				8
			],
			"color": "#dcb883",
			"surface": "plaster"
		},
		{
			"at": [
				15,
				8.72,
				-20
			],
			"size": [
				10.3,
				.26,
				8.3
			],
			"color": "#b98f5b",
			"surface": "wood"
		},
		{
			"at": [
				11.2,
				7.1,
				-15.98
			],
			"size": [
				.8,
				1.1,
				.06
			],
			"color": "#4a3827",
			"surface": "furniture"
		},
		{
			"at": [
				13.4,
				7.1,
				-15.98
			],
			"size": [
				.8,
				1.1,
				.06
			],
			"color": "#4a3827",
			"surface": "furniture"
		},
		{
			"at": [
				15.6,
				7.1,
				-15.98
			],
			"size": [
				.8,
				1.1,
				.06
			],
			"color": "#4a3827",
			"surface": "furniture"
		},
		{
			"at": [
				17.8,
				7.1,
				-15.98
			],
			"size": [
				.8,
				1.1,
				.06
			],
			"color": "#4a3827",
			"surface": "furniture"
		},
		{
			"at": [
				-15,
				4.2,
				18.5
			],
			"size": [
				10,
				8.4,
				7
			],
			"color": "#e2c491",
			"surface": "plaster"
		},
		{
			"at": [
				-15,
				8.52,
				18.5
			],
			"size": [
				10.3,
				.26,
				7.3
			],
			"color": "#b98f5b",
			"surface": "wood"
		},
		{
			"at": [
				-18.8,
				6.9,
				14.98
			],
			"size": [
				.8,
				1.1,
				.06
			],
			"color": "#4a3827",
			"surface": "furniture"
		},
		{
			"at": [
				-16.6,
				6.9,
				14.98
			],
			"size": [
				.8,
				1.1,
				.06
			],
			"color": "#4a3827",
			"surface": "furniture"
		},
		{
			"at": [
				-14.4,
				6.9,
				14.98
			],
			"size": [
				.8,
				1.1,
				.06
			],
			"color": "#4a3827",
			"surface": "furniture"
		},
		{
			"at": [
				-12.2,
				6.9,
				14.98
			],
			"size": [
				.8,
				1.1,
				.06
			],
			"color": "#4a3827",
			"surface": "furniture"
		},
		{
			"at": [
				-3,
				5,
				19.5
			],
			"size": [
				8,
				10,
				8
			],
			"color": "#d2aa72",
			"surface": "plaster"
		},
		{
			"at": [
				-3,
				10.12,
				19.5
			],
			"size": [
				8.3,
				.26,
				8.3
			],
			"color": "#b98f5b",
			"surface": "wood"
		},
		{
			"at": [
				-5.8,
				8.5,
				15.48
			],
			"size": [
				.8,
				1.1,
				.06
			],
			"color": "#4a3827",
			"surface": "furniture"
		},
		{
			"at": [
				-3.6,
				8.5,
				15.48
			],
			"size": [
				.8,
				1.1,
				.06
			],
			"color": "#4a3827",
			"surface": "furniture"
		},
		{
			"at": [
				-1.4,
				8.5,
				15.48
			],
			"size": [
				.8,
				1.1,
				.06
			],
			"color": "#4a3827",
			"surface": "furniture"
		},
		{
			"at": [
				8,
				4,
				18.5
			],
			"size": [
				9,
				8,
				7
			],
			"color": "#dfbf8b",
			"surface": "plaster"
		},
		{
			"at": [
				8,
				8.12,
				18.5
			],
			"size": [
				9.3,
				.26,
				7.3
			],
			"color": "#b98f5b",
			"surface": "wood"
		},
		{
			"at": [
				4.7,
				6.5,
				14.98
			],
			"size": [
				.8,
				1.1,
				.06
			],
			"color": "#4a3827",
			"surface": "furniture"
		},
		{
			"at": [
				6.9,
				6.5,
				14.98
			],
			"size": [
				.8,
				1.1,
				.06
			],
			"color": "#4a3827",
			"surface": "furniture"
		},
		{
			"at": [
				9.1,
				6.5,
				14.98
			],
			"size": [
				.8,
				1.1,
				.06
			],
			"color": "#4a3827",
			"surface": "furniture"
		},
		{
			"at": [
				11.3,
				6.5,
				14.98
			],
			"size": [
				.8,
				1.1,
				.06
			],
			"color": "#4a3827",
			"surface": "furniture"
		},
		{
			"at": [
				18.5,
				4.8,
				19
			],
			"size": [
				7,
				9.6,
				8
			],
			"color": "#cfa66c",
			"surface": "plaster"
		},
		{
			"at": [
				18.5,
				9.72,
				19
			],
			"size": [
				7.3,
				.26,
				8.3
			],
			"color": "#b98f5b",
			"surface": "wood"
		},
		{
			"at": [
				16.2,
				8.1,
				14.98
			],
			"size": [
				.8,
				1.1,
				.06
			],
			"color": "#4a3827",
			"surface": "furniture"
		},
		{
			"at": [
				18.4,
				8.1,
				14.98
			],
			"size": [
				.8,
				1.1,
				.06
			],
			"color": "#4a3827",
			"surface": "furniture"
		},
		{
			"at": [
				20.6,
				8.1,
				14.98
			],
			"size": [
				.8,
				1.1,
				.06
			],
			"color": "#4a3827",
			"surface": "furniture"
		},
		{
			"at": [
				-27,
				4.3,
				-8
			],
			"size": [
				7,
				8.6,
				8.6
			],
			"color": "#d8b27a",
			"surface": "plaster"
		},
		{
			"at": [
				-27,
				8.72,
				-8
			],
			"size": [
				7.3,
				.26,
				8.9
			],
			"color": "#b98f5b",
			"surface": "wood"
		},
		{
			"at": [
				-27,
				4.9,
				1
			],
			"size": [
				7,
				9.8,
				8.6
			],
			"color": "#d8b27a",
			"surface": "plaster"
		},
		{
			"at": [
				-27,
				9.92,
				1
			],
			"size": [
				7.3,
				.26,
				8.9
			],
			"color": "#b98f5b",
			"surface": "wood"
		},
		{
			"at": [
				-27,
				4,
				9
			],
			"size": [
				7,
				8,
				8.6
			],
			"color": "#d8b27a",
			"surface": "plaster"
		},
		{
			"at": [
				-27,
				8.12,
				9
			],
			"size": [
				7.3,
				.26,
				8.9
			],
			"color": "#b98f5b",
			"surface": "wood"
		},
		{
			"at": [
				27,
				4.3,
				-8
			],
			"size": [
				7,
				8.6,
				8.6
			],
			"color": "#d8b27a",
			"surface": "plaster"
		},
		{
			"at": [
				27,
				8.72,
				-8
			],
			"size": [
				7.3,
				.26,
				8.9
			],
			"color": "#b98f5b",
			"surface": "wood"
		},
		{
			"at": [
				27,
				4.9,
				1
			],
			"size": [
				7,
				9.8,
				8.6
			],
			"color": "#d8b27a",
			"surface": "plaster"
		},
		{
			"at": [
				27,
				9.92,
				1
			],
			"size": [
				7.3,
				.26,
				8.9
			],
			"color": "#b98f5b",
			"surface": "wood"
		},
		{
			"at": [
				27,
				4,
				9
			],
			"size": [
				7,
				8,
				8.6
			],
			"color": "#d8b27a",
			"surface": "plaster"
		},
		{
			"at": [
				27,
				8.12,
				9
			],
			"size": [
				7.3,
				.26,
				8.9
			],
			"color": "#b98f5b",
			"surface": "wood"
		},
		{
			"at": [
				27,
				9,
				-13.5
			],
			"size": [
				3.4,
				18,
				3.4
			],
			"color": "#e4c998",
			"surface": "sandstone"
		},
		{
			"at": [
				27,
				18.2,
				-13.5
			],
			"size": [
				4.2,
				.5,
				4.2
			],
			"color": "#b98f5b",
			"surface": "wood"
		},
		{
			"at": [
				27,
				19.6,
				-13.5
			],
			"size": [
				2.6,
				2.4,
				2.6
			],
			"color": "#e4c998",
			"surface": "plaster"
		},
		{
			"at": [
				27,
				21,
				-13.5
			],
			"size": [
				3.2,
				.4,
				3.2
			],
			"color": "#a5603f",
			"surface": "fabric"
		},
		{
			"at": [
				27,
				21.6,
				-13.5
			],
			"size": [
				2,
				.9,
				2
			],
			"color": "#a5603f",
			"surface": "fabric"
		},
		{
			"at": [
				-11,
				5.876,
				-7.8
			],
			"size": [
				1,
				.03,
				.03
			],
			"color": "#3a3128",
			"surface": "steel"
		},
		{
			"at": [
				-10,
				5.75,
				-7.8
			],
			"size": [
				1,
				.03,
				.03
			],
			"color": "#3a3128",
			"surface": "steel"
		},
		{
			"at": [
				-9,
				5.636,
				-7.8
			],
			"size": [
				1,
				.03,
				.03
			],
			"color": "#3a3128",
			"surface": "steel"
		},
		{
			"at": [
				-8,
				5.534,
				-7.8
			],
			"size": [
				1,
				.03,
				.03
			],
			"color": "#3a3128",
			"surface": "steel"
		},
		{
			"at": [
				-7,
				5.444,
				-7.8
			],
			"size": [
				1,
				.03,
				.03
			],
			"color": "#3a3128",
			"surface": "steel"
		},
		{
			"at": [
				-6,
				5.366,
				-7.8
			],
			"size": [
				1,
				.03,
				.03
			],
			"color": "#3a3128",
			"surface": "steel"
		},
		{
			"at": [
				-5,
				5.3,
				-7.8
			],
			"size": [
				1,
				.03,
				.03
			],
			"color": "#3a3128",
			"surface": "steel"
		},
		{
			"at": [
				-4,
				5.246,
				-7.8
			],
			"size": [
				1,
				.03,
				.03
			],
			"color": "#3a3128",
			"surface": "steel"
		},
		{
			"at": [
				-3,
				5.204,
				-7.8
			],
			"size": [
				1,
				.03,
				.03
			],
			"color": "#3a3128",
			"surface": "steel"
		},
		{
			"at": [
				-2,
				5.174,
				-7.8
			],
			"size": [
				1,
				.03,
				.03
			],
			"color": "#3a3128",
			"surface": "steel"
		},
		{
			"at": [
				-1,
				5.156,
				-7.8
			],
			"size": [
				1,
				.03,
				.03
			],
			"color": "#3a3128",
			"surface": "steel"
		},
		{
			"at": [
				0,
				5.15,
				-7.8
			],
			"size": [
				1,
				.03,
				.03
			],
			"color": "#3a3128",
			"surface": "steel"
		},
		{
			"at": [
				1,
				5.156,
				-7.8
			],
			"size": [
				1,
				.03,
				.03
			],
			"color": "#3a3128",
			"surface": "steel"
		},
		{
			"at": [
				2,
				5.174,
				-7.8
			],
			"size": [
				1,
				.03,
				.03
			],
			"color": "#3a3128",
			"surface": "steel"
		},
		{
			"at": [
				3,
				5.204,
				-7.8
			],
			"size": [
				1,
				.03,
				.03
			],
			"color": "#3a3128",
			"surface": "steel"
		},
		{
			"at": [
				4,
				5.246,
				-7.8
			],
			"size": [
				1,
				.03,
				.03
			],
			"color": "#3a3128",
			"surface": "steel"
		},
		{
			"at": [
				5,
				5.3,
				-7.8
			],
			"size": [
				1,
				.03,
				.03
			],
			"color": "#3a3128",
			"surface": "steel"
		},
		{
			"at": [
				6,
				5.366,
				-7.8
			],
			"size": [
				1,
				.03,
				.03
			],
			"color": "#3a3128",
			"surface": "steel"
		},
		{
			"at": [
				7,
				5.444,
				-7.8
			],
			"size": [
				1,
				.03,
				.03
			],
			"color": "#3a3128",
			"surface": "steel"
		},
		{
			"at": [
				8,
				5.534,
				-7.8
			],
			"size": [
				1,
				.03,
				.03
			],
			"color": "#3a3128",
			"surface": "steel"
		},
		{
			"at": [
				9,
				5.636,
				-7.8
			],
			"size": [
				1,
				.03,
				.03
			],
			"color": "#3a3128",
			"surface": "steel"
		},
		{
			"at": [
				10,
				5.75,
				-7.8
			],
			"size": [
				1,
				.03,
				.03
			],
			"color": "#3a3128",
			"surface": "steel"
		},
		{
			"at": [
				11,
				5.876,
				-7.8
			],
			"size": [
				1,
				.03,
				.03
			],
			"color": "#3a3128",
			"surface": "steel"
		},
		{
			"at": [
				-21.3,
				.04,
				8.3
			],
			"size": [
				1.4,
				.08,
				1.4
			],
			"color": "#d9bd8a",
			"surface": "sand"
		},
		{
			"at": [
				-21.55,
				.1,
				8.3
			],
			"size": [
				.7,
				.12,
				.7
			],
			"color": "#d9bd8a",
			"surface": "sand"
		},
		{
			"at": [
				21.3,
				.04,
				-8.3
			],
			"size": [
				1.4,
				.08,
				1.4
			],
			"color": "#d9bd8a",
			"surface": "sand"
		},
		{
			"at": [
				21.55,
				.1,
				-8.3
			],
			"size": [
				.7,
				.12,
				.7
			],
			"color": "#d9bd8a",
			"surface": "sand"
		},
		{
			"at": [
				-19.4,
				.04,
				-13.9
			],
			"size": [
				1.2,
				.08,
				1.2
			],
			"color": "#d9bd8a",
			"surface": "sand"
		},
		{
			"at": [
				-19.65,
				.1,
				-13.9
			],
			"size": [
				.6,
				.12,
				.6
			],
			"color": "#d9bd8a",
			"surface": "sand"
		},
		{
			"at": [
				19.4,
				.04,
				13.4
			],
			"size": [
				1.2,
				.08,
				1.2
			],
			"color": "#d9bd8a",
			"surface": "sand"
		},
		{
			"at": [
				19.65,
				.1,
				13.4
			],
			"size": [
				.6,
				.12,
				.6
			],
			"color": "#d9bd8a",
			"surface": "sand"
		}
	]
};
var range_default = {
	about: "The shooting range: a hall with the two free stores, five lanes of 45 metres, and two training rooms behind doors.",
	wallTop: 5,
	look: {
		"sky": "#8f979f",
		"skyTop": "#8f979f",
		"floor": {
			"color": "#8f959b",
			"surface": "concrete"
		},
		"wall": {
			"color": "#c3c8cd",
			"surface": "brick"
		},
		"step": {
			"color": "#8f959b",
			"surface": "concrete"
		},
		"trim": {
			"foot": {
				"color": "#3a3f45",
				"surface": "concrete"
			},
			"footHeight": .14,
			"top": {
				"color": "#4b5158",
				"surface": "concrete"
			},
			"topHeight": .22,
			"thick": .03
		}
	},
	floors: [
		{
			"name": "Hall with the stores",
			"shape": [
				[-9, 4],
				[9, 4],
				[9, 16],
				[-9, 16]
			],
			"height": 0,
			"roof": 5,
			"paint": {
				"color": "#9d9489",
				"surface": "tiles"
			},
			"walls": {
				"color": "#b7aea2",
				"surface": "brick"
			}
		},
		{
			"name": "Lanes",
			"shape": [
				[-9, -46],
				[9, -46],
				[9, 4],
				[-9, 4]
			],
			"height": 0,
			"roof": 5
		},
		{
			"name": "First doorway",
			"shape": [
				[9, 11.3],
				[9.3, 11.3],
				[9.3, 12.7],
				[9, 12.7]
			],
			"height": 0,
			"roof": 5
		},
		{
			"name": "Training room 1",
			"shape": [
				[9.3, 4.3],
				[21, 4.3],
				[21, 16],
				[9.3, 16]
			],
			"height": 0,
			"roof": 5,
			"paint": {
				"color": "#a88a66",
				"surface": "wood"
			},
			"walls": {
				"color": "#b9a48a",
				"surface": "brick"
			}
		},
		{
			"name": "Doorway 2",
			"shape": [
				[11.7, 4],
				[13.1, 4],
				[13.1, 4.3],
				[11.7, 4.3]
			],
			"height": 0,
			"roof": 5
		},
		{
			"name": "Doorway 3",
			"shape": [
				[17.9, 4],
				[19.3, 4],
				[19.3, 4.3],
				[17.9, 4.3]
			],
			"height": 0,
			"roof": 5
		},
		{
			"name": "Training room 2",
			"shape": [
				[9.3, -8],
				[21, -8],
				[21, 4],
				[9.3, 4]
			],
			"height": 0,
			"roof": 5,
			"paint": {
				"color": "#a88a66",
				"surface": "wood"
			},
			"walls": {
				"color": "#b9a48a",
				"surface": "brick"
			}
		}
	],
	doors: [
		{
			"hinge": [9.15, 12.61],
			"end": [9.15, 11.39],
			"height": 2.12,
			"color": "#8a5a37"
		},
		{
			"hinge": [11.79, 4.15],
			"end": [13.01, 4.15],
			"height": 2.12,
			"color": "#8a5a37"
		},
		{
			"hinge": [19.21, 4.15],
			"end": [17.99, 4.15],
			"height": 2.12,
			"color": "#8a5a37"
		}
	],
	cover: [
		{
			"kind": "tall",
			"at": [-8.82, 10.3],
			"size": [.34, 8.8],
			"height": 3.4,
			"hidden": true
		},
		{
			"kind": "tall",
			"at": [-.6, 15.82],
			"size": [8.8, .34],
			"height": 3.4,
			"hidden": true
		},
		{
			"kind": "tall",
			"at": [5.6, 14.7],
			"size": [1.5, 1.5],
			"height": .16,
			"color": "#4a4f55",
			"surface": "metal"
		},
		{
			"kind": "tall",
			"at": [5.6, 14.6],
			"size": [.5, .5],
			"height": 2,
			"hidden": true
		},
		{
			"kind": "tall",
			"at": [-5.8, 3.7],
			"size": [.12, 1.8],
			"height": 2.3,
			"color": "#4c5663",
			"surface": "foam"
		},
		{
			"kind": "tall",
			"at": [-2.6, 3.7],
			"size": [.12, 1.8],
			"height": 2.3,
			"color": "#4c5663",
			"surface": "foam"
		},
		{
			"kind": "tall",
			"at": [.6, 3.7],
			"size": [.12, 1.8],
			"height": 2.3,
			"color": "#4c5663",
			"surface": "foam"
		},
		{
			"kind": "tall",
			"at": [3.8, 3.7],
			"size": [.12, 1.8],
			"height": 2.3,
			"color": "#4c5663",
			"surface": "foam"
		},
		{
			"kind": "tall",
			"at": [7, 3.7],
			"size": [.12, 1.8],
			"height": 2.3,
			"color": "#4c5663",
			"surface": "foam"
		},
		{
			"kind": "tall",
			"at": [-7.4, 4.1],
			"size": [3.06, .55],
			"height": 1.02,
			"color": "#8a6541",
			"surface": "wood"
		},
		{
			"kind": "tall",
			"at": [-4.2, 4.1],
			"size": [3.06, .55],
			"height": 1.02,
			"color": "#8a6541",
			"surface": "wood"
		},
		{
			"kind": "tall",
			"at": [-1, 4.1],
			"size": [3.06, .55],
			"height": 1.02,
			"color": "#8a6541",
			"surface": "wood"
		},
		{
			"kind": "tall",
			"at": [2.2, 4.1],
			"size": [3.06, .55],
			"height": 1.02,
			"color": "#8a6541",
			"surface": "wood"
		},
		{
			"kind": "tall",
			"at": [5.4, 4.1],
			"size": [3.06, .55],
			"height": 1.02,
			"color": "#8a6541",
			"surface": "wood"
		},
		{
			"kind": "tall",
			"at": [0, -3.5],
			"size": [18, .24],
			"height": 5,
			"color": "#3d4650",
			"surface": "foam",
			"base": 4.1
		},
		{
			"kind": "tall",
			"at": [0, -14],
			"size": [18, .24],
			"height": 5,
			"color": "#3d4650",
			"surface": "foam",
			"base": 4.1
		},
		{
			"kind": "tall",
			"at": [0, -24],
			"size": [18, .24],
			"height": 5,
			"color": "#3d4650",
			"surface": "foam",
			"base": 4.1
		},
		{
			"kind": "tall",
			"at": [0, -34],
			"size": [18, .24],
			"height": 5,
			"color": "#3d4650",
			"surface": "foam",
			"base": 4.1
		},
		{
			"kind": "tall",
			"at": [0, -43.6],
			"size": [18, .9],
			"height": .5,
			"color": "#b89b6a",
			"surface": "sand"
		},
		{
			"kind": "tall",
			"at": [0, -44.4],
			"size": [18, .9],
			"height": 1.1,
			"color": "#b89b6a",
			"surface": "sand"
		},
		{
			"kind": "tall",
			"at": [0, -45.1],
			"size": [18, .9],
			"height": 1.8,
			"color": "#b89b6a",
			"surface": "sand"
		},
		{
			"kind": "tall",
			"at": [0, -45.7],
			"size": [18, .6],
			"height": 2.6,
			"color": "#b89b6a",
			"surface": "sand"
		},
		{
			"kind": "tall",
			"at": [-3.4, 8.6],
			"size": [2.2, .5],
			"height": .46,
			"color": "#7b5a3b",
			"surface": "wood"
		},
		{
			"kind": "tall",
			"at": [2.2, 8.6],
			"size": [2.2, .5],
			"height": .46,
			"color": "#7b5a3b",
			"surface": "wood"
		},
		{
			"kind": "low",
			"at": [8.2, 6.6],
			"size": [1.2, 1.2],
			"height": 1.1,
			"color": "#8f6f45",
			"surface": "crate"
		},
		{
			"kind": "low",
			"at": [8.25, 5.45],
			"size": [.9, .9],
			"height": .8,
			"color": "#7d8a52",
			"surface": "crate"
		},
		{
			"kind": "tall",
			"at": [9.15, 12],
			"size": [.32, 1.4],
			"height": 5,
			"color": "#b3a896",
			"surface": "brick",
			"base": 2.22
		},
		{
			"kind": "tall",
			"at": [12.4, 4.15],
			"size": [1.4, .32],
			"height": 5,
			"color": "#b3a896",
			"surface": "brick",
			"base": 2.22
		},
		{
			"kind": "tall",
			"at": [18.6, 4.15],
			"size": [1.4, .32],
			"height": 5,
			"color": "#b3a896",
			"surface": "brick",
			"base": 2.22
		},
		{
			"kind": "tall",
			"at": [13.2, 9.6],
			"size": [1.2, 1.2],
			"height": 1.1,
			"color": "#8f6f45",
			"surface": "crate"
		},
		{
			"kind": "tall",
			"at": [16.6, 12.4],
			"size": [.9, 2.2],
			"height": 1.1,
			"color": "#8f6f45",
			"surface": "crate"
		},
		{
			"kind": "tall",
			"at": [19.6, 7.4],
			"size": [1.3, 1.3],
			"height": 1.9,
			"color": "#7a5b38",
			"surface": "crate"
		},
		{
			"kind": "tall",
			"at": [12.2, 6.2],
			"size": [2.4, .2],
			"height": 2.4,
			"color": "#a9876a",
			"surface": "wood"
		},
		{
			"kind": "tall",
			"at": [14.4, -3.2],
			"size": [.2, 3.2],
			"height": 2.4,
			"color": "#a9876a",
			"surface": "wood"
		},
		{
			"kind": "tall",
			"at": [17.6, -4.2],
			"size": [1.2, 1.2],
			"height": 1.1,
			"color": "#8f6f45",
			"surface": "crate"
		},
		{
			"kind": "tall",
			"at": [18.4, .6],
			"size": [1.1, 1.1],
			"height": 1.8,
			"color": "#7a5b38",
			"surface": "crate"
		},
		{
			"kind": "tall",
			"at": [10.6, -1.2],
			"size": [1.2, 1.2],
			"height": 1.1,
			"color": "#8f6f45",
			"surface": "crate"
		}
	],
	scenery: [
		{
			"at": [
				-7.4,
				1.035,
				4.1
			],
			"size": [
				3.07,
				.03,
				.6
			],
			"color": "#33383e",
			"surface": "steel"
		},
		{
			"at": [
				-4.2,
				1.035,
				4.1
			],
			"size": [
				3.07,
				.03,
				.6
			],
			"color": "#33383e",
			"surface": "steel"
		},
		{
			"at": [
				-1,
				1.035,
				4.1
			],
			"size": [
				3.07,
				.03,
				.6
			],
			"color": "#33383e",
			"surface": "steel"
		},
		{
			"at": [
				2.2,
				1.035,
				4.1
			],
			"size": [
				3.07,
				.03,
				.6
			],
			"color": "#33383e",
			"surface": "steel"
		},
		{
			"at": [
				5.4,
				1.035,
				4.1
			],
			"size": [
				3.07,
				.03,
				.6
			],
			"color": "#33383e",
			"surface": "steel"
		},
		{
			"at": [
				-5.8,
				.006,
				-20.7
			],
			"size": [
				.08,
				.012,
				47
			],
			"color": "#d9dde1",
			"surface": "line"
		},
		{
			"at": [
				-2.6,
				.006,
				-20.7
			],
			"size": [
				.08,
				.012,
				47
			],
			"color": "#d9dde1",
			"surface": "line"
		},
		{
			"at": [
				.6,
				.006,
				-20.7
			],
			"size": [
				.08,
				.012,
				47
			],
			"color": "#d9dde1",
			"surface": "line"
		},
		{
			"at": [
				3.8,
				.006,
				-20.7
			],
			"size": [
				.08,
				.012,
				47
			],
			"color": "#d9dde1",
			"surface": "line"
		},
		{
			"at": [
				7,
				.006,
				-20.7
			],
			"size": [
				.08,
				.012,
				47
			],
			"color": "#d9dde1",
			"surface": "line"
		},
		{
			"at": [
				0,
				.008,
				-6
			],
			"size": [
				18,
				.016,
				.1
			],
			"color": "#e0b93a",
			"surface": "line"
		},
		{
			"at": [
				0,
				.008,
				-16
			],
			"size": [
				18,
				.016,
				.1
			],
			"color": "#e0b93a",
			"surface": "line"
		},
		{
			"at": [
				0,
				.008,
				-26
			],
			"size": [
				18,
				.016,
				.1
			],
			"color": "#e0b93a",
			"surface": "line"
		},
		{
			"at": [
				0,
				.008,
				-41
			],
			"size": [
				18,
				.016,
				.1
			],
			"color": "#e0b93a",
			"surface": "line"
		},
		{
			"at": [
				0,
				3.8,
				-45.96
			],
			"size": [
				18,
				2.4,
				.08
			],
			"color": "#2c3036",
			"surface": "foam"
		},
		{
			"at": [
				-8.98,
				.6,
				-19.6
			],
			"size": [
				.05,
				1.2,
				47
			],
			"color": "#3f6079",
			"surface": "wood"
		},
		{
			"at": [
				-8.98,
				1.24,
				-19.6
			],
			"size": [
				.06,
				.08,
				47
			],
			"color": "#e0b93a",
			"surface": "line"
		},
		{
			"at": [
				8.98,
				.6,
				-19.6
			],
			"size": [
				.05,
				1.2,
				47
			],
			"color": "#3f6079",
			"surface": "wood"
		},
		{
			"at": [
				8.98,
				1.24,
				-19.6
			],
			"size": [
				.06,
				.08,
				47
			],
			"color": "#e0b93a",
			"surface": "line"
		},
		{
			"at": [
				-.6,
				.006,
				9.9
			],
			"size": [
				12.4,
				.012,
				8.6
			],
			"color": "#5a4a40",
			"surface": "foam"
		},
		{
			"at": [
				9.15,
				1.11,
				11.34
			],
			"size": [
				.4,
				2.22,
				.09
			],
			"color": "#33383e",
			"surface": "steel"
		},
		{
			"at": [
				9.15,
				1.11,
				12.66
			],
			"size": [
				.4,
				2.22,
				.09
			],
			"color": "#33383e",
			"surface": "steel"
		},
		{
			"at": [
				9.15,
				2.18,
				12
			],
			"size": [
				.4,
				.09,
				1.24
			],
			"color": "#33383e",
			"surface": "steel"
		},
		{
			"at": [
				11.74,
				1.11,
				4.15
			],
			"size": [
				.09,
				2.22,
				.4
			],
			"color": "#33383e",
			"surface": "steel"
		},
		{
			"at": [
				13.06,
				1.11,
				4.15
			],
			"size": [
				.09,
				2.22,
				.4
			],
			"color": "#33383e",
			"surface": "steel"
		},
		{
			"at": [
				12.4,
				2.18,
				4.15
			],
			"size": [
				1.24,
				.09,
				.4
			],
			"color": "#33383e",
			"surface": "steel"
		},
		{
			"at": [
				17.94,
				1.11,
				4.15
			],
			"size": [
				.09,
				2.22,
				.4
			],
			"color": "#33383e",
			"surface": "steel"
		},
		{
			"at": [
				19.26,
				1.11,
				4.15
			],
			"size": [
				.09,
				2.22,
				.4
			],
			"color": "#33383e",
			"surface": "steel"
		},
		{
			"at": [
				18.6,
				2.18,
				4.15
			],
			"size": [
				1.24,
				.09,
				.4
			],
			"color": "#33383e",
			"surface": "steel"
		},
		{
			"at": [
				9.32,
				.55,
				7.805
			],
			"size": [
				.05,
				1.1,
				6.99
			],
			"color": "#7f3f34",
			"surface": "wood"
		},
		{
			"at": [
				9.32,
				.55,
				14.345
			],
			"size": [
				.05,
				1.1,
				3.29
			],
			"color": "#7f3f34",
			"surface": "wood"
		},
		{
			"at": [
				20.98,
				.55,
				10.15
			],
			"size": [
				.05,
				1.1,
				11.68
			],
			"color": "#7f3f34",
			"surface": "wood"
		},
		{
			"at": [
				10.5,
				.55,
				4.319999999999999
			],
			"size": [
				2.3399999999999985,
				1.1,
				.05
			],
			"color": "#7f3f34",
			"surface": "wood"
		},
		{
			"at": [
				15.5,
				.55,
				4.319999999999999
			],
			"size": [
				4.739999999999999,
				1.1,
				.05
			],
			"color": "#7f3f34",
			"surface": "wood"
		},
		{
			"at": [
				20.15,
				.55,
				4.319999999999999
			],
			"size": [
				1.6399999999999992,
				1.1,
				.05
			],
			"color": "#7f3f34",
			"surface": "wood"
		},
		{
			"at": [
				15.15,
				.55,
				15.98
			],
			"size": [
				11.639999999999999,
				1.1,
				.05
			],
			"color": "#7f3f34",
			"surface": "wood"
		},
		{
			"at": [
				9.32,
				.55,
				-2
			],
			"size": [
				.05,
				1.1,
				11.98
			],
			"color": "#7f3f34",
			"surface": "wood"
		},
		{
			"at": [
				20.98,
				.55,
				-2
			],
			"size": [
				.05,
				1.1,
				11.98
			],
			"color": "#7f3f34",
			"surface": "wood"
		},
		{
			"at": [
				15.15,
				.55,
				-7.98
			],
			"size": [
				11.639999999999999,
				1.1,
				.05
			],
			"color": "#7f3f34",
			"surface": "wood"
		},
		{
			"at": [
				10.5,
				.55,
				3.98
			],
			"size": [
				2.3399999999999985,
				1.1,
				.05
			],
			"color": "#7f3f34",
			"surface": "wood"
		},
		{
			"at": [
				15.5,
				.55,
				3.98
			],
			"size": [
				4.739999999999999,
				1.1,
				.05
			],
			"color": "#7f3f34",
			"surface": "wood"
		},
		{
			"at": [
				20.15,
				.55,
				3.98
			],
			"size": [
				1.6399999999999992,
				1.1,
				.05
			],
			"color": "#7f3f34",
			"surface": "wood"
		}
	],
	sites: {},
	spawns: [{
		"name": "start",
		"at": [2.4, 10.6],
		"facing": 0
	}],
	botSpots: [],
	lamps: [
		{
			"kind": "ceiling",
			"at": [
				-5.6,
				5,
				10.5
			]
		},
		{
			"kind": "ceiling",
			"at": [
				-.6,
				5,
				12.4
			]
		},
		{
			"kind": "ceiling",
			"at": [
				5,
				5,
				12.4
			]
		},
		{
			"kind": "ceiling",
			"at": [
				-4.2,
				5,
				6
			]
		},
		{
			"kind": "ceiling",
			"at": [
				2.2,
				5,
				6
			]
		},
		{
			"kind": "ceiling",
			"at": [
				-4.5,
				5,
				-1
			]
		},
		{
			"kind": "ceiling",
			"at": [
				3.5,
				5,
				-1
			]
		},
		{
			"kind": "ceiling",
			"at": [
				-4.5,
				5,
				-9
			]
		},
		{
			"kind": "ceiling",
			"at": [
				4.5,
				5,
				-9
			]
		},
		{
			"kind": "ceiling",
			"at": [
				-4.5,
				5,
				-19
			]
		},
		{
			"kind": "ceiling",
			"at": [
				4.5,
				5,
				-19
			]
		},
		{
			"kind": "ceiling",
			"at": [
				-4.5,
				5,
				-29
			]
		},
		{
			"kind": "ceiling",
			"at": [
				4.5,
				5,
				-29
			]
		},
		{
			"kind": "ceiling",
			"at": [
				-4.5,
				5,
				-39
			]
		},
		{
			"kind": "ceiling",
			"at": [
				4.5,
				5,
				-39
			]
		},
		{
			"kind": "ceiling",
			"at": [
				12.6,
				5,
				10
			]
		},
		{
			"kind": "ceiling",
			"at": [
				18,
				5,
				10
			]
		},
		{
			"kind": "ceiling",
			"at": [
				12,
				5,
				-2
			]
		},
		{
			"kind": "ceiling",
			"at": [
				18,
				5,
				-2
			]
		}
	]
};
// src/boxes.ts
/** The side of the last box that was hit: 0 = x, 1 = y, 2 = z. */
var hitSide = 0;
/** How far along a line a box begins. The line starts at (x, y, z), measured
*  from the box's lowest corner. Infinity = missed, or we are inside it. */
function distanceToBox(x, y, z, dx, dy, dz, width, height, length) {
	let enter = 0;
	let leave = 1e400;
	let side = -1;
	for (let axis = 0; axis < 3; axis++) {
		const start = axis === 0 ? x : axis === 1 ? y : z;
		const speed = axis === 0 ? dx : axis === 1 ? dy : dz;
		const size = axis === 0 ? width : axis === 1 ? height : length;
		if (speed === 0) {
			if (start < 0 || start > size) return 1e400;
			continue;
		}
		const near = (speed > 0 ? -start : size - start) / speed;
		const far = (speed > 0 ? size - start : -start) / speed;
		if (near > enter) {
			enter = near;
			side = axis;
		}
		leave = Math.min(leave, far);
	}
	if (side < 0 || enter > leave) return 1e400;
	hitSide = side;
	return enter;
}
/** How far along a line a box ends, for a line that goes through it. */
function endOfBox(x, y, z, dx, dy, dz, width, height, length) {
	const end = (start, speed, size) => speed === 0 ? 1e400 : ((speed > 0 ? size : 0) - start) / speed;
	return Math.min(end(x, dx, width), end(y, dy, height), end(z, dz, length));
}
/** Does a ball stick into a box? Then "found" gets the way out and how deep. */
function ballInBox(x, y, z, radius, x0, y0, z0, x1, y1, z1, found) {
	if (x <= x0 - radius || x >= x1 + radius || y <= y0 - radius || y >= y1 + radius || z <= z0 - radius || z >= z1 + radius) return;
	const awayX = x - Math.max(x0, Math.min(x1, x));
	const awayY = y - Math.max(y0, Math.min(y1, y));
	const awayZ = z - Math.max(z0, Math.min(z1, z));
	const distance = Math.hypot(awayX, awayY, awayZ);
	if (distance >= radius) return;
	if (distance > 0) return found(awayX / distance, awayY / distance, awayZ / distance, radius - distance);
	let out = y1 - y;
	let [outX, outY, outZ] = [
		0,
		1,
		0
	];
	if (y - y0 < out) [out, outY] = [y - y0, -1];
	if (x - x0 < out) [out, outX, outY] = [
		x - x0,
		-1,
		0
	];
	if (x1 - x < out) [out, outX, outY] = [
		x1 - x,
		1,
		0
	];
	if (z - z0 < out) [out, outX, outY, outZ] = [
		z - z0,
		0,
		0,
		-1
	];
	if (z1 - z < out) [out, outX, outY, outZ] = [
		z1 - z,
		0,
		0,
		1
	];
	found(outX, outY, outZ, out + radius);
}
// src/mapShape.ts
var STAIR_HEIGHT = .2;
function floorHeight(floor, x, z) {
	return floor.height + floor.slope * ((floor.along === "x" ? x : z) - floor.start);
}
function isInside({ shape }, x, z) {
	let inside = false;
	for (let i = 0, j = shape.length - 1; i < shape.length; j = i++) {
		const [xi, zi] = shape[i];
		const [xj, zj] = shape[j];
		if (zi > z !== zj > z && x < (xj - xi) * (z - zi) / (zj - zi) + xi) inside = !inside;
	}
	return inside;
}
function buildShape(file) {
	const floors = file.floors.flatMap(makeFloors);
	const walls = floors.flatMap((floor) => makeWalls(floor, floors, file.wallTop));
	const boxes = file.cover.map(({ kind, at, size, height, base, walk = false, hidden = false, color, surface }) => {
		const under = floors.find((floor) => isInside(floor, at[0], at[1]));
		if (!under) throw new Error(`The cover at ${at} is not on any floor.`);
		const ground = floorHeight(under, at[0], at[1]);
		return {
			kind,
			hidden,
			walk,
			color,
			surface,
			minX: at[0] - size[0] / 2,
			maxX: at[0] + size[0] / 2,
			minZ: at[1] - size[1] / 2,
			maxZ: at[1] + size[1] / 2,
			bottom: ground + (base ?? -.5),
			top: ground + height
		};
	});
	for (const { kind, at: [x, y, z] } of file.lamps ?? []) {
		if (kind !== "street" && kind !== "garden") continue;
		const [half, high] = kind === "street" ? [.1, 4.8] : [.14, 1.2];
		boxes.push({
			kind: "tall",
			hidden: true,
			walk: false,
			minX: x - half,
			maxX: x + half,
			minZ: z - half,
			maxZ: z + half,
			bottom: y - .5,
			top: y + high
		});
	}
	return {
		floors,
		walls,
		boxes
	};
}
/** One floor from the file. Stairs become one flat piece per step. */
function makeFloors(floor) {
	const roof = floor.roof ?? null;
	const { paint, walls } = floor;
	const slope = floor.ramp ?? floor.stairs;
	if (!slope) return [{
		paint,
		walls,
		shape: floor.shape,
		height: floor.height ?? 0,
		along: "x",
		start: 0,
		slope: 0,
		roof
	}];
	const { along, from, to } = slope;
	const rise = to[1] - from[1];
	if (floor.ramp) return [{
		paint,
		walls,
		shape: floor.shape,
		height: from[1],
		along,
		start: from[0],
		slope: rise / (to[0] - from[0]),
		roof
	}];
	const xs = floor.shape.map((point) => point[0]);
	const zs = floor.shape.map((point) => point[1]);
	const count = Math.round(Math.abs(rise) / STAIR_HEIGHT);
	return Array.from({ length: count }, (_, step) => {
		const a = from[0] + (to[0] - from[0]) * step / count;
		const b = from[0] + (to[0] - from[0]) * (step + 1) / count;
		const [low, high] = [Math.min(a, b), Math.max(a, b)];
		const [x0, x1] = along === "x" ? [low, high] : [Math.min(...xs), Math.max(...xs)];
		const [z0, z1] = along === "z" ? [low, high] : [Math.min(...zs), Math.max(...zs)];
		const height = from[1] + rise * (step + .5) / count;
		return {
			paint,
			walls,
			shape: [
				[x0, z0],
				[x1, z0],
				[x1, z1],
				[x0, z1]
			],
			height,
			along,
			start: 0,
			slope: 0,
			roof
		};
	});
}
/** Looks at every edge of a floor: is there another floor behind it? */
function makeWalls(floor, floors, wallTop) {
	const walls = [];
	const middle = isClockwise(floor.shape) ? 1 : -1;
	floor.shape.forEach((start, i) => {
		const end = floor.shape[(i + 1) % floor.shape.length];
		const length = Math.hypot(end[0] - start[0], end[1] - start[1]);
		const alongX = (end[0] - start[0]) / length;
		const alongZ = (end[1] - start[1]) / length;
		const outX = -alongZ * middle;
		const outZ = alongX * middle;
		const cuts = [0, length];
		for (const other of floors) {
			if (other === floor) continue;
			other.shape.forEach((a, j) => {
				const b = other.shape[(j + 1) % other.shape.length];
				cuts.push(...crossings(start, alongX, alongZ, length, a, b));
			});
		}
		cuts.sort((a, b) => a - b);
		for (let c = 1; c < cuts.length; c++) {
			const [from, to] = [cuts[c - 1], cuts[c]];
			if (to - from < .005) continue;
			const half = (from + to) / 2;
			const x = start[0] + alongX * half;
			const z = start[1] + alongZ * half;
			const behind = floors.find((other) => other !== floor && isInside(other, x - outX * .01, z - outZ * .01));
			const wall = {
				x1: start[0] + alongX * from,
				z1: start[1] + alongZ * from,
				length: to - from,
				alongX,
				alongZ,
				outX,
				outZ,
				bottom: -10,
				top: wallTop,
				isStep: false,
				paint: floor.walls
			};
			const here = floorHeight(floor, x, z);
			if (!behind) {
				walls.push({
					...wall,
					bottom: Math.min(here, floorHeight(floor, start[0], start[1]), floorHeight(floor, end[0], end[1])) - .05
				});
				continue;
			}
			const there = floorHeight(behind, x, z);
			if (there > here + .01) {
				const isStep = there - here <= settings.movement.stepHeight;
				walls.push({
					...wall,
					bottom: here,
					top: there,
					isStep
				});
			}
			if (behind.roof !== null && floor.roof === null && behind.roof < wallTop) walls.push({
				...wall,
				bottom: behind.roof,
				isStep: true
			});
		}
	});
	return walls;
}
function isClockwise(shape) {
	let area = 0;
	shape.forEach(([x, z], i) => {
		const [nextX, nextZ] = shape[(i + 1) % shape.length];
		area += x * nextZ - nextX * z;
	});
	return area > 0;
}
/** Distances along an edge where the line a-b touches or crosses it. */
function crossings(start, alongX, alongZ, length, a, b) {
	const side = (p) => (p[0] - start[0]) * -alongZ + (p[1] - start[1]) * alongX;
	const along = (p) => (p[0] - start[0]) * alongX + (p[1] - start[1]) * alongZ;
	const sideA = side(a);
	const sideB = side(b);
	const found = [];
	if (Math.abs(sideA) < .001) found.push(along(a));
	if (Math.abs(sideB) < .001) found.push(along(b));
	if (sideA * sideB < 0) found.push(along(a) + (along(b) - along(a)) * sideA / (sideA - sideB));
	return found.filter((distance) => distance > 0 && distance < length);
}
// src/arena.ts
var files = /* #__PURE__ */ Object.assign({
	"./maps/dock.json": dock_default,
	"./maps/duel.json": duel_default,
	"./maps/range.json": range_default
});
function readMapFile(name) {
	const file = files[`./maps/${name}.json`];
	if (!file) throw new Error(`There is no map file src/maps/${name}.json`);
	return file;
}
function createArena(file) {
	const shape = buildShape(file);
	const { floors, walls, boxes } = shape;
	function floorPieceAt(x, z) {
		for (const floor of floors) if (isInside(floor, x, z)) return floor;
		return null;
	}
	/** Height of the highest thing you can stand on at this spot. Boxes count
	*  only if you are already above them, or a small step below. */
	function floorAt(x, z, feet) {
		const piece = floorPieceAt(x, z);
		let highest = piece ? floorHeight(piece, x, z) : feet;
		const reach = settings.player.bodyRadius - .05;
		for (const box of boxes) {
			if (box.top <= highest || box.top > feet + settings.movement.stepHeight) continue;
			if (x > box.minX - reach && x < box.maxX + reach && z > box.minZ - reach && z < box.maxZ + reach) highest = box.top;
		}
		return highest;
	}
	/** The lowest thing above your head: a roof, or a bridge you are under. */
	function ceilingAt(x, z, feet) {
		let lowest = floorPieceAt(x, z)?.roof ?? 1e400;
		for (const box of boxes) if (box.bottom > feet + 1 && box.bottom < lowest && x > box.minX && x < box.maxX && z > box.minZ && z < box.maxZ) lowest = box.bottom;
		return lowest;
	}
	/** Moves a body out of walls and boxes, and stops the speed into them.
	*  The speed along the wall stays, so you slide. */
	function pushOut(body) {
		for (let round = 0; round < 2; round++) {
			pushOutOfBoxes(body);
			pushOutOfWalls(body);
		}
	}
	/** True where there is a floor. movement.ts uses it as a last safety net. */
	function isOnMap(x, z) {
		return floorPieceAt(x, z) !== null;
	}
	/** The box at this spot, or else the ground. Outside in the rain it is wet. */
	function materialAt(x, y, z) {
		const reach = .36;
		for (const { minX, maxX, minZ, maxZ, bottom, top, surface, kind } of boxes) {
			if (x < minX - reach || x > maxX + reach || z < minZ - reach || z > maxZ + reach || y < bottom - .05 || y > top + .05) continue;
			if (Math.abs(y - top) > .06 && (x < minX - .05 || x > maxX + .05 || z < minZ - .05 || z > maxZ + .05)) continue;
			if (y < top - .06 && x > minX + .05 && x < maxX - .05 && z > minZ + .05 && z < maxZ - .05) continue;
			if (kind === "container" || surface && [
				"metal",
				"painted",
				"steel",
				"barrel"
			].includes(surface)) return "metal";
			return surface === "wood" || surface === "crate" ? "wood" : surface === "foam" ? "dirt" : "stone";
		}
		if (file.look?.floor?.surface === "sand" && y < floorAt(x, z, y) + .06) return "dirt";
		return file.look?.rain && y < .1 && ceilingAt(x, z, y) === 1e400 ? "wet" : "stone";
	}
	function pushOutOfWalls(body) {
		const radius = settings.player.bodyRadius;
		for (const wall of walls) {
			if (wall.isStep || body.y >= wall.top - settings.movement.stepHeight) continue;
			const along = clamp((body.x - wall.x1) * wall.alongX + (body.z - wall.z1) * wall.alongZ, 0, wall.length);
			pushFrom(body, wall.x1 + wall.alongX * along, wall.z1 + wall.alongZ * along, radius);
		}
	}
	function pushOutOfBoxes(body) {
		const radius = settings.player.bodyRadius;
		const head = body.y + body.eyeHeight + settings.stance.headAboveEyes;
		for (const box of boxes) {
			if (body.y >= box.top - settings.movement.stepHeight || head <= box.bottom) continue;
			const nearX = clamp(body.x, box.minX, box.maxX);
			const nearZ = clamp(body.z, box.minZ, box.maxZ);
			if (nearX !== body.x || nearZ !== body.z) pushFrom(body, nearX, nearZ, radius);
		}
	}
	function pushFrom(body, x, z, radius) {
		const awayX = body.x - x;
		const awayZ = body.z - z;
		const distance = Math.hypot(awayX, awayZ);
		if (distance >= radius || distance === 0) return;
		const nx = awayX / distance;
		const nz = awayZ / distance;
		body.x = x + nx * radius;
		body.z = z + nz * radius;
		const into = body.speedX * nx + body.speedZ * nz;
		if (into >= 0) return;
		body.speedX -= into * nx;
		body.speedZ -= into * nz;
	}
	/** Follows a line until it hits something. Returns the distance (Infinity =
	*  nothing) and fills in which way the hit surface faces. */
	function findHit(from, direction, facing) {
		let nearest = 1e400;
		const { x: dx, y: dy, z: dz } = direction;
		for (const wall of walls) {
			const speed = dx * wall.outX + dz * wall.outZ;
			if (speed >= 0) continue;
			const t = ((wall.x1 - from.x) * wall.outX + (wall.z1 - from.z) * wall.outZ) / speed;
			if (t < 0 || t >= nearest) continue;
			const along = (from.x + dx * t - wall.x1) * wall.alongX + (from.z + dz * t - wall.z1) * wall.alongZ;
			const height = from.y + dy * t;
			if (along < 0 || along > wall.length || height < wall.bottom || height > wall.top) continue;
			nearest = t;
			facing?.set(wall.outX, 0, wall.outZ);
		}
		for (const floor of floors) {
			const slopeX = floor.along === "x" ? floor.slope : 0;
			const slopeZ = floor.along === "z" ? floor.slope : 0;
			const falling = dy - slopeX * dx - slopeZ * dz;
			if (falling < 0) {
				const t = (floorHeight(floor, from.x, from.z) - from.y) / falling;
				if (t >= 0 && t < nearest && isInside(floor, from.x + dx * t, from.z + dz * t)) {
					nearest = t;
					facing?.set(-slopeX, 1, -slopeZ).normalize();
				}
			}
			if (floor.roof !== null && dy > 0) {
				const t = (floor.roof - from.y) / dy;
				if (t >= 0 && t < nearest && isInside(floor, from.x + dx * t, from.z + dz * t)) {
					nearest = t;
					facing?.set(0, -1, 0);
				}
			}
		}
		for (const box of boxes) {
			const t = distanceToBox(from.x - box.minX, from.y - box.bottom, from.z - box.minZ, dx, dy, dz, box.maxX - box.minX, box.top - box.bottom, box.maxZ - box.minZ);
			if (t >= nearest) continue;
			nearest = t;
			facing?.set(0, 0, 0).setComponent(hitSide, -Math.sign(direction.getComponent(hitSide)));
		}
		return nearest;
	}
	function woodEnd(from, { x: dx, y: dy, z: dz }, distance) {
		for (const { surface, minX, maxX, minZ, maxZ, bottom, top } of boxes) {
			if (surface !== "wood" && surface !== "crate") continue;
			const place = [
				from.x - minX,
				from.y - bottom,
				from.z - minZ,
				dx,
				dy,
				dz,
				maxX - minX,
				top - bottom,
				maxZ - minZ
			];
			if (Math.abs(distanceToBox(...place) - distance) < 1e-4) return endOfBox(...place);
		}
		return null;
	}
	const line = new Vector3();
	/** True if nothing is in between. */
	function canSee(from, to) {
		line.copy(to).sub(from);
		const distance = line.length();
		return findHit(from, line.divideScalar(distance)) >= distance;
	}
	/** The heights where a body fits here. Used by the bots' path finding. Bridges
	*  and steps count too: boxes with "walk" in the map file. */
	function standableAt(x, z, room) {
		if (!isOnMap(x, z)) return [];
		const heights = [floorAt(x, z, -100)];
		for (const box of boxes) if (box.walk && x > box.minX && x < box.maxX && z > box.minZ && z < box.maxZ) heights.push(box.top);
		return heights.filter((height) => fitsAt(x, z, height, room));
	}
	function fitsAt(x, z, height, room) {
		const { stepHeight } = settings.movement;
		const head = height + settings.stance.standingEyeHeight + settings.stance.headAboveEyes;
		for (const box of boxes) {
			if (box.bottom >= head || box.top <= height + (box.walk ? stepHeight : 0)) continue;
			const awayX = Math.max(box.minX - x, 0, x - box.maxX);
			const awayZ = Math.max(box.minZ - z, 0, z - box.maxZ);
			if (Math.hypot(awayX, awayZ) < room) return false;
		}
		return walls.every((wall) => {
			if (wall.isStep || height >= wall.top - stepHeight) return true;
			const along = clamp((x - wall.x1) * wall.alongX + (z - wall.z1) * wall.alongZ, 0, wall.length);
			return Math.hypot(x - wall.x1 - wall.alongX * along, z - wall.z1 - wall.alongZ * along) >= room;
		});
	}
	/** For ragdolls: which surfaces does a small ball stick into? */
	function surroundings(x, _y, z, reach) {
		const nearBoxes = boxes.filter((box) => box.minX < x + reach && box.maxX > x - reach && box.minZ < z + reach && box.maxZ > z - reach);
		const nearFloors = floors.filter(({ shape: corners }) => corners.some(([cx]) => cx > x - reach) && corners.some(([cx]) => cx < x + reach) && corners.some(([, cz]) => cz > z - reach) && corners.some(([, cz]) => cz < z + reach));
		let lastFloor;
		const nearWalls = walls.filter((wall) => {
			const along = clamp((x - wall.x1) * wall.alongX + (z - wall.z1) * wall.alongZ, 0, wall.length);
			return Math.hypot(x - wall.x1 - wall.alongX * along, z - wall.z1 - wall.alongZ * along) < reach;
		});
		return { touch(px, py, pz, radius, found) {
			let inWall = false;
			for (const wall of nearWalls) {
				if (py > wall.top || py < wall.bottom - .1) continue;
				const along = (px - wall.x1) * wall.alongX + (pz - wall.z1) * wall.alongZ;
				if (along < 0 || along > wall.length) continue;
				const front = (px - wall.x1) * wall.outX + (pz - wall.z1) * wall.outZ;
				if (front >= radius || front < -.3) continue;
				inWall ||= front < 0;
				found(wall.outX, 0, wall.outZ, radius - front);
			}
			for (const box of nearBoxes) ballInBox(px, py, pz, radius, box.minX, box.bottom, box.minZ, box.maxX, box.top, box.maxZ, found);
			if (inWall) return;
			if (!lastFloor || !isInside(lastFloor, px, pz)) lastFloor = nearFloors.find((piece) => isInside(piece, px, pz));
			const floor = lastFloor;
			if (!floor) return;
			const upright = 1 / Math.hypot(floor.slope, 1);
			const deep = radius - (py - floorHeight(floor, px, pz)) * upright;
			const lean = -floor.slope * upright;
			if (deep > 0) found(floor.along === "x" ? lean : 0, upright, floor.along === "z" ? lean : 0, deep);
		} };
	}
	const corners = floors.flatMap((floor) => floor.shape);
	const xs = corners.map((corner) => corner[0]);
	const zs = corners.map((corner) => corner[1]);
	const toPlace = ([x, z]) => ({
		x,
		y: floorAt(x, z, -100),
		z
	});
	return {
		shape,
		materialAt,
		spawns: file.spawns.map(({ at, facing }) => ({
			at: toPlace(at),
			facing
		})),
		botSpots: file.botSpots.map(({ at }) => toPlace(at)),
		floorAt,
		ceilingAt,
		isOnMap,
		pushOut,
		findHit,
		woodEnd,
		canSee,
		standableAt,
		surroundings,
		bounds: {
			minX: Math.min(...xs),
			maxX: Math.max(...xs),
			minZ: Math.min(...zs),
			maxZ: Math.max(...zs)
		}
	};
}
function clamp(value, low, high) {
	return Math.max(low, Math.min(high, value));
}
// src/clothes.ts
var { about: _, ...rest } = {
	about: [
		"Every piece of clothing. It is made from the squares of the body itself, recolored and pushed out a bit, so it always fits both models.",
		"wrap = [body part, from, to, thickness]: heights in metres on that body part (its own zero point is the joint).",
		"paint = recolors squares of the wraps. blocks = extra boxes. Metres; x = right, y = up, -z = front.",
		"sleeve / glove = color of your forearm / hand in first person. A bone name ending in _ means both sides."
	],
	"olive-jacket": {
		"label": "Olive jacket",
		"slot": "body",
		"color": "#5a6a50",
		"sleeve": "#4c5a45",
		"wrap": [
			[
				"Torso",
				.04,
				.62,
				.014
			],
			[
				"Hips",
				0,
				.08,
				.018
			],
			[
				"UpperArm_",
				-.31,
				.03,
				.012
			],
			[
				"Forearm_",
				-.25,
				0,
				.012
			]
		],
		"paint": [
			{
				"on": "Torso",
				"side": "front",
				"x": [-.013, .013],
				"color": "#2f382b"
			},
			{
				"on": "Torso",
				"side": "front",
				"x": [.05, .13],
				"y": [.36, .45],
				"color": "#4b5943"
			},
			{
				"on": "Torso",
				"side": "front",
				"x": [-.13, -.05],
				"y": [.36, .45],
				"color": "#4b5943"
			},
			{
				"on": "Torso",
				"y": [.56, .7],
				"color": "#46533f"
			},
			{
				"on": "Forearm_",
				"y": [-.26, -.22],
				"color": "#46533f"
			}
		]
	},
	"black-hoodie": {
		"label": "Black hoodie",
		"slot": "body",
		"color": "#34373d",
		"sleeve": "#2e3136",
		"wrap": [
			[
				"Torso",
				.04,
				.62,
				.015
			],
			[
				"Hips",
				0,
				.08,
				.019
			],
			[
				"UpperArm_",
				-.31,
				.03,
				.013
			],
			[
				"Forearm_",
				-.25,
				0,
				.013
			]
		],
		"paint": [
			{
				"on": "Torso",
				"side": "front",
				"x": [-.11, .11],
				"y": [.08, .2],
				"color": "#26282d"
			},
			{
				"on": "Torso",
				"side": "front",
				"x": [-.05, -.03],
				"y": [.4, .55],
				"color": "#d8dade"
			},
			{
				"on": "Torso",
				"side": "front",
				"x": [.03, .05],
				"y": [.44, .55],
				"color": "#d8dade"
			}
		],
		"blocks": [{
			"on": "Torso",
			"at": [
				0,
				.555,
				.125
			],
			"size": [
				.225,
				.125,
				.075
			],
			"color": "#2b2e33"
		}]
	},
	"white-tshirt": {
		"label": "White T-shirt",
		"slot": "body",
		"color": "#dcdfe2",
		"wrap": [
			[
				"Torso",
				.04,
				.62,
				.008
			],
			[
				"Hips",
				.02,
				.08,
				.012
			],
			[
				"UpperArm_",
				-.16,
				.03,
				.01
			]
		],
		"paint": [{
			"on": "Torso",
			"side": "front",
			"x": [-.065, .065],
			"y": [.3, .4],
			"color": "#c4453c"
		}]
	},
	"tactical-vest": {
		"label": "Tactical vest",
		"slot": "vest",
		"color": "#4a4f43",
		"wrap": [[
			"Torso",
			.12,
			.5,
			.032
		]],
		"paint": [{
			"on": "Torso",
			"y": [.29, .31],
			"color": "#363a31"
		}, {
			"on": "Torso",
			"side": "back",
			"x": [-.08, .08],
			"y": [.36, .42],
			"color": "#c9ccc4"
		}],
		"blocks": [
			{
				"on": "Torso",
				"at": [
					-.1,
					.2,
					-.185
				],
				"size": [
					.075,
					.125,
					.05
				],
				"color": "#3d4237"
			},
			{
				"on": "Torso",
				"at": [
					0,
					.2,
					-.185
				],
				"size": [
					.075,
					.125,
					.05
				],
				"color": "#3d4237"
			},
			{
				"on": "Torso",
				"at": [
					.1,
					.2,
					-.185
				],
				"size": [
					.075,
					.125,
					.05
				],
				"color": "#3d4237"
			},
			{
				"on": "Torso",
				"at": [
					-.11,
					.56,
					-.01
				],
				"size": [
					.05,
					.15,
					.29
				],
				"color": "#3d4237"
			},
			{
				"on": "Torso",
				"at": [
					.11,
					.56,
					-.01
				],
				"size": [
					.05,
					.15,
					.29
				],
				"color": "#3d4237"
			}
		]
	},
	"blue-jeans": {
		"label": "Blue jeans",
		"slot": "legs",
		"color": "#48688f",
		"wrap": [
			[
				"Hips",
				-.09,
				.08,
				.012
			],
			[
				"Thigh_",
				-.44,
				.02,
				.012
			],
			[
				"Shin_",
				-.33,
				.01,
				.012
			]
		],
		"paint": [
			{
				"on": "Hips",
				"y": [.045, .1],
				"color": "#4a3524"
			},
			{
				"on": "Hips",
				"side": "front",
				"x": [-.02, .02],
				"y": [.045, .1],
				"color": "#c9b46a"
			},
			{
				"on": "Thigh_",
				"side": "front",
				"y": [-.35, -.2],
				"color": "#5b7ca5"
			}
		]
	},
	"cargo-pants": {
		"label": "Cargo pants",
		"slot": "legs",
		"color": "#7d7258",
		"wrap": [
			[
				"Hips",
				-.09,
				.08,
				.012
			],
			[
				"Thigh_",
				-.44,
				.02,
				.013
			],
			[
				"Shin_",
				-.33,
				.01,
				.013
			]
		],
		"paint": [{
			"on": "Hips",
			"y": [.045, .1],
			"color": "#35302a"
		}],
		"blocks": [{
			"on": "Thigh_L",
			"at": [
				-.098,
				-.24,
				0
			],
			"size": [
				.03,
				.15,
				.11
			],
			"color": "#6c624a"
		}, {
			"on": "Thigh_R",
			"at": [
				.098,
				-.24,
				0
			],
			"size": [
				.03,
				.15,
				.11
			],
			"color": "#6c624a"
		}]
	},
	"brown-boots": {
		"label": "Brown boots",
		"slot": "feet",
		"color": "#6a4c33",
		"wrap": [[
			"Shin_",
			-.44,
			-.22,
			.017
		]],
		"paint": [{
			"on": "Shin_",
			"y": [-.46, -.4],
			"color": "#2b231c"
		}, {
			"on": "Shin_",
			"side": "front",
			"x": [-.013, .03],
			"y": [-.35, -.22],
			"color": "#c7b792"
		}]
	},
	"white-sneakers": {
		"label": "White sneakers",
		"slot": "feet",
		"color": "#d5d8dc",
		"wrap": [[
			"Shin_",
			-.44,
			-.33,
			.013
		]],
		"paint": [{
			"on": "Shin_",
			"y": [-.46, -.41],
			"color": "#f0f1f2"
		}, {
			"on": "Shin_",
			"side": "side",
			"y": [-.4, -.36],
			"color": "#3a76b8"
		}]
	},
	"black-gloves": {
		"label": "Black gloves",
		"slot": "hands",
		"color": "#3a3d43",
		"glove": "#34373c",
		"wrap": [[
			"Forearm_",
			-.34,
			-.22,
			.008
		]],
		"paint": [{
			"on": "Forearm_",
			"y": [-.25, -.2],
			"color": "#222428"
		}]
	},
	"red-cap": {
		"label": "Red cap",
		"slot": "head",
		"color": "#b03a33",
		"wrap": [[
			"Head",
			.235,
			.37,
			.013
		]],
		"paint": [{
			"on": "Head",
			"side": "front",
			"x": [-.035, .035],
			"y": [.27, .32],
			"color": "#eceff1"
		}],
		"blocks": [{
			"on": "Head",
			"at": [
				0,
				.245,
				-.19
			],
			"size": [
				.2,
				.02,
				.125
			],
			"color": "#8f2d28"
		}]
	},
	"blue-beanie": {
		"label": "Blue beanie",
		"slot": "head",
		"color": "#3b5378",
		"wrap": [[
			"Head",
			.21,
			.37,
			.016
		]],
		"paint": [{
			"on": "Head",
			"y": [.2, .25],
			"color": "#52709c"
		}],
		"blocks": [{
			"on": "Head",
			"at": [
				0,
				.39,
				0
			],
			"size": [
				.06,
				.05,
				.06
			],
			"color": "#dfe4ea"
		}]
	},
	"army-helmet": {
		"label": "Army helmet",
		"slot": "head",
		"color": "#566048",
		"wrap": [[
			"Head",
			.18,
			.37,
			.03
		]],
		"paint": [{
			"on": "Head",
			"y": [.17, .215],
			"color": "#3f4735"
		}]
	},
	sunglasses: {
		"label": "Sunglasses",
		"slot": "face",
		"color": "#17191c",
		"blocks": [
			{
				"on": "Head",
				"at": [
					-.055,
					.215,
					-.147
				],
				"size": [
					.085,
					.05,
					.02
				],
				"color": "#1a1c20"
			},
			{
				"on": "Head",
				"at": [
					.055,
					.215,
					-.147
				],
				"size": [
					.085,
					.05,
					.02
				],
				"color": "#1a1c20"
			},
			{
				"on": "Head",
				"at": [
					0,
					.225,
					-.147
				],
				"size": [
					.03,
					.015,
					.016
				],
				"color": "#c9a94f"
			},
			{
				"on": "Head",
				"at": [
					-.133,
					.225,
					-.06
				],
				"size": [
					.012,
					.015,
					.16
				],
				"color": "#c9a94f"
			},
			{
				"on": "Head",
				"at": [
					.133,
					.225,
					-.06
				],
				"size": [
					.012,
					.015,
					.16
				],
				"color": "#c9a94f"
			}
		]
	},
	bandana: {
		"label": "Bandana",
		"slot": "face",
		"color": "#2f6b4c",
		"wrap": [[
			"Head",
			-.02,
			.13,
			.012
		]],
		"paint": [{
			"on": "Head",
			"y": [.06, .08],
			"color": "#e4e7e2"
		}]
	},
	"backpack-1": {
		"label": "Small backpack (level 1)",
		"slot": "back",
		"rows": 1,
		"color": "#4d6a86",
		"blocks": [
			{
				"on": "Torso",
				"at": [
					0,
					.36,
					.18
				],
				"size": [
					.24,
					.3,
					.11
				],
				"color": "#4d6a86"
			},
			{
				"on": "Torso",
				"at": [
					0,
					.29,
					.245
				],
				"size": [
					.18,
					.13,
					.03
				],
				"color": "#3f5870"
			},
			{
				"on": "Torso",
				"at": [
					0,
					.5,
					.18
				],
				"size": [
					.245,
					.03,
					.12
				],
				"color": "#3f5870"
			},
			{
				"on": "Torso",
				"at": [
					0,
					.29,
					.262
				],
				"size": [
					.1,
					.012,
					.006
				],
				"color": "#c9b23a"
			},
			{
				"on": "Torso",
				"at": [
					-.12,
					.42,
					-.165
				],
				"size": [
					.032,
					.35,
					.025
				],
				"color": "#34485c"
			},
			{
				"on": "Torso",
				"at": [
					.12,
					.42,
					-.165
				],
				"size": [
					.032,
					.35,
					.025
				],
				"color": "#34485c"
			},
			{
				"on": "Torso",
				"at": [
					-.12,
					.62,
					-.02
				],
				"size": [
					.032,
					.03,
					.31
				],
				"color": "#34485c"
			},
			{
				"on": "Torso",
				"at": [
					.12,
					.62,
					-.02
				],
				"size": [
					.032,
					.03,
					.31
				],
				"color": "#34485c"
			}
		]
	},
	"backpack-2": {
		"label": "Hiking backpack (level 2)",
		"slot": "back",
		"rows": 2,
		"color": "#6b5a3f",
		"blocks": [
			{
				"on": "Torso",
				"at": [
					0,
					.33,
					.195
				],
				"size": [
					.275,
					.4,
					.15
				],
				"color": "#6b5a3f"
			},
			{
				"on": "Torso",
				"at": [
					0,
					.24,
					.29
				],
				"size": [
					.2,
					.175,
					.05
				],
				"color": "#57492f"
			},
			{
				"on": "Torso",
				"at": [
					0,
					.515,
					.2
				],
				"size": [
					.29,
					.05,
					.17
				],
				"color": "#57492f"
			},
			{
				"on": "Torso",
				"at": [
					-.17,
					.24,
					.2
				],
				"size": [
					.06,
					.17,
					.1
				],
				"color": "#57492f"
			},
			{
				"on": "Torso",
				"at": [
					.17,
					.24,
					.2
				],
				"size": [
					.06,
					.17,
					.1
				],
				"color": "#57492f"
			},
			{
				"on": "Torso",
				"at": [
					0,
					.575,
					.2
				],
				"size": [
					.3,
					.075,
					.085
				],
				"color": "#7a4a3a"
			},
			{
				"on": "Torso",
				"at": [
					-.09,
					.575,
					.2
				],
				"size": [
					.02,
					.085,
					.095
				],
				"color": "#2f271a"
			},
			{
				"on": "Torso",
				"at": [
					.09,
					.575,
					.2
				],
				"size": [
					.02,
					.085,
					.095
				],
				"color": "#2f271a"
			},
			{
				"on": "Torso",
				"at": [
					-.12,
					.42,
					-.165
				],
				"size": [
					.04,
					.35,
					.025
				],
				"color": "#4a3e28"
			},
			{
				"on": "Torso",
				"at": [
					.12,
					.42,
					-.165
				],
				"size": [
					.04,
					.35,
					.025
				],
				"color": "#4a3e28"
			},
			{
				"on": "Torso",
				"at": [
					-.12,
					.62,
					-.02
				],
				"size": [
					.04,
					.03,
					.31
				],
				"color": "#4a3e28"
			},
			{
				"on": "Torso",
				"at": [
					.12,
					.62,
					-.02
				],
				"size": [
					.04,
					.03,
					.31
				],
				"color": "#4a3e28"
			}
		]
	},
	"backpack-3": {
		"label": "Military backpack (level 3)",
		"slot": "back",
		"rows": 3,
		"color": "#4c5438",
		"blocks": [
			{
				"on": "Torso",
				"at": [
					0,
					.34,
					.225
				],
				"size": [
					.32,
					.5,
					.2
				],
				"color": "#4c5438"
			},
			{
				"on": "Torso",
				"at": [
					0,
					.21,
					.345
				],
				"size": [
					.25,
					.2,
					.06
				],
				"color": "#3b4230"
			},
			{
				"on": "Torso",
				"at": [
					0,
					.42,
					.34
				],
				"size": [
					.24,
					.13,
					.05
				],
				"color": "#3b4230"
			},
			{
				"on": "Torso",
				"at": [
					0,
					.6,
					.225
				],
				"size": [
					.335,
					.05,
					.22
				],
				"color": "#3b4230"
			},
			{
				"on": "Torso",
				"at": [
					-.195,
					.23,
					.225
				],
				"size": [
					.075,
					.24,
					.15
				],
				"color": "#3b4230"
			},
			{
				"on": "Torso",
				"at": [
					.195,
					.23,
					.225
				],
				"size": [
					.075,
					.24,
					.15
				],
				"color": "#3b4230"
			},
			{
				"on": "Torso",
				"at": [
					-.195,
					.44,
					.225
				],
				"size": [
					.06,
					.12,
					.12
				],
				"color": "#3b4230"
			},
			{
				"on": "Torso",
				"at": [
					.195,
					.44,
					.225
				],
				"size": [
					.06,
					.12,
					.12
				],
				"color": "#3b4230"
			},
			{
				"on": "Torso",
				"at": [
					0,
					.05,
					.22
				],
				"size": [
					.31,
					.085,
					.13
				],
				"color": "#6b6146"
			},
			{
				"on": "Torso",
				"at": [
					-.1,
					.05,
					.22
				],
				"size": [
					.022,
					.095,
					.14
				],
				"color": "#23271c"
			},
			{
				"on": "Torso",
				"at": [
					.1,
					.05,
					.22
				],
				"size": [
					.022,
					.095,
					.14
				],
				"color": "#23271c"
			},
			{
				"on": "Torso",
				"at": [
					0,
					.665,
					.215
				],
				"size": [
					.28,
					.075,
					.12
				],
				"color": "#5c6347"
			},
			{
				"on": "Torso",
				"at": [
					-.07,
					.34,
					.33
				],
				"size": [
					.02,
					.48,
					.012
				],
				"color": "#23271c"
			},
			{
				"on": "Torso",
				"at": [
					.07,
					.34,
					.33
				],
				"size": [
					.02,
					.48,
					.012
				],
				"color": "#23271c"
			},
			{
				"on": "Torso",
				"at": [
					.1,
					.46,
					.368
				],
				"size": [
					.05,
					.035,
					.004
				],
				"color": "#8d3b34"
			},
			{
				"on": "Torso",
				"at": [
					.2,
					.62,
					.16
				],
				"size": [
					.012,
					.34,
					.012
				],
				"color": "#23271c"
			},
			{
				"on": "Torso",
				"at": [
					-.12,
					.42,
					-.165
				],
				"size": [
					.05,
					.35,
					.025
				],
				"color": "#23271c"
			},
			{
				"on": "Torso",
				"at": [
					.12,
					.42,
					-.165
				],
				"size": [
					.05,
					.35,
					.025
				],
				"color": "#23271c"
			},
			{
				"on": "Torso",
				"at": [
					-.12,
					.62,
					-.02
				],
				"size": [
					.05,
					.03,
					.31
				],
				"color": "#23271c"
			},
			{
				"on": "Torso",
				"at": [
					.12,
					.62,
					-.02
				],
				"size": [
					.05,
					.03,
					.31
				],
				"color": "#23271c"
			}
		]
	},
	"flannel-shirt": {
		"label": "Flannel shirt",
		"slot": "body",
		"color": "#a03a32",
		"sleeve": "#7c2c28",
		"pattern": {
			"kind": "checks",
			"colors": [
				"#b3443a",
				"#7a2925",
				"#2b2324"
			],
			"size": .05
		},
		"wrap": [
			[
				"Torso",
				.04,
				.62,
				.013
			],
			[
				"Hips",
				0,
				.08,
				.017
			],
			[
				"UpperArm_",
				-.31,
				.03,
				.011
			],
			[
				"Forearm_",
				-.25,
				0,
				.011
			]
		],
		"paint": [
			{
				"on": "Torso",
				"side": "front",
				"x": [-.022, .022],
				"color": "#231d1e"
			},
			{
				"on": "Torso",
				"y": [.56, .7],
				"color": "#8f342d"
			},
			{
				"on": "Forearm_",
				"y": [-.26, -.22],
				"color": "#5d211e"
			}
		]
	},
	"leather-jacket": {
		"label": "Leather jacket",
		"slot": "body",
		"color": "#4a3224",
		"sleeve": "#432d20",
		"wrap": [
			[
				"Torso",
				.04,
				.62,
				.018
			],
			[
				"Hips",
				0,
				.08,
				.022
			],
			[
				"UpperArm_",
				-.31,
				.03,
				.016
			],
			[
				"Forearm_",
				-.25,
				0,
				.016
			]
		],
		"paint": [
			{
				"on": "Torso",
				"side": "front",
				"x": [-.022, .022],
				"y": [.04, .5],
				"color": "#b9bcc0"
			},
			{
				"on": "Torso",
				"side": "front",
				"x": [-.12, -.04],
				"y": [.17, .2],
				"color": "#33221a"
			},
			{
				"on": "Torso",
				"side": "front",
				"x": [.04, .12],
				"y": [.17, .2],
				"color": "#33221a"
			},
			{
				"on": "Hips",
				"color": "#33221a"
			},
			{
				"on": "Forearm_",
				"y": [-.26, -.21],
				"color": "#33221a"
			},
			{
				"on": "UpperArm_",
				"side": "side",
				"y": [-.05, .05],
				"color": "#3b281d"
			}
		],
		"blocks": [
			{
				"on": "Torso",
				"at": [
					0,
					.575,
					.115
				],
				"size": [
					.25,
					.1,
					.09
				],
				"color": "#c9b48a"
			},
			{
				"on": "Torso",
				"at": [
					-.105,
					.555,
					-.1
				],
				"size": [
					.05,
					.1,
					.12
				],
				"color": "#c9b48a"
			},
			{
				"on": "Torso",
				"at": [
					.105,
					.555,
					-.1
				],
				"size": [
					.05,
					.1,
					.12
				],
				"color": "#c9b48a"
			}
		]
	},
	"camo-jacket": {
		"label": "Camo jacket",
		"slot": "body",
		"color": "#4b5534",
		"sleeve": "#49502f",
		"pattern": {
			"kind": "camo",
			"colors": [
				"#2c3022",
				"#4b5534",
				"#6f6a45",
				"#8a7d57"
			],
			"size": .05
		},
		"wrap": [
			[
				"Torso",
				.04,
				.62,
				.015
			],
			[
				"Hips",
				0,
				.08,
				.019
			],
			[
				"UpperArm_",
				-.31,
				.03,
				.013
			],
			[
				"Forearm_",
				-.25,
				0,
				.013
			]
		],
		"paint": [{
			"on": "Torso",
			"side": "front",
			"x": [-.022, .022],
			"color": "#2c3022"
		}],
		"blocks": [
			{
				"on": "Torso",
				"at": [
					-.085,
					.41,
					-.197
				],
				"size": [
					.09,
					.09,
					.02
				],
				"color": "#5b6040"
			},
			{
				"on": "Torso",
				"at": [
					.085,
					.41,
					-.197
				],
				"size": [
					.09,
					.09,
					.02
				],
				"color": "#5b6040"
			},
			{
				"on": "Torso",
				"at": [
					-.085,
					.45,
					-.202
				],
				"size": [
					.095,
					.025,
					.022
				],
				"color": "#3a4029"
			},
			{
				"on": "Torso",
				"at": [
					.085,
					.45,
					-.202
				],
				"size": [
					.095,
					.025,
					.022
				],
				"color": "#3a4029"
			}
		]
	},
	"orange-puffer": {
		"label": "Puffer jacket",
		"slot": "body",
		"color": "#d9762b",
		"sleeve": "#c4661f",
		"pattern": {
			"kind": "stripes",
			"colors": [
				"#e08234",
				"#d9762b",
				"#b35a18"
			],
			"size": .026
		},
		"wrap": [
			[
				"Torso",
				.04,
				.62,
				.028
			],
			[
				"Hips",
				0,
				.08,
				.032
			],
			[
				"UpperArm_",
				-.31,
				.03,
				.026000000000000002
			],
			[
				"Forearm_",
				-.25,
				0,
				.026000000000000002
			]
		],
		"paint": [{
			"on": "Torso",
			"side": "front",
			"x": [-.022, .022],
			"color": "#2a2d32"
		}],
		"blocks": [{
			"on": "Torso",
			"at": [
				0,
				.58,
				.1
			],
			"size": [
				.25,
				.11,
				.1
			],
			"color": "#2f3338"
		}, {
			"on": "Torso",
			"at": [
				0,
				.575,
				-.135
			],
			"size": [
				.2,
				.06,
				.05
			],
			"color": "#2f3338"
		}]
	},
	"tank-top": {
		"label": "Tank top",
		"slot": "body",
		"color": "#8d949c",
		"wrap": [[
			"Torso",
			.04,
			.56,
			.008
		], [
			"Hips",
			.02,
			.08,
			.012
		]],
		"paint": [{
			"on": "Torso",
			"y": [.04, .07],
			"color": "#6d747c"
		}],
		"blocks": [{
			"on": "Torso",
			"at": [
				-.1,
				.6,
				0
			],
			"size": [
				.05,
				.05,
				.3
			],
			"color": "#8d949c"
		}, {
			"on": "Torso",
			"at": [
				.1,
				.6,
				0
			],
			"size": [
				.05,
				.05,
				.3
			],
			"color": "#8d949c"
		}]
	},
	"camo-pants": {
		"label": "Camo pants",
		"slot": "legs",
		"color": "#4b5534",
		"pattern": {
			"kind": "camo",
			"colors": [
				"#2c3022",
				"#4b5534",
				"#6f6a45",
				"#8a7d57"
			],
			"size": .05
		},
		"wrap": [
			[
				"Hips",
				-.09,
				.08,
				.012
			],
			[
				"Thigh_",
				-.44,
				.02,
				.013
			],
			[
				"Shin_",
				-.33,
				.01,
				.013
			]
		],
		"paint": [{
			"on": "Hips",
			"y": [.045, .1],
			"color": "#22241b"
		}],
		"blocks": [{
			"on": "Thigh_L",
			"at": [
				-.098,
				-.24,
				0
			],
			"size": [
				.03,
				.15,
				.11
			],
			"color": "#565b3b"
		}, {
			"on": "Thigh_R",
			"at": [
				.098,
				-.24,
				0
			],
			"size": [
				.03,
				.15,
				.11
			],
			"color": "#565b3b"
		}]
	},
	"black-joggers": {
		"label": "Track pants",
		"slot": "legs",
		"color": "#2c2f35",
		"wrap": [
			[
				"Hips",
				-.09,
				.08,
				.012
			],
			[
				"Thigh_",
				-.44,
				.02,
				.013
			],
			[
				"Shin_",
				-.33,
				.01,
				.013
			]
		],
		"paint": [
			{
				"on": "Thigh_",
				"side": "side",
				"color": "#dfe2e6"
			},
			{
				"on": "Shin_",
				"side": "side",
				"color": "#dfe2e6"
			},
			{
				"on": "Hips",
				"y": [.045, .1],
				"color": "#1e2024"
			}
		]
	},
	"khaki-shorts": {
		"label": "Khaki shorts",
		"slot": "legs",
		"color": "#a8936a",
		"wrap": [[
			"Hips",
			-.09,
			.08,
			.012
		], [
			"Thigh_",
			-.36,
			.02,
			.018
		]],
		"paint": [{
			"on": "Hips",
			"y": [.045, .1],
			"color": "#5a4632"
		}, {
			"on": "Thigh_",
			"y": [-.38, -.33],
			"color": "#8f7c57"
		}],
		"blocks": [{
			"on": "Thigh_L",
			"at": [
				-.103,
				-.2,
				0
			],
			"size": [
				.03,
				.12,
				.11
			],
			"color": "#96825c"
		}, {
			"on": "Thigh_R",
			"at": [
				.103,
				-.2,
				0
			],
			"size": [
				.03,
				.12,
				.11
			],
			"color": "#96825c"
		}]
	},
	"black-boots": {
		"label": "Combat boots",
		"slot": "feet",
		"color": "#2e3034",
		"wrap": [[
			"Shin_",
			-.44,
			-.18,
			.018
		]],
		"paint": [{
			"on": "Shin_",
			"y": [-.46, -.4],
			"color": "#151618"
		}, {
			"on": "Shin_",
			"side": "front",
			"x": [-.013, .03],
			"y": [-.33, -.18],
			"color": "#6d727a"
		}]
	},
	"red-hightops": {
		"label": "Red high-tops",
		"slot": "feet",
		"color": "#b5302c",
		"wrap": [[
			"Shin_",
			-.44,
			-.27,
			.014
		]],
		"paint": [{
			"on": "Shin_",
			"y": [-.46, -.41],
			"color": "#eceef0"
		}, {
			"on": "Shin_",
			"side": "front",
			"x": [-.02, .03],
			"y": [-.38, -.27],
			"color": "#eceef0"
		}]
	},
	ushanka: {
		"label": "Ushanka",
		"slot": "head",
		"color": "#5a4a3a",
		"wrap": [[
			"Head",
			.255,
			.37,
			.02
		]],
		"blocks": [
			{
				"on": "Head",
				"at": [
					0,
					.31,
					-.158
				],
				"size": [
					.25,
					.1,
					.035
				],
				"color": "#8a7358"
			},
			{
				"on": "Head",
				"at": [
					-.158,
					.2,
					0
				],
				"size": [
					.035,
					.2,
					.13
				],
				"color": "#8a7358"
			},
			{
				"on": "Head",
				"at": [
					.158,
					.2,
					0
				],
				"size": [
					.035,
					.2,
					.13
				],
				"color": "#8a7358"
			},
			{
				"on": "Head",
				"at": [
					0,
					.24,
					.158
				],
				"size": [
					.25,
					.14,
					.035
				],
				"color": "#8a7358"
			},
			{
				"on": "Head",
				"at": [
					0,
					.31,
					-.178
				],
				"size": [
					.035,
					.035,
					.01
				],
				"color": "#c23a32"
			}
		]
	},
	"boonie-hat": {
		"label": "Boonie hat",
		"slot": "head",
		"color": "#6a6a48",
		"wrap": [[
			"Head",
			.25,
			.37,
			.014
		]],
		"paint": [{
			"on": "Head",
			"y": [.25, .285],
			"color": "#3f412c"
		}],
		"blocks": [{
			"on": "Head",
			"at": [
				0,
				.25,
				0
			],
			"size": [
				.44,
				.018,
				.44
			],
			"color": "#5d5e3f"
		}]
	},
	"operator-helmet": {
		"label": "Operator helmet",
		"slot": "head",
		"color": "#8a7a58",
		"wrap": [[
			"Head",
			.25,
			.37,
			.028
		]],
		"paint": [{
			"on": "Head",
			"side": "side",
			"y": [.25, .29],
			"color": "#4a4232"
		}],
		"blocks": [
			{
				"on": "Head",
				"at": [
					-.168,
					.2,
					0
				],
				"size": [
					.045,
					.11,
					.09
				],
				"color": "#2c2f33"
			},
			{
				"on": "Head",
				"at": [
					.168,
					.2,
					0
				],
				"size": [
					.045,
					.11,
					.09
				],
				"color": "#2c2f33"
			},
			{
				"on": "Head",
				"at": [
					0,
					.3,
					-.17
				],
				"size": [
					.06,
					.05,
					.02
				],
				"color": "#2c2f33"
			},
			{
				"on": "Head",
				"at": [
					-.04,
					.35,
					-.2
				],
				"size": [
					.05,
					.05,
					.1
				],
				"color": "#23262a"
			},
			{
				"on": "Head",
				"at": [
					.04,
					.35,
					-.2
				],
				"size": [
					.05,
					.05,
					.1
				],
				"color": "#23262a"
			},
			{
				"on": "Head",
				"at": [
					-.04,
					.35,
					-.252
				],
				"size": [
					.035,
					.035,
					.006
				],
				"color": "#3f8f5a"
			},
			{
				"on": "Head",
				"at": [
					.04,
					.35,
					-.252
				],
				"size": [
					.035,
					.035,
					.006
				],
				"color": "#3f8f5a"
			},
			{
				"on": "Head",
				"at": [
					-.155,
					.13,
					-.09
				],
				"size": [
					.014,
					.014,
					.13
				],
				"color": "#23262a"
			}
		]
	},
	balaclava: {
		"label": "Balaclava",
		"slot": "face",
		"color": "#26282c",
		"wrap": [[
			"Head",
			-.02,
			.195,
			.01
		], [
			"Head",
			.235,
			.37,
			.012
		]],
		"paint": [],
		"blocks": [{
			"on": "Head",
			"at": [
				0,
				.215,
				.14
			],
			"size": [
				.27,
				.05,
				.02
			],
			"color": "#26282c"
		}]
	},
	"gas-mask": {
		"label": "Gas mask",
		"slot": "face",
		"color": "#3a3f3a",
		"wrap": [[
			"Head",
			-.01,
			.275,
			.012
		]],
		"blocks": [
			{
				"on": "Head",
				"at": [
					-.06,
					.217,
					-.15
				],
				"size": [
					.085,
					.075,
					.025
				],
				"color": "#23262a"
			},
			{
				"on": "Head",
				"at": [
					.06,
					.217,
					-.15
				],
				"size": [
					.085,
					.075,
					.025
				],
				"color": "#23262a"
			},
			{
				"on": "Head",
				"at": [
					-.06,
					.217,
					-.165
				],
				"size": [
					.06,
					.05,
					.008
				],
				"color": "#9fb8a8"
			},
			{
				"on": "Head",
				"at": [
					.06,
					.217,
					-.165
				],
				"size": [
					.06,
					.05,
					.008
				],
				"color": "#9fb8a8"
			},
			{
				"on": "Head",
				"at": [
					0,
					.12,
					-.165
				],
				"size": [
					.1,
					.09,
					.06
				],
				"color": "#2c302c"
			},
			{
				"on": "Head",
				"at": [
					0,
					.115,
					-.205
				],
				"size": [
					.075,
					.07,
					.03
				],
				"color": "#5b625b"
			},
			{
				"on": "Head",
				"at": [
					-.09,
					.105,
					-.17
				],
				"size": [
					.06,
					.06,
					.05
				],
				"color": "#5b625b"
			}
		]
	},
	"plate-carrier": {
		"label": "Plate carrier",
		"slot": "vest",
		"color": "#2f3237",
		"wrap": [[
			"Torso",
			.1,
			.52,
			.036
		]],
		"paint": [
			{
				"on": "Torso",
				"y": [.2, .22],
				"color": "#24262a"
			},
			{
				"on": "Torso",
				"y": [.32, .34],
				"color": "#24262a"
			},
			{
				"on": "Torso",
				"side": "back",
				"x": [-.09, .09],
				"y": [.38, .44],
				"color": "#c4c8cc"
			}
		],
		"blocks": [
			{
				"on": "Torso",
				"at": [
					-.09,
					.19,
					-.227
				],
				"size": [
					.075,
					.15,
					.05
				],
				"color": "#26292d"
			},
			{
				"on": "Torso",
				"at": [
					0,
					.19,
					-.227
				],
				"size": [
					.075,
					.15,
					.05
				],
				"color": "#26292d"
			},
			{
				"on": "Torso",
				"at": [
					.09,
					.19,
					-.227
				],
				"size": [
					.075,
					.15,
					.05
				],
				"color": "#26292d"
			},
			{
				"on": "Torso",
				"at": [
					-.09,
					.255,
					-.227
				],
				"size": [
					.05,
					.03,
					.035
				],
				"color": "#6d5a3a"
			},
			{
				"on": "Torso",
				"at": [
					0,
					.255,
					-.227
				],
				"size": [
					.05,
					.03,
					.035
				],
				"color": "#6d5a3a"
			},
			{
				"on": "Torso",
				"at": [
					.09,
					.255,
					-.227
				],
				"size": [
					.05,
					.03,
					.035
				],
				"color": "#6d5a3a"
			},
			{
				"on": "Torso",
				"at": [
					-.11,
					.57,
					-.01
				],
				"size": [
					.055,
					.13,
					.3
				],
				"color": "#24262a"
			},
			{
				"on": "Torso",
				"at": [
					.11,
					.57,
					-.01
				],
				"size": [
					.055,
					.13,
					.3
				],
				"color": "#24262a"
			},
			{
				"on": "Torso",
				"at": [
					.13,
					.42,
					-.222
				],
				"size": [
					.05,
					.12,
					.04
				],
				"color": "#1a1c1f"
			},
			{
				"on": "Torso",
				"at": [
					.145,
					.53,
					-.222
				],
				"size": [
					.01,
					.13,
					.01
				],
				"color": "#1a1c1f"
			},
			{
				"on": "Torso",
				"at": [
					-.07,
					.42,
					-.212
				],
				"size": [
					.09,
					.05,
					.012
				],
				"color": "#5b625b"
			}
		]
	},
	"chest-rig": {
		"label": "Tan chest rig",
		"slot": "vest",
		"color": "#a08a63",
		"wrap": [[
			"Torso",
			.14,
			.3,
			.026
		]],
		"blocks": [
			{
				"on": "Torso",
				"at": [
					-.115,
					.23,
					-.217
				],
				"size": [
					.07,
					.15,
					.055
				],
				"color": "#8f7a55"
			},
			{
				"on": "Torso",
				"at": [
					-.04,
					.23,
					-.217
				],
				"size": [
					.07,
					.15,
					.055
				],
				"color": "#8f7a55"
			},
			{
				"on": "Torso",
				"at": [
					.04,
					.23,
					-.217
				],
				"size": [
					.07,
					.15,
					.055
				],
				"color": "#8f7a55"
			},
			{
				"on": "Torso",
				"at": [
					.115,
					.23,
					-.217
				],
				"size": [
					.07,
					.15,
					.055
				],
				"color": "#8f7a55"
			},
			{
				"on": "Torso",
				"at": [
					-.115,
					.295,
					-.217
				],
				"size": [
					.075,
					.03,
					.062
				],
				"color": "#75633f"
			},
			{
				"on": "Torso",
				"at": [
					-.04,
					.295,
					-.217
				],
				"size": [
					.075,
					.03,
					.062
				],
				"color": "#75633f"
			},
			{
				"on": "Torso",
				"at": [
					.04,
					.295,
					-.217
				],
				"size": [
					.075,
					.03,
					.062
				],
				"color": "#75633f"
			},
			{
				"on": "Torso",
				"at": [
					.115,
					.295,
					-.217
				],
				"size": [
					.075,
					.03,
					.062
				],
				"color": "#75633f"
			},
			{
				"on": "Torso",
				"at": [
					-.12,
					.45,
					-.182
				],
				"size": [
					.04,
					.32,
					.02
				],
				"color": "#75633f"
			},
			{
				"on": "Torso",
				"at": [
					.12,
					.45,
					-.182
				],
				"size": [
					.04,
					.32,
					.02
				],
				"color": "#75633f"
			},
			{
				"on": "Torso",
				"at": [
					-.12,
					.62,
					0
				],
				"size": [
					.04,
					.025,
					.31
				],
				"color": "#75633f"
			},
			{
				"on": "Torso",
				"at": [
					.12,
					.62,
					0
				],
				"size": [
					.04,
					.025,
					.31
				],
				"color": "#75633f"
			},
			{
				"on": "Torso",
				"at": [
					-.12,
					.45,
					.165
				],
				"size": [
					.04,
					.32,
					.02
				],
				"color": "#75633f"
			},
			{
				"on": "Torso",
				"at": [
					.12,
					.45,
					.165
				],
				"size": [
					.04,
					.32,
					.02
				],
				"color": "#75633f"
			}
		]
	},
	"tactical-gloves": {
		"label": "Tan gloves",
		"slot": "hands",
		"color": "#a08a63",
		"glove": "#93805b",
		"wrap": [[
			"Forearm_",
			-.34,
			-.22,
			.009
		]],
		"paint": [{
			"on": "Forearm_",
			"y": [-.25, -.2],
			"color": "#3a352a"
		}, {
			"on": "Forearm_",
			"side": "side",
			"y": [-.31, -.27],
			"color": "#3f3a30"
		}]
	}
};
var garmentNames = Object.keys(rest);
// src/damage.ts
function bulletDamage(gun, zone, metres) {
	const left = gun.keepsDamage ** (metres / settings.damageDropEvery);
	return Math.floor(gun.damage * settings.hitParts[zone] * left + 1e-4);
}
// src/human.ts
/** Where a player or bot can be hit. Measured on the player models: male and
*  female use the same boxes, so neither is harder to hit. */
var playerParts = [
	{
		zone: "head",
		at: [
			0,
			1.63,
			-.02
		],
		size: [
			.25,
			.34,
			.25
		]
	},
	{
		zone: "body",
		at: [
			0,
			1.255,
			0
		],
		size: [
			.4,
			.39,
			.25
		]
	},
	{
		zone: "stomach",
		at: [
			0,
			.945,
			0
		],
		size: [
			.4,
			.23,
			.25
		]
	},
	{
		zone: "body",
		at: [
			.25,
			1.24,
			0
		],
		size: [
			.13,
			.34,
			.2
		]
	},
	{
		zone: "body",
		at: [
			.03,
			1.2,
			-.25
		],
		size: [
			.42,
			.2,
			.28
		]
	},
	{
		zone: "legs",
		at: [
			-.11,
			.42,
			0
		],
		size: [
			.17,
			.84,
			.2
		]
	},
	{
		zone: "legs",
		at: [
			.11,
			.42,
			0
		],
		size: [
			.17,
			.84,
			.2
		]
	}
];
/** How tall the boxes are for an eye height. The crouching model is a bit
*  taller than the eyes suggest, and you should be able to hit what you see. */
function tallnessAt(eyeHeight) {
	const { standingEyeHeight, crouchingEyeHeight, proneEyeHeight } = settings.stance;
	if (eyeHeight >= crouchingEyeHeight) return .84 + .16 * (eyeHeight - crouchingEyeHeight) / (standingEyeHeight - crouchingEyeHeight);
	return .3 + .54 * (eyeHeight - proneEyeHeight) / (crouchingEyeHeight - proneEyeHeight);
}
function createHumanHit() {
	return {
		distance: 1e400,
		zone: "body",
		spot: new Vector3(),
		facing: new Vector3()
	};
}
var start$1 = new Vector3();
var line = new Vector3();
var UP$1 = new Vector3(0, 1, 0);
/**
* Checks a bullet against a person. "tallness" 1 = standing, lower = crouching.
* "headShift" moves head and shoulders sideways, for leaning.
*/
function hitHuman(parts, from, direction, feet, yaw, out, tallness = 1, headShift = 0) {
	start$1.copy(from).sub(feet).applyAxisAngle(UP$1, -yaw);
	line.copy(direction).applyAxisAngle(UP$1, -yaw);
	out.distance = 1e400;
	for (const { zone, at, size } of parts) {
		const shift = zone === "head" ? headShift : zone === "body" ? headShift / 2 : 0;
		const distance = distanceToBox(start$1.x - (at[0] + shift - size[0] / 2), start$1.y - (at[1] - size[1] / 2) * tallness, start$1.z - (at[2] - size[2] / 2), line.x, line.y, line.z, size[0], size[1] * tallness, size[2]);
		if (distance >= out.distance) continue;
		out.distance = distance;
		out.zone = zone;
		out.facing.set(0, 0, 0).setComponent(hitSide, -Math.sign(line.getComponent(hitSide)));
	}
	if (out.distance === 1e400) return false;
	out.spot.copy(start$1).addScaledVector(line, out.distance);
	return true;
}
// src/knife.ts
/** CS2's own limit: within 61.6 degrees of the way the enemy looks. */
var BEHIND = .475;
/** Do you hit someone from behind? "yaw" = the way they look. Up and down do
*  not count, and neither does where you look yourself. */
function isFromBehind(you, them, yaw) {
	const toX = them.x - you.x;
	const toZ = them.z - you.z;
	const distance = Math.hypot(toX, toZ);
	if (distance === 0) return false;
	return (toX * -Math.sin(yaw) + toZ * -Math.cos(yaw)) / distance > BEHIND;
}
/** The blade is wide: first straight ahead, then a bit to every side. */
var bladeLines = [
	[0, 0],
	[-.5, 0],
	[.5, 0],
	[0, .5],
	[0, -.5],
	[-1, 0],
	[1, 0],
	[0, 1],
	[0, -1]
];
function bladeLine([sideways, upward], width, reach, aim, into) {
	return into.set(sideways * width / reach, upward * width / reach, -1).normalize().applyEuler(aim);
}
function createKnife(knife) {
	let untilNext = 0;
	let rested = 10;
	/** Call once per frame. Tells which move starts now, or null. */
	function update(seconds, wantsSlash, wantsStab) {
		if (untilNext > 0) untilNext -= seconds;
		else rested += seconds;
		if (untilNext > 0) return null;
		return wantsStab && knife.stab ? "stab" : wantsSlash ? "slash" : null;
	}
	/** The move happened. Returns the damage, 0 for a miss. */
	function strike(move, hit, fromBehind) {
		const { first, next, back, pauseMissed, pauseHit } = knife[move];
		const isFresh = rested > knife.freshAfter;
		untilNext = hit ? pauseHit : pauseMissed;
		rested = 0;
		if (!hit) return 0;
		return fromBehind ? back : isFresh ? first : next;
	}
	function reset() {
		untilNext = 0;
		rested = 10;
	}
	return {
		update,
		strike,
		reset
	};
}
// src/net/messages.ts
/** Moves of the third person body, that others should see. */
var acts = [
	"hold",
	"swap",
	"strike",
	"startReload",
	"stopReload",
	"inspect",
	"endInspect",
	"browse",
	"grab",
	"alert",
	"workBolt",
	"light"
];
// src/movement.ts
function createBody() {
	return {
		x: 0,
		y: 0,
		z: 0,
		speedX: 0,
		speedY: 0,
		speedZ: 0,
		onGround: true,
		prone: false,
		eyeHeight: settings.stance.standingEyeHeight,
		lean: 0
	};
}
// src/net/motion.ts
var createMotion = () => ({
	...createBody(),
	time: 0,
	life: 0,
	yaw: 0,
	pitch: 0
});
function unpack(m, into = createMotion()) {
	[into.time, into.life, into.x, into.y, into.z, into.speedX, into.speedY, into.speedZ, into.eyeHeight, into.lean, into.yaw, into.pitch] = m;
	into.onGround = (m[12] & 1) > 0;
	into.prone = (m[12] & 2) > 0;
	return into;
}
var KEEP = 1.2;
var smooth = [
	"x",
	"y",
	"z",
	"speedX",
	"speedY",
	"speedZ",
	"eyeHeight",
	"lean",
	"yaw",
	"pitch"
];
function createHistory() {
	let list = [];
	function add(motion) {
		list.push(motion);
		while (list.length > 2 && list[0].time < motion.time - KEEP) list.shift();
	}
	/** Fills "into" with where they were at that moment. False = nothing known. */
	function at(time, into) {
		if (list.length === 0) return false;
		let next = list.length - 1;
		while (next > 0 && list[next - 1].time >= time) next--;
		const to = list[next];
		const from = list[Math.max(next - 1, 0)];
		Object.assign(into, to);
		if (time >= to.time || from === to) return true;
		const part = Math.max((time - from.time) / (to.time - from.time), 0);
		for (const key of smooth) into[key] = from[key] + (to[key] - from[key]) * part;
		return true;
	}
	return {
		add,
		at,
		clear: () => void (list = []),
		last: () => list[list.length - 1]
	};
}
var feet = new Vector3();
/** Does a bullet hit someone who stands like this? The same boxes everywhere. */
function hitMotion(motion, from, line, out) {
	feet.set(motion.x, motion.y, motion.z);
	const softLean = motion.lean * (1.5 - .5 * motion.lean * motion.lean);
	return hitHuman(playerParts, from, line, feet, motion.yaw, out, tallnessAt(motion.eyeHeight), softLean * settings.lean.sideDistance);
}
// src/spawning.ts
function chooseSpawn(spawns, others) {
	const distances = spawns.map(({ at }) => Math.min(100, ...others.map((other) => Math.hypot(at.x - other.x, at.z - other.z))));
	const enough = Math.max(...distances) * .7;
	const good = spawns.filter((_, i) => distances[i] >= enough);
	return good[Math.floor(Math.random() * good.length)];
}
// src/gunParts.ts
var partKinds = [
	"sight",
	"magazine",
	"light"
];
var all = settings.attachments;
Object.keys(all);
var isGunPart = (name) => Object.hasOwn(all, name);
/** "ak+red-dot" -> "ak" */
var gunOf = (id) => id.split("+")[0];
var partsOn = (id) => id.split("+").slice(1);
var fitsOn = (part, id) => all[part].fits.includes(gunOf(id));
/** For the server: is this a gun that can really exist? */
function isRealGun(id) {
	const parts = partsOn(id);
	return Object.hasOwn(settings.weapons, gunOf(id)) && parts.length <= partKinds.length && parts.every((part) => isGunPart(part) && fitsOn(part, id)) && new Set(parts.map((part) => all[part].kind)).size === parts.length;
}
// src/piercing.ts
var start = new Vector3();
/** "facing" gets the way the last thing it hits is facing. */
function bulletPath(map, from, line, facing) {
	const { thickest, most } = settings.piercing;
	const holes = [];
	let gone = 0;
	for (;;) {
		const enter = gone + map.findHit(start.copy(from).addScaledVector(line, gone), line, facing);
		if (enter === 1e400 || holes.length === most) return {
			limit: enter,
			holes
		};
		const leave = map.woodEnd(from, line, enter);
		if (leave === null || leave - enter > thickest) return {
			limit: enter,
			holes
		};
		holes.push({
			enter,
			leave
		});
		gone = leave + .002;
	}
}
/** The part of the damage that is left at a distance: 1, then 0.4, then 0.16. */
var powerLeft = ({ holes }, distance) => settings.piercing.woodKeeps ** holes.filter(({ enter }) => enter < distance).length;
// src/throwables/flight.ts
var kinds = [
	"smoke",
	"flash",
	"impact",
	"molotov"
];
var isThrowable = (name) => kinds.includes(name);
var FLIGHT_STEP = 1 / 64;
/** Where it starts and how fast, from the eyes and the way you look. */
function startFlight(kind, from, speed) {
	return {
		kind,
		at: from.clone(),
		speed: speed.clone(),
		age: 0,
		waiting: 0,
		bounces: 0,
		resting: false
	};
}
var way = new Vector3();
var facing = new Vector3();
/** Moves it. Returns true at the moment it goes off. "bounced" is told how hard
*  it hit something. */
function fly(flight, seconds, map, bounced) {
	flight.waiting += seconds;
	while (flight.waiting >= FLIGHT_STEP) {
		flight.waiting -= FLIGHT_STEP;
		if (step$1(flight, map, bounced)) return true;
	}
	return false;
}
function step$1(flight, map, bounced) {
	const { gravity, size } = settings.throwing;
	const { fuse, bounce } = settings.weapons[flight.kind];
	const onTime = flight.kind === "impact" || flight.kind === "flash" || flight.kind === "molotov";
	flight.age += FLIGHT_STEP;
	if (flight.age >= fuse && (onTime || flight.resting || flight.age >= fuse + 2.5)) return true;
	if (flight.resting) return false;
	flight.speed.y -= gravity * FLIGHT_STEP;
	let left = flight.speed.length() * FLIGHT_STEP;
	for (let tries = 0; tries < 3 && left > 1e-5; tries++) {
		way.copy(flight.speed).normalize();
		const free = map.findHit(flight.at, way, facing);
		if (free > left + size) {
			flight.at.addScaledVector(way, left);
			return false;
		}
		flight.at.addScaledVector(way, Math.max(free - size, 0));
		left -= Math.max(free - size, 0);
		const into = -flight.speed.dot(facing);
		if (flight.kind === "molotov" && (facing.y > .6 || flight.bounces >= 3)) return true;
		flight.bounces++;
		bounced?.(into);
		flight.speed.addScaledVector(facing, into * (1 + bounce));
		const along = flight.speed.dot(facing);
		flight.speed.addScaledVector(facing, -along).multiplyScalar(.78).addScaledVector(facing, along);
		flight.at.addScaledVector(facing, .002);
		if (facing.y > .6 && flight.speed.length() < .55) {
			flight.resting = true;
			return false;
		}
	}
	return false;
}
/** How much of an explosion is left at a distance: 1 in the middle, 0 at the edge. */
function blastLeft(distance, reach) {
	return Math.max(1 - distance / reach, 0) ** 1.2;
}
var itemSizes_default = {
	ak: [
		.057,
		.27,
		.901
	],
	glock: [
		.03,
		.162,
		.212
	],
	bayonet: [
		.031,
		.097,
		.315
	],
	smoke: [
		.062,
		.135,
		.062
	],
	flash: [
		.058,
		.129,
		.058
	],
	impact: [
		.058,
		.105,
		.058
	],
	molotov: [
		.065,
		.216,
		.065
	],
	"red-dot": [
		.039,
		.054,
		.047
	],
	holo: [
		.045,
		.069,
		.092
	],
	"scope-4x": [
		.074,
		.075,
		.161
	],
	"scope-8x": [
		.092,
		.092,
		.213
	],
	"ak-mag-45": [
		.033,
		.261,
		.137
	],
	"ak-drum-75": [
		.067,
		.203,
		.119
	],
	"glock-mag-33": [
		.027,
		.183,
		.095
	],
	"glock-drum-50": [
		.056,
		.191,
		.106
	],
	"olive-jacket": [
		.634,
		.635,
		.257
	],
	"black-hoodie": [
		.636,
		.643,
		.302
	],
	"white-tshirt": [
		.63,
		.585,
		.245
	],
	"tactical-vest": [
		.464,
		.523,
		.345
	],
	"blue-jeans": [
		.394,
		.853,
		.224
	],
	"cargo-pants": [
		.446,
		.854,
		.225
	],
	"brown-boots": [
		.404,
		.219,
		.284
	],
	"white-sneakers": [
		.396,
		.114,
		.276
	],
	"black-gloves": [
		.302,
		.109,
		.141
	],
	"red-cap": [
		.301,
		.139,
		.39
	],
	"blue-beanie": [
		.307,
		.221,
		.282
	],
	"army-helmet": [
		.335,
		.208,
		.31
	],
	sunglasses: [
		.278,
		.05,
		.165
	],
	bandana: [
		.249,
		.138,
		.249
	],
	"backpack-1": [
		.272,
		.425,
		.442
	],
	"backpack-2": [
		.4,
		.505,
		.492
	],
	"backpack-3": [
		.465,
		.787,
		.552
	],
	awp: [
		.098,
		.255,
		1.294
	],
	deagle: [
		.041,
		.198,
		.309
	],
	"mini-dot": [
		.029,
		.036,
		.044
	],
	"scope-2x": [
		.053,
		.057,
		.092
	],
	"pistol-scope": [
		.049,
		.059,
		.157
	],
	"awp-scope": [
		.087,
		.094,
		.439
	],
	"scope-12x": [
		.08,
		.091,
		.509
	],
	"awp-mag-10": [
		.046,
		.143,
		.108
	],
	flashlight: [
		.031,
		.033,
		.074
	],
	laser: [
		.026,
		.024,
		.055
	],
	"laser-green": [
		.026,
		.024,
		.055
	],
	"light-laser": [
		.032,
		.039,
		.075
	],
	"deagle-mag-12": [
		.03,
		.167,
		.076
	],
	"flannel-shirt": [
		.632,
		.634,
		.255
	],
	"leather-jacket": [
		.642,
		.651,
		.32
	],
	"camo-jacket": [
		.636,
		.636,
		.332
	],
	"orange-puffer": [
		.662,
		.665,
		.31
	],
	"tank-top": [
		.416,
		.605,
		.3
	],
	"camo-pants": [
		.446,
		.854,
		.225
	],
	"black-joggers": [
		.396,
		.854,
		.225
	],
	"khaki-shorts": [
		.456,
		.461,
		.224
	],
	"black-boots": [
		.406,
		.27,
		.286
	],
	"red-hightops": [
		.398,
		.165,
		.278
	],
	ushanka: [
		.351,
		.264,
		.359
	],
	"boonie-hat": [
		.44,
		.119,
		.44
	],
	"operator-helmet": [
		.381,
		.252,
		.408
	],
	balaclava: [
		.299,
		.362,
		.287
	],
	"gas-mask": [
		.299,
		.288,
		.357
	],
	"plate-carrier": [
		.472,
		.549,
		.392
	],
	"chest-rig": [
		.402,
		.493,
		.423
	],
	"tactical-gloves": [
		.304,
		.11,
		.143
	]
};
// src/tossed.ts
var STEP = 1 / 120;
var BALL = .008;
var UP = new Vector3(0, 1, 0);
/** Small things are drawn bigger on the ground, or nobody would find them. */
var sizeOnGround = (item) => isThrowable(item) || isGunPart(item) ? 1.5 : 1;
function toss(item, from, speed) {
	const size = new Vector3(...itemSizes_default[gunOf(item)] ?? [
		.2,
		.2,
		.2
	]).multiplyScalar(sizeOnGround(item));
	const half = size.clone().multiplyScalar(.5).subScalar(BALL).clampScalar(.004, 5);
	const along = (long) => long > .18 ? [
		-1,
		0,
		1
	] : [-1, 1];
	const corners = [];
	for (const x of along(half.x)) for (const y of along(half.y)) for (const z of along(half.z)) if (x && y && z || Number(!x) + Number(!y) + Number(!z) === 1) corners.push(new Vector3(x * half.x, y * half.y, z * half.z));
	const [w, h, l] = size.toArray().map((side) => Math.max(side, .12) ** 2);
	const turn = new Quaternion().setFromAxisAngle(UP, Math.atan2(-speed.x, -speed.z) + .5);
	return {
		at: from.clone(),
		turn,
		speed: speed.clone(),
		corners,
		reach: size.length() / 2 + .15,
		spin: new Vector3(speed.z * .9, 2.2, -speed.x * .9 + 1.4),
		turnLightness: new Vector3(12 / (h + l), 12 / (w + l), 12 / (w + h)),
		waiting: 0,
		age: 0,
		calmFor: 0,
		calmAt: from.clone(),
		calmTurn: turn.clone(),
		resting: false,
		wasAt: from.clone(),
		wasTurn: turn.clone()
	};
}
var [arm, out, slide, twist, push, before, own] = Array.from({ length: 7 }, () => new Vector3());
var [spun, back] = [new Quaternion(), new Quaternion()];
/** The turn that a push in "twist" causes. */
function turnFrom(thing, by) {
	return by.applyQuaternion(back.copy(thing.turn).conjugate()).multiply(thing.turnLightness).applyQuaternion(thing.turn);
}
/** How easily this corner moves in a direction. */
function lightnessAt(thing, corner, way) {
	own.copy(corner).cross(way);
	const { x, y, z } = own.applyQuaternion(back.copy(thing.turn).conjugate());
	return 1 + x * x * thing.turnLightness.x + y * y * thing.turnLightness.y + z * z * thing.turnLightness.z;
}
function hit(thing, corner, way, strength) {
	thing.speed.addScaledVector(way, strength);
	thing.spin.add(turnFrom(thing, twist.copy(corner).cross(way).multiplyScalar(strength)));
}
var speedAt = (thing, corner, into) => into.copy(thing.spin).cross(corner).add(thing.speed);
/** Moves it. Returns how hard it hit something, 0 = nothing. */
function tumble(thing, seconds, map) {
	if (thing.resting) return 0;
	let hardest = 0;
	thing.waiting += seconds;
	if (thing.waiting < STEP) return 0;
	const around = map.surroundings(thing.at.x, thing.at.y, thing.at.z, thing.reach + .6);
	while (thing.waiting >= STEP && !thing.resting) {
		thing.waiting -= STEP;
		hardest = Math.max(hardest, step(thing, around));
	}
	return hardest;
}
function step(thing, around) {
	const { gravity, friction, bounce, longest } = settings.dropping;
	const { at, turn, speed, spin } = thing;
	thing.age += STEP;
	thing.wasAt.copy(at);
	thing.wasTurn.copy(turn);
	speed.y -= gravity * STEP;
	speed.multiplyScalar(1 - .25 * STEP).clampLength(0, 14);
	spin.multiplyScalar(1 - 1.2 * STEP).clampLength(0, 22);
	at.addScaledVector(speed, STEP);
	spun.set(spin.x * STEP * .5, spin.y * STEP * .5, spin.z * STEP * .5, 0).multiply(turn);
	turn.set(turn.x + spun.x, turn.y + spun.y, turn.z + spun.z, turn.w + spun.w).normalize();
	let hardest = 0;
	let touches = 0;
	push.set(0, 0, 0);
	for (const corner of thing.corners) {
		arm.copy(corner).applyQuaternion(turn);
		around.touch(at.x + arm.x, at.y + arm.y, at.z + arm.z, BALL, (x, y, z, depth) => {
			touches++;
			out.set(x, y, z);
			const already = push.dot(out);
			if (depth > already) push.addScaledVector(out, depth - already);
			const into = -speedAt(thing, arm, before).dot(out);
			if (into <= 0) return;
			hardest = Math.max(hardest, into);
			const strength = into * (into > .7 ? 1 + bounce : 1) / lightnessAt(thing, arm, out);
			hit(thing, arm, out, strength);
			speedAt(thing, arm, slide).addScaledVector(out, -slide.dot(out));
			const sliding = slide.length();
			if (sliding < 1e-5) return;
			slide.divideScalar(-sliding);
			hit(thing, arm, slide, Math.min(sliding / lightnessAt(thing, arm, slide), strength * friction));
		});
	}
	const deep = push.length();
	if (deep > 5e-4) at.addScaledVector(push, deep > .02 ? 1 : .35);
	if (touches > 0) {
		const isSlow = speed.length() < .35 && spin.length() < 1.6;
		const kept = touches > 2 && thing.age > 1.2 && speed.length() < .9 ? .72 : isSlow ? .88 : 1 - .012 * (1 + thing.age);
		speed.multiplyScalar(kept);
		spin.multiplyScalar(kept);
	}
	if (at.distanceToSquared(thing.calmAt) > 6e-5 || Math.abs(turn.dot(thing.calmTurn)) < .9999 || touches === 0) {
		thing.calmAt.copy(at);
		thing.calmTurn.copy(turn);
		thing.calmFor = 0;
	} else thing.calmFor += STEP;
	if (thing.calmFor > .3 || thing.age > longest) thing.resting = true;
	return hardest;
}
// src/server/grenades.ts
function createGrenades({ map, everyone, wentOff, hurt }) {
	const { throwing } = settings;
	const flying = [];
	const fires = [];
	const clouds = [];
	let next = 0;
	/** Returns its number. */
	function launch(by, kind, from, speed) {
		flying.push({
			thing: next,
			by,
			flight: startFlight(kind, from, speed)
		});
		return next++;
	}
	const chest = new Vector3();
	const above = new Vector3();
	const down = new Vector3(0, -1, 0);
	const chestOf = ({ x, y, z, eyeHeight }) => chest.set(x, y + eyeHeight * .7, z);
	function update(seconds) {
		for (let i = flying.length - 1; i >= 0; i--) {
			const { thing, by, flight } = flying[i];
			if (!fly(flight, seconds, map)) continue;
			flying.splice(i, 1);
			wentOff(thing, flight.kind, flight.at);
			if (flight.kind === "impact") explode(by, flight.at);
			else if (flight.kind === "molotov") ignite(by, flight.at);
			else if (flight.kind === "smoke") {
				clouds.push({
					at: flight.at.clone(),
					left: throwing.smoke.time
				});
				for (let k = fires.length - 1; k >= 0; k--) if (isInSmoke(fires[k].at, throwing.molotov.radius)) fires.splice(k, 1);
			}
		}
		for (let i = clouds.length - 1; i >= 0; i--) if ((clouds[i].left -= seconds) <= 0) clouds.splice(i, 1);
		for (let i = fires.length - 1; i >= 0; i--) burn(i, seconds);
	}
	const isInSmoke = (spot, reach) => clouds.some(({ at }) => at.distanceTo(spot) < throwing.smoke.radius + reach * .3);
	function explode(by, at) {
		const { damage, reach } = throwing.impact;
		above.set(at.x, at.y + .15, at.z);
		for (const person of everyone()) {
			const away = chestOf(person).distanceTo(at);
			const amount = Math.round(damage * blastLeft(Math.max(away - (person.id === by ? .6 : 0), 0), reach));
			if (amount > 0 && map.canSee(above, chest)) hurt(by, person.id, amount, "impact", at, chest);
		}
	}
	function ignite(by, at) {
		const ground = new Vector3(at.x, at.y + .45, at.z);
		ground.y -= Math.min(map.findHit(ground, down), 6) - .05;
		if (!isInSmoke(ground, 0)) fires.push({
			by,
			at: ground,
			left: throwing.molotov.time,
			untilHurt: .15
		});
	}
	function burn(i, seconds) {
		const { radius, time, damage, every } = throwing.molotov;
		const fire = fires[i];
		if ((fire.left -= seconds) <= 0) return void fires.splice(i, 1);
		if ((fire.untilHurt -= seconds) > 0) return;
		fire.untilHurt += every;
		const grown = Math.min((time - fire.left) / .5, 1, fire.left / 1.2);
		for (const person of everyone()) if (Math.hypot(person.x - fire.at.x, person.z - fire.at.z) < radius * grown + .3 && person.y > fire.at.y - 1 && person.y < fire.at.y + 1.3) hurt(fire.by, person.id, damage, "molotov", fire.at, chestOf(person));
	}
	return {
		launch,
		update
	};
}
// src/server/room.ts
var { online, deathmatch } = settings;
var weaponList = settings.weapons;
/** "now" gives the server's time in seconds. */
function createRoom(plan, now) {
	const map = createArena(readMapFile(plan.map));
	const members = /* @__PURE__ */ new Map();
	let match = {
		stage: "waiting",
		endsAt: 0,
		winner: null
	};
	function tellAll(message, except = -1) {
		for (const [id, member] of members) if (id !== except) member.send(message);
	}
	function join(id, wish, send) {
		if (members.size >= online.playersPerRoom) return "This room is full.";
		const info = {
			id,
			name: freeName(wish.name),
			look: wish.look === "female" ? "female" : "male",
			worn: realClothes(wish.worn),
			held: realWeapon(wish.held),
			alive: false,
			kills: 0,
			deaths: 0
		};
		const member = {
			info,
			send,
			history: createHistory(),
			life: 0,
			health: 0,
			protectedUntil: 0,
			backAt: 0,
			heardAt: now(),
			budget: /* @__PURE__ */ new Map(),
			thrown: /* @__PURE__ */ new Map(),
			knives: /* @__PURE__ */ new Map()
		};
		tellAll({
			t: "in",
			player: info
		});
		members.set(id, member);
		send({
			t: "welcome",
			id,
			players: [...members.values()].map((other) => other.info),
			match
		});
		for (const [otherId, other] of members) {
			const last = other.history.last();
			if (otherId === id || !other.info.alive || !last) continue;
			send({
				t: "spawn",
				id: otherId,
				life: other.life,
				at: [
					last.x,
					last.y,
					last.z
				],
				facing: last.yaw * 180 / Math.PI
			});
		}
		for (const [thing, { item, at, speed }] of dropped) send({
			t: "drop",
			thing,
			item,
			at,
			speed
		});
		if (members.size === 2) startRound();
		else spawn(member);
		return null;
	}
	function leave(id) {
		if (!members.delete(id)) return;
		tellAll({
			t: "out",
			id
		});
		if (members.size < 2) setStage("waiting", 0);
	}
	function freeName(wanted) {
		const plain = String(wanted ?? "").replace(/[\p{C}]/gu, "").trim().slice(0, 16) || "Player";
		const taken = new Set([...members.values()].map(({ info }) => info.name));
		let name = plain;
		for (let i = 2; taken.has(name); i++) name = `${plain.slice(0, 13)} ${i}`;
		return name;
	}
	const realClothes = (worn) => Array.isArray(worn) ? [...new Set(worn.filter((name) => garmentNames.includes(name)))].slice(0, 8) : [];
	const realWeapon = (name) => typeof name === "string" && name.length < 80 && isRealGun(name) ? name : "hands";
	const isItem = (name) => isGunPart(name) || garmentNames.includes(name) || isRealGun(name) && name !== "hands";
	function setStage(stage, seconds, winner = null) {
		match = {
			stage,
			endsAt: now() + seconds,
			winner
		};
		tellAll({
			t: "match",
			match
		});
	}
	function startRound() {
		for (const { info } of members.values()) {
			info.kills = info.deaths = 0;
			tellAll({
				t: "score",
				id: info.id,
				kills: 0,
				deaths: 0
			});
		}
		setStage("playing", deathmatch.minutes * 60);
		for (const member of members.values()) member.info.alive = false;
		for (const member of members.values()) spawn(member);
	}
	function endRound() {
		const ranking = [...members.values()].map(({ info }) => info).sort((a, b) => b.kills - a.kills);
		const isDraw = ranking.length > 1 && ranking[0].kills === ranking[1].kills;
		setStage("over", deathmatch.resultTime, isDraw ? null : ranking[0].id);
	}
	function spawn(member) {
		const others = [...members.values()].flatMap((other) => other !== member && other.info.alive ? [other.history.last()].filter(Boolean) : []);
		const { at, facing } = chooseSpawn(map.spawns, others);
		member.life++;
		member.health = settings.player.health;
		member.info.alive = true;
		member.protectedUntil = now() + deathmatch.spawnProtection;
		member.budget.clear();
		member.thrown.clear();
		member.history.clear();
		member.history.add({
			...createMotion(),
			...at,
			time: now(),
			life: member.life,
			yaw: facing * Math.PI / 180
		});
		tellAll({
			t: "spawn",
			id: member.info.id,
			life: member.life,
			at: [
				at.x,
				at.y,
				at.z
			],
			facing
		});
	}
	let updatedAt = now();
	/** Call about 20 times per second. */
	function update() {
		const time = now();
		grenades.update(Math.min(time - updatedAt, .5));
		updateThings(Math.min(time - updatedAt, .5));
		updatedAt = time;
		for (const member of members.values()) if (!member.info.alive && match.stage !== "over" && time >= member.backAt) spawn(member);
		if (match.stage === "playing" && time >= match.endsAt) endRound();
		else if (match.stage === "over" && time >= match.endsAt) startRound();
	}
	function receive(id, message) {
		const member = members.get(id);
		if (!member) return;
		member.heardAt = now();
		if (message.t === "move") return move(member, message.m);
		if (message.t === "wear") {
			member.info.worn = realClothes(message.worn);
			return tellAll({
				t: "wear",
				id,
				worn: member.info.worn
			}, id);
		}
		if (!member.info.alive) return;
		if (message.t === "act") return act(member, message.act, message.value);
		if (match.stage === "over") return;
		if (message.t === "shot") shot(member, message);
		else if (message.t === "swing") swing(member, message);
		else if (message.t === "throw") throwIt(member, message);
		else if (message.t === "drop") drop(member, message);
		else if (message.t === "take") take(member, message.thing);
	}
	function act(member, name, value) {
		if (!acts.includes(name)) return;
		const { id } = member.info;
		if (name === "hold" || name === "swap") {
			member.info.held = realWeapon(value);
			return tellAll({
				t: "act",
				id,
				act: name,
				value: member.info.held,
				now: now()
			}, id);
		}
		if (name === "strike") return tellAll({
			t: "act",
			id,
			act: name,
			value: value === "lob" || value === "ready" ? value : "throw",
			now: now()
		}, id);
		tellAll({
			t: "act",
			id,
			act: name,
			value: typeof value === "number" && Number.isFinite(value) ? Math.max(0, Math.min(value, 10)) : 0,
			now: now()
		}, id);
	}
	const wanted = createMotion();
	function move(member, m) {
		if (!isNumbers(m, 13) || !member.info.alive) return;
		unpack(m, wanted);
		if (wanted.life !== member.life) return;
		const last = member.history.last();
		if (wanted.time <= last.time || wanted.time > now() + .1) return;
		if (!isPossible(last, wanted)) {
			member.send({
				t: "back",
				m: [
					last.time,
					last.life,
					last.x,
					last.y,
					last.z,
					0,
					0,
					0,
					last.eyeHeight,
					0,
					last.yaw,
					last.pitch,
					1
				]
			});
			return;
		}
		member.history.add({ ...wanted });
		tellAll({
			t: "move",
			id: member.info.id,
			m
		}, member.info.id);
	}
	/** Nobody runs through walls or faster than the game allows. */
	function isPossible(from, to) {
		const seconds = Math.min(to.time - from.time, 1);
		const flat = Math.hypot(to.x - from.x, to.z - from.z);
		const { standingEyeHeight, proneEyeHeight } = settings.stance;
		return flat <= settings.movement.runSpeed * 1.25 * seconds + .5 && to.y - from.y <= settings.movement.jumpSpeed * seconds + .6 && to.y > -20 && map.isOnMap(to.x, to.z) && Math.abs(to.lean) <= 1 && to.eyeHeight >= proneEyeHeight - .01 && to.eyeHeight <= standingEyeHeight + .01;
	}
	const from = new Vector3();
	const line = new Vector3();
	const spot = new Vector3();
	const aim = new Euler(0, 0, 0, "YXZ");
	const there = createMotion();
	const victimWas = createMotion();
	let best = createHumanHit();
	let current = createHumanHit();
	function shot(member, { weapon, from: eyes, line: way, seen }) {
		const gun = Object.hasOwn(weaponList, weapon) ? weaponList[weapon] : null;
		if (!gun || gun.kind !== "gun" || !isNumbers(eyes, 3) || !isNumbers(way, 3)) return;
		if (!mayFire(member, weapon, gun) || !isAtOwnEyes(member, eyes)) return;
		member.protectedUntil = 0;
		from.set(...eyes);
		line.set(...way);
		if (Math.abs(line.length() - 1) > .01) return;
		line.normalize();
		const path = bulletPath(map, from, line);
		const victim = findVictim(member, seen, path.limit);
		tellAll({
			t: "shot",
			id: member.info.id,
			weapon,
			from: eyes,
			line: way,
			hit: victim !== null,
			now: now()
		}, member.info.id);
		if (!victim) return;
		hurt(member, victim, Math.round(bulletDamage(gun, best.zone, best.distance) * powerLeft(path, best.distance)), weapon, gun.push, "hole");
	}
	function swing(member, { weapon, move: kind, clip, from: eyes, aim: angles, seen }) {
		const knife = Object.hasOwn(weaponList, weapon) ? weaponList[weapon] : null;
		if (!knife || knife.kind !== "knife" || !isNumbers(eyes, 3) || !isNumbers(angles, 3)) return;
		const numbers = (kind === "stab" || kind === "slash") && knife[kind];
		if (!numbers || !isAtOwnEyes(member, eyes)) return;
		let own = member.knives.get(weapon);
		if (!own) member.knives.set(weapon, own = {
			rules: createKnife(knife),
			at: now() - 10
		});
		const isReady = own.rules.update(now() - own.at + .08, kind === "slash", kind === "stab");
		own.at = now();
		if (!isReady) return;
		member.protectedUntil = 0;
		from.set(...eyes);
		aim.set(...angles, "YXZ");
		let victim = null;
		for (const part of bladeLines) {
			bladeLine(part, knife.width, numbers.reach, aim, line);
			victim = findVictim(member, seen, Math.min(map.findHit(from, line), numbers.reach));
			if (victim) break;
		}
		const safeClip = [
			"slash1",
			"slash2",
			"stab"
		].includes(clip) ? clip : "slash1";
		tellAll({
			t: "swing",
			id: member.info.id,
			weapon,
			clip: safeClip,
			hit: victim !== null,
			now: now()
		}, member.info.id);
		const damage = own.rules.strike(kind, victim !== null, victim !== null && isFromBehind(from, victimWas, victimWas.yaw));
		if (victim) hurt(member, victim, damage, weapon, knife.push, knife.wound);
	}
	function throwIt(member, { kind, from: start, speed }) {
		if (typeof kind !== "string" || !isThrowable(kind) || !isNumbers(start, 3) || !isNumbers(speed, 3)) return;
		const used = member.thrown.get(kind) ?? 0;
		if (used >= settings.weapons[kind].count + 2 || !isAtOwnEyes(member, start)) return;
		if (Math.hypot(...speed) > settings.throwing.speed + settings.movement.runSpeed) return;
		member.thrown.set(kind, used + 1);
		member.protectedUntil = 0;
		const thing = grenades.launch(member.info.id, kind, new Vector3(...start), new Vector3(...speed));
		tellAll({
			t: "throw",
			id: member.info.id,
			thing,
			kind,
			from: start,
			speed
		});
	}
	const dropped = /* @__PURE__ */ new Map();
	let nextThing = 0;
	function drop(member, { item, at, speed }) {
		if (typeof item !== "string" || item.length > 80 || !isItem(item) || !isNumbers(at, 3) || !isNumbers(speed, 3)) return;
		if (!isAtOwnEyes(member, at) || Math.hypot(...speed) > 25) return;
		if (dropped.size >= settings.dropping.most) removeThing(dropped.keys().next().value, -1);
		const where = toss(item, new Vector3(...at), new Vector3(...speed));
		dropped.set(nextThing, {
			item,
			at,
			speed,
			where,
			until: now() + settings.dropping.time
		});
		tellAll({
			t: "drop",
			thing: nextThing++,
			item,
			at,
			speed
		});
	}
	function take(member, thing) {
		const found = dropped.get(thing);
		if (!found) return;
		const { x, y, z } = member.history.last();
		if (Math.hypot(found.where.at.x - x, found.where.at.y - y, found.where.at.z - z) > settings.loot.reach + 2) return;
		removeThing(thing, member.info.id);
	}
	function removeThing(thing, id) {
		dropped.delete(thing);
		tellAll({
			t: "taken",
			thing,
			id
		});
	}
	function updateThings(seconds) {
		for (const [thing, { where, until }] of dropped) {
			tumble(where, seconds, map);
			if (now() > until) removeThing(thing, -1);
		}
	}
	const grenades = createGrenades({
		map,
		everyone: () => [...members.values()].flatMap(({ info, history, protectedUntil }) => info.alive && now() >= protectedUntil && history.last() ? [{
			...history.last(),
			id: info.id
		}] : []),
		wentOff: (thing, kind, at) => tellAll({
			t: "burst",
			thing,
			kind,
			at: [
				at.x,
				at.y,
				at.z
			]
		}),
		hurt(by, id, damage, kind, middle, chest) {
			const victim = members.get(id);
			if (!victim?.info.alive || match.stage === "over") return;
			const was = victim.history.last();
			const way = chest.clone().sub(middle);
			way.y += .35;
			way.normalize();
			takeHealth(members.get(by) ?? null, victim, {
				damage,
				weapon: kind,
				zone: "body",
				at: [
					chest.x - was.x,
					chest.y - was.y,
					chest.z - was.z
				],
				line: [
					way.x,
					way.y,
					way.z
				],
				push: kind === "impact" ? settings.throwing.impact.push * .7 : .1,
				wound: "burn"
			});
		}
	});
	function mayFire(member, weapon, gun) {
		const time = now();
		const most = gun.roundsPerMinute < 100 ? 1.35 : 4;
		const budget = member.budget.get(weapon) ?? {
			left: most,
			at: time
		};
		budget.left = Math.min(budget.left + (time - budget.at) * gun.roundsPerMinute / 60, most);
		budget.at = time;
		member.budget.set(weapon, budget);
		if (budget.left < 1) return false;
		budget.left--;
		return true;
	}
	/** The shot must start where the shooter's head is. */
	function isAtOwnEyes(member, [x, y, z]) {
		const last = member.history.last();
		return Math.hypot(x - last.x, y - last.y - last.eyeHeight, z - last.z) < 1.6;
	}
	/** The nearest one on the line, at the place where the shooter saw them. The
	*  answer is in "best", and how the victim stood in "victimWas". */
	function findVictim(shooter, seen, limit) {
		let victim = null;
		best.distance = limit;
		for (const other of members.values()) {
			if (other === shooter || !other.info.alive || now() < other.protectedUntil) continue;
			const wish = Number(seen?.[other.info.id]);
			const time = Number.isFinite(wish) ? wish : now();
			const earliest = now() - online.mostLookBack;
			if (!other.history.at(Math.max(earliest, Math.min(time, now())), there)) continue;
			if (!hitMotion(there, from, line, current) || current.distance >= best.distance) continue;
			[best, current] = [current, best];
			Object.assign(victimWas, there);
			victim = other;
		}
		return victim;
	}
	function hurt(by, victim, damage, weapon, push, wound) {
		spot.copy(from).addScaledVector(line, best.distance);
		takeHealth(by, victim, {
			damage,
			weapon,
			zone: best.zone,
			push,
			wound,
			line: [
				line.x,
				line.y,
				line.z
			],
			at: [
				spot.x - victimWas.x,
				spot.y - victimWas.y,
				spot.z - victimWas.z
			]
		});
	}
	/** Every loss of health ends here. "by" = null: the one who threw it left. */
	function takeHealth(by, victim, what) {
		victim.health = Math.max(victim.health - what.damage, 0);
		const { id } = victim.info;
		tellAll({
			t: "hurt",
			id,
			by: by?.info.id ?? -1,
			health: victim.health,
			...what
		});
		if (victim.health > 0) return;
		victim.info.alive = false;
		victim.backAt = now() + settings.player.respawnTime;
		victim.info.deaths++;
		if (by && by !== victim && match.stage === "playing") by.info.kills++;
		for (const member of /* @__PURE__ */ new Set([by, victim])) if (member) tellAll({
			t: "score",
			id: member.info.id,
			kills: member.info.kills,
			deaths: member.info.deaths
		});
		if (by && match.stage === "playing" && by.info.kills >= deathmatch.kills) endRound();
	}
	const info = () => ({
		...plan,
		players: members.size,
		most: online.playersPerRoom,
		stage: match.stage,
		secondsLeft: match.stage === "waiting" ? 0 : Math.max(Math.round(match.endsAt - now()), 0)
	});
	return {
		info,
		join,
		leave,
		receive,
		update,
		idleSince: (id) => members.get(id)?.heardAt ?? now()
	};
}
function isNumbers(list, count) {
	return Array.isArray(list) && list.length === count && list.every((value) => typeof value === "number" && Number.isFinite(value));
}
// src/server/server.ts
var port = Number(process.env.PORT) || 3e3;
var started = performance.now();
var addresses = Object.values(networkInterfaces()).flat().filter((address) => address?.family === "IPv4" && !address.internal).map((address) => address.address).sort((a, b) => Number(/^(192\.168|10)\./.test(b)) - Number(/^(192\.168|10)\./.test(a)));
var wifi = addresses.length > 0 ? `http://${addresses[0]}:${port}` : null;
var now = () => (performance.now() - started) / 1e3 + 1;
var rooms = new Map(settings.online.rooms.map((plan) => [plan.id, createRoom(plan, now)]));
var pageFile = join(dirname(fileURLToPath(import.meta.url)), "PLAY.html.gz");
if (!existsSync(pageFile)) {
	console.error("PLAY.html.gz is missing. It must be in the same folder as server.mjs.");
	process.exit(1);
}
var page = readFileSync(pageFile);
var http = createServer((request, response) => {
	const path = (request.url ?? "/").split("?")[0];
	if (path === "/rooms") {
		response.writeHead(200, {
			"content-type": "application/json",
			"cache-control": "no-store",
			"access-control-allow-origin": "*"
		});
		response.end(JSON.stringify([...rooms.values()].map((room) => ({
			...room.info(),
			wifi
		}))));
	} else if (path === "/" || path === "/PLAY.html") {
		response.writeHead(200, {
			"content-type": "text/html; charset=utf-8",
			"content-encoding": "gzip",
			"cache-control": "no-cache"
		});
		response.end(page);
	} else {
		response.writeHead(404, { "content-type": "text/plain" });
		response.end("Nothing here.");
	}
});
var MOST_MESSAGES = 250;
var sockets = new import_websocket_server.default({
	server: http,
	path: "/play",
	maxPayload: 4096
});
var nextId = 1;
sockets.on("connection", (socket) => {
	const id = nextId++;
	let room = null;
	let messages = 0;
	let isAnswering = true;
	const send = (message) => {
		if (socket.readyState === socket.OPEN) socket.send(JSON.stringify(message));
	};
	socket.on("message", (data) => {
		if (++messages > MOST_MESSAGES) return socket.terminate();
		let message;
		try {
			message = JSON.parse(String(data));
			if (typeof message !== "object" || message === null) return;
		} catch {
			return;
		}
		if (message.t === "ping") return send({
			t: "pong",
			at: Number(message.at) || 0,
			now: now()
		});
		if (message.t === "leave") {
			room?.leave(id);
			room = null;
			return;
		}
		if (message.t !== "join") return room?.receive(id, message);
		if (room) return;
		const wanted = rooms.get(String(message.room));
		const problem = wanted ? wanted.join(id, message, send) : "This room does not exist.";
		if (problem) send({
			t: "no",
			why: problem
		});
		else room = wanted;
	});
	socket.on("pong", () => isAnswering = true);
	socket.on("error", () => socket.terminate());
	let seconds = 0;
	const check = setInterval(() => {
		messages = 0;
		if (room && now() - room.idleSince(id) > settings.online.idleTime) {
			send({
				t: "no",
				why: "You were away for a while."
			});
			return socket.close();
		}
		if (++seconds % 10 > 0) return;
		if (!isAnswering) return socket.terminate();
		isAnswering = false;
		socket.ping();
	}, 1e3);
	socket.on("close", () => {
		clearInterval(check);
		room?.leave(id);
	});
});
setInterval(() => rooms.forEach((room) => room.update()), 50);
http.on("error", (error) => {
	console.error(error.code === "EADDRINUSE" ? `Port ${port} is already used. Is the server running in another window?` : error.message);
	process.exit(1);
});
http.listen(port, () => {
	console.log("\n  The game server is running. Keep this window open.\n");
	console.log(`  You:                    http://localhost:${port}`);
	for (const address of addresses) console.log(`  Friends, same Wi-Fi:    http://${address}:${port}`);
	console.log("\n  Friends anywhere: see \"Play online\" in README.md\n");
});
export {};
